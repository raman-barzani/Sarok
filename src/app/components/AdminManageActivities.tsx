import { useState, useEffect } from 'react';
import { Edit, Trash2, LogOut, Eye } from 'lucide-react';
import { useNavigate, Link } from 'react-router';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useLanguage } from './LanguageContext';
import { pick } from '../lib/content';

export function AdminManageActivities() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminAuthTime');
    sessionStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminToken');
    navigate('/dore/login');
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/activities`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setActivities(data.activities || []);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
      setMessage('Error loading activities');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this activity? This action cannot be undone.')) {
      return;
    }

    try {
      const token = sessionStorage.getItem('adminToken');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/activities/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'X-Admin-Token': token || '',
          },
        }
      );

      if (response.ok) {
        setMessage('Activity deleted successfully');
        fetchActivities(); // Refresh list
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Error deleting activity');
      }
    } catch (error) {
      console.error('Error deleting activity:', error);
      setMessage('Error deleting activity');
    }
  };

  // News can exist in one language only, so fall back to whichever is filled in
  const anyLanguage = (activity: any, field: 'title' | 'description') =>
    pick(activity, field, language) || pick(activity, field, 'en') || pick(activity, field, 'ckb') ||
    pick(activity, field, 'ku') || pick(activity, field, 'ar');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white" style={{ fontFamily: 'serif' }}>
            Manage Activities
          </h1>
          <div className="flex gap-3">
            <Link
              to="/dore/activities"
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
            >
              Add New Activity
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('Error') 
              ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700' 
              : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-300 dark:border-green-700'
          }`}>
            {message}
          </div>
        )}

        {/* Activities List */}
        {activities.length === 0 ? (
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-12 text-center">
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              No activities yet. Create your first one!
            </p>
            <Link
              to="/dore/activities"
              className="inline-block px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
            >
              Add New Activity
            </Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100 dark:bg-neutral-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                      Image
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                      Title
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                      Author
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-neutral-900 dark:text-white">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
                  {activities.map((activity) => (
                    <tr key={activity.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <img
                          src={activity.imageUrl || activity.image}
                          alt={anyLanguage(activity, 'title')}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-neutral-900 dark:text-white">
                          {anyLanguage(activity, 'title')}
                        </div>
                        <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-1">
                          {anyLanguage(activity, 'description')}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300">
                          {activity.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                          {formatDate(activity.date || activity.createdAt)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-neutral-900 dark:text-white font-medium">
                          {activity.createdBy || 'Unknown'}
                        </div>
                        {activity.updatedBy && activity.updatedAt && (
                          <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                            Edited by {activity.updatedBy}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/activity/${activity.id}`}
                            className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-600 rounded-lg transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                          </Link>
                          <Link
                            to={`/dore/edit-activity/${activity.id}`}
                            className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-600 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </Link>
                          <button
                            onClick={() => handleDelete(activity.id)}
                            className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-600 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}