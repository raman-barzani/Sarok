import { useState } from 'react';
import { Upload, X, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface FormData {
  id: string;
  titleEn: string;
  titleAr: string;
  titleCkb: string;
  titleKu: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionCkb: string;
  descriptionKu: string;
  year: string;
  pages: string;
}

export function AdminUpload() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    id: '',
    titleEn: '',
    titleAr: '',
    titleCkb: '',
    titleKu: '',
    descriptionEn: '',
    descriptionAr: '',
    descriptionCkb: '',
    descriptionKu: '',
    year: '',
    pages: '',
  });

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminAuthTime');
    sessionStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminToken');
    navigate('/dore/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setMessage('');
      } else {
        setMessage('Please select a PDF file');
        setFile(null);
      }
    }
  };

  const handleThumbnailFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'image/jpeg' || selectedFile.type === 'image/png') {
        setThumbnailFile(selectedFile);
        setMessage('');
      } else {
        setMessage('Please select a JPEG or PNG file');
        setThumbnailFile(null);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      setMessage('Please select a PDF file');
      return;
    }

    if (!formData.id || !formData.titleEn || !formData.year) {
      setMessage('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const token = sessionStorage.getItem('adminToken');

      // Upload PDF to Supabase Storage
      const formDataToSend = new FormData();
      formDataToSend.append('file', file);
      formDataToSend.append('publicationId', formData.id);
      formDataToSend.append('titleEn', formData.titleEn);

      const uploadResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/upload-pdf`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'X-Admin-Token': token || '',
          },
          body: formDataToSend,
        }
      );

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload PDF');
      }

      const uploadData = await uploadResponse.json();

      // Upload thumbnail to Supabase Storage
      let thumbnailPath = '';
      if (thumbnailFile) {
        const thumbnailFormData = new FormData();
        thumbnailFormData.append('file', thumbnailFile);
        thumbnailFormData.append('publicationId', formData.id);

        const thumbnailUploadResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/upload-thumbnail`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
              'X-Admin-Token': token || '',
            },
            body: thumbnailFormData,
          }
        );

        if (!thumbnailUploadResponse.ok) {
          throw new Error('Failed to upload thumbnail');
        }

        const thumbnailUploadData = await thumbnailUploadResponse.json();
        thumbnailPath = thumbnailUploadData.path;
      }

      // Save publication metadata to KV store
      const publication = {
        id: formData.id,
        titleEn: formData.titleEn,
        titleAr: formData.titleAr || formData.titleEn,
        titleCkb: formData.titleCkb || formData.titleEn,
        titleKu: formData.titleKu || formData.titleEn,
        descriptionEn: formData.descriptionEn,
        descriptionAr: formData.descriptionAr || formData.descriptionEn,
        descriptionCkb: formData.descriptionCkb || formData.descriptionEn,
        descriptionKu: formData.descriptionKu || formData.descriptionEn,
        year: parseInt(formData.year),
        pages: parseInt(formData.pages),
        pdfPath: uploadData.path,
        thumbnailPath: thumbnailPath,
        uploadedBy: sessionStorage.getItem('adminUsername') || 'Unknown',
        uploadedAt: new Date().toISOString(),
      };

      const saveResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/save-publication`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
            'X-Admin-Token': token || '',
          },
          body: JSON.stringify(publication),
        }
      );

      if (!saveResponse.ok) {
        throw new Error('Failed to save publication metadata');
      }

      setMessage('✅ Publication uploaded successfully!');
      setFile(null);
      setThumbnailFile(null);
      setFormData({
        id: '',
        titleEn: '',
        titleAr: '',
        titleCkb: '',
        titleKu: '',
        descriptionEn: '',
        descriptionAr: '',
        descriptionCkb: '',
        descriptionKu: '',
        year: '',
        pages: '',
      });
      
      // Reset file inputs
      const fileInput = document.getElementById('pdf-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      const thumbnailInput = document.getElementById('thumbnail-upload') as HTMLInputElement;
      if (thumbnailInput) thumbnailInput.value = '';
      
    } catch (error) {
      console.error('Upload error:', error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : 'Upload failed'}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Logout Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
        
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl mb-8 text-neutral-900 dark:text-white">
            Upload New Publication
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Publication ID */}
            <div>
              <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                Publication ID * (unique identifier, e.g., "book-1")
              </label>
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                required
              />
            </div>

            {/* English Title */}
            <div>
              <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                Title (English) *
              </label>
              <input
                type="text"
                name="titleEn"
                value={formData.titleEn}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                required
              />
            </div>

            {/* Other Language Titles */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Arabic)
                </label>
                <input
                  type="text"
                  name="titleAr"
                  value={formData.titleAr}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Sorani)
                </label>
                <input
                  type="text"
                  name="titleCkb"
                  value={formData.titleCkb}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Title (Kurmanji)
                </label>
                <input
                  type="text"
                  name="titleKu"
                  value={formData.titleKu}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* English Description */}
            <div>
              <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                Description (English)
              </label>
              <textarea
                name="descriptionEn"
                value={formData.descriptionEn}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
              />
            </div>

            {/* Other Language Descriptions */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Arabic)
                </label>
                <textarea
                  name="descriptionAr"
                  value={formData.descriptionAr}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Sorani)
                </label>
                <textarea
                  name="descriptionCkb"
                  value={formData.descriptionCkb}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Description (Kurmanji)
                </label>
                <textarea
                  name="descriptionKu"
                  value={formData.descriptionKu}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Year and Pages */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Publication Year *
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  min="1900"
                  max="2100"
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                  Number of Pages
                </label>
                <input
                  type="number"
                  name="pages"
                  value={formData.pages}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* PDF Upload */}
            <div>
              <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                PDF File *
              </label>
              <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg p-8 text-center">
                <input
                  id="pdf-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="pdf-upload"
                  className="cursor-pointer inline-flex flex-col items-center"
                >
                  <Upload className="w-12 h-12 text-neutral-400 mb-3" />
                  <span className="text-neutral-600 dark:text-neutral-400">
                    Click to upload PDF file
                  </span>
                </label>
                {file && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                    <span>✓ {file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">
                Thumbnail File
              </label>
              <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg p-8 text-center">
                <input
                  id="thumbnail-upload"
                  type="file"
                  accept=".jpg, .jpeg, .png"
                  onChange={handleThumbnailFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="thumbnail-upload"
                  className="cursor-pointer inline-flex flex-col items-center"
                >
                  <Upload className="w-12 h-12 text-neutral-400 mb-3" />
                  <span className="text-neutral-600 dark:text-neutral-400">
                    Click to upload thumbnail file
                  </span>
                </label>
                {thumbnailFile && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                    <span>✓ {thumbnailFile.name}</span>
                    <button
                      type="button"
                      onClick={() => setThumbnailFile(null)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Message */}
            {message && (
              <div className={`p-4 rounded-lg ${
                message.includes('✅') 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                  : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
              }`}>
                {message}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={uploading}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-neutral-400 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {uploading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  <span>Upload Publication</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}