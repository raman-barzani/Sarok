import { useLanguage } from './LanguageContext';
import { BookOpen, Download } from 'lucide-react';

const booksData = [
  {
    id: 1,
    titleEn: 'The Kurdish Struggle: A Political History',
    titleAr: 'النضال الكردي: تاريخ سياسي',
    titleCkb: 'خەباتی کوردی: مێژوویەکی سیاسی',
    titleKu: 'Têkoşîna Kurdî: Dîrokeke Siyasî',
    descriptionEn: 'A comprehensive account of the Kurdish political movement and the path to autonomy.',
    descriptionAr: 'سرد شامل للحركة السياسية الكردية والطريق نحو الحكم الذاتي.',
    descriptionCkb: 'گێڕانەوەیەکی تەواوی جوڵانەوە سیاسییەکانی کوردی و ڕێگای بەرەو خۆبەڕێوەبەری.',
    descriptionKu: 'Vegotin û lêkolîneke berfireh li ser tevgera siyasî ya Kurdî û rêya berbi xweseriyê.',
    year: 2015,
    pages: 450,
    pdfLink: '#',
  },
  {
    id: 2,
    titleEn: 'Leadership and Nation Building',
    titleAr: 'القيادة وبناء الأمة',
    titleCkb: 'ڕێبەری و بنیاتنانی نەتەوە',
    titleKu: 'Rêberî û Avakirina Neteweyê',
    descriptionEn: 'Insights on leadership principles and the foundations of building a prosperous nation.',
    descriptionAr: 'رؤى حول مبادئ القيادة وأسس بناء أمة مزدهرة.',
    descriptionCkb: 'بینین و تێڕوانین لەسەر بنەما ڕێبەرییەکان و بناغەکانی بنیاتنانی نەتەوەیەکی گەشاو.',
    descriptionKu: 'Dîtin û têgihiştinên li ser bingehên rêberiyê û bingeha avakirina neteweke pêş de çûyî.',
    year: 2018,
    pages: 320,
    pdfLink: '#',
  },
  {
    id: 3,
    titleEn: 'Memoirs of Freedom',
    titleAr: 'مذكرات الحرية',
    titleCkb: 'یادەوەرییەکانی ئازادی',
    titleKu: 'Bîranînên Azadiyê',
    descriptionEn: 'Personal reflections on the journey toward freedom and democracy in Kurdistan.',
    descriptionAr: 'تأملات شخصية حول رحلة الحرية والديمقراطية في كردستان.',
    descriptionCkb: 'بیرکردنەوە تایبەتییەکان لەسەر گەشتی بەرەو ئازادی و دیموکراسی لە کوردستان.',
    descriptionKu: 'Ramanên takekesî li ser rêwîtiya berbi azadî û dêmokrasiyê li Kurdistanê.',
    year: 2020,
    pages: 380,
    pdfLink: '#',
  },
  {
    id: 4,
    titleEn: 'Cultural Renaissance in Kurdistan',
    titleAr: 'النهضة الثقافية في كردستان',
    titleCkb: 'سەرهەڵدانی کلتووری لە کوردستان',
    titleKu: 'Zayîna Çandî li Kurdistanê',
    descriptionEn: 'Exploring the rich cultural heritage and modern renaissance of Kurdish society.',
    descriptionAr: 'استكشاف التراث الثقافي الغني والنهضة الحديثة للمجتمع الكردي.',
    descriptionCkb: 'گەڕان بە میراتی کلتووری دەوڵەمەند و سەرهەڵدانی نوێی کۆمەڵگای کوردی.',
    descriptionKu: 'Lêgerîna mîrata çandî ya dewlemend û zayîna nûjen a civaka Kurdî.',
    year: 2021,
    pages: 290,
    pdfLink: '#',
  },
  {
    id: 5,
    titleEn: 'Peace and Reconciliation',
    titleAr: 'السلام والمصالحة',
    titleCkb: 'ئاشتی و گونجان',
    titleKu: 'Aştî û Lihevhatinê',
    descriptionEn: 'A roadmap for achieving lasting peace and reconciliation in the region.',
    descriptionAr: 'خارطة طريق لتحقيق السلام والمصالحة الدائمة في المنطقة.',
    descriptionCkb: 'نەخشەی ڕێگا بۆ بەدەستهێنانی ئاشتی و گونجانی هەمیشەیی لە هەرێمدا.',
    descriptionKu: 'Nexşeyek ji bo destxistina aştî û lihevhatina domdar li herêmê.',
    year: 2022,
    pages: 340,
    pdfLink: '#',
  },
  {
    id: 6,
    titleEn: 'Vision for the Future',
    titleAr: 'رؤية للمستقبل',
    titleCkb: 'بینینێک بۆ داهاتوو',
    titleKu: 'Dîtinek ji bo Pêşerojê',
    descriptionEn: 'Strategic perspectives on development, governance, and prosperity for future generations.',
    descriptionAr: 'منظورات استراتيجية حول التنمية والحكم والرخاء للأجيال القادمة.',
    descriptionCkb: 'دیدگا ستراتیژییەکان لەسەر گەشەپێدان و حوکمڕانی و خۆشگوزەرانی بۆ نەوەکانی داهاتوو.',
    descriptionKu: 'Dîtinên stratejîk li ser pêşveçûn, birêvebirin û xweşbextiya ji bo nifşên pêşerojê.',
    year: 2023,
    pages: 410,
    pdfLink: '#',
  },
];

export function BooksSection() {
  const { language, t } = useLanguage();

  const getBookTitle = (book: typeof booksData[0]) => {
    switch (language) {
      case 'ar': return book.titleAr;
      case 'ckb': return book.titleCkb;
      case 'ku': return book.titleKu;
      default: return book.titleEn;
    }
  };

  const getBookDescription = (book: typeof booksData[0]) => {
    switch (language) {
      case 'ar': return book.descriptionAr;
      case 'ckb': return book.descriptionCkb;
      case 'ku': return book.descriptionKu;
      default: return book.descriptionEn;
    }
  };

  return (
    <section id="books" className="py-16 sm:py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-neutral-900 mb-4" style={{ fontFamily: 'serif' }}>
            {t('presidentialBooks')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mb-4"></div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            A collection of writings and publications by President Barzani
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {booksData.map((book) => (
            <div
              key={book.id}
              className="bg-white border border-neutral-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-400 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-neutral-900 mb-2">
                    {getBookTitle(book)}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-neutral-500">
                    <span>{book.year}</span>
                    <span>•</span>
                    <span>{book.pages} pages</span>
                  </div>
                </div>
              </div>
              
              <p className="text-neutral-600 mb-6 line-clamp-3">
                {getBookDescription(book)}
              </p>
              
              <a
                href={book.pdfLink}
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t('download')}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
