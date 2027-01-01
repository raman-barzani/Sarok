import { Fragment, useMemo } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { ForwardArrow } from './site/shared';
import barzaniPortrait from '../../assets/photos/portrait.jpg';
import rally from '../../assets/photos/rally.jpg';
import illustration1962 from '../../assets/photos/illustration-1962.jpg';

const biographyContent = {
  en: `The Biography of President Masoud Barzani

-      President Masoud Barzani originates from a religious and nationalistic family of southern Kurdistan. The Barzan family has remained actively involved in the process of the Kurdistan liberation movement for over a century.

-      President Barzani's family adheres to the Sufi spiritual order of Naqshbandi and it has played a major role in the national movements in Kurdistan.

-      The leading members of the Barzan family, starting from Sheikh Abdulsalam Barzani the first and later Sheikh Muhammad Barzani and Sheikh Abdulsalam Barzani the second and up until Sheikh Ahmad Barzani, have been dominant figures in the Kurdistan liberation movements across Kurdistan.

-      Mustafa Barzani played a major role in further organizing the military and party ranking systems for the Barzan Revolution in pursuit of the national rights of the people of Kurdistan.

-      Masoud Mustafa Barzani was born on the sixteenth of August 1946 in Mahabad, the then capital of the Republic of Kurdistan. That day coincides with the founding of the Kurdistan Democratic Party in Baghdad when Mustafa Barzani was elected the first President of the KDP.

-      Following the fall of the Kurdistan Republic, Masoud Barzani, along with his family, returned to Southern Kurdistan. General Mustafa Barzani, accompanied by over 500 men, moved towards the Soviet Union where he would remain until the fall of the royal family in Iraq in 1958 when he was granted the permission to return to Kurdistan. Sheikh Ahmad Barzani, Mustafa Barzani's older brother, was also released from prison following the 1958 Iraqi revolution, which resulted in the overthrow of the Hashemite monarchy.

-      President Masoud Barzani was compelled to abandon his school at the start of the September Revolution and joined the Peshmerga forces on May 20, 1962.

-      In 1967 President Masoud Barzani was one of the founders of the Parastin Agency, the intelligence service of the Kurdistan Democratic Party.

-      In 1970 President Barzani was one of the key negotiators from the Kurdish side with the Iraqi government, which led to the March 11 Agreement.

-      The President was elected to the KDP Central Committee in 1970 and later became a reserve member of the Politburo.

-      Following the collapse of the September Revolution in 1975, President Barzani and his brother, Idris Barzani, along with a number of KDP leaders, established the Provisional Leadership whose main task was the continuation of the liberation movement in Southern Kurdistan.

-      Between 1976 and 1979 President Barzani spent a considerable amount of time with his father, the late Mustafa Barzani, who was being treated in the United States.

-      At the start of 1979 President Barzani visited Vienna en route to meeting with the office of Imam Khomeini in Paris and for the purpose of coordinating efforts against the regime of the Shah. The Iraqi intelligence carried out a failed assassination attempt against President Barzani.

-      After the Iranian Revolution of 1979 President Barzani returned to Tehran and it was there in March when he was apprised of the death of his father, Mustafa Barzani. Mustafa Barzani's body was brought from the United States to Eastern Kurdistan and was buried in Shino (Oshnavieh).

-      During the ninth party congress of the Kurdistan Democratic Party in 1979 President Barzani was elected as the President of the KDP.

-      In 1983 the regime of Saddam Hussein ordered the mass murder of members of the Barzan tribe. As a result of that genocidal decree, 8000 Barzanis, 37 of whom were immediate members of President Barzani's family, were buried in mass graves across Iraq.

-      During the 1980s President Barzani commanded the Peshmerga Forces in the continuous struggle for the national rights of the people of Kurdistan.

-      In 1986 President Barzani authored "Mustafa Barzani and the Kurdish Liberation Movement" in Arabic. The book has since been translated into Kurdish, Turkish, Persian and English.

-      On January 31, 1987 Idris Mustafa Barzani, Masoud's brother and lifetime comrade, passed away in Eastern Kurdistan.

-      President Barzani led the Khwakurk Battle against the Iraqi regime in 1988 which is considered to be one of the most epic fights with the Saddam regime as it served as a clear indicator to Baghdad that even the Final Solution against the Kurds would not impede them from pursuing their national rights.

-      On May 2, 1988 the Kurdistan Front was established which consisted of eight main Kurdish political parties from Southern Kurdistan. Both President Masoud Barzani and the late Idris Barzani had worked tirelessly throughout the 1980s in establishing the Kurdistan Front in pursuit of unifying the various political parties of Kurdistan.

-      In 1991 President Barzani played a crucial role in the Kurdish Uprising against the Saddam Hussein regime.

-      On April 7, 1991 President Barzani led the Kore Battle against the attacking forces of the Iraqi regime. The Kore Battle resulted in Iraq's failure to further advance in Southern Kurdistan.

-      On Newroz of 1991 in the town of Koye, President Barzani called for elections in Kurdistan, which would pave the way to the formation of the Kurdistan Parliament, and the Kurdistan Regional Government.

-      In June 1991 President Barzani was awarded the Human Rights award by the International Human Rights Law Group.

-      In 1992 President Barzani was selected as a member of the leadership of the Iraqi National Congress.

-      Following the Kurdish Civil War of the mid-1990s, President Barzani and the late President Jalal Talabani, under the auspices of the then United States Secretary of State, Madeleine Albright, signed an agreement in Washington in September of 1998 to end the conflict and work towards the continuous efforts against the Saddam Hussein regime.

-      President Barzani played a significant role in the process of removing the Saddam Hussein regime from power through his leadership of the Kurdistan Democratic Party, one of the main opponents of the regime and his close coordination with other Kurdish, Shia and Sunni opposition groups and personalities.

-      President Barzani's pursuit of Kurdish national rights in a peaceful and democratic Iraq has kept him as a key leader in Iraqi politics. That continuing struggle has taken him to world leaders across the globe from various Presidents of the United States, Prime Ministers of the United Kingdom and Italy, Presidents of France, Chancellors of Germany, and leaders of other European powers, as well as other global and regional leaders to ensure that the righteous message of the people of Kurdistan is conveyed to the world.

-      In July 2003 President Barzani was selected as a member of the Iraqi Governing Council. During that time, he strengthened his relations with various Arab leaders with whom he had established contacts long before 2003 from the leaders of the Persian Gulf, most notably the Saud family to the President of Egypt and Jordan's King Abdullah.

-      On June 12, 2005 President Barzani was elected as the President of the Kurdistan Region by a majority of votes from the Kurdistan Parliament.

-      During his first term as President of the Kurdistan Region, President Masoud Barzani strengthened the bilateral relations of the Kurdistan Region with various world countries and international organizations.

-      He held meetings with Popes Benedict XVI and Francis on several occasions and was commended for the religious tolerance of the Kurdistan Region and President Barzani's treatment of the Chaldo-Assyrian communities in the Region.

-      President Barzani and the late President Jalal Talabani signed the "Strategic Agreement" between the Kurdistan Democratic Party and the Patriotic Union of Kurdistan on December 1, 2004. That agreement, aimed at continuing the peaceful struggle for Kurds' rights in a federal and democratic Iraq, was a significant factor of the prosperity in the Kurdistan Region during the decade that followed.

-      President Barzani attended several events in Erbil aimed at strengthening the Kurdish-Arab relations in Iraq. He also visited a number of Arab countries including Kuwait, Qatar, Saudi Arabia, Egypt, Jordan, Libya and Lebanon. He received President Mahmoud Abbas of the Palestinian National Authority in Erbil in 2009.

-      President Barzani also established relations with several European countries, which now have diplomatic missions in Erbil.

-      President Barzani played a big role in enhancing the relations with Russia that included several visits to Moscow and St. Petersburg.

-      On July 25, 2009 President Barzani was elected for a second term as the President of the Kurdistan Region where he received 70% of the votes from the people of the Kurdistan Region.

-      In 2011 President Barzani received the Atlantic Award in Rome for promoting peace and religious tolerance.

-      On July 22, 2013 President Barzani supervised a meeting with 39 members of various representatives from political parties across all four parts of Kurdistan with the aim of preparing for a pan-Kurdish congress.

-      In 2013 the Kurdistan Parliament voted for an extension to the term of the Kurdistan Region Presidency.

-      In 2014 as the chief of the armed forces of the Kurdistan Region President Barzani led the battles against the brutal terrorists of the Islamic State.

-      During the period of the war against the terrorists of the Islamic State, the Peshmerga forces became a symbol of resistance against the cruelty of the terrorists. President Barzani was visited by a number of world leaders who collectively commended the crucial role of the Peshmerga forces in the existential clash with the terrorists of the Islamic State.

-      On June 7, 2017 President Barzani held a meeting with various political entities from across the Kurdistan Region. During the meeting, President Barzani announced that the Iraqi Kurdistan Independence Referendum shall be held on September 25, 2017.

-      President Barzani participated in a number of gatherings across the Kurdistan Region in support of the referendum between June and September of 2017.

-      On October 29, 2017 the Kurdistan Parliament voted for an extension to the Kurdistan Parliament and the Kurdistan Region Presidency; however, President Barzani did not accept the invitation and stepped down as the President of the Kurdistan Region, remaining as the President of the Kurdistan Democratic Party and the only other sacred title to him, that of being a Peshmerga.

-      President Barzani has been married since 1965. He has eight children: five sons and three daughters.

-      President Barzani is fluent in Kurdish and Arabic and can also speak English and Persian.

-      President Barzani enjoys reading history and military books. He's also an avid reader of Kurdish poetry by Malaye Ciziri, Ahmede Xane and Wafaei.

-      He's a football fan and enjoys swimming and walking.

-      President Barzani has a keen interest in environmental issues, in line with the teachings of Sheikh Abdulsalam Barzani and Sheikh Ahmad Barzani.`,
  
  ar: `السيرة الذاتية للرئيس مسعود بارزاني

-      ينحدر الرئيس مسعود بارزاني من عائلة دينية ووطنية من جنوب كوردستان. وقد ظلت عائلة بارزان مشاركة بفاعلية في مسيرة الحركة التحررية الكوردستانية منذ أكثر من قرن.

-      تنتمي عائلة الرئيس بارزاني إلى الطريقة النقشبندية الصوفية، وقد أدّت دوراً كبيراً في الحركات الوطنية في كوردستان.

-      كان كبار رجال عائلة بارزان، بدءاً من الشيخ عبد السلام بارزاني الأول، ثم الشيخ محمد بارزاني والشيخ عبد السلام بارزاني الثاني، وصولاً إلى الشيخ أحمد بارزاني، شخصيات بارزة في الحركات التحررية في عموم كوردستان.

-      أدّى مصطفى بارزاني دوراً كبيراً في تطوير التنظيم العسكري والحزبي لثورة بارزان، سعياً إلى نيل الحقوق القومية لشعب كوردستان.

-      وُلد مسعود مصطفى بارزاني في السادس عشر من آب 1946 في مهاباد، عاصمة جمهورية كوردستان آنذاك. ويصادف ذلك اليوم تأسيس الحزب الديمقراطي الكوردستاني في بغداد، حين انتُخب مصطفى بارزاني أول رئيس للحزب.

-      بعد سقوط جمهورية كوردستان، عاد مسعود بارزاني مع عائلته إلى جنوب كوردستان. أما الجنرال مصطفى بارزاني فتوجّه برفقة أكثر من 500 رجل إلى الاتحاد السوفييتي، وبقي هناك حتى سقوط العائلة المالكة في العراق عام 1958، حين سُمح له بالعودة إلى كوردستان. كما أُطلق سراح الشيخ أحمد بارزاني، الأخ الأكبر لمصطفى بارزاني، من السجن بعد الثورة العراقية عام 1958 التي أطاحت بالملكية الهاشمية.

-      اضطر الرئيس مسعود بارزاني إلى ترك الدراسة مع بداية ثورة أيلول، والتحق بقوات البيشمركة في 20 أيار 1962.

-      في عام 1967 كان الرئيس مسعود بارزاني أحد مؤسسي جهاز الباراستن، وهو جهاز الاستخبارات التابع للحزب الديمقراطي الكوردستاني.

-      في عام 1970 كان الرئيس بارزاني أحد أبرز المفاوضين عن الجانب الكوردي مع الحكومة العراقية، وهي المفاوضات التي أفضت إلى اتفاقية 11 آذار.

-      انتُخب الرئيس عضواً في اللجنة المركزية للحزب الديمقراطي الكوردستاني عام 1970، ثم أصبح لاحقاً عضواً احتياطياً في المكتب السياسي.

-      بعد انهيار ثورة أيلول عام 1975، أسّس الرئيس بارزاني وشقيقه إدريس بارزاني، مع عدد من قادة الحزب الديمقراطي الكوردستاني، القيادة المؤقتة التي كانت مهمتها الرئيسية مواصلة الحركة التحررية في جنوب كوردستان.

-      بين عامي 1976 و1979 أمضى الرئيس بارزاني وقتاً طويلاً مع والده الراحل مصطفى بارزاني، الذي كان يتلقى العلاج في الولايات المتحدة.

-      في مطلع عام 1979 زار الرئيس بارزاني فيينا في طريقه إلى لقاء مكتب الإمام الخميني في باريس، بهدف تنسيق الجهود ضد نظام الشاه. ونفّذت المخابرات العراقية محاولة فاشلة لاغتيال الرئيس بارزاني.

-      بعد الثورة الإيرانية عام 1979 عاد الرئيس بارزاني إلى طهران، وهناك تلقى في شهر آذار نبأ وفاة والده مصطفى بارزاني. ونُقل جثمان مصطفى بارزاني من الولايات المتحدة إلى شرق كوردستان، ووُوري الثرى في شنو (أشنوية).

-      خلال المؤتمر التاسع للحزب الديمقراطي الكوردستاني عام 1979، انتُخب الرئيس بارزاني رئيساً للحزب.

-      في عام 1983 أمر نظام صدام حسين بالقتل الجماعي لأبناء عشيرة بارزان. ونتيجة لقرار الإبادة ذاك، دُفن 8000 بارزاني، بينهم 37 من أفراد عائلة الرئيس بارزاني المقربين، في مقابر جماعية في أنحاء العراق.

-      خلال ثمانينيات القرن الماضي قاد الرئيس بارزاني قوات البيشمركة في النضال المتواصل من أجل الحقوق القومية لشعب كوردستان.

-      في عام 1986 ألّف الرئيس بارزاني كتاب «مصطفى بارزاني والحركة التحررية الكوردية» باللغة العربية. وقد تُرجم الكتاب منذ ذلك الحين إلى الكوردية والتركية والفارسية والإنجليزية.

-      في 31 كانون الثاني 1987 توفي إدريس مصطفى بارزاني، شقيق مسعود بارزاني ورفيق دربه، في شرق كوردستان.

-      قاد الرئيس بارزاني معركة خواكورك ضد النظام العراقي عام 1988، وتُعد من أعظم الملاحم في مواجهة نظام صدام، إذ كانت دليلاً واضحاً لبغداد على أن حتى «الحل النهائي» ضد الكورد لن يثنيهم عن المطالبة بحقوقهم القومية.

-      في 2 أيار 1988 تأسست الجبهة الكوردستانية التي ضمّت ثمانية أحزاب سياسية كوردية رئيسية من جنوب كوردستان. وكان الرئيس مسعود بارزاني والراحل إدريس بارزاني قد عملا بلا كلل طوال الثمانينيات على تأسيس الجبهة الكوردستانية سعياً إلى توحيد مختلف الأحزاب السياسية في كوردستان.

-      في عام 1991 أدّى الرئيس بارزاني دوراً حاسماً في الانتفاضة الكوردية ضد نظام صدام حسين.

-      في 7 نيسان 1991 قاد الرئيس بارزاني معركة كوري ضد القوات المهاجمة التابعة للنظام العراقي. وأدّت معركة كوري إلى فشل العراق في مواصلة التقدم في جنوب كوردستان.

-      في نوروز عام 1991، ومن مدينة كويه (كويسنجق)، دعا الرئيس بارزاني إلى إجراء انتخابات في كوردستان، مهّدت الطريق لتشكيل برلمان كوردستان وحكومة إقليم كوردستان.

-      في حزيران 1991 مُنح الرئيس بارزاني جائزة حقوق الإنسان من المجموعة القانونية الدولية لحقوق الإنسان.

-      في عام 1992 اختير الرئيس بارزاني عضواً في قيادة المؤتمر الوطني العراقي.

-      بعد الحرب الأهلية الكوردية في منتصف التسعينيات، وقّع الرئيس بارزاني والرئيس الراحل جلال طالباني، برعاية وزيرة الخارجية الأمريكية آنذاك مادلين أولبرايت، اتفاقاً في واشنطن في أيلول 1998 لإنهاء النزاع ومواصلة الجهود ضد نظام صدام حسين.

-      أدّى الرئيس بارزاني دوراً مهماً في عملية إزاحة نظام صدام حسين عن السلطة، من خلال قيادته للحزب الديمقراطي الكوردستاني، أحد أبرز خصوم النظام، وتنسيقه الوثيق مع سائر جماعات وشخصيات المعارضة الكوردية والشيعية والسنية.

-      إن سعي الرئيس بارزاني إلى نيل الحقوق القومية للكورد في عراق مسالم وديمقراطي جعله قائداً رئيسياً في السياسة العراقية. وقد قاده هذا النضال المتواصل إلى لقاء زعماء العالم، من رؤساء الولايات المتحدة، ورؤساء وزراء المملكة المتحدة وإيطاليا، ورؤساء فرنسا، ومستشاري ألمانيا، وقادة قوى أوروبية أخرى، فضلاً عن قادة دوليين وإقليميين آخرين، لضمان إيصال الرسالة العادلة لشعب كوردستان إلى العالم.

-      في تموز 2003 اختير الرئيس بارزاني عضواً في مجلس الحكم العراقي. وخلال تلك الفترة عزّز علاقاته مع عدد من القادة العرب الذين كان قد أقام صلات معهم قبل عام 2003 بزمن طويل، من قادة الخليج، ولا سيما آل سعود، إلى رئيس مصر والعاهل الأردني الملك عبد الله.

-      في 12 حزيران 2005 انتُخب الرئيس بارزاني رئيساً لإقليم كوردستان بأغلبية أصوات برلمان كوردستان.

-      خلال ولايته الأولى رئيساً لإقليم كوردستان، عزّز الرئيس مسعود بارزاني العلاقات الثنائية للإقليم مع مختلف دول العالم والمنظمات الدولية.

-      التقى البابا بنديكتوس السادس عشر والبابا فرنسيس في مناسبات عدة، ونال الإشادة لما يتمتع به إقليم كوردستان من تسامح ديني، ولمعاملته للمكوّن الكلداني الآشوري في الإقليم.

-      وقّع الرئيس بارزاني والرئيس الراحل جلال طالباني «الاتفاقية الاستراتيجية» بين الحزب الديمقراطي الكوردستاني والاتحاد الوطني الكوردستاني في 1 كانون الأول 2004. وكانت تلك الاتفاقية، الهادفة إلى مواصلة النضال السلمي من أجل حقوق الكورد في عراق اتحادي وديمقراطي، عاملاً مهماً في الازدهار الذي شهده إقليم كوردستان خلال العقد التالي.

-      حضر الرئيس بارزاني عدة فعاليات في أربيل هدفت إلى تعزيز العلاقات الكوردية العربية في العراق. كما زار عدداً من الدول العربية، منها الكويت وقطر والسعودية ومصر والأردن وليبيا ولبنان. واستقبل رئيس السلطة الوطنية الفلسطينية محمود عباس في أربيل عام 2009.

-      أقام الرئيس بارزاني أيضاً علاقات مع عدة دول أوروبية، لديها اليوم بعثات دبلوماسية في أربيل.

-      أدّى الرئيس بارزاني دوراً كبيراً في تعزيز العلاقات مع روسيا، وشمل ذلك عدة زيارات إلى موسكو وسانت بطرسبورغ.

-      في 25 تموز 2009 انتُخب الرئيس بارزاني لولاية ثانية رئيساً لإقليم كوردستان، بحصوله على 70% من أصوات شعب إقليم كوردستان.

-      في عام 2011 تسلّم الرئيس بارزاني جائزة الأطلسي (Atlantic Award) في روما تقديراً لتعزيزه السلام والتسامح الديني.

-      في 22 تموز 2013 أشرف الرئيس بارزاني على اجتماع ضمّ 39 ممثلاً عن الأحزاب السياسية من أجزاء كوردستان الأربعة، بهدف التحضير لمؤتمر قومي كوردي شامل.

-      في عام 2013 صوّت برلمان كوردستان لصالح تمديد ولاية رئاسة إقليم كوردستان.

-      في عام 2014 قاد الرئيس بارزاني، بصفته القائد العام للقوات المسلحة في إقليم كوردستان، المعارك ضد إرهابيي تنظيم داعش الوحشيين.

-      خلال فترة الحرب ضد إرهابيي داعش، أصبحت قوات البيشمركة رمزاً للمقاومة في وجه وحشية الإرهابيين. وزار الرئيس بارزاني عدد من قادة العالم الذين أشادوا جميعاً بالدور الحاسم لقوات البيشمركة في المواجهة المصيرية مع إرهابيي داعش.

-      في 7 حزيران 2017 عقد الرئيس بارزاني اجتماعاً مع مختلف الأطراف السياسية من أنحاء إقليم كوردستان. وخلال الاجتماع أعلن الرئيس بارزاني أن استفتاء استقلال كوردستان العراق سيُجرى في 25 أيلول 2017.

-      شارك الرئيس بارزاني في عدد من التجمعات الجماهيرية في أنحاء إقليم كوردستان دعماً للاستفتاء بين شهري حزيران وأيلول 2017.

-      في 29 تشرين الأول 2017 صوّت برلمان كوردستان لصالح تمديد ولاية البرلمان ورئاسة إقليم كوردستان، إلا أن الرئيس بارزاني لم يقبل ذلك وتنحّى عن رئاسة الإقليم، وبقي رئيساً للحزب الديمقراطي الكوردستاني، محتفظاً باللقب الآخر الوحيد المقدّس لديه، وهو لقب البيشمركة.

-      الرئيس بارزاني متزوج منذ عام 1965، وله ثمانية أبناء: خمسة أولاد وثلاث بنات.

-      يتقن الرئيس بارزاني اللغتين الكوردية والعربية، ويتحدث كذلك الإنجليزية والفارسية.

-      يستمتع الرئيس بارزاني بقراءة كتب التاريخ والكتب العسكرية، كما أنه قارئ شغوف بالشعر الكوردي لملاي جزيري وأحمدي خاني ووفائي.

-      وهو من مشجعي كرة القدم، ويستمتع بالسباحة والمشي.

-      يولي الرئيس بارزاني اهتماماً كبيراً بالقضايا البيئية، سيراً على نهج الشيخ عبد السلام بارزاني والشيخ أحمد بارزاني.`,

  ku: `Jiyana Serok Mesûd Barzanî

-      Serok Mesûd Barzanî ji malbateke olî û niştimanî ya başûrê Kurdistanê ye. Malbata Barzan zêdetir ji sedsalekê ye ku di tevgera rizgarîxwaz a Kurdistanê de bi awayekî çalak cih digire.

-      Malbata Serok Barzanî girêdayî terîqeta sofîtiyê ya Neqşebendî ye û di tevgerên niştimanî yên Kurdistanê de roleke mezin lîstiye.

-      Kesayetiyên pêşeng ên malbata Barzan, ji Şêx Ebdulselam Barzaniyê Yekem, paşê Şêx Mihemed Barzanî û Şêx Ebdulselam Barzaniyê Duyem, heta Şêx Ehmed Barzanî, di tevgerên rizgarîxwaz ên seranserê Kurdistanê de xwedî cihekî girîng bûne.

-      Mistefa Barzanî ji bo bidestxistina mafên neteweyî yên gelê Kurdistanê, di baştir birêxistinkirina pergala leşkerî û partiyê ya Şoreşa Barzan de roleke mezin lîst.

-      Mesûd Mistefa Barzanî di şazdehê Tebaxa 1946 de li Mehabadê, paytexta wê demê ya Komara Kurdistanê, ji dayik bû. Ew roj hevdem e bi damezrandina Partiya Demokrat a Kurdistanê ya li Bexdayê re, dema ku Mistefa Barzanî wek yekem serokê partiyê hate hilbijartin.

-      Piştî hilweşîna Komara Kurdistanê, Mesûd Barzanî digel malbata xwe vegeriya başûrê Kurdistanê. General Mistefa Barzanî jî bi zêdetirî 500 mêran re ber bi Yekîtiya Sovyetê ve çû û heta hilweşîna malbata padîşahiyê ya Iraqê di sala 1958 de li wir ma, paşê destûra vegera Kurdistanê jê re hate dayîn. Şêx Ehmed Barzanî, birayê mezin ê Mistefa Barzanî, jî piştî şoreşa Iraqê ya sala 1958, ku dawî li padîşahiya Haşimî anî, ji zindanê hate berdan.

-      Serok Mesûd Barzanî di destpêka Şoreşa Îlonê de neçar ma dev ji xwendina xwe berde û di 20 Gulana 1962 de tevlî hêzên Pêşmerge bû.

-      Di sala 1967 de Serok Mesûd Barzanî yek ji damezrînerên Dezgeha Parastinê bû, ku dezgeha îstixbaratê ya Partiya Demokrat a Kurdistanê ye.

-      Di sala 1970 de Serok Barzanî yek ji danûstandkarên sereke yên aliyê kurdî bû di danûstandinên bi hikûmeta Iraqê re, ku bûn sedema Peymana 11 Adarê.

-      Serok di sala 1970 de wek endamê Komîteya Navendî ya PDKê hate hilbijartin û paşê bû endamê yedek ê Mekteba Siyasî.

-      Piştî şikestina Şoreşa Îlonê di sala 1975 de, Serok Barzanî û birayê xwe Îdrîs Barzanî, digel hejmarek serkirdeyên PDKê, Serkirdayetiya Demkî damezrandin, ku erka wê ya sereke domandina tevgera rizgarîxwaz a li başûrê Kurdistanê bû.

-      Di navbera salên 1976 û 1979 de Serok Barzanî demeke dirêj bi bavê xwe, Mistefa Barzaniyê rehmetî re derbas kir, ku li Dewletên Yekbûyî yên Amerîkayê dihate dermankirin.

-      Di destpêka sala 1979 de Serok Barzanî serdana Viyanayê kir, dema ku diçû Parîsê da ku bi nivîsgeha Îmam Xumeynî re bicive û hewldanên li dijî rejîma Şah hevaheng bike. Îstixbarata Iraqê hewleke bêencam a kuştina Serok Barzanî pêk anî.

-      Piştî Şoreşa Îranê ya sala 1979 Serok Barzanî vegeriya Tehranê û li wir di meha Adarê de nûçeya wefata bavê xwe Mistefa Barzanî girt. Cenazeyê Mistefa Barzanî ji Dewletên Yekbûyî yên Amerîkayê anîn rojhilatê Kurdistanê û li Şinoyê hate veşartin.

-      Di kongreya nehem a Partiya Demokrat a Kurdistanê de, di sala 1979 de, Serok Barzanî wek serokê PDKê hate hilbijartin.

-      Di sala 1983 de rejîma Sedam Huseyn fermana komkujiya endamên eşîra Barzan da. Di encama wê fermana jenosîdê de 8000 Barzanî, ku 37 ji wan endamên nêzîk ên malbata Serok Barzanî bûn, li seranserê Iraqê di gorên komî de hatin veşartin.

-      Di salên heştêyî de Serok Barzanî di têkoşîna berdewam a ji bo mafên neteweyî yên gelê Kurdistanê de fermandariya hêzên Pêşmerge kir.

-      Di sala 1986 de Serok Barzanî pirtûka "Mistefa Barzanî û Tevgera Rizgarîxwaz a Kurd" bi zimanê erebî nivîsand. Ji wê demê ve pirtûk bo kurdî, tirkî, farisî û îngilîzî hatiye wergerandin.

-      Di 31 Rêbendana 1987 de Îdrîs Mistefa Barzanî, bira û hevrêyê temenê Mesûd Barzanî, li rojhilatê Kurdistanê koça dawî kir.

-      Serok Barzanî di sala 1988 de serkêşiya Şerê Xwakurkê li dijî rejîma Iraqê kir. Ew yek ji destanên herî mezin ên li dijî rejîma Sedam tê hesibandin, ji ber ku ji Bexdayê re bi zelalî nîşan da ku heta "Çareseriya Dawî" ya li dijî kurdan jî nikare wan ji daxwaza mafên wan ên neteweyî vegerîne.

-      Di 2 Gulana 1988 de Eniya Kurdistanê hate damezrandin, ku ji heşt partiyên siyasî yên sereke yên başûrê Kurdistanê pêk dihat. Hem Serok Mesûd Barzanî û hem jî Îdrîs Barzaniyê rehmetî di seranserê salên heştêyî de ji bo damezrandina Eniya Kurdistanê û yekkirina partiyên siyasî yên cuda yên Kurdistanê bê westan xebitîn.

-      Di sala 1991 de Serok Barzanî di Serhildana Kurdistanê ya li dijî rejîma Sedam Huseyn de roleke yekalîker lîst.

-      Di 7 Nîsana 1991 de Serok Barzanî serkêşiya Şerê Korê li dijî hêzên êrîşkar ên rejîma Iraqê kir. Di encama Şerê Korê de Iraqê nikarîbû li başûrê Kurdistanê zêdetir pêş ve biçe.

-      Di Newroza 1991 de, li bajarokê Koyê, Serok Barzanî banga hilbijartinan li Kurdistanê kir, ku rê li ber damezrandina Parlamentoya Kurdistanê û Hikûmeta Herêma Kurdistanê vekir.

-      Di Hezîrana 1991 de Xelata Mafên Mirovan ji aliyê Koma Hiqûqî ya Navneteweyî ya Mafên Mirovan ve ji Serok Barzanî re hate dayîn.

-      Di sala 1992 de Serok Barzanî wek endamê serkirdayetiya Kongreya Niştimanî ya Iraqê hate hilbijartin.

-      Piştî şerê navxweyî yê kurdan ê nîvê salên nodî, Serok Barzanî û Serokê rehmetî Celal Talebanî, bi çavdêriya Wezîra Derve ya wê demê ya Dewletên Yekbûyî yên Amerîkayê Madeleine Albright, di Îlona 1998 de li Washingtonê peymanek îmze kirin, da ku dawî li şer bînin û hewldanên li dijî rejîma Sedam Huseyn bidomînin.

-      Serok Barzanî di pêvajoya rakirina rejîma Sedam Huseyn ji desthilatê de roleke girîng lîst, bi rêya serokatiya xwe ya Partiya Demokrat a Kurdistanê, ku yek ji dijberên sereke yên rejîmê bû, û bi hevahengiya xwe ya nêzîk bi kom û kesayetiyên din ên dijber ên kurd, şîe û sunî re.

-      Têkoşîna Serok Barzanî ya ji bo mafên neteweyî yên kurdan di Iraqeke aştiyane û demokratîk de, ew di siyaseta Iraqê de wek serkirdeyekî sereke hiştiye. Ew têkoşîna berdewam ew gihandiye rêberên cîhanê, ji serokên Dewletên Yekbûyî yên Amerîkayê, serokwezîrên Brîtanya û Îtalyayê, serokên Fransayê, şêwirmendên Elmanyayê û rêberên hêzên din ên Ewropayê, heta rêberên din ên cîhanî û herêmî, da ku peyama rewa ya gelê Kurdistanê bigihîje cîhanê.

-      Di Tîrmeha 2003 de Serok Barzanî wek endamê Encûmena Desthilatdariyê ya Iraqê hate hilbijartin. Di wê demê de wî têkiliyên xwe bi gelek rêberên ereb re xurt kirin, ku gelek beriya 2003 bi wan re têkilî danîbûn, ji rêberên Kendavê, bi taybetî malbata Siûd, heta serokê Misrê û Şah Ebdullahê Urdunê.

-      Di 12 Hezîrana 2005 de Serok Barzanî bi piraniya dengên Parlamentoya Kurdistanê wek Serokê Herêma Kurdistanê hate hilbijartin.

-      Di heyama xwe ya yekem a Serokatiya Herêma Kurdistanê de, Serok Mesûd Barzanî têkiliyên dualî yên Herêma Kurdistanê bi welatên cuda yên cîhanê û rêxistinên navneteweyî re xurt kirin.

-      Wî çend caran bi Papa Benediktusê XVI û Papa Fransîs re civîn kirin û ji ber lêborîna olî ya Herêma Kurdistanê û helwesta Serok Barzanî ya li hember civakên Kildanî-Aşûrî yên Herêmê hate pesinandin.

-      Serok Barzanî û Serokê rehmetî Celal Talebanî di 1 Berfanbara 2004 de "Peymana Stratejîk" di navbera Partiya Demokrat a Kurdistanê û Yekîtiya Niştimanî ya Kurdistanê de îmze kirin. Ew peyman, ku armanca wê domandina têkoşîna aştiyane ya ji bo mafên kurdan di Iraqeke federal û demokratîk de bû, di deh salên piştre de bû sedemeke girîng a geşbûna Herêma Kurdistanê.

-      Serok Barzanî li Hewlêrê beşdarî gelek çalakiyan bû ku armanca wan xurtkirina têkiliyên kurd û ereban li Iraqê bû. Her wiha wî serdana gelek welatên erebî kir, di nav wan de Kuweyt, Qeter, Erebistana Siûdî, Misir, Urdun, Lîbya û Lubnan. Wî di sala 2009 de li Hewlêrê pêşwaziya Serokê Desthilata Niştimanî ya Filistînê Mehmûd Ebas kir.

-      Serok Barzanî her wiha bi gelek welatên Ewropayê re têkilî danîn, ku niha li Hewlêrê nûneratiyên wan ên dîplomatîk hene.

-      Serok Barzanî di pêşxistina têkiliyên bi Rûsyayê re roleke mezin lîst, ku çend serdanên Moskow û Saint Petersburgê jî di nav de bûn.

-      Di 25 Tîrmeha 2009 de Serok Barzanî ji bo heyama duyem wek Serokê Herêma Kurdistanê hate hilbijartin û 70% ji dengên gelê Herêma Kurdistanê bi dest xistin.

-      Di sala 2011 de Serok Barzanî li Romayê ji bo pêşxistina aştî û lêborîna olî Xelata Atlantîk (Atlantic Award) wergirt.

-      Di 22 Tîrmeha 2013 de Serok Barzanî serperiştiya civînekê kir bi 39 nûnerên partiyên siyasî yên her çar parçeyên Kurdistanê re, bi armanca amadekariya kongreyeke neteweyî ya hemû kurdan.

-      Di sala 2013 de Parlamentoya Kurdistanê ji bo dirêjkirina heyama Serokatiya Herêma Kurdistanê deng da.

-      Di sala 2014 de Serok Barzanî, wek fermandarê giştî yê hêzên çekdar ên Herêma Kurdistanê, serkêşiya şerên li dijî terorîstên hov ên DAIŞê kir.

-      Di dema şerê li dijî terorîstên DAIŞê de, hêzên Pêşmerge bûn sembola berxwedanê li hember hovîtiya terorîstan. Gelek rêberên cîhanê serdana Serok Barzanî kirin û hemûyan rola girîng a hêzên Pêşmerge di şerê man û nemanê yê li dijî terorîstên DAIŞê de pesinandin.

-      Di 7 Hezîrana 2017 de Serok Barzanî bi aliyên siyasî yên cuda yên Herêma Kurdistanê re civiya. Di civînê de Serok Barzanî ragihand ku Referanduma Serxwebûna Kurdistana Iraqê dê di 25 Îlona 2017 de were kirin.

-      Serok Barzanî di navbera Hezîran û Îlona 2017 de li seranserê Herêma Kurdistanê beşdarî gelek kombûnan bû ji bo piştgiriya referandumê.

-      Di 29 Cotmeha 2017 de Parlamentoya Kurdistanê ji bo dirêjkirina heyama Parlamentoya Kurdistanê û Serokatiya Herêma Kurdistanê deng da, lê Serok Barzanî ew qebûl nekir û dev ji Serokatiya Herêma Kurdistanê berda. Ew wek Serokê Partiya Demokrat a Kurdistanê ma, û xwediyê tekane navê din ê ku li cem wî pîroz e: Pêşmerge.

-      Serok Barzanî ji sala 1965 ve zewicî ye. Heşt zarokên wî hene: pênc kur û sê keç.

-      Serok Barzanî bi kurdî û erebî baş dizane û dikare bi îngilîzî û farisî jî biaxive.

-      Serok Barzanî ji xwendina pirtûkên dîrokî û leşkerî hez dike. Her wiha ew xwendevanekî dilsoz ê helbesta kurdî ya Melayê Cizîrî, Ehmedê Xanî û Wefayî ye.

-      Ew ji futbolê hez dike û kêfa wî ji avjenî û meşê re tê.

-      Serok Barzanî li ser rêbaza Şêx Ebdulselam Barzanî û Şêx Ehmed Barzanî, girîngiyeke mezin dide mijarên jîngehê.`,

  ckb: `سەرۆک مەسعود مستەفا بارزانی، لە بنەماڵەی بارزانە کە بنەماڵەیەکی ئایینی و نیشتمانی باشووری کوردستانە و ئەم بنەماڵەیە تێکۆشەرە زیاتر لە سەدەیەکە لە مەیدانی بزاڤی ڕزگاریخوازی کوردستاندا تێدەکۆشێت.

تەکیەی بارزان کە سەر بە تەریقەتی نەقشەبەندییە، ناوەندێکی هزریی نیشتمانی و ڕۆحی و کۆمەڵایەتی بووە.

خەباتی بارزان بە ڕابەرایەتی شێخ عەبدولسەلامی بارزانیی یەکەم و شێخ محەمەد بارزانی و شێخ عەبدولسەلام بارزانی دووەم و تا شێخ ئەحمەدی بارزانی کاریگەرییەکی گەورەی لە سەر بزاڤی ڕزگاریخوازی سەرانسەری کوردستان هەبووە.

بە ڕابەرایەتی مەلا مستەفا بارزانی نەمر شۆڕشی بارزان پێی نایە قۆناغێکی فراوانتر و پێشکەوتووتر و حیزب و دامودەزگای سەربازیی و ڕێکخراوەیی بە شێوەی کاریگەرتر خرانە خزمەت بزاڤی ڕزگاریخوازی نیشتمانی.

سەرۆک بارزانی لەدایکبووی ڕێکەوتی 16/8/1946، لە شاری مەهابادی پایتەختی کۆماری دیموکراتیی کوردستانە، ئەوەش هەمان ڕۆژە کە یەکەمین کۆنگرەی پارتی دیموکراتی کورد لە شاری بەغدا بەستراوە و تێیدا ژەنەڕاڵ مستەفا بارزانی نەمر وەک سەرۆکی پارتەکە هەڵدەبژێرێت.

پاش نسکۆی کۆماری دیموکراتیی کوردستان، لە ساڵی 1947 لەگەڵ ماڵباتەکەی و گشت باشوورییەکانی نێو کۆمار، دەگەڕێنرێتەوە باشووری کوردستان. لەولایشەوە، بارزانیی نەمر، لەگەڵ زیاتر لە 500 هەڤاڵیدا، ڕوو لە یەکێتی سۆڤێت دەکات و لەوێ دەگیرسێتەوە و تا ڕووخانی ڕژێمی شانشینی و دامەزراندنی کۆماری عێراق لە ساڵی 1958، ئینجا دەرفەتی گەڕانەوەی بۆ دەڕەخسێت. لە هەمان کاتدا شێخ ئەحمەدی بارزانیش لە بەندیخانە ئازاد دەکرێ.

بە دەستپێکی هێرشی سوپای عێراق بۆ سەر باشووری کوردستان لە ڕێکەوتی 11/9/1961دا، بە ناچاری خوێندن بەجێ دەهێڵێ و لە ڕێکەوتی 20ی ئایاری 1962دا پەیوەندی بە ڕیزەکانی هێزی پێشمەرگەوە دەکات.

ساڵی 1967 یەکێک لە دامەزرێنەران و سەرپەرشتیاری "دەزگای پاراستن" بووە لە شۆڕشی ئەیلولدا.

ساڵی 1970 ئەندامی شاندی دانوستانکاری شۆڕشی ئەیلول و حکومەتی عێراق بووە.

ساڵی 1970 لەلایەن نوێنەرانی کۆنگرەی هەشتەمی پارتی دیموکراتی کوردستانەوە بە ئەندامی کۆمیتەی ناوەندی هەڵبژێردراوە و دواتر بە ئەندامی یەدەگی مەکتەبی سیاسی دەستنیشان کراوە.

دوو مانگ دوای نسکۆ، بە ڕاوێژ لەگەڵ سەرۆک مستەفا بارزانیدا و بە هاوڕێیەتی خوالێخۆشبوو ئیدریس بارزانی جوانەمەرگ لەگەڵ کۆمەڵێک سەرکردە، فەرماندە و کادیری پێشکەوتوودا، بناغەی "سەرکردایەتیی کاتی"ی پارتی دیموکراتی کوردستان دادەڕێژێتەوە.

لە نێوان ساڵانی 1976 ـ 1979دا، لە ئەمەریکا لە خزمەت سەرۆک مستەفا بارزانیی باوک و ڕابەردا بوو کە بە مەبەستی چارەسەری نەخۆشی لە وڵاتە یەکگرتووەکانی ئەمەریکا بووە.

لە سەرەتای ساڵی 1979 بەمەبەستی هەڵسەنگاندن و ڕێکخستنەوەی کاروباری حزب، هەروەها بۆ ئەنجامدانی دیدارێک لەگەڵ نووسینگەی ئیمام خومەینی لە پاریس بەمەبەستی هەماهەنگی و کاری هاوبەش دژی ڕژێمی شای ئێران، سەردانی ڤییەننا دەکات. لەو کاتەدا لە ڤییەننای پایتەختی نەمسا، لەلایەن دەستەیەک بکوژی دەزگای هەواڵگریی عێراقەوە هەوڵی تیرۆرکردنی درا و دوو لە یاوەرەکانی بریندار بوون.

دوای سەرکەوتنی شۆڕشی گەلانی ئێران و ڕووخانی ڕژێمی محەمەد ڕەزا شای پەهلەوی لە ساڵی 1979دا، سەرۆک بارزانی گەڕاوەتەوە بۆ شاری تاران و لەوێ هەواڵی کۆچی دوایی باوکی پێ دەگات، لەگەڵ ئیدریس بارزانی ئامادەسازی بۆ هێنانەوەی تەرمەکەی بۆ ڕۆژهەڵاتی کوردستان دەکەن و لە شارۆچکەی شنۆ ڕێوڕەسمی بەخاکسپاردنی ئەنجام درا.

ڕێزدار مەسعود بارزانی لە کۆنگرەی نۆیەمی پارتی دیموکراتی کوردستان، لە ساڵی 1979دا، لەلایەن نوێنەرانی کۆنگرەوە بە سەرۆکی پارتی دێتە هەڵبژاردن و دەبێتە دووەمین سەرۆک لە مێژووی پارتی دیموکراتی کوردستاندا.

ساڵی 1983، لە پرۆسەی ئەنفالی بارزانییەکاندا، 37 کەس لە ئەندامانی بنەماڵەکەی لەگەڵ 8000 کەسی ناوچە و عەشیرەتەکەی، لەلایەن ڕژێمی سەدام حوسێنەوە لە بیابانەکانی ناوەڕاست و خوارووی عێراقدا لەناو دەبرێن و لە گۆڕی بەکۆمەڵدا شوێنبزر دەکرێن.

لە هەشتاکانی سەدەی ڕابردوودا، لە چوارچێوەی ڕێکخستنەوە و بەردەوامیدان بە خەبات و تێکۆشانی ناوخۆ، سەرۆک بارزانی چەندەها جار لەگەڵ پێشمەرگە سەردانی ناوچە جیاجیاکانی باشووری کوردستان کردووە.

ساڵی 1986 یەکەمین بەرهەمی خۆی لە بواری خەباتی بارزانی و مێژووی پارتیدا، لە ژێر ناونیشانی بارزانی و بزووتنەوەی ڕزگاریخوازی کورد لە سێ بەرگدا و بە زمانی عەرەبی لە چاپ دەدات، کە تاکو ئێستا چەندین جار پێداچوونەوەی بۆ کردووە و بۆ سەر زمانەکانی کوردی بە هەردوو دیالێکتی کرمانجی سەروو و کرمانجی ناوەڕاست، تورکی و فارسی و ئینگلیزی وەرگێڕدراوە.

لە 31/1/1987 بەڕێز ئیدریس بارزانی برای سەرۆک بارزانی کە هەڤاڵ و هاوشانی بەردەوامی سەرۆک لەو خەباتە سەختەدا بوو لە ناوچەی سلیڤانەی سەر بە شاری ورمێی ڕۆژهەڵاتی کوردستان کۆچی دوایی دەکات.

ساڵی 1988 فەرماندەیی گشتی "داستانی خواکوڕک"ی کردووە.

لە ساڵانی ١٩٨٠ تا ١٩٨٧ ڕۆڵی هەریەکە لە مەسعود بارزانی و ئیدریس بارزانی برای، لە سەرکردایەتیکردنی شۆڕشی گوڵان و دامەزراندنی چەندین بەرەی سیاسی لەنێوان لایەنە بەرهەڵستکارەکانی عێراق زۆر بەرچاو بوو، کە دیارترینیان پێکهێنانی بەرەی کوردستانی بوو.

بەرەی کوردستانی لە ڕۆژی ٢ی ئایار ساڵی ١٩٨٨ ڕاگەیەندرا، لە (٨) حزبی باشووری کوردستان پێکهاتبوو: پارتی دیموکراتی کوردستان، یەکێتی نیشتمانی کوردستان، حسک، پاسۆک، پارتی گەل، حیزبی زەحمەتکێشانی کوردستان، حیزبی شیوعی کوردستان-عێراق، بزووتنەوەی دیموکراتی ئاشووری. مەبەست لە پێکهێنانی بەرەی کوردستانی کار و خەباتی پێکەوەیی بوو بۆ بەرەنگاربوونەوەی ڕژێمی بەعس لە عێراق کە لەو سەردەمەدا کردەوە دژ بە مرۆڤایەتییەکانی بەرامبەر بە گەلی کوردستان و شۆڕشەکەی گەیاندبووە ئەوپەڕی دڕندەیی.

شەهید ئیدریس بارزانی بە ئەندازیاری دروستکردنی بەرەی کوردستانی دادەندرێت و سەرۆک مەسعود بارزانی ڕۆڵێکی گرنگ و یەکلاکەرەوەی بینی لە دامەزراندن و بەڕێوەبردنی ئەو بەرەیەدا، بەتایبەتییش لەکاتی سەرپەرشتیکردنی ڕاپەڕینی بەهاری ١٩٩١ ـی گەلی کوردستاندا.

ساڵی 1989 لە کۆنگرەی دەیەمی پارتی دیموکراتی کوردستاندا، لەلایەن نوێنەرانی کۆنگرەوە بۆ جاری دووەم بە تێکڕای دەنگ بە سەرۆکی پارتی هەڵبژێردراوەتەوە.

لە ڕاپەڕینی ساڵی 1991دا، ڕابەری مەیدانیی بەرەی کوردستانی بووە و پلانی دەرپەڕاندنی هێزەکانی عێراقی لە باشووری کوردستان داناوە.

لە 7ـی 4ـی 1991 لە دەربەندی کۆڕێ سەرپەرشتیی هێزی پێشمەرگەی کوردستانی کردووە کە تێیدا پێشمەرگە داستانێکی مەزن و مێژوویی تۆمار کرد و هێرشی هێزەکانی بەعسی لە کۆڕێ تێکشکاند، داستانی کۆڕێ وەرچەرخانێکی مێژوویی بوو لە خەباتی بەرخودان و ڕزگاریخوازی گەلی کوردستان.

لە مانگی ئایاری ساڵی 1991دا، لە دوای کۆڕەو، سەرۆکایەتی شاندی بەرەی کوردستانی بۆ شاری بەغدا کردووە و بە مەبەستی دانوستان بۆ بەدەستهێنانی مافی کورد، لەگەڵ سەرانی ڕژێمی عێراقدا گفتوگۆی کردووە، بەڵام لە دوای چەندین خول دانوستانەکان بێ ئەنجام بووە.

لە نەورۆزی ساڵی 1991 لە شارۆچکەی کۆیەوە، داوای هەڵبژاردنی ئەنجومەنی نیشتمانیی کوردستان و دامەزراندنی حکومەتی کوردستانی کردووە.

لە یەکەمین هەڵبژاردنی کوردستاندا لە ساڵی 1992، خۆی بۆ ڕێبەرایەتی هەڵدەبژێرێ و دەنگی یەکەمی بەدەست هێناوە، بەڵام کێشە ناوخۆییەکان و ڕەچاوکردنی دۆخی ناوخۆ ئاستەنگ بوون لە یەکلاکردنەوەی ئەنجامی ئەم هەڵبژاردنە.

لە ڕێکەوتی 19/6/1991دا، لەلایەن ڕێکخراوی چاودێری مافی مرۆڤەوە خەڵاتی ئاشتیی بە گەلی کوردی پێ بەخشراوە. دواتر لەلایەن بەڕێزیانەوە خەڵاتەکە پێشکەش بە خاتوو دانیاڵ میتێران کرا.

ساڵی 1992 ئەندامی سەرۆکایەتیی کۆنگرەی نیشتمانیی عێراقی INC بووە.

لە شوباتی 1992 لە لەندەن لەلایەن جۆن مەیجەر سەرۆکوەزیرانی بریتانیا پێشوازی لێ کراوە.

لە ساڵی 1993دا، لە کۆنگرەی یازدەیەمی پارتی، کە بە بەشداری (2167) نوێنەر لە شاری هەولێر بەڕێوەچوو، بە سەرۆکی پارتی هەڵبژێردراوەتەوە.

پاش هەڵگیرسانی شەڕی ناوخۆ لە باشووری کوردستاندا، هەموو هەوڵەکانی خۆی خستەگەڕ تا ڕێگە لەو شەڕە ماڵوێرانکەرە بگرێت. لە ڕێکەوتی 17/9/1998 بە ئامادەبوونی بەڕێز خاتوو مادلین ئۆلبرایت، وەزیری دەرەوەی وڵاتە یەکگرتووەکانی ئەمەریکا، لەگەڵ بەڕێز جەلال تاڵەبانی ڕێکەوتننامەی ئاشتیی واشنتۆنیان ئیمزا کرد.

لە ڕێکەوتی 15/10/1998 لە بارەگای پارتی سۆسیالیستی فەڕەنسا لەلایەن بەڕێز فڕانسوا هۆلاند، سکرتێری گشتی پارتی سۆسیالیستی فەڕەنسا پێشوازیی لێ کرا.

لە ڕێکەوتی 20/10/1998یش لەلایەن سەرۆکی پەرلەمان و وەزیری دەرەوەی بەلجیکاوە پێشوازیی لێ کرا.

لە ڕێکەوتی 6ـ14/10/1999 لە کۆنگرەی دوازدەیەمی پارتی دیموکراتی کوردستاندا، کە بە بەشداری (1473) نوێنەر لە هەولێر بەڕێوەچوو، لەلایەن ئەندامانی کۆنگرەوە بۆ جاری چوارەم بە تێکڕای دەنگ بە سەرۆکی پارتی هەڵبژێردرایەوە.

لەم قۆناغە بە دواوە ئەرک و دیپلۆماسییەتی سەرکردایەتی سیاسیی کورد هەنگاوی گەورە دەنێت و بەرپرسیارێتی و دیدار و چاوپێکەوتنەکانی سەرۆک مەسعود بارزانی لە ئاستی ناوخۆ و نێودەوڵەتیدا گەشەکردنێکی بەرچاو بەخۆوە دەبینێت، کە ئەمە بەشێک لەو چالاکی و ئەرک و دیدارانەیە:

8 جار لەگەڵ سەرۆکی ئەمەریکا کۆبۆتەوە. 4 جار لەگەڵ جۆرج بوش کە دوو جار لە کۆشکی سپی بووە 25/10/2005 و 14/12/2008، هەروەها 27/11/2003 لە بەغدا و 3/9/2007 لە بنکەی سەربازیی عەین ئەلئەسەد لە سنووری ئۆردۆن. هەروەها 4 جار لەگەڵ باراک ئۆباما کۆبۆتەوە کە 3 جار لە کۆشکی سپی بووە 26/01/2010 و 04/04/2012 و 5/5/2015، هەروەها 07/04/2009 لە بەغدا.

پێنج جار دیداری لەگەڵ سەرۆککۆماری فەڕەنسا هەبووە کە دوو جاریان لە هەولێر بووە. لە مانگی ئاداری 1992 لە پاریس چاوی بە فڕانسوا میتێران سەرۆککۆماری فەڕەنسا کەوتووە. لە 12/9/2014 لە شاری هەولێر پێشوازیی لە بەڕێز فڕانسوا هۆلاند، سەرۆککۆماری فەڕەنسا کردووە. لە 2/1/2017 لە فڕۆکەخانەی نێودەوڵەتی هەولێر، بۆ جاری دووەم پێشوازیی لە بەڕێز فڕانسوا هۆلاند سەرۆککۆماری فەڕەنسا کردووە. لە 21/2/2016 لە کۆشکی ئەلیزێ، لەلایەن بەڕێز فڕانسوا هۆلاند سەرۆککۆماری فەڕەنساوە پێشوازیی لێ کراوە. لە 10/2/2015 لە کۆشکی ئەلیزێ، لەلایەن بەڕێز فڕانسوا هۆلاند سەرۆککۆماری فەڕەنساوە پێشوازیی لێ کرا.

چەندین جار لەگەڵ جێگرانی سەرۆکی ئەمەریکا کۆبۆتەوە. لەگەڵ ئال گۆر جێگری بیل کلینتۆن، دیک چێنی جێگری جۆرج بوش و جۆ بایدن جێگری باراک ئۆباما.

سێ جار لە ڤاتیکان پێشوازی لێ کراوە. لە 2005/11/14 و 28/2/2009 لەلایەن قەداسەتی پاپا بەنەدیکتی شازدەیەم، پاپای ڤاتیکان و لە 30/5/2014 لەلایەن قەداسەتی پاپا فرانسیسی یەکەم پێشوازی لێ کراوە و دیدار و گفتوگۆی درێژخایەن لە نێوانیاندا هەبووە بە تایبەت ژیان و گوزەرانی ئەو مەسیحییانەی کە بە هۆی داعشەوە کوردستان پەنای دابوون. لە سەر ئاستی دیپلۆماسیش چەندین شاندی باڵا بە نوێنەرایەتی پاپای ڤاتیکان سەردانی سەرۆک بارزانیان کردووە.

سێ جار لە هەولێر پێشوازیی لە سکرتێری گشتیی ڕێکخراوی نەتەوە یەکگرتووەکان کردووە. لە 24/7/2014 لە هەولێر پێشوازیی لە بەڕێز بان کی مۆن سکرتێری گشتی کۆمەڵەی نەتەوە یەکگرتووەکان کرد. لە 26/3/2016 لە هەولێر پێشوازیی لە بەڕێز بان کی مۆن، سکرتێری گشتیی نەتەوە یەکگرتووەکان کرد. لە 30/3/2017 لە هەولێر پێشوازی لە ئەنتۆنیۆ گۆتێرێس سکرتێری گشتیی ڕێکخراوی نەتەوە یەکگرتووەکان کرد.

لە 31/10/2005 لەلایەن تۆنی بلێر سەرۆکوەزیرانی بریتانیاوە پێشوازی لێ کرا.

لە 13/11/2005 لەلایەن سیلڤیۆ بێرلسکۆنی سەرۆکوەزیرانی ئیتاڵیاوە پێشوازیی لێ کرا.

چەندین دیداری لەگەڵ سەرۆککۆمار و سەرۆکوەزیرانی تورکیادا هەبووە. لەوانە پێنج جار لەگەڵ سەرۆککۆماری تورکیا دیداریان هەبووە. لە شوباتی 1992 لەلایەن تورگوت ئۆزاڵ سەرۆککۆماری تورکیا لە ئەنکارا پێشوازی لێ کرا و یەکەم جار بوو میوانێکی فەرمی بە جلکی کوردییەوە پێشوازی لێ بکرێت. لە 14/7/2014 لە کۆشکی کۆماریی تورکیا، لەلایەن عەبدوڵا گویلی سەرۆککۆمار پێشوازیی لێ کرا. لە 9/12/2015 ڕەجەب تەیب ئەردۆغان سەرۆککۆماری تورکیا لە کۆشکی سەرۆکایەتیی پێشوازی لە سەرۆک بارزانی کرد. لە 23/8/2016 لە کۆشکی کۆماریی تورکیا، لەلایەن سەرۆککۆماری تورکیا، ڕەجەب تەیب ئەردۆغانەوە پێشوازی لێ کرا. لە 26/2/2017، بە سەردانێکی فەرمی گەیشتە تورکیا، کە بۆ یەکەم جار ئاڵای کوردستان لە فڕۆکەخانەی ئیستانبوڵ بۆ پێشوازیی لە سەرۆک بارزانی هەڵکرابوو، و لەو سەردانەدا لەگەڵ ڕەجەب تەیب ئەردۆغان لە ئیستانبوڵ کۆبوونەوە.

دە جار دیداری لەگەڵ سەرۆکوەزیرانی تورکیا هەبووە. شوباتی 1992 لەلایەن سولەیمان دەمیرێل سەرۆکوەزیرانی تورکیا بۆ یەکەمین جار بە جلی کوردی پێشوازی لێ کرا. لە 6/10/2000 و 8/5/2001 لە کۆشکی سەرۆکوەزیرانی تورکیا، لەلایەن بولانت ئەجەوید سەرۆکوەزیرانی تورکیاوە پێشوازیی لێ کراوە لە 2011/3/29 لە فڕۆکەخانەی هەولێر پێشوازیی لە ڕەجەب تەیب ئەردۆغان سەرۆکوەزیرانی تورکیا کرد. لە 16/11/2013 سەرۆک بارزانی و ڕەجەب تەیب ئەردۆغان سەرۆکوەزیرانی تورکیا لە ئامەد بەشداریی مەراسیمێکی جەماوەریی فراوانیان کرد، کە بە ئامادەبوونی سەدان هەزار کەس لە هاووڵاتیانی ئامەد بەڕێوەچوو و تیایدا ئاڵای کوردستان دەشەکایەوە. لە 14/7/2014 لە کۆشکی سەرۆکوەزیرانی تورکیا، لەلایەن ڕەجەب تەیب ئەردۆغان سەرۆکوەزیرانەوە پێشوازیی لێ کرا. لە 21/11/2014، لە هەولێر پێشوازیی لە دکتۆر ئەحمەد داودئۆغلو، سەرۆکوەزیرانی تورکیا کردووە. لە 9/12/2015 ئەحمەد داودئۆغلو سەرۆکوەزیرانی تورکیا لە کۆشکی سەرۆکایەتیی وەزیرانی تورکیا پێشوازی لە سەرۆک بارزانی کرد. لە 2017/1/8 لە هەولێر، پێشوازی لە بینالی یڵدرم سەرۆکوەزیرانی تورکیا و شاندێکی یاوەری کرد کە لە ژمارەیەک لە وەزیران و بەرپرسانی باڵای کۆماری تورکیا پێکهاتبوو. لە 27/2/2017 لە شاری ئەنکارا، لەلایەن بینالی یڵدرم سەرۆکوەزیرانی تورکیا، بە دانانی ئاڵای کوردستانەوە، پێشوازی لە سەرۆک بارزانی کرا.

سەرۆک بارزانی چەندین دیداری لەگەڵ ڕابەری کۆماری ئیسلامیی ئێران و سەرۆککۆمار و بەرپرسانی دیکەی کۆماری ئیسلامیی ئێراندا هەبوو. لەوانە لە مانگی ئایاری 1979 لەگەڵ کاک ئیدریس بارزانی لە شاری قومی ئێران چاوی بە ئایەتوڵڵا خومەینی ڕابەری شۆڕشی ئیسلامیی ئێران دەکەوێت. لە 2011/10/31 لە تاران، ئایەتوڵڵا عەلی خامەنەیی ڕابەری باڵای شۆڕشی ئیسلامیی ئێران، پێشوازیی لە سەرۆک بارزانی کرد. پێنج جار لەلایەن سەرۆککۆماری ئێرانەوە پێشوازیی لێ کراوە. ساڵی 1995 هاشمی ڕەفسنجانی سەرۆککۆماری ئێران پێشوازی لە سەرۆک بارزانی کرد. دوو جار لە کۆشکی کۆماریی ئێران لەلایەن بەڕێز سەید محەمەد خاتەمی، سەرۆککۆماری ئێرانەوە پێشوازیی لێ کراوە: 10/12/2002 و 25/9/2004. دوو جاریش لەلایەن دکتۆر مەحموود ئەحمەدی نەژاد، سەرۆککۆماری ئێران، پێشوازیی لێ کراوە: لە 2008/10/23 و 2011/10/31. لەگەڵ چەندین دیداری تر لەگەڵ بەرپرسانی دیکەی باڵای کۆماری ئیسلامیی ئێران.

لە 14/10/2003 لە کۆشکی کۆماریی میسر لەلایەن حوسنی موبارەک، سەرۆککۆمارەوە پێشوازیی لێ کراوە. ڕۆژی 6/7/2010 سەرۆک بارزانی لە کۆشکی کۆماریی لەلایەن حوسنی موبارەک سەرۆککۆماری میسرەوە پێشوازی لێ کرا. لە 22/5/2015 لە پەراوێزی دانیشتنەکانی کۆڕبەندی ئابووریی جیهانیی دەریای مردووی ئۆردۆن سەرۆک بارزانی لەگەڵ عەبدولفەتاح سیسی سەرۆکی کۆماری میسر کۆبۆوە.

لە ساڵانی 1982 هەتا 1996، لە کۆشکی کۆماری سوریا چەندین جار لەلایەن سەرۆککۆمار، حافز ئەسەدەوە پێشوازیی لێ کراوە. هەروەها لە 20/10/2003 و 18/10/2004 لە کۆشکی کۆماریی سوریا لەلایەن بەشار ئەسەد سەرۆککۆمارەوە پێشوازیی لێ کراوە.

سەرۆک بارزانی سێ جار بانگهێشتی سعوودیە کراوە. جاری یەکەم لە ئایاری 1993 لەلایەن شا فەهد بن عەبدولعەزیز شای عەرەبستانی سعوودییەوە پێشوازی لێ کرا. لە 13ـی 3ـی 2007 لەلایەن شا عەبدوڵڵا شای سعوودییەوە پێشوازی لێ کرا و جاری دووەم لەچوارچێوەی سەردانێکی فەرمی بۆ شانشینی سعوودیە لە 1/12/2015 شا سەلمان عەبدولعەزیز لە کۆشکی پاشایەتی لە شاری ڕیاز پێشوازی لە سەرۆک بارزانی کرد.

سەرۆک بارزانی پەیوەندییەکی توندی دۆستانەی لەگەڵ بەڕێز جەلالەتی شا عەبدوڵڵا کوڕی حوسێن شای ئۆردۆن هەیە و چەندین جار دیدار و پەیوەندیی تەلەفۆنییان هەبووە. لە 19/3/2007، 5/5/2014، 21/5/2015، 18/5/2017 لە کۆشکی حوسێنییەی عەمانی پایتەختی ئۆردۆن جەلالەتی شا عەبدوڵڵای دووەمی شای ئۆردۆن پێشوازی لە سەرۆک بارزانی کردووە. لە 22/5/2015 لەگەڵ شا عەبدوڵڵا بەشدارییان لە پێشانگای سۆفێکس کرد. لە 21ـی 5ـی 2015 لە یەکەم ڕۆژی کۆڕبەندی ئابووریی جیهانی، کۆبوونەوەیەک لەنێوان سەرۆک بارزانی و جەلالەتی شا عەبدوڵڵای پاشای شانشینی ئۆردۆن بەڕێوەچوو. لە 12/2/2016 لە پەراوێزی کۆنفڕانسی ئاساییشی میونشن 2016 سەرۆک بارزانی و شا عەبدوڵڵا کۆبوونەوە.

لە 13/10/2000 لەلایەن بەڕێز هاینز فیشەر سەرۆکی پەرلەمانی نەمسا پێشوازیی لێ کراوە.

لە ڕێکەوتی 3/10/2001 لە پیرمام (هەولێر) پێشوازیی لە بەڕێز خاتوو دانیاڵ میتێران، خاتونی یەکەمی فەڕەنسا، کرد کە بە "دایکی کوردان" ناسرابوو.

لە ڕۆژانی 14ـ 16/12/2002 بەشداریی کۆنگرەی لەندەنی بۆ ئۆپۆزیسیۆنی عێراقی دژ بە ڕژێمی سەدام حوسێن کردووە.

لە ڕێکەوتی 28/4/2003 بە مەبەستی چەسپاندنی فیدراڵیزم بۆ کورد، بە سەرپەرشتی شاندێک بەشداری کۆنگرەی بەغدای کردووە.

لە ڕێکەوتی 13/7/2003 بە ئەندامی ئەنجومەنی دەسەڵاتدارێتی نیشتمانیی عێراقی دەستنیشان کراوە.

لە ساڵانی 1984 هەتا 2008 چەندین جار لەگەڵ موعەممەر قەزافی سەرۆکی لیبیا کۆبووەتەوە.

لەگەڵ میری دەوڵەتی کوێت و میری دەوڵەتی قەتەر دیداری هەبووە کە لە 3/2/2009 میری دەوڵەتی کوێت بەڕێز شێخ سەباح ئەحمەد ئەلجابر ئەلسەباح لە کۆشکی بەیان پێشوازی لە سەرۆک بارزانی کردووە و دیدار و گفتوگۆیان هەبووە و لە 8/2/2009 لە تەلاری دیوانی ئەمیری لەلایەن بەڕێز شێخ حەمەد بن خەلیفە ئال سانی میری دەوڵەتی قەتەرەوە پێشوازی لێ کراوە.

لە ڕۆژانی 26 و 27/3/2004 لە ژێر چاودێری سەرۆک بارزانی، کۆنگرەی ئاشتبوونەوەی نیشتمانی عێراقی لە شاری هەولێر دەستی پێ کرد.

لە ڕێکەوتی 18/3/2004 لە ژێر چاودێری سەرۆک بارزانی، کۆنگرەی دیالۆگی کوردی ـ عەرەبی لە شاری هەولێر دەستی پێ کرد.

لە ڕێکەوتی 1/4/2004 بە سەرۆکی ئەنجومەنی دەسەڵاتدارێتی عێراق لەلایەن ئەنجومەنەوە، هەڵبژێردراوە.

لە ڕێکەوتی 1/12/2004 لە شارەدێی پیرمام لەگەڵ بەڕێز جەلال تاڵەبانی، سکرتێری گشتی یەکێتیی نیشتمانیی کوردستان واژویان لەسەر "ڕێکەوتننامەی ستراتیجی" بۆ پرسە نیشتمانییەکان کردووە.

لە ڕێکەوتی 12/6/2005 بە بڕیاری ئەنجومەنی نیشتمانیی کوردستان و دەنگی زۆرینەی پەرلەمانتاران بە سەرۆکی هەرێمی کوردستان هەڵبژێردراوە.

لە ڕێکەوتی 25/10/2005 لە کۆشکی کۆماریی وڵاتە یەکگرتووەکانی ئەمەریکا، لەلایەن بەڕێز جۆرج بوشی سەرۆککۆماری ئەمەریکاوە پێشوازیی لێ کراوە. لەم دیدارەدا سەرۆک بارزانی وەک یەکەم جار لە مێژووی دیپلۆماسیی کوردیدا بە جلی کوردییەوە لە کۆشکی سپی ئامادەی دیدارەکە بوو.

لە ڕێکەوتی 14/11/2005 لە کۆشکی ڤاتیکان لەلایەن بەڕێز پاپا بەنەدیکتی شازدەیەم، پێشەوای کاتۆلیکیی جیهانی، پێشوازیی لێ کراوە.

لە ڕێکەوتی 13/11/2005 لە کۆشکی سەرۆکوەزیرانی ئیتاڵیا، لەلایەن بەڕێز سیلڤیۆ بێرلسکۆنی سەرۆکوەزیرانی ئیتاڵیا و دواتر لە تەلاری ئەنجومەنی نیشتمانیی ئیتاڵیا لەلایەن بەڕێز پیەر فێردیناندۆی سەرۆکی ئەنجومەنی نیشتمانیی ئیتاڵیاوە پێشوازیی لێ کراوە.

ڕۆژی 11/3/2008 کۆنگرەی یەکێتی پەرلەمانی عەرەبی لە هەولێر دەستی بە کارەکانی کرد و ڕۆژی 15/3/2008 سەرۆک بارزانی لە دانیشتنی کۆتایی کۆنگرەکەدا وتارێکی پێشکەش کرد.

ڕۆژی دووشەممە 13/4/2009 لە هەولێر، سەرۆک بارزانی پێشوازی لە مەحموود عەباس سەرۆکی دەسەڵاتی فەلەستین کرد. هەروەها لە 22/5/2015 لە پەراوێزی دیدارەکانی کۆڕبەندی ئابووریی جیهانیی دەریای مردوو لە وڵاتی ئۆردۆن سەرۆک بارزانی، لەگەڵ مەحموود عەباس سەرۆکی فەلەستین کۆبۆوە.

لە ڕێکەوتی 25/7/2009 لە هەڵبژاردنی گشتی و ڕاستەوخۆدا، بە 70% ـی دەنگی گەل، بە سەرۆکی هەرێمی کوردستان هەڵبژێردراوەتەوە.

ساڵی 2010 بۆ جاری پێنجەم لە کۆنگرەی سێزدەیەمی پارتی دیموکراتی کوردستاندا، بە تێکڕای دەنگی نوێنەرانی کۆنگرە، بە سەرۆکی پارتیی هەڵبژێردراوە و شایانی باسە لەم کۆنگرەیەدا لەبەردەم تێکڕای میوانە بیانی و ناوخۆییەکانیدا، بە ئاشکرا باس لە مافی بڕیاری چارەنووس بۆ کورد، کرا.

ڕۆژی 1/10/2010 بەشداریی لە کۆنگرەی هاوپەیمانە دیموکراتەکان لە ڕۆما کرد و وتارێکی پێشکەش کرد.

22/2/2011 لە مەراسیمێکی تایبەتدا لە "ڕۆما"ی پایتەختی وڵاتی ئیتاڵیا، مەدالیای Atlantic Award بە سەرۆک بارزانی بەخشرا.

ڕۆژی چوارشەممە 20/2/2013 سەرۆک پۆتین سەرۆکی ڕووسیای ئیتحادی پێشوازی لە سەرۆک بارزانی کرد.

ڕۆژی 20/06/2013 لە پەراوێزی کاروبارەکانی کۆڕبەندی نێودەوڵەتی ئابووری سان پیترسبۆرگ لە وڵاتی ڕووسیا، سەرۆک بارزانی و سێرگێ لاڤرۆف وەزیری دەرەوەی ڕووسیا کۆبوونەوە.

ڕۆژی دووشەممە 22/7/2013 لە نووسینگەی سەرۆکی هەرێمی کوردستان و بە ئامادەبوونی 39 لایەنی سیاسیی هەر چوار پارچەی کوردستان، لەسەر داوا و بە سەرپەرشتیی سەرۆک مەسعود بارزانی، کۆبوونەوەیەک بۆ باسکردنی هەنگاوەکانی بەستنی کۆنگرەی نەتەوەیی کورد و دانانی لیژنەی ئامادەکاری ئەنجام درا.

لە ساڵی 2013 پەرلەمانی کوردستان بە زۆرینەی دەنگی پەرلەمانتاران و ڕەزامەندی زۆربەی فراکسیۆنەکان، ماوەی سەرۆکایەتی هەرێمی بۆ دوو ساڵ درێژ کردەوە. هەرچەندە بەڕێز مەسعود بارزانی لەم درێژکردنەوەیە ڕازی نەبوو بەڵام لەبەر ئاشتەوایی نیشتمانی ئەرکەکەی لە ئەستۆ گرتەوە.

ساڵی 2014 لە شەڕی دژ بە داعشدا، فەرماندەی گشتی هێزی پێشمەرگەی کوردستان بووە و تا تێکشکاندنی ئەم هێزە لە ئەرکەکەی بەردەوام بووە. سەرۆک بارزانی لە میانەی ساڵانی شەڕی داعش بە شێوەیەکی بەردەوام سەردانی هەر هەشت میحوەری بەرەکانی جەنگی دەکرد.

سەرۆک بارزانی لە ماوەی شەڕی ڕووبەڕووبوونەوەی تیرۆریستاندا، وەک فەرماندەی گشتیی هێزی پێشمەرگەی کوردستان، جگە لە ئەرکی ڕێکخستنەوەی هێزی پێشمەرگە و دابەشکردنی میحوەرەکان، سەرکردایەتیی شەڕی دژی تیرۆریستانی دەکرد و ڕاستەوخۆ سەرپەرشتیی و فەرماندەیی هەڵمەتەکانی پێشمەرگەی بۆ ئازادکردنی ڕەبیعە، زوممار، چیای زەرتک، بەنداوی مووسڵ، چیای شنگال و حەوزی عەوێنات و شاری شنگالی کرد. پلانی ئازادکردنی زوممار و حەوزی عەوێنات و چیای شنگال و شاری شنگال، کە سەرۆک بارزانی داڕێژەریان بوو ڕاستەوخۆش فەرماندەیی کردن. لەڕووی کات و چۆنییەتیی جێبەجێکردنی ئەو پلانانەوە، داستانی بێ وێنە بوون.

لە ڕێکەوتی 20/8/2014 پێشوازی لە بەڕێز ماتیۆ ڕێنزی، سەرۆکوەزیرانی ئیتاڵیا کردووە.

لە ماوەی شەڕی داعشدا، هەولێر ترافیکێکی قورسی دیپلۆماسی بەخۆیەوە دیت و بەرپرسانی باڵای ئەمەریکا و دەوڵەتانی ئەورووپا، بەتایبەتی وەزیرانی بەرگری و دەرەوەی زۆربەی وڵاتانی ئەندام لە هاوپەیمانێتی دژی داعش و باڵیۆزی ئەو دەوڵەتانە لە عێراق، سەردانی کوردستانیان دەکرد و لەگەڵ سەرۆک بارزانی کۆ دەبوونەوە. لەوانە: ئەمەریکا، بریتانیا، فەڕەنسا، کەنەدا، ئیتاڵیا، بەلژیکا، نەمسا، چیک، هەنگاریا، سوێد، نەرویج، ژاپۆن، و...

ساڵی 2015 ئەنجومەنی نیشتمانیی کوردستان دۆسیەی سەرۆکایەتی هەرێمی کوردستانی خستە بەردەستی ئەنجومەنی شورای کوردستان بۆ ئەوەی بە شێوەیەکی یاسایی چارەسەری بکات، ئەوانیش پاش لێکۆڵینەوە لە بارودۆخەکە، بەهۆی نالەباربوونی بارودۆخی وڵات و نزیکبوونی هێزەکانی داعش لە شارە گەورەکانی کوردستان، بڕیاری درێژکردنەوەی ماوەی سەرۆکایەتی هەرێمیان بۆ دوو ساڵی تر دا، بەڕێزیشیان لەبەر هەستیاری دۆخەکە و پشتگەرمیی پێشمەرگە لە ئەرکەکەی بەردەوام بوو.

لە ڕێکەوتی 11/1/2015 پێشوازیی لە بەڕێز پیتەر ماورێر سەرۆکی کۆمیتەی نێونەتەوەیی خاچی سوور کرد.

لە ڕێکەوتی 13/2/2015 لە کۆشکی کۆماری، لەلایەن بەڕێز هاینز فیشەر سەرۆککۆماری نەمساوە پێشوازیی لێ کرا.

لە ڕێکەوتی 11/5/2015 لەلایەن هەریەک لە بەڕێز ڤیکتۆر ئۆربان، سەرۆکوەزیرانی هەنگاریا و بەڕێز جانۆس ئادێری سەرۆککۆماری هەنگاریا پێشوازیی لێ کراوە.

لە ڕێکەوتی 12/5/2015 لە کۆشکی کۆماریی چیک لەلایەن بەڕێز میلۆس زێمان، سەرۆککۆماری چیکەوە پێشوازیی لێ کراوە.

ڕۆژی 22/5/2015 بەشداری لە کۆڕبەندی ئابووریی جیهانیی دەریای مردوو لە وڵاتی ئۆردۆن کرد.

لە ڕێکەوتی 23/12/2015، پێشوازیی لە بەڕێز پێترۆ گراسۆ، سەرۆکی ئەنجومەنی پیرانی ئیتاڵیا کردووە.

لە ڕێکەوتی 25/10/2016 لە پیرمام پێشوازی لە بەڕێز ستێڤان لۆفین سەرۆکوەزیرانی سوێد کردووە.

ڕۆژی 11/7/2017 سەرۆک بارزانی لە چوارچێوەی سەردانەکەی لە پەرلەمانی ئەورووپا لە بروکسل، وتارێکی پێشکەش کرد.

ڕۆژی 11/7/2017، خێرت بۆرژوا سەرۆکوەزیرانی هەرێمی فلاندەرزی بەلژیکا، پێشوازی لە سەرۆک بارزانی کرد.

چەندین جار بەشداری لە کۆڕبەندی ئابووریی جیهانی کردووە و لە چوارچێوەی کۆڕبەندی ئابووریی داڤۆس، لەگەڵ زۆرێک لە سەرکردە سیاسییەکانی جیهاندا کۆبووەتەوە. لەوانە: شا عەبدوڵڵا پادشای شانشینی ئۆردۆن، خاتوو ئەنگێلا مێرکل ڕاوێژکاری ئەڵمانیا، ئیلهام عەلیێڤ سەرۆککۆماری ئازەربایجان، جۆ بایدن جێگری سەرۆکی ئەمەریکا، مارک ڕووتە سەرۆکوەزیرانی هۆڵەندا، خاتوو کۆلیندا گرابار کیتارۆڤیچ سەرۆکی کرواتیا، گیئۆرگی ئیڤانۆڤ سەرۆکی مەکدۆنیا، خاتوو فیدریکا موگیرینی بەرپرسی سیاسەتی دەرەوەی یەکێتیی ئەورووپا، تەممام سەلام سەرۆکوەزیرانی لوبنان، حەیدر عەبادی سەرۆکوەزیرانی عێراق، کۆبوونەوەی ئەنجام داوە. ئەوە جگە لە دیدارەکانی لەگەڵ وەزیرانی دەرەوە و بەرگریی دەوڵەتانی بەشداری ئەو کۆڕبەندە و سەرۆک و سکرتێری ڕێکخراوە نێودەوڵەتییەکان و بەرپرسانی دیکەی بەشداربووی کۆڕبەندەکە.

بەڕێز مەسعود بارزانی، بە سووربوون و پێداگرییەکی ڕابەرانەوە لەسەر بڕیاردانی گەلی کورد لە مافی چارەنووسی خۆی، لە ڕێکەوتی 25/9/2017، ڕێفراندۆمی بۆ سەربەخۆیی باشووری کوردستان ساز دا، لە ئەنجامدا 93% دەنگدەرانی کوردستان، بە "بەڵێ" دەنگیان بۆ سەربەخۆیی کوردستان دا.

لە ئەنجامی خیانەتی تاقمێک و ڕادەستکردنی کەرکوک ـ گەرمەسێر، لە ڕێکەوتی 16/10/2017دا، بۆ ڕێگریکردن لە بەدیهاتنی خەونی نەیاران، لە ڕێکەوتی 20 ئۆکتۆبەری 2017، وەک فەرماندەی گشتی هێزی پێشمەرگەی کوردستان لە بەرەکانی پردێ ـ مەخمور ـ تەلسقۆف ـ سحێلا، لە بەرامبەر میلیشیای حەشدی شەعبی، سوپای عێراق، وەستایەوە و پێشڕەوی ئەو هێزە پڕچەکەی وەستێنرا و بەغدای ناچار بە ملدان بۆ دانوستان کرد.

لە ڕێکەوتی 29/10/2017، پەرلەمانی کوردستان بە زۆرینەی دەنگ بڕیاری درێژکردنی ماوەی دەسەڵاتدارێتی هەردوو دەسەڵاتی ڕاپەڕاندن و یاسادانانی دا، بەڵام سەرۆک بارزانی بەوە ڕازی نەبوو و دەسەڵاتی خۆی خستە بەردەم پەرلەمان تا بەسەر هەردوو دەسەڵاتی ڕاپەڕاندن و یاسادانان دابەش بکرێت و ڕایگەیاند کە خۆی بە پێشمەرگە دەزانێ و وەک پێشمەرگە لە خەبات بەردەوام دەبێت.

سەرۆک مەسعود بارزانی ساڵی (1965) هاوسەرگیری کردووە و خاوەنی هەشت منداڵە.

سەرۆک بارزانی شارەزای زمانەکانی کوردی بە هەردوو زاراوەی کرمانجی سەروو و ناوەڕاست، عەرەبی، فارسی و ئینگلیزییە.

حەز بە خوێندنەوەی پەرتووکی مێژوویی، ڕامیاری و سەربازی دەکات. یەکێکە لە ئارەزوومەندانی هۆنراوە عیرفانییەکانی هۆزانڤانی کورد مەلای جەزیری و ئەحمەدی خانی و وەفایی.

سەرۆک بارزانی وەرزش دەکات و حەزی لە وەرزشەکانی تۆپی پێ و مەلەکردن و پیادەڕۆیشتنە.

باوەڕی بە چەسپاندنی مافەکانی ئافرەت وەک ئەندامێکی کارای کۆمەڵگا، پێکەوەژیانی نەتەوە، ئایین، ئایینزا و ڕێبازەکان لە کوردستاندا هەیە و بە بناغەی نیشتمانی هاووڵاتیبوونیان دەزانێ.

سەرۆک بارزانی زۆر گرنگی بە پرسی ژینگەپارێزی دەدات و لە سەر ڕێبازی شێخ عەبدولسەلام بارزانی و شێخ ئەحمەد بارزانی، پاراستنی سروشت و ژینگە بە بنەمای ئەرکی ئایینی و نیشتمانی دەزانێت. ئەم بنەمایە ئەمڕۆ لە دەڤەری بارزان بە چڕی جێگیر کراوە و بۆیەشە سروشتی ئەم دەڤەرە بووە بە نموونەیەک لە ژینگەی سروشتیی نایاب لە ڕۆژهەڵاتی ناوەڕاست. کار بۆ فراوانکردنی ئەم نموونەیە لە هەموو کوردستان دەکرێت.`,
};

const getBiographyContent = (lang: string) => {
  return biographyContent[lang as keyof typeof biographyContent] || biographyContent.en;
};

const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

type Entry = { year: string | null; text: string };

/** Split the biography into paragraphs and tag each with the first year it mentions. */
function parseBiography(raw: string) {
  const paragraphs = raw
    .split(/\n\s*\n/)
    .map((p) => p.replace(/^\s*[-–•]\s*/, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  // Drop a heading line such as "The Biography of President Masoud Barzani"
  if (paragraphs.length && paragraphs[0].length < 70 && !/[.،]$/.test(paragraphs[0])) paragraphs.shift();

  const entries: Entry[] = paragraphs.map((text) => {
    const match = toLatinDigits(text).match(/\b(19[0-9]{2}|20[0-9]{2})\b/);
    return { year: match ? match[1] : null, text };
  });
  return entries;
}

export function BiographyPage() {
  const { language, t } = useLanguage();
  const raw = getBiographyContent(language);
  const entries = useMemo(() => parseBiography(raw), [raw]);
  const [intro, ...rest] = entries;

  // Group consecutive paragraphs under the most recent year marker
  const groups: { year: string | null; items: string[] }[] = [];
  let lastYear: string | null = null;
  for (const e of rest) {
    const year = e.year && (!lastYear || Number(e.year) >= Number(lastYear)) ? e.year : null;
    if (year && year !== lastYear) {
      groups.push({ year, items: [e.text] });
      lastYear = year;
    } else if (groups.length) {
      groups[groups.length - 1].items.push(e.text);
    } else {
      groups.push({ year: null, items: [e.text] });
    }
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#121419] text-white">
        <img src={rally} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[0.08] grayscale" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="eyebrow text-gold-400 mb-5">{t('biography')}</div>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.08] tracking-tight">{t('heroTitle')}</h1>
            <div className="mt-8 mb-7 h-[2px] w-20 bg-gold-500" />
            {intro && <p className="max-w-2xl text-lg sm:text-xl leading-relaxed text-white/80 font-body">{intro.text}</p>}
            <div className="mt-10 grid grid-cols-3 max-w-md border-t border-white/15">
              {[
                ['1946', t('m1946')],
                ['1979', t('m1979')],
                ['2005', t('m2005')],
              ].map(([y, label], i) => (
                <div key={y} className={`pt-5 pe-4 ${i > 0 ? 'ps-4 border-s border-white/15' : ''}`}>
                  <div className="font-display text-3xl font-semibold text-gold-400" dir="ltr">{y}</div>
                  <div className="mt-1 text-xs leading-snug text-white/60 line-clamp-3">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div className="absolute inset-0 border border-gold-500/60 translate-x-4 translate-y-4 rtl:-translate-x-4" />
              <img src={barzaniPortrait} alt={t('heroTitle')} className="relative w-full aspect-[4/5] object-cover object-[50%_20%]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ol className="relative">
          <span className="absolute top-2 bottom-2 start-[5px] sm:start-[143px] w-px bg-stone-200" aria-hidden="true" />
          {groups.map((g, gi) => (
            <motion.li
              key={gi}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="relative grid sm:grid-cols-[120px_1fr] gap-x-12 ps-8 sm:ps-0 pb-10"
            >
              <div className="sm:text-end">
                {g.year && (
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 leading-none sm:pt-1 mb-3 sm:mb-0" dir="ltr">
                    {g.year}
                  </div>
                )}
              </div>
              <span
                className={`absolute top-2 start-0 sm:start-[138px] h-[11px] w-[11px] rotate-45 ${g.year ? 'bg-gold-500' : 'bg-stone-200'}`}
                aria-hidden="true"
              />
              <div className="space-y-4">
                {g.items.map((text, i) => (
                  <Fragment key={i}>
                    <p className="font-body text-[1.0625rem] sm:text-lg leading-[1.85] text-[#2a303b]">{text}</p>
                    {/* Not a historical photo: keep the caption with the image */}
                    {toLatinDigits(text).includes('1962') && (
                      <figure>
                        <img src={illustration1962} alt={t('illustration')} width={1280} height={720} loading="lazy" className="w-full h-auto" />
                        <figcaption className="mt-2 text-sm text-stone-600">{t('illustration')}</figcaption>
                      </figure>
                    )}
                  </Fragment>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-center md:text-start">{t('latestActivities')}</h2>
          <Link to="/activities" className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-navy-950 px-7 py-4 eyebrow transition-colors">
            {t('viewAll')} <ForwardArrow />
          </Link>
        </div>
      </section>
    </div>
  );
}
