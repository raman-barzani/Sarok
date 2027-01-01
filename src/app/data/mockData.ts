export interface Activity {
  id: string;
  title: {
    en: string;
    ar: string;
    ckb: string;
    kmr: string;
  };
  excerpt: {
    en: string;
    ar: string;
    ckb: string;
    kmr: string;
  };
  content: {
    en: string;
    ar: string;
    ckb: string;
    kmr: string;
  };
  image: string;
  date: string;
  category: string;
}

export interface Book {
  id: string;
  title: {
    en: string;
    ar: string;
    ckb: string;
    kmr: string;
  };
  description: {
    en: string;
    ar: string;
    ckb: string;
    kmr: string;
  };
  cover: string;
  pdfUrl: string;
  year: number;
}

export const activities: Activity[] = [
  {
    id: '1',
    title: {
      en: 'President Barzani Receives International Delegation',
      ar: 'الرئيس بارزاني يستقبل وفداً دولياً',
      ckb: 'سەرۆک بارزانی پێشوازی لە هەیئەتێکی نێودەوڵەتی دەکات',
      kmr: 'Serok Barzanî Heyeta Navneteweyî Pêşwazî Dike',
    },
    excerpt: {
      en: 'The Presidential Office received an international delegation to discuss regional security and cooperation.',
      ar: 'استقبل المكتب الرئاسي وفداً دولياً لمناقشة الأمن الإقليمي والتعاون.',
      ckb: 'نووسینگەی سەرۆکایەتی پێش��ازی لە هەیئەتێکی نێودەوڵەتی کرد بۆ گفتوگۆ لەسەر ئاسایشی هەرێمی و هاوکاری.',
      kmr: 'Serok Barzanî Heyeta Navneteweyî re civiya ji bo nîqaşkirina ewlehiya herêmî û hevkariyê.',
    },
    content: {
      en: `President Masoud Barzani received an international delegation at his office today to discuss matters of regional importance. The meeting focused on strengthening bilateral relations and exploring new avenues for cooperation in various sectors including economy, security, and cultural exchange.

During the comprehensive discussions, President Barzani emphasized the Kurdistan Region's commitment to stability and peace in the broader Middle East. He highlighted the region's role as a model of coexistence and pluralism.

The delegation expressed their admiration for the progress achieved in the Kurdistan Region and pledged continued support for its democratic institutions and development initiatives. Both sides agreed to maintain regular dialogue and work towards implementing concrete cooperation projects.

President Barzani also briefed the delegation on the current political situation in Iraq and the Kurdistan Region, stressing the importance of constitutional rights and the resolution of outstanding issues through dialogue and mutual understanding.`,
      ar: `استقبل الرئيس مسعود بارزاني وفداً دولياً في مكتبه اليوم لمناقشة مسائل ذات أهمية إقليمية. ركز الاجتماع على تعزيز العلاقات الثنائية واستكشاف سبل جديدة للتعاون في مختلف القطاعات بما في ذلك الاقتصاد والأمن والتبادل الثقافي.

خلال المناقشات الشاملة، أكد الرئيس بارزاني التزام إقليم كردستان بالاستقرار والسلام في الشرق الأوسط الأوسع. وسلط الضوء على دور المنطقة كنموذج للتعايش والتعددية.

أعرب الوفد عن إعجابه بالتقدم المحرز في إقليم كردستان وتعهد بمواصلة دعم مؤسساته الديمقراطية ومبادرات التنمية. واتفق الجانبان على الحفاظ على حوار منتظم والعمل على تنفيذ مشاريع تعاون ملموسة.

كما أطلع الوفد على الوضع السياسي الحالي في العراق وإقليم كردستان، مشدداً على أهمية الحقوق الدستورية وحل القضايا المعلقة من خلال الحوار والتفاهم المتبادل.`,
      ckb: `نووسینگەی سەرۆکایەتی ئەمڕۆ لە نووسینگەکەی پێشوازی لە هەیئەتێکی نێودەوڵەتی کرد بۆ گفتوگۆ لەسەر بابەتە گرنگەکانی هەرێمی. کۆبوونەوەکە گرنگی دا بە بەهێزکردنی پەیوەندییە دووالیەکان و دۆزینەوەی ڕێگای نوێ بۆ هاوکاری لە بوارە جیاوازەکاندا لەوانە ئابووری، ئاسایش و ئاڵوگۆڕی کلتووری.

لە کاتی گفتوگۆ گشتگیرەکاندا، نووسینگەی سەرۆکایەتی جەختی کردەوە لەسەر پابەندبوونی هەرێمی کوردستان بە سەقامگیری و ئاشتی لە خۆرهەڵاتی ناوەڕاستی فراوانتر. ئاماژەی بە ڕۆڵی هەرێم کرد وەک نموونەیەک بۆ هاوژیانی و فرەیی.

هەیئەتەکە سەرسامی خۆیان دەربڕی بەرامبەر بەو پێشکەوتنەی لە هەرێمی کوردستاندا بەدەستهاتووە و بەڵێنی پشتگیری بەردەوامیان دا بۆ دامەزراوە دیموکراتییەکانی و دەستپێشخەرییەکانی گەشەپێدان. هەردوو لا ڕێککەوتن لەسەر مەودا دانانی دیالۆگی بەردەوام و کارکردن بەرەو جێبەجێکردنی پڕۆژەی هاوکاری کۆنکرێت.

نووسینگەی سەرۆکایەتی هەروەها هەیئەتەکەی ئاگادار کردەوە لە دۆخی سیاسی ئێستای عێراق و هەرێمی کوردستان، جەختی کردەوە لەسەر گرنگی مافە دەستوورییەکان و چارەسەرکردنی کێشە ماوەکان لە ڕێگەی دیالۆگ و تێگەیشتنی قسەی یەکتری.`,
      kmr: `Nivîsgeha Serokayetiyê îro li nivîsgeha xwe heyeta navneteweyî pêşwazî kir ji bo nîqaşkirina mijarên girîngiya herêmî. Civîn girîng da pêkhatina peywendiyên dualiyan û vegerandina rêyên nû ji bo hevkariyê di warên cihê de di nav de aborî, ewlehî û guherîna çandî.

Di dema nîqaşên berfireh de, Nivîsgeha Serokayetiyê balkêş kir li ser pabendbûna Herêma Kurdistanê ji bo aramî û aştiyê li Rojhilata Navîn a berfirehtir. Ew bal kişand li ser rola herêmê wekî mînakek a hevjîyanê û pirrengî.

Heyet hêjayîbûna xwe diyar kir berbi pêşketina di Herêma Kurdistanê de pêk hatî û soz dan piştgirîya berdewam ji bo saziyên wê yên demokratîk û destpêşxeriyên pêşkevetinê. Her du aliyan lihev kirin ku diyalogek birêkûpêk bidomînin û kar bikin li ser bicihkirina projeyên hevkariya konkret.

Nivîsgeha Serokayetiyê herî heyetê agahdar kir ji rewşa siyasî ya niha ya Iraq û Herêma Kurdistanê, balkêş kir li ser girîngiya mafên destûrî û çareserkirina pirsgirêkên mayî bi rêya diyalogê û têgihiştina hevdu.`,
    },
    image: 'https://images.unsplash.com/photo-1758138258458-64ee0fbdef4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwbWVldGluZ3xlbnwxfHx8fDE3NjY5NjI1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2025-12-20',
    category: 'Diplomacy',
  },
  {
    id: '2',
    title: {
      en: 'President Addresses Regional Security Conference',
      ar: 'الرئيس يلقي كلمة في مؤتمر الأمن الإقليمي',
      ckb: 'سەرۆک وتار دەڵێت لە کۆنفرانسی ئاسایشی هەرێمی',
      kmr: 'Serok Axaftina Konferansa Ewlehiya Herêmî Dike',
    },
    excerpt: {
      en: 'In a keynote address, the vision for regional stability and cooperation was outlined.',
      ar: 'في خطاب رئيسي، تم تحديد الرؤية للاستقرار الإقليمي والتعاون.',
      ckb: 'لە وتارێکی سەرەکیدا، بینینێک بۆ سەقامگیری و هاوکاری هەرێمی خرایە ڕوو.',
      kmr: 'Di axaftinek sereke de, dîtinek ji bo aramiya herêmî û hevkariyê hat diyarkirin.',
    },
    content: {
      en: `A powerful keynote address was delivered at the Regional Security Conference, emphasizing the crucial importance of unity and cooperation among regional actors in addressing common challenges.

In the comprehensive speech, a vision for sustainable peace and prosperity in the Middle East was outlined, built on principles of mutual respect, dialogue, and adherence to international law. The Kurdistan Region remains committed to being a force for stability in an often volatile region.

The address covered key issues including counter-terrorism efforts, economic development, and the protection of minority rights. The Kurdistan Region's successful experience in maintaining security while fostering an inclusive society that respects diversity was highlighted.

There was also a call for increased international cooperation in addressing humanitarian challenges and supporting refugees displaced by conflicts. The need for long-term solutions that address root causes rather than merely treating symptoms was emphasized.

The speech was met with widespread acclaim from international attendees, who praised the statesmanship and commitment to peace.`,
      ar: `تم إلقاء خطاب رئيسي قوي في مؤتمر الأمن الإقليمي، مؤكداً على الأهمية الحاسمة للوحدة والتعاون بين الجهات الفاعلة الإقليمية في مواجهة التحديات المشتركة.

في الخطاب الشامل، تم تحديد رؤية للسلام والازدهار المستدامين في الشرق الأوسط، مبنية على مبادئ الاحترام المتبادل والحوار والالتزام بالقانون الدولي. يظل إقليم كردستان ملتزماً بأن يكون قوة من أجل الاستقرار في منطقة غالباً ما تكون متقلبة.

غطت الخطاب قضايا رئيسية بما في ذلك جهود مكافحة الإرهاب والتنمية الاقتصادية وحماية حقوق الأقليات. وسلط الضوء على تجربة إقليم كردستان الناجحة في الحفاظ على الأمن مع تعزيز مجتمع شامل يحترم التنوع.

دعا الخطاب أيضاً إلى زيادة التعاون الدولي في مواجهة التحديات الإنسانية ودعم اللاجئين النازحين بسبب الصراعات. وأكد على الحاجة إلى حلول طويلة الأمد تعالج الأسباب الجذرية بدلاً من مجرد معالجة الأعراض.

وقوبل الخطاب بإشادة واسعة من الحضور الدوليين، الذين أشادوا بحكمة الرئيسي والتزامه بالسلام.`,
      ckb: `تارێکی سەرەکی بەهێزی لە کۆنفرانسی ئاسایشی هەرێمی پێشکەش کرد، جەختی کردەوە لەسەر گرنگی بڕیارکەرانەی یەکێتی و هاوکاری لە نێوان لایەنە هەرێمییەکاندا لە ڕووبەڕووبوونەوەی تەحەدای هاوبەشدا.

لە وتارە فراوانەکەیدا، بینینێکی خستە ڕوو بۆ ئاشتی و خۆشگوزەرانی بەردەوام لە خۆرهەڵاتی ناوەڕاست، بنیاتنراو لەسەر بنەماکانی ڕێزگرتنی قسەی یەکتری، دیالۆگ، و پابەندبوون بە یاسای نێودەوڵەتی. جەختی کردەوە کە هەرێمی کوردستان بەردەوامە لە پابەندبوونی بە بوون بە هێزێک بۆ سەقامگیری لە هەرێمێکی زۆرجار ناجێگیردا.

تارەکە باس لە کێشە سەرەکییەکانی کرد لەوانە هەوڵەکانی دژە تیرۆریزم، گەشەپێدانی ئابووری، و پاراستنی مافەکانی کەمینە. ئاماژەی بە ئەزموونی سەرکەوتووی هەرێمی کوردستان کرد لە پاراستنی ئاسایش لە کاتێکدا کە کۆمەڵگەیەکی گشتگیر پەروەردە دەکات کە ڕێز لە جیاوازی دەگرێت.

تارەکە هەروەها بانگهێشتی کرد بۆ زیادکردنی هاوکاری نێودەوڵەتی لە ڕووبەڕووبوونەوەی تەحەدا مرۆییەکان و پشتگیریکردنی پەنابەرانی جێهێشتووی ناکۆکییەکان. جەختی کردەوە لەسەر پێویستی بە چارەسەری دوورخایەن کە بەرەوڕووی هۆکارە بنەڕەتییەکان دەبنوە نەک تەنها چارەسەری نیشانەکان.

تارەکە بە پەسەندکردنێکی بەرفراوان لەلایەن بەشداربووانی نێودەوڵەتییەوە پێشوازی لێکرا، کە ستایشی وڵاتپەروەری سەرۆک بارزانی و پابەندبوونی بە ئاشتییان کرد.`,
      kmr: `Axafteka sereke ya hêzdar di Konferansa Ewlehiya Herêmî de pêşkêş kir, balkêş kir li ser girîngiya girîng a yekîtiyê û hevkariyê di navbera lîstikvanên herêmî de di rûbirûbûna astengiyên hevpar de.

Di axaftina xwe ya berfireh de, dîtinek ji bo aştiya domdar û başتirkirina Rojhilata Navîn diyar kir, li ser bingeha prensîbên rêzgirtina hevdu, diyalog, û pabendbûna li qanûna navneteweyî. Ew balkêş kir ku Herêma Kurdistanê pabendbûye ku hêzek ji bo aramiyê li herêmek pir caran bêaram be.

Axafteka mijarên sereke yên wekî hewldanên dijî terorîzmê, pêşketina aborî, û parastina mafên kêmiyan diyar kir. Ew ezmûna serkeftî ya Herêma Kurdistanê nîşan da di parastina ewlehiyê de dema ku civakek tevahî perwerde dike ku rêz li cihêtiyê digire.

Axafteka herî bang li zêdekirina hevkariya navneteweyî kir di rûbirûbûna astengiyên mirovî de û piştgirîkirina penaberan ku ji ber nakokiyan koçber bûne. Ew balkêş kir li ser hewcedariya çareseriyên dirêj ku sedemên reh çareser bikin li şûna ku tenê nîşanên derman bikin.

Axafteka bi pejirandinek berfireh ji beşdarên navneteweyî re pêşwazî kirin, ku stayişa dewletmendiya Serok Barzanî û pabendbûna wî ji bo aştiyê kirin.`,
    },
    image: 'https://images.unsplash.com/photo-1658761492656-a088d80f65c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVzaWRlbnRpYWxlMjBjb25mZXJlbmNlJTIwbWVldGluZ3xlbnwxfHx8fDE3NjY5NjI1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2025-12-15',
    category: 'Conference',
  },
  {
    id: '3',
    title: {
      en: 'Bilateral Meeting Strengthens Regional Ties',
      ar: 'اللقاء الثنائي يعزز الروابط الإقليمية',
      ckb: 'کۆبوونەوەی دووالی پەیوەندییە هەرێمییەکان بەهێز دەکات',
      kmr: 'Civîna Dualiyan Girêdanên Herêmî Xurt Dike',
    },
    excerpt: {
      en: 'President Barzani held productive bilateral talks focusing on economic cooperation and mutual interests.',
      ar: 'عقد الرئيس بارزاني محادثات ثنائية مثمرة تركز على التعاون الاقتصادي والمصالح المشتركة.',
      ckb: 'سەرۆک بارزانی گفتوگۆی دووالی بەرهەمداری ئەنجامدا کە گرنگی دەدات بە هاوکاری ئابووری و بەرژەوەندی هاوبەش.',
      kmr: 'Serok Barzanî danûstandinên dualiyan ên berhem girêda ku girîng didin hevkariya aborî û berjewendiyên hevpar.',
    },
    content: {
      en: `President Masoud Barzani engaged in extensive bilateral discussions with regional leaders, focusing on strengthening economic ties and exploring new opportunities for cooperation. The meetings reflected the growing importance of the Kurdistan Region as a key partner in regional stability and development.

During the talks, both sides reviewed existing cooperation agreements and discussed ways to enhance trade relations and investment opportunities. Special emphasis was placed on energy sector cooperation, infrastructure development, and joint economic projects.

President Barzani highlighted the Kurdistan Region's strategic location and its potential as a vital economic hub connecting different markets. He emphasized the region's commitment to creating a business-friendly environment and attracting foreign investment.

The discussions also covered security cooperation, with both sides reaffirming their commitment to working together in combating terrorism and extremism. Cultural and educational exchange programs were also on the agenda, with agreements reached to facilitate student exchanges and academic cooperation.

Both parties expressed satisfaction with the outcomes of the meeting and agreed to maintain regular high-level contacts to ensure the implementation of agreed-upon initiatives.`,
      ar: `شارك الرئيس مسعود بارزاني في مناقشات ثنائية موسعة مع القادة الإقليميين، مع التركيز على تعزيز الروابط الاقتصادية واستكشاف فرص جديدة للتعاون. عكست الاجتماعات الأهمية المتزايدة لإقليم كردستان كشريك رئيسي في الاستقرار والتنمية الإقليميين.

خلال المحادثات، استعرض الجانبان اتفاقيات التعاون القائمة ونقشا سبل تعزيز العلاقات التجارية وفرص الاستثمار. تم التركيز بشكل خاص على التعاون في قطاع الطاقة وتطوير البنية التحتية والمشاريع الاقتصادية المشتركة.

سلط الرئيس بارزاني الضوء على الموقع الاستراتيجي لإقليم كردستان وإمكاناته كمركز اقتصادي حيوي يربط بين أسواق مختلفة. وأكد التزام المنطقة بخلق بيئة صديقة للأعمال وجذب الاستثمار الأجنبي.

غطت المناقشات أيضاً التعاون الأمني، حيث أكد الجانبان التزامهما بالعمل معاً في مكافحة الإرهاب والتطرف. كانت برامج التبادل الثقافي والتعليمي أيضاً على جدول الأعمال، مع التوصل إلى اتفاقيات لتسهيل تبادل الطلاب والتعاون الأكاديمي.

أعرب الطرفان عن رضاهما عن نتائج الاجتماع واتفقا على الحفاظ على اتصالات منتظمة رفيعة المستوى لضمان تنفيذ المبادرات المتفق عليها.`,
      ckb: `سەرۆک مەسعود بارزانی بەشداری لە گفتوگۆی دووالی فراوان کرد لەگەڵ سەرۆکانی هەرێمی، گرنگی دا بە بەهێزکردنی پەیوەندییە ئابوورییەکان و دۆزینەوەی دەرفەتی نوێ بۆ هاوکاری. کۆبوونەوەکان ڕەنگدانەوەی گرنگی زیادبووی هەرێمی کوردستان بوون وەک هاوبەشێکی سەرەکی لە سەقامگیری و گەشەپێدانی هەرێمیدا.

لە کاتی گفتوگۆکاندا، هەردوو لا پێداچوونەوەیان بە ڕێککەوتنەکانی هاوکاری ئێستا کرد و گفتوگۆیان کرد لەسەر ڕێگاکانی بەرزکردنەوەی پەیوەندییە بازرگانییەکان و دەرفەتەکانی وەبەرهێنان. گرنگیدانێکی تایبەت خرایە سەر هاوکاری کەرتی وزە، گەشەپێدانی ژێرخان، و پڕۆژە ئابوورییە هاوبەشەکان.

سەرۆک بارزانی تیشکی خستە سەر شوێنی ستراتیژی هەرێمی کوردستان و توانای وەک ناوەندێکی ئابووری گرنگ کە بازاڕی جیاواز بەیەکەوە دەبەستێت. جەختی کردەوە لەسەر پابەندبوونی هەرێم بۆ دروستکردنی ژینگەیەکی دۆستی بازرگانی و ڕاکێشانی وەبەرهێنانی بیانی.

گفتوگۆکان هەروەها هاوکاری ئاسایشییان لەخۆگرت، کە هەردوو لا پشتڕاستیان کردەوە لە پابەندبوونیان بە کارکردن پێکەوە لە شەڕکردن لە دژی تیرۆریزم و تەندڕەوی. بەرنامەکانی ئاڵوگۆڕی کلتووری و پەروەردەیی هەروەها لەسەر ڕۆژەڤە بوون، لەگەڵ گەیشتن بە ڕێککەوتن بۆ ئاسانکردنی ئاڵوگۆڕی قوتابیان و هاوکاری ئەکادیمی.

هەردوو لا دەربڕینی ڕەزامەندییان کرد لە دەرەنجامەکانی کۆبوونەوەکە و ڕێککەوتن لەسەر مەودا دانانی پەیوەندی ئاستی بەرز بۆ دڵنیابوون لە جێبەجێکردنی دەستپێشخەرییە ڕێککەوتووەکان.`,
      kmr: `Serok Mesûd Barzanî beşdarî danûstandinên dualiyan ên berfireh bû bi serokên herêmî re, girîng da pêkhatina girêdanên aborî û vegerandina derfetên nû ji bo hevkariyê. Civîn girîngiya zêdebûyî ya Herêma Kurdistanê wekî hevkarek sereke di aramiya herêmî û pêşkevetinê de nîşan dan.

Di dema danûstandinan de, her du aliyan lêpirsînê li ​​peymanan ên hevkariya heyî kirin û nîqaş kirin li ser awayên başتirkirina peywendiyên bazirganiyê û derfetên veberhênanê. Balkêşiya taybet hat danîn li ser hevkariya sektora enerjiyê, pêşvebirina bingehîn, û projeyên aboriya hevbeş.

Serok Barzanî cihê stratejîk yê Herêma Kurdistanê û potansiyela wê wekî navendek aborî yê girîng ku bazarên cihê bi hev ve girê dide, destnîşan kir. Ew balkêş kir li ser pabendbûna herêmê ji bo afirandina hawirdorek hevaltiya karsaziyê û kişandina veberhênana biyanî.

Nîqaş herî hevkariya ewlehiyê jî pêk anîn, ku her du aliyan pabendbûna xwe ji bo hevkarkirinê di şerê dijî terorîzmê û tundûtijiyê de piştrast kir. Bernameyên guherîna çandî û perwerdehiyê jî li ser navnîşê bûn, bi peymanan re ku hat girêdan ji bo hêsankirina guherina xwendekaran û hevkariya akademîk.

Her du aliyan razîbûna xwe ji encamên civînê diyar kir û lihev kirin ku têkiliyên bilind ên birêkûpêk bidomînin da ku pêkanîna destpêşxeriyên lihevhatî piştrast bikin.`,
    },
    image: 'https://images.unsplash.com/photo-1630330407444-c72b9112bbf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwb2ZmaWNpYWwlMjBoYW5kc2hha2V8ZW58MXx8fHwxNzY2OTYyNTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '2025-12-10',
    category: 'Bilateral Relations',
  },
];

export const books: Book[] = [
  {
    id: '1',
    title: {
      en: 'The Long Struggle: Memoirs of a Kurdish Leader',
      ar: 'النضال الطويل: مذكرات قائد كردي',
      ckb: 'خەباتی دوورودرێژ: یادەوەرییەکانی ڕابەرێکی کورد',
      kmr: 'Têkoşîna Dirêj: Bîranînên Rêberek Kurd',
    },
    description: {
      en: 'A comprehensive account of the Kurdish struggle for rights and recognition, chronicling decades of political and military challenges.',
      ar: 'سرد شامل للنضال الكردي من أجل الحقوق والاعتراف، يؤرخ عقوداً من التحديات السياسية والعسكرية.',
      ckb: 'گێڕانەوەیەکی گشتگیر لە خەباتی کوردی بۆ مافەکان و ناسینەوە، تۆماری چەندین دەیە تەحەدای سیاسی و سەربازی.',
      kmr: 'Vebêjinek berfireh ya têkoşîna Kurdan ji bo maf û nasnameyê, qeyda dehên astengiyên siyasî û leşkerî.',
    },
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    pdfUrl: '#',
    year: 2018,
  },
  {
    id: '2',
    title: {
      en: 'Kurdistan: Past, Present and Future',
      ar: 'كردستان: الماضي والحاضر والمستقبل',
      ckb: 'کوردستان: ڕابردوو، ئێستا و داهاتوو',
      kmr: 'Kurdistan: Borî, Niha û Pêşerojê',
    },
    description: {
      en: 'An insightful analysis of Kurdistan\'s historical journey, current challenges, and prospects for the future.',
      ar: 'تحليل ثاقب للرحلة التاريخية لكردستان والتحديات الحالية وآفاق المستقبل.',
      ckb: 'شیکردنەوەیەکی تێڕوانین لە گەشتی مێژوویی کوردستان، تەحەداکانی ئێستا و چاوەڕوانییەکانی داهاتوو.',
      kmr: 'Analîzek têgihîştinê ya rêwîtiya dîrokî ya Kurdistanê, astengiyên niha û dîtinên pêşerojê.',
    },
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop',
    pdfUrl: '#',
    year: 2020,
  },
  {
    id: '3',
    title: {
      en: 'The Peshmerga: Guardians of Kurdistan',
      ar: 'البيشمركة: حماة كردستان',
      ckb: 'پێشمەرگە: پاسەوانانی کوردستان',
      kmr: 'Pêşmerge: Parastvanên Kurdistanê',
    },
    description: {
      en: 'A tribute to the brave Peshmerga forces and their role in defending Kurdistan and its people.',
      ar: 'تكريم لقوات البيشمركة الشجاعة ودورها في الدفاع عن كردستان وشعبها.',
      ckb: 'ڕێزگرتنێک بۆ هێزە بەدڵەکانی پێشمەرگە و ڕۆڵیان لە بەرگریکردن لە کوردستان و گەلەکەی.',
      kmr: 'Rêzgirtinek ji bo hêzên pêşmerge yên wêrek û rola wan di parastina Kurdistanê û gelê wê de.',
    },
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    pdfUrl: '#',
    year: 2015,
  },
];