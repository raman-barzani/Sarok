import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Book {
  key: string;
  title: string;
  description: string;
  thumbnail: string;
  pdfUrl: string;
  publishDate: string;
}

export function AdminEditThumbnails() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/publications`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateThumbnail = async (key: string, newThumbnailUrl: string) => {
    if (!newThumbnailUrl.trim()) {
      setMessage('❌ Please enter a valid URL');
      return;
    }

    setUpdating(key);
    setMessage('');

    try {
      const token = sessionStorage.getItem('adminToken');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/update-thumbnail`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
            'X-Admin-Token': token || '',
          },
          body: JSON.stringify({
            key,
            thumbnailUrl: newThumbnailUrl,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update thumbnail');
      }

      setMessage('✅ Thumbnail updated successfully!');
      fetchBooks(); // Refresh the list
    } catch (error) {
      console.error('Error updating thumbnail:', error);
      setMessage('❌ Error updating thumbnail');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading books...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <h1 className="text-4xl font-bold text-white mb-2">Edit Book Thumbnails</h1>
          <p className="text-blue-200 mb-8">Update thumbnail images for your publications</p>

          {message && (
            <div className={`mb-6 p-4 rounded-lg ${message.includes('✅') ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'}`}>
              {message}
            </div>
          )}

          <div className="space-y-6">
            {books.map((book, index) => {
              const bookNumber = book.key.replace('publication:', '');
              return (
                <BookThumbnailEditor
                  key={book.key}
                  book={book}
                  bookNumber={bookNumber}
                  updating={updating === book.key}
                  onUpdate={updateThumbnail}
                />
              );
            })}

            {books.length === 0 && (
              <p className="text-white text-center py-8">No books found. Upload some books first!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface BookThumbnailEditorProps {
  book: Book;
  bookNumber: string;
  updating: boolean;
  onUpdate: (key: string, url: string) => void;
}

function BookThumbnailEditor({ book, bookNumber, updating, onUpdate }: BookThumbnailEditorProps) {
  const [newUrl, setNewUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(book.key, newUrl);
    setNewUrl('');
  };

  return (
    <div className="bg-white/5 rounded-xl p-6 border border-white/10">
      <div className="flex gap-6">
        {/* Current Thumbnail */}
        <div className="flex-shrink-0">
          <p className="text-white text-sm mb-2 font-semibold">Current Thumbnail:</p>
          <img
            src={book.thumbnail}
            alt={book.title}
            className="w-32 h-40 object-cover rounded-lg border-2 border-white/20"
          />
        </div>

        {/* Book Info and Update Form */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">
            Book {bookNumber}
          </h3>
          <p className="text-blue-200 mb-4">{book.title}</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-white text-sm mb-2">
                New Thumbnail URL:
              </label>
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={updating}
              />
            </div>

            <button
              type="submit"
              disabled={updating || !newUrl.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
            >
              {updating ? 'Updating...' : 'Update Thumbnail'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
