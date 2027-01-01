import { useState } from 'react';
import { Upload, X, LogOut, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface ActivityFormData {
  titleEn: string;
  titleAr: string;
  titleCkb: string;
  titleKu: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionCkb: string;
  descriptionKu: string;
  contentEn: string;
  contentAr: string;
  contentCkb: string;
  contentKu: string;
  category: string;
  imageUrl: string;
}

export function AdminActivities() {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  
  const [formData, setFormData] = useState<ActivityFormData>({
    titleEn: '',
    titleAr: '',
    titleCkb: '',
    titleKu: '',
    descriptionEn: '',
    descriptionAr: '',
    descriptionCkb: '',
    descriptionKu: '',
    contentEn: '',
    contentAr: '',
    contentCkb: '',
    contentKu: '',
    category: 'Messages',
    imageUrl: '',
  });

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminAuthTime');
    sessionStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminToken');
    navigate('/dore/login');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        setMessage('');
      } else {
        setMessage('Please select an image file');
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation - check that at least one language has content
    const hasAnyTitle = formData.titleEn || formData.titleAr || formData.titleCkb || formData.titleKu;
    const hasAnyDescription = formData.descriptionEn || formData.descriptionAr || formData.descriptionCkb || formData.descriptionKu;
    const hasAnyContent = formData.contentEn || formData.contentAr || formData.contentCkb || formData.contentKu;

    if (!hasAnyTitle || !hasAnyDescription || !hasAnyContent) {
      setMessage('Please fill in at least one language for Title, Description, and Content');
      return;
    }

    if (!imageFile && !formData.imageUrl) {
      setMessage('Please upload an image or provide an image URL');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      let finalImageUrl = formData.imageUrl;

      // Upload image if provided
      if (imageFile) {
        const imageFormData = new FormData();
        imageFormData.append('image', imageFile);

        const token = sessionStorage.getItem('adminToken');

        const imageResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/upload-activity-image`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
              'X-Admin-Token': token || '',
            },
            body: imageFormData,
          }
        );

        if (!imageResponse.ok) {
          throw new Error('Failed to upload image');
        }

        const imageData = await imageResponse.json();
        finalImageUrl = imageData.imageUrl;
      }

      // Create activity
      const activityData = {
        ...formData,
        imageUrl: finalImageUrl,
        date: new Date().toISOString(),
        createdBy: sessionStorage.getItem('adminUsername') || 'Unknown',
        createdAt: new Date().toISOString(),
      };

      const token = sessionStorage.getItem('adminToken');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/activities`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
            'X-Admin-Token': token || '',
          },
          body: JSON.stringify(activityData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create activity');
      }

      const result = await response.json();
      setMessage(`Success! Activity created with ID: ${result.id}`);
      
      // Reset form
      setFormData({
        titleEn: '',
        titleAr: '',
        titleCkb: '',
        titleKu: '',
        descriptionEn: '',
        descriptionAr: '',
        descriptionCkb: '',
        descriptionKu: '',
        contentEn: '',
        contentAr: '',
        contentCkb: '',
        contentKu: '',
        category: 'Messages',
        imageUrl: '',
      });
      setImageFile(null);
      setImagePreview('');
      
      // Scroll to top to see success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error) {
      console.error('Error creating activity:', error);
      setMessage(`Error: ${error instanceof Error ? error.message : 'Failed to create activity'}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header with Logout */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white" style={{ fontFamily: 'serif' }}>
            Add New Activity
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8">
          {/* Message */}
          {message && (
            <div className={`mb-6 p-4 rounded-lg ${
              message.startsWith('Success') 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-300 dark:border-green-700' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-amber-600 text-neutral-900 dark:text-white"
              >
                <option value="Messages">Messages</option>
                <option value="Condolences">Condolences</option>
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                Activity Image
              </label>
              <div className="space-y-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Or provide an image URL:</p>
                <input
                  type="text"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
                {imagePreview && (
                  <div className="mt-4">
                    <img src={imagePreview} alt="Preview" className="max-w-xs rounded-lg shadow-md" />
                  </div>
                )}
              </div>
            </div>

            {/* Title Fields */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white">Title (All Languages)</h3>
              
              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (English)
                </label>
                <input
                  type="text"
                  name="titleEn"
                  value={formData.titleEn}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Arabic)
                </label>
                <input
                  type="text"
                  name="titleAr"
                  value={formData.titleAr}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Kurdish Sorani)
                </label>
                <input
                  type="text"
                  name="titleCkb"
                  value={formData.titleCkb}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Kurmanji)
                </label>
                <input
                  type="text"
                  name="titleKu"
                  value={formData.titleKu}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Description Fields */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white">Short Description (All Languages)</h3>
              
              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (English)
                </label>
                <textarea
                  name="descriptionEn"
                  value={formData.descriptionEn}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Arabic)
                </label>
                <textarea
                  name="descriptionAr"
                  value={formData.descriptionAr}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Kurdish Sorani)
                </label>
                <textarea
                  name="descriptionCkb"
                  value={formData.descriptionCkb}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Kurmanji)
                </label>
                <textarea
                  name="descriptionKu"
                  value={formData.descriptionKu}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Full Content Fields */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white">Full Content (All Languages)</h3>
              
              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Content (English)
                </label>
                <textarea
                  name="contentEn"
                  value={formData.contentEn}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                  placeholder="Full article content..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Content (Arabic)
                </label>
                <textarea
                  name="contentAr"
                  value={formData.contentAr}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Content (Kurdish Sorani)
                </label>
                <textarea
                  name="contentCkb"
                  value={formData.contentCkb}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Content (Kurmanji)
                </label>
                <textarea
                  name="contentKu"
                  value={formData.contentKu}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {uploading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Activity...</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Create Activity</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}