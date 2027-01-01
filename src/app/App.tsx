import { RouterProvider, createBrowserRouter, Outlet, useParams, Navigate, Link } from 'react-router';
import { useEffect } from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ActivitiesPage } from './components/ActivitiesPage';
import { BooksPage } from './components/BooksPage';
import { BiographyPage } from './components/BiographyPage';
import { ActivityDetail } from './components/ActivityDetail';
import { AdminUpload } from './components/AdminUpload';
import { AdminEditThumbnails } from './components/AdminEditThumbnails';
import { AdminActivities } from './components/AdminActivities';
import { AdminManageActivities } from './components/AdminManageActivities';
import { AdminEditActivity } from './components/AdminEditActivity';
import { AdminLogin } from './components/AdminLogin';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollToTopOnMount } from './components/ScrollToTopOnMount';
import { projectId } from './utils/supabase/info';

// Media redirect component - redirects /media/* to server endpoint
function MediaRedirect() {
  const { id, filename } = useParams();
  
  // Redirect to server endpoint
  if (typeof window !== 'undefined') {
    window.location.href = `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/media/${id}/${filename}`;
  }
  
  return null;
}

function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="bg-white py-32 sm:py-40">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="font-display text-8xl font-semibold text-gold-500" dir="ltr">404</div>
        <div className="mx-auto my-8 w-32 gold-rule text-[7px]">◆</div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">{t('pageNotFound')}</h1>
        <p className="mt-4 text-ink-soft">{t('pageNotFoundText')}</p>
        <Link to="/" className="mt-10 inline-flex items-center gap-3 bg-navy-900 hover:bg-navy-800 text-white px-7 py-4 eyebrow transition-colors">
          {t('goHome')}
        </Link>
      </div>
    </div>
  );
}

// Root layout component that wraps all routes
function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RootLayoutInner />
      </LanguageProvider>
    </ThemeProvider>
  );
}

// Inner component that has access to LanguageContext
function RootLayoutInner() {
  const { isRTL, language } = useLanguage();

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} lang={language} className={`site-root min-h-screen flex flex-col ${isRTL ? 'lang-rtl' : 'lang-ltr'}`}>
      <Header />
      <main className="flex-1">
        <ScrollToTopOnMount />
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "activities",
        element: <ActivitiesPage />,
      },
      {
        path: "messages",
        element: <ActivitiesPage />,
      },
      {
        path: "condolences",
        element: <ActivitiesPage />,
      },
      {
        path: "books",
        element: <BooksPage />,
      },
      {
        path: "biography",
        element: <BiographyPage />,
      },
      {
        path: "activity/:id",
        element: <ActivityDetail />,
      },
      {
        path: "dore/upload",
        element: <ProtectedRoute><AdminUpload /></ProtectedRoute>,
      },
      {
        path: "dore/edit-thumbnails",
        element: <ProtectedRoute><AdminEditThumbnails /></ProtectedRoute>,
      },
      {
        path: "dore/activities",
        element: <ProtectedRoute><AdminActivities /></ProtectedRoute>,
      },
      {
        path: "dore/manage-activities",
        element: <ProtectedRoute><AdminManageActivities /></ProtectedRoute>,
      },
      {
        path: "dore/manage/activities",
        element: <Navigate to="/dore/manage-activities" replace />,
      },
      {
        path: "dore/edit-activity/:id",
        element: <ProtectedRoute><AdminEditActivity /></ProtectedRoute>,
      },
      {
        path: "dore/activites",
        element: <Navigate to="/dore/activities" replace />,
      },
      {
        path: "media/:id/:filename",
        element: <MediaRedirect />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/dore/login",
    element: <AdminLogin />,
  },
  {
    path: "/dore",
    element: <Navigate to="/dore/login" replace />,
  },
]);

export default function App() {
  useEffect(() => {
    // Remove existing favicons
    const existingFavicons = document.querySelectorAll("link[rel*='icon']");
    existingFavicons.forEach(icon => icon.remove());

    // Add multiple favicon formats for better compatibility
    const formats = [
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'shortcut icon', href: '/favicon.ico' },
      { rel: 'apple-touch-icon', href: '/bargaiBarzani.jpg' },
    ];

    formats.forEach(format => {
      const link = document.createElement('link');
      link.rel = format.rel;
      if (format.type) link.type = format.type;
      link.href = format.href;
      document.head.appendChild(link);
    });

    // Set page title
    document.title = 'President Masoud Barzani';
  }, []);

  return <RouterProvider router={router} />;
}
