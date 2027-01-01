import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";
import jwt from "npm:jsonwebtoken@9";
import { createHmac } from "node:crypto";

const { sign: jwtSign, verify: jwtVerify, decode: jwtDecode } = jwt;

const app = new Hono();

// Signs admin logins. Derived from the private key Supabase gives every function unless
// JWT_SECRET is set (Edge Functions > Secrets). With neither, admin access is refused.
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const JWT_SECRET = Deno.env.get('JWT_SECRET') ||
  (SERVICE_KEY && createHmac('sha256', SERVICE_KEY).update('admin-login-token').digest('hex'));
if (!JWT_SECRET) console.error('No signing key: admin login is disabled');
const JWT_EXPIRY = '24h';

// Google accounts allowed into the admin panel, comma-separated (Edge Functions > Secrets).
// Kept out of the code because the repository is public. Unset means no Google login.
const ADMIN_EMAILS = (Deno.env.get('ADMIN_EMAILS') ?? '').toLowerCase().split(',').map((e) => e.trim()).filter(Boolean);

const createAdminToken = (username: string) =>
  jwtSign({ username, role: 'admin', loginTime: Date.now() }, JWT_SECRET!, { expiresIn: JWT_EXPIRY });

// Rate limiting storage (in-memory for edge functions)
const loginAttempts = new Map<string, { count: number; resetTime: number }>();
const MAX_LOGIN_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

// Clean up old rate limit entries every hour
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of loginAttempts.entries()) {
    if (now > value.resetTime) {
      loginAttempts.delete(key);
    }
  }
}, 60 * 60 * 1000);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

const BUCKET_NAME = 'for-history-MasoudBarzani';

// Create bucket on startup if it doesn't exist
(async () => {
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
  if (!bucketExists) {
    await supabase.storage.createBucket(BUCKET_NAME, { public: true });
    console.log(`Created bucket: ${BUCKET_NAME}`);
  } else {
    // Update existing bucket to be public
    await supabase.storage.updateBucket(BUCKET_NAME, { public: true });
    console.log(`Updated bucket to public: ${BUCKET_NAME}`);
  }
})();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "X-Admin-Token"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Auth middleware for admin routes
const requireAuth = async (c: any, next: any) => {
  if (!JWT_SECRET) {
    return c.json({ error: 'Admin access is not configured', code: 'NOT_CONFIGURED' }, 503);
  }

  try {
    const token = c.req.header('X-Admin-Token');

    if (!token) {
      return c.json({ error: 'Authentication required', code: 'NO_TOKEN' }, 401);
    }

    try {
      const decoded = jwtVerify(token, JWT_SECRET, { algorithms: ['HS256'] }) as any;

      // Attach user info to context
      c.set('adminUser', decoded.username);
      c.set('authTime', decoded.iat);

      await next();
    } catch (jwtError) {
      console.log('JWT verification failed:', jwtError);
      return c.json({ error: 'Invalid or expired token', code: 'INVALID_TOKEN' }, 401);
    }
  } catch (error) {
    console.log('Auth middleware error:', error);
    return c.json({ error: 'Authentication failed', code: 'AUTH_ERROR' }, 500);
  }
};

// Rate limiting helper
const checkRateLimit = (identifier: string): { allowed: boolean; retryAfter?: number } => {
  const now = Date.now();
  const attempt = loginAttempts.get(identifier);

  if (!attempt) {
    loginAttempts.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true };
  }

  if (now > attempt.resetTime) {
    // Reset the window
    loginAttempts.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true };
  }

  if (attempt.count >= MAX_LOGIN_ATTEMPTS) {
    const retryAfter = Math.ceil((attempt.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }

  attempt.count++;
  return { allowed: true };
};

// Health check endpoint
app.get("/make-server-0b964844/health", (c) => {
  return c.json({ status: "ok" });
});

// Media proxy endpoint - serves files with clean URLs
app.get("/make-server-0b964844/media/:id/:filename", async (c) => {
  try {
    const id = c.req.param('id');
    const filename = c.req.param('filename');
    
    console.log(`Media request: id=${id}, filename=${filename}`);
    
    // Try to get file from new location first
    let filePath = `media/${id}/${filename}`;
    let { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .download(filePath);
    
    // If not found in media/ folder, try pdfs/ folder (for backward compatibility)
    if (error) {
      console.log(`File not found at ${filePath}, trying pdfs/${filename}`);
      filePath = `pdfs/${filename}`;
      const oldResult = await supabase.storage
        .from(BUCKET_NAME)
        .download(filePath);
      data = oldResult.data;
      error = oldResult.error;
    }
    
    if (error || !data) {
      console.log(`Error downloading file: ${error?.message || 'No data'}`);
      return c.json({ error: 'File not found', details: error }, 404);
    }
    
    console.log(`Successfully serving file from ${filePath}`);
    
    // Return file with proper headers
    return new Response(data, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.log(`Error in media proxy endpoint: ${error}`);
    return c.json({ error: 'Failed to serve file', details: String(error) }, 500);
  }
});

// Get all publications with public URLs
app.get("/make-server-0b964844/publications", async (c) => {
  try {
    const publications = await kv.getByPrefix('publication:');
    
    // Generate clean URLs for each publication's PDF and thumbnail
    const publicationsWithUrls = publications.map((pub: any) => {
      const result = { ...pub };
      
      if (pub.pdfPath) {
        // Extract filename from path
        const pathParts = pub.pdfPath.split('/');
        const filename = pathParts[pathParts.length - 1];
        
        // Generate clean URL for ALL books, regardless of storage location
        // The proxy endpoint will handle finding the file in the correct location
        result.pdfUrl = `/media/${pub.id}/${filename}`;
      }
      
      if (pub.thumbnailPath) {
        result.thumbnail = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/${BUCKET_NAME}/${pub.thumbnailPath}`;
      }
      
      return result;
    });
    
    return c.json(publicationsWithUrls);
  } catch (error) {
    console.log(`Error fetching publications: ${error}`);
    return c.json({ error: 'Failed to fetch publications' }, 500);
  }
});

// Get single publication by ID with public URL
app.get("/make-server-0b964844/publications/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const publication = await kv.get(`publication:${id}`);
    
    if (!publication) {
      return c.json({ error: 'Publication not found' }, 404);
    }
    
    // Generate public URL for PDF
    if (publication.pdfPath) {
      publication.pdfUrl = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/${BUCKET_NAME}/${publication.pdfPath}`;
    }
    
    if (publication.thumbnailPath) {
      publication.thumbnail = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/${BUCKET_NAME}/${publication.thumbnailPath}`;
    }
    
    return c.json(publication);
  } catch (error) {
    console.log(`Error fetching publication ${c.req.param('id')}: ${error}`);
    return c.json({ error: 'Failed to fetch publication' }, 500);
  }
});

// Upload PDF endpoint
app.post("/make-server-0b964844/upload-pdf", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const publicationId = formData.get('publicationId') as string;
    const titleEn = formData.get('titleEn') as string;
    
    if (!file || !publicationId) {
      return c.json({ error: 'File and publicationId are required' }, 400);
    }
    
    // Create a clean, descriptive filename from the title
    const cleanTitle = titleEn 
      ? titleEn.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      : 'publication';
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${cleanTitle}.${fileExt}`;
    const filePath = `media/${publicationId}/${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        contentType: file.type,
        upsert: true
      });
    
    if (error) {
      console.log(`Error uploading PDF: ${error}`);
      return c.json({ error: 'Failed to upload PDF' }, 500);
    }
    
    return c.json({ success: true, path: filePath });
  } catch (error) {
    console.log(`Error in upload-pdf endpoint: ${error}`);
    return c.json({ error: 'Failed to upload PDF' }, 500);
  }
});

// Upload thumbnail image endpoint
app.post("/make-server-0b964844/upload-thumbnail", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const publicationId = formData.get('publicationId') as string;
    
    if (!file || !publicationId) {
      return c.json({ error: 'File and publicationId are required' }, 400);
    }
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${publicationId}.${fileExt}`;
    const filePath = `thumbnails/${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        contentType: file.type,
        upsert: true
      });
    
    if (error) {
      console.log(`Error uploading thumbnail: ${error}`);
      return c.json({ error: 'Failed to upload thumbnail' }, 500);
    }
    
    return c.json({ success: true, path: filePath });
  } catch (error) {
    console.log(`Error in upload-thumbnail endpoint: ${error}`);
    return c.json({ error: 'Failed to upload thumbnail' }, 500);
  }
});

// Save publication metadata
app.post("/make-server-0b964844/save-publication", requireAuth, async (c) => {
  try {
    const publication = await c.req.json();
    
    if (!publication.id) {
      return c.json({ error: 'Publication ID is required' }, 400);
    }
    
    await kv.set(`publication:${publication.id}`, publication);
    
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error saving publication: ${error}`);
    return c.json({ error: 'Failed to save publication' }, 500);
  }
});

// Update publication thumbnail
app.post("/make-server-0b964844/update-thumbnail", requireAuth, async (c) => {
  try {
    const { key, thumbnailUrl } = await c.req.json();
    
    if (!key || !thumbnailUrl) {
      return c.json({ error: 'Key and thumbnailUrl are required' }, 400);
    }
    
    // Get existing publication
    const publication = await kv.get(key);
    
    if (!publication) {
      return c.json({ error: 'Publication not found' }, 404);
    }
    
    // Update thumbnail
    publication.thumbnail = thumbnailUrl;
    await kv.set(key, publication);
    
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error updating thumbnail: ${error}`);
    return c.json({ error: 'Failed to update thumbnail' }, 500);
  }
});

// Exchange a Supabase Google session for an admin token
app.post("/make-server-0b964844/dore/google-login", async (c) => {
  if (!JWT_SECRET) {
    return c.json({ valid: false, error: 'Admin access is not configured' }, 503);
  }

  try {
    const { accessToken } = await c.req.json();
    if (typeof accessToken !== 'string' || !accessToken) {
      return c.json({ valid: false, error: 'Access token is required' }, 400);
    }

    const { data, error } = await supabase.auth.getUser(accessToken);
    if (error || !data.user) {
      return c.json({ valid: false, error: 'Failed to verify user. Please try again.' }, 401);
    }

    // The email alone is not proof: someone could register it with a password.
    // Require a Google identity and a session that was itself opened through OAuth.
    // getUser() has already verified the token, so decoding it here is safe.
    const claims = jwtDecode(accessToken) as any;
    const viaOAuth = claims?.amr?.some((entry: any) => entry.method === 'oauth');
    const google = data.user.identities?.find((identity) => identity.provider === 'google');
    const email = google?.identity_data?.email?.toLowerCase();

    if (!viaOAuth || !email || !ADMIN_EMAILS.includes(email)) {
      return c.json({ valid: false, error: 'Access denied. Your account is not authorized to access the admin panel.' }, 403);
    }

    return c.json({ valid: true, token: createAdminToken(email), username: email });
  } catch (error) {
    console.log(`Error in google-login: ${error}`);
    return c.json({ valid: false, error: 'Verification failed' }, 500);
  }
});

// Admin password verification endpoint with rate limiting and JWT
app.post("/make-server-0b964844/dore/verify-password", async (c) => {
  if (!JWT_SECRET) {
    return c.json({ valid: false, error: 'Admin access is not configured' }, 503);
  }

  try {
    const { username, password } = await c.req.json();

    console.log(`Login attempt - Username: ${username}`);

    if (!username || !password) {
      console.log('Missing username or password');
      return c.json({ valid: false, error: 'Username and password are required' }, 400);
    }

    // Check rate limiting by username
    const rateLimitCheck = checkRateLimit(username);
    if (!rateLimitCheck.allowed) {
      console.log(`⚠️ Rate limit exceeded for user: ${username}. Retry after ${rateLimitCheck.retryAfter}s`);
      return c.json({
        valid: false,
        error: `Too many login attempts. Please try again in ${rateLimitCheck.retryAfter} seconds.`,
        retryAfter: rateLimitCheck.retryAfter
      }, 429);
    }

    // Read passwords from secure environment variables (not visible in code)
    const pass1 = Deno.env.get('ADMIN_PASSWORD_1');
    const pass2 = Deno.env.get('ADMIN_PASSWORD_2');
    const pass3 = Deno.env.get('ADMIN_PASSWORD_3');

    console.log('Environment variables check:', {
      pass1Exists: !!pass1,
      pass2Exists: !!pass2,
      pass3Exists: !!pass3,
      pass1Length: pass1?.length || 0,
      pass2Length: pass2?.length || 0,
      pass3Length: pass3?.length || 0
    });

    const validCredentials: Record<string, string> = {
      'Barzani1': pass1 || '',
      'Barzani2': pass2 || '',
      'Barzani3': pass3 || ''
    };

    // Verify username exists and password matches
    const isValid = validCredentials[username] && validCredentials[username] === password;

    if (isValid) {
      // Generate JWT token
      const token = createAdminToken(username);

      console.log(`✅ Admin login successful - User: ${username}`);

      // Reset rate limit on successful login
      loginAttempts.delete(username);

      return c.json({
        valid: true,
        token,
        username,
        expiresIn: JWT_EXPIRY
      });
    } else {
      console.log(`❌ Admin login failed - Invalid credentials for user: ${username}`);
      if (!validCredentials[username]) {
        console.log(`   Reason: Username "${username}" not found`);
      } else {
        console.log(`   Reason: Password mismatch`);
      }
      return c.json({ valid: false, error: 'Invalid credentials' }, 401);
    }
  } catch (error) {
    console.log(`Error verifying admin password: ${error}`);
    return c.json({ valid: false, error: 'Verification failed' }, 500);
  }
});

// Upload activity image endpoint
app.post("/make-server-0b964844/upload-activity-image", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const imageFile = formData.get('image') as File;
    
    if (!imageFile) {
      return c.json({ error: 'No image file provided' }, 400);
    }
    
    const bucketName = 'make-0b964844-activity-images';
    
    // Create bucket if it doesn't exist
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: true });
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const ext = imageFile.name.split('.').pop();
    const filename = `activity_${timestamp}.${ext}`;
    
    // Convert File to ArrayBuffer
    const arrayBuffer = await imageFile.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filename, uint8Array, {
        contentType: imageFile.type,
        upsert: false
      });
    
    if (error) {
      console.log(`Error uploading image: ${error.message}`);
      return c.json({ error: 'Failed to upload image' }, 500);
    }
    
    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filename);
    
    return c.json({ imageUrl: publicUrl });
  } catch (error) {
    console.log(`Error in upload-activity-image: ${error}`);
    return c.json({ error: 'Failed to upload image' }, 500);
  }
});

// Create new activity endpoint
app.post("/make-server-0b964844/activities", requireAuth, async (c) => {
  try {
    const activityData = await c.req.json();
    
    // Any one language is enough, as in the admin form
    const filled = (field: string) => ['En', 'Ar', 'Ckb', 'Ku'].some((lang) => activityData[field + lang]?.trim?.());
    if (!filled('title') || !filled('description') || !filled('content')) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    // Generate unique ID
    const id = `activity_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const key = `activity:${id}`;
    
    // Create activity object
    const activity = {
      id,
      ...activityData,
      date: activityData.date || new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    
    // Store in KV
    await kv.set(key, activity);
    
    console.log(`Activity created: ${id}`);
    return c.json({ success: true, id, activity });
  } catch (error) {
    console.log(`Error creating activity: ${error}`);
    return c.json({ error: 'Failed to create activity' }, 500);
  }
});

// Get all activities endpoint
app.get("/make-server-0b964844/activities", async (c) => {
  try {
    // Get all activities from KV store
    const activities = await kv.getByPrefix('activity:');
    
    // Sort by date (newest first)
    activities.sort((a, b) => {
      const dateA = new Date(a.date || a.createdAt).getTime();
      const dateB = new Date(b.date || b.createdAt).getTime();
      return dateB - dateA;
    });
    
    return c.json({ activities });
  } catch (error) {
    console.log(`Error fetching activities: ${error}`);
    return c.json({ error: 'Failed to fetch activities' }, 500);
  }
});

// Get single activity endpoint
app.get("/make-server-0b964844/activities/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const key = `activity:${id}`;
    
    const activity = await kv.get(key);
    
    if (!activity) {
      return c.json({ error: 'Activity not found' }, 404);
    }
    
    return c.json({ activity });
  } catch (error) {
    console.log(`Error fetching activity: ${error}`);
    return c.json({ error: 'Failed to fetch activity' }, 500);
  }
});

// Update activity endpoint
app.put("/make-server-0b964844/activities/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const key = `activity:${id}`;
    const activityData = await c.req.json();
    
    // Get existing activity
    const existingActivity = await kv.get(key);
    
    if (!existingActivity) {
      return c.json({ error: 'Activity not found' }, 404);
    }
    
    // Update activity
    const updatedActivity = {
      ...existingActivity,
      ...activityData,
      id,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(key, updatedActivity);
    
    console.log(`Activity updated: ${id}`);
    return c.json({ success: true, activity: updatedActivity });
  } catch (error) {
    console.log(`Error updating activity: ${error}`);
    return c.json({ error: 'Failed to update activity' }, 500);
  }
});

// Delete activity endpoint
app.delete("/make-server-0b964844/activities/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const key = `activity:${id}`;
    
    // Check if activity exists
    const activity = await kv.get(key);
    
    if (!activity) {
      return c.json({ error: 'Activity not found' }, 404);
    }
    
    // Delete activity
    await kv.del(key);
    
    console.log(`Activity deleted: ${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting activity: ${error}`);
    return c.json({ error: 'Failed to delete activity' }, 500);
  }
});

Deno.serve(app.fetch);