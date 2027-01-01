import { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const photoAlbums = [
  {
    id: 1,
    titleEn: 'International Diplomatic Meetings 2024',
    titleAr: 'الاجتماعات الدبلوماسية الدولية 2024',
    titleCkb: 'دیدارە دیپلۆماسییە نێودەوڵەتییەکانی 2024',
    titleKu: 'Civînên Dîplomatîk yên Navneteweyî 2024',
    date: '2024-12-15',
    photos: [
      'https://images.unsplash.com/photo-1758138258458-64ee0fbdef4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwbWVldGluZ3xlbnwxfHx8fDE3NjY5NjI1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1752159684779-0639174cdfac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwaGFuZHNoYWtlfGVufDF8fHx8MTc2NzAzNzQzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1625685312782-3c2dbc537199?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBjb25mZXJlbmNlJTIwaGFsbHxlbnwxfHx8fDE3NjY5NjMxNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758895754501-b0797a15bdf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzY3MDM3NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 2,
    titleEn: 'Regional Conferences and Summits',
    titleAr: 'المؤتمرات والقمم الإقليمية',
    titleCkb: 'کۆنفرانس و کۆنگرەی هەرێمی',
    titleKu: 'Konferans û Civînên Herêmî',
    date: '2024-11-20',
    photos: [
      'https://images.unsplash.com/photo-1573181759662-1c146525b21f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY2OTQ1Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1675716823435-054de29a2402?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFkZXJzaGlwJTIwc3BlY2lmaWNhdGlvbnxlbnwxfHx8fDE3NjY5NjMxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1686354714968-75118408f62f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2lhbCUyMGNlcmVtb255fGVufDF8fHx8MTc2NzAzNzQzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 3,
    titleEn: 'Cultural and Heritage Events',
    titleAr: 'الفعاليات الثقافية والتراثية',
    titleCkb: 'بۆنە کلتووری و میراتییەکان',
    titleKu: 'Bûyerên Çandî û Mîratî',
    date: '2024-10-10',
    photos: [
      'https://images.unsplash.com/photo-1721080987807-308278c72665?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrdXJkaXN0YW4lMjBtb3VudGFpbnN8ZW58MXx8fHwxNzY2OTYzMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1761933803074-be4de34e071e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3JtYWwlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjY5NjMxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758138258458-64ee0fbdef4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwbWVldGluZ3xlbnwxfHx8fDE3NjY5NjI1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 4,
    titleEn: 'Official State Ceremonies',
    titleAr: 'الاحتفالات الرسمية للدولة',
    titleCkb: 'ئاهەنگە فەرمییەکانی دەوڵەت',
    titleKu: 'Merasîmên Fermî yên Dewletê',
    date: '2024-09-05',
    photos: [
      'https://images.unsplash.com/photo-1625685312782-3c2dbc537199?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBjb25mZXJlbmNlJTIwaGFsbHxlbnwxfHx8fDE3NjY5NjMxNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1752159684779-0639174cdfac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwaGFuZHNoYWtlfGVufDF8fHx8MTc2NzAzNzQzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1675716823435-054de29a2402?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFkZXJzaGlwJTIwc3BlY2lmaWNhdGlvbnxlbnwxfHx8fDE3NjY5NjMxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758895754501-b0797a15bdf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzY3MDM3NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];

export function PhotoAlbumPage() {
  const { language, t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<{ albumId: number; photoIndex: number } | null>(null);

  const getAlbumTitle = (album: typeof photoAlbums[0]) => {
    switch (language) {
      case 'ar': return album.titleAr;
      case 'ckb': return album.titleCkb;
      case 'ku': return album.titleKu;
      default: return album.titleEn;
    }
  };

  const handlePrevPhoto = () => {
    if (!selectedPhoto) return;
    const album = photoAlbums.find(a => a.id === selectedPhoto.albumId);
    if (!album) return;
    
    const newIndex = selectedPhoto.photoIndex === 0 
      ? album.photos.length - 1 
      : selectedPhoto.photoIndex - 1;
    setSelectedPhoto({ ...selectedPhoto, photoIndex: newIndex });
  };

  const handleNextPhoto = () => {
    if (!selectedPhoto) return;
    const album = photoAlbums.find(a => a.id === selectedPhoto.albumId);
    if (!album) return;
    
    const newIndex = selectedPhoto.photoIndex === album.photos.length - 1 
      ? 0 
      : selectedPhoto.photoIndex + 1;
    setSelectedPhoto({ ...selectedPhoto, photoIndex: newIndex });
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-amber-900 text-white py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'serif' }}>
            Photo Gallery
          </h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            A visual journey through important events and moments
          </p>
        </div>
      </motion.div>

      {/* Photo Albums */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-16">
          {photoAlbums.map((album, albumIndex) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: albumIndex * 0.1 }}
            >
              {/* Album Header */}
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl text-neutral-900 dark:text-white mb-2" style={{ fontFamily: 'serif' }}>
                  {getAlbumTitle(album)}
                </h2>
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(album.date).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}</span>
                </div>
              </div>

              {/* Photo Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {album.photos.map((photo, photoIndex) => (
                  <motion.button
                    key={photoIndex}
                    onClick={() => setSelectedPhoto({ albumId: album.id, photoIndex })}
                    className="aspect-square rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-700 group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <img
                      src={photo}
                      alt={`${getAlbumTitle(album)} - Photo ${photoIndex + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (() => {
          const album = photoAlbums.find(a => a.id === selectedPhoto.albumId);
          if (!album) return null;
          const photo = album.photos[selectedPhoto.photoIndex];

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Photo Info */}
              <div className="absolute top-4 left-4 text-white z-10">
                <h3 className="text-xl mb-1">{getAlbumTitle(album)}</h3>
                <p className="text-sm text-neutral-300">
                  {selectedPhoto.photoIndex + 1} / {album.photos.length}
                </p>
              </div>

              {/* Previous Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevPhoto();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Photo */}
              <motion.img
                key={`${selectedPhoto.albumId}-${selectedPhoto.photoIndex}`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={photo}
                alt={getAlbumTitle(album)}
                className="max-w-full max-h-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPhoto();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}