import { useLanguage } from "./LanguageContext";
import { Download } from "lucide-react";
import { PageHeader, Loader, seal } from "./site/shared";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import {
  projectId,
  publicAnonKey,
} from "../utils/supabase/info";

interface Publication {
  id: string;
  titleEn: string;
  titleAr: string;
  titleCkb: string;
  titleKu: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionCkb: string;
  descriptionKu: string;
  year: number;
  pages: number;
  pdfPath?: string;
  pdfUrl?: string;
  thumbnail?: string;
}

// Helper function to get download URL
const getDownloadUrl = (book: Publication) => {
  if (book.pdfUrl) {
    // Convert relative URL to absolute server URL
    if (book.pdfUrl.startsWith("/media/")) {
      const path = book.pdfUrl.replace("/media/", "");
      return `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/media/${path}`;
    }
    return book.pdfUrl;
  }
  return "#";
};

export function BooksPage() {
  const { language, t } = useLanguage();
  const [publications, setPublications] = useState<
    Publication[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/publications`,
          {
            headers: {
              Authorization: `Bearer ${publicAnonKey}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch publications");
        }

        const data = await response.json();

        if (!Array.isArray(data)) throw new Error("Unexpected publications response");
        setPublications(data);
      } catch (err) {
        console.error("Error fetching publications:", err);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPublications();
  }, []);

  const handleDownload = async (book: Publication) => {
    try {
      if (!book.pdfUrl) return;

      // Convert relative URL to absolute server URL
      let url = book.pdfUrl;
      if (url.startsWith("/media/")) {
        const path = url.replace("/media/", "");
        url = `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/media/${path}`;
      }

      // Fetch with authorization header
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to download file");
      }

      // Create blob and download
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = url.split("/").pop() || "download.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Download error:", err);
      console.warn("Download unavailable");
    }
  };

  const getBookTitle = (
    book: Publication,
  ) => {
    switch (language) {
      case "ar":
        return book.titleAr;
      case "ckb":
        return book.titleCkb;
      case "ku":
        return book.titleKu;
      default:
        return book.titleEn;
    }
  };

  const getBookDescription = (
    book: Publication,
  ) => {
    switch (language) {
      case "ar":
        return book.descriptionAr;
      case "ckb":
        return book.descriptionCkb;
      case "ku":
        return book.descriptionKu;
      default:
        return book.descriptionEn;
    }
  };

  if (loading) {
    return (
      <div className="bg-white min-h-screen">
        <PageHeader eyebrow={t("officialWebsiteShort")} title={t("books")} subtitle={t("booksSubtitle")} />
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <PageHeader eyebrow={t("officialWebsiteShort")} title={t("books")} subtitle={t("booksSubtitle")} />

      <div className="bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          {publications.length === 0 && (
            <p className="py-24 text-center font-display text-2xl text-navy-900">
              {t(failed ? "contentUnavailable" : "noBooksYet")}
            </p>
          )}
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {publications.map((book, index) => {
              const hasFile = Boolean(book.pdfUrl);
              return (
                <motion.article
                  key={book.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                  className="group flex flex-col"
                >
                  {/* Cover */}
                  <div className="relative aspect-[4/5] bg-white border border-stone-200 grid place-items-center p-8 sm:p-10 overflow-hidden">
                    {book.thumbnail ? (
                      <img
                        src={book.thumbnail}
                        alt={getBookTitle(book)}
                        className="max-h-full max-w-full object-contain shadow-[0_25px_40px_-18px_rgba(10,31,60,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5"
                      />
                    ) : (
                      <div className="relative w-[62%] aspect-[2/3] overflow-hidden bg-navy-900 text-white shadow-[0_25px_40px_-18px_rgba(10,31,60,0.6)] transition-transform duration-500 group-hover:-translate-y-1.5 flex flex-col items-center justify-between p-5 text-center">
                        <div className="absolute inset-2.5 border border-gold-500/50 pointer-events-none" />
                        <div className="absolute inset-y-0 start-0 w-2.5 bg-gradient-to-r from-black/30 to-transparent" />
                        <img src={seal} alt="" className="relative mt-3 h-10 w-10 rounded-full opacity-90" />
                        <div className="relative font-display text-base sm:text-lg font-semibold leading-snug px-1">{getBookTitle(book)}</div>
                        <div className="relative eyebrow !text-[10px] text-gold-400 mb-2">{t("heroTitle")}</div>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="pt-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-[13px] text-ink-soft mb-3">
                      <span className="eyebrow text-gold-600">{book.year}</span>
                      {book.pages && (
                        <>
                          <span className="h-3 w-px bg-stone-200" />
                          <span>
                            {book.pages} {t("pages")}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-semibold leading-snug text-navy-900">{getBookTitle(book)}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-soft line-clamp-3 flex-1">{getBookDescription(book)}</p>
                    <a
                      href={book.pdfUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={!hasFile}
                      className={`mt-6 inline-flex w-fit items-center gap-2.5 border px-5 py-3 eyebrow transition-colors ${
                        hasFile
                          ? "border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
                          : "border-stone-200 text-ink-soft/60 pointer-events-none"
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleDownload(book);
                      }}
                    >
                      <Download className="w-4 h-4" />
                      {t("download")}
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
