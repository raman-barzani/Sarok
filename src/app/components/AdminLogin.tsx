import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { supabase } from '../utils/supabase/client';

export function AdminLogin() {
  const [username, setUsername] = useState('Barzani1');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const navigate = useNavigate();

  const finishLogin = (token: string, name: string) => {
    sessionStorage.setItem('adminToken', token);
    sessionStorage.setItem('adminAuthenticated', 'true');
    sessionStorage.setItem('adminAuthTime', Date.now().toString());
    sessionStorage.setItem('adminUsername', name);

    // Redirect to the page they were trying to access, or default to manage activities
    const redirectPath = sessionStorage.getItem('redirectAfterLogin') || '/dore/manage-activities';
    sessionStorage.removeItem('redirectAfterLogin');
    navigate(redirectPath, { replace: true });
  };

  // Skip the form if already logged in; otherwise finish a Google sign-in in progress
  useEffect(() => {
    const handleAuth = async () => {
      if (sessionStorage.getItem('adminAuthenticated') === 'true' && sessionStorage.getItem('adminToken')) {
        navigate('/dore/manage-activities', { replace: true });
        return;
      }

      // An expired or already used link comes back with an error instead of a session
      const linkError = new URLSearchParams(window.location.hash.slice(1)).get('error_description');

      // getSession() waits for supabase-js to read the session returned in the URL
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        if (linkError) setError(`${linkError}. Please request a new link.`);
        return;
      }

      setFinishing(true);
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/dore/google-login`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: JSON.stringify({ accessToken: data.session.access_token }),
          }
        );
        const result = await response.json();
        if (!response.ok || !result.token) throw new Error(result.error);
        finishLogin(result.token, result.username);
      } catch (err) {
        setError((err instanceof Error && err.message) || 'Login failed. Please try again.');
      } finally {
        // Only the admin token is used from here on; keeping this session would undo Logout
        await supabase.auth.signOut({ scope: 'local' });
        setFinishing(false);
      }
    };

    handleAuth();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting login with username:', username);
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/dore/verify-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ username, password }),
        }
      );

      console.log('Response status:', response.status);
      const data = await response.json();

      if (response.ok && data.valid && data.token) {
        finishLogin(data.token, data.username || username);
      } else if (response.status === 429) {
        // Rate limited
        const retryAfter = data.retryAfter || 'a few minutes';
        setError(data.error || `Too many login attempts. Please try again in ${retryAfter} seconds.`);
        setPassword('');
      } else {
        console.error('Login failed - invalid credentials');
        setError(data.error || 'Invalid username or password. Please try again.');
        setPassword('');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(`Login failed: ${err instanceof Error ? err.message : 'Please try again.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-amber-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2" style={{ fontFamily: 'serif' }}>
            Admin Access
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Enter your password to continue
          </p>
        </div>

        {finishing && <p role="status" className="mb-6 text-center text-neutral-600 dark:text-neutral-400">Logging you in...</p>}

        {error && (
          <div role="alert" className="mb-6 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-neutral-900 dark:text-white"
              placeholder="Enter admin username"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent text-neutral-900 dark:text-white"
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />
                <span>Login</span>
              </>
            )}
          </button>
        </form>

        {/* Info */}
        <div className="mt-6 text-center text-xs text-neutral-500 dark:text-neutral-400 space-y-2">
          <p className="font-semibold">Authorized personnel only</p>
        </div>
      </motion.div>
    </div>
  );
}