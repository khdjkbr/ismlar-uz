// Built-in articles and videos for each site language. Inserted with INSERT OR IGNORE,
// so anything an editor changes (or archives) in the admin panel is never overwritten.
// Uzbek texts are written in the current Latin alphabet; pages show them in the 2027 alphabet.

export const SEED_ARTICLES = [
  // ---------------------------------------------------------------- choosing a name
  {
    id: 'builtin-ism-tanlash', lang: 'uz', group: 'choose-name', slug: 'ism-tanlash', category: 'Ota-onalar uchun',
    title: 'Farzandga ism tanlash',
    excerpt: 'Ism ma’nosi, talaffuzi va yozilishini solishtirish bo‘yicha amaliy yo‘riqnoma.',
    seo_title: 'Farzandga ism tanlash: amaliy yo‘riqnoma | Bolagaism.uz',
    seo_description: 'Farzandga ism tanlash: ma’no, talaffuz va yozilishni solishtirish, familiya bilan uyg‘unligini tekshirish va oila bilan kelishish bo‘yicha yo‘riqnoma.',
    content: `Ism tanlashda oilangiz uchun muhim bo‘lgan ma’no, qulay talaffuz va yozilishni birgalikda ko‘rib chiqing. Quyidagi oddiy tartib variantlarni solishtirishga yordam beradi.

Avval kichik ro‘yxat tuzing
Bir necha yoqqan ismni tanlanganlarga qo‘shing. Har birining ma’nosini o‘qing va sizga aynan nimasi yoqqanini yozib qo‘ying. Ma’nosi muhim bo‘lsa, uning manbasi borligini ham tekshiring.

Familiya bilan birga ayting
Ismni familiya bilan ovoz chiqarib aytib ko‘ring. Kundalik murojaatda talaffuzi sizga qulaymi? Oila a’zolari uni qanday qisqartirishini ham muhokama qilishingiz mumkin.

Yozilish variantlarini solishtiring
Lotin va kirill yozuvida ishlatadigan shaklingizni oldindan kelishib oling. Bir ism turli tillarda turlicha yozilishi mumkin; o‘xshash yozilgan barcha ismlar bir xil ma’noni anglatmaydi.

Tanlovni birgalikda muhokama qiling
Yoqtirgan ismingiz sahifasini Telegram orqali yaqinlaringizga yuborishingiz mumkin. Tanlanganlar shu brauzerda saqlanadi, shuning uchun yakuniy ro‘yxatingizni alohida yozib qo‘yish foydali.`,
  },
  {
    id: 'builtin-ru-kak-vybrat-imya', lang: 'ru', group: 'choose-name', slug: 'kak-vybrat-imya-rebenku', category: 'Для родителей',
    title: 'Как выбрать имя ребёнку: практическое руководство',
    excerpt: 'Как сравнить значение, звучание и написание имени и спокойно договориться всей семьёй.',
    seo_title: 'Как выбрать имя ребёнку: практическое руководство | Bolagaism.uz',
    seo_description: 'Как выбрать имя ребёнку: сравнить значение, звучание и написание, проверить сочетание с фамилией и отчеством и договориться всей семьёй.',
    content: `Имя ребёнок будет носить всю жизнь, поэтому выбирать его стоит без спешки. Ниже — простой порядок, который помогает сравнить варианты и не утонуть в длинных списках.

Составьте короткий список
Добавьте в избранное пять–десять имён, которые нравятся вам обоим. Прочитайте значение каждого и запишите, чем именно оно вам близко. Если для вас важен смысл, проверьте, на какой источник опирается толкование.

Произнесите имя вместе с фамилией и отчеством
Скажите вслух полное имя: имя, отчество и фамилию. Удобно ли его произносить? Нет ли неудачных сочетаний звуков? Подумайте и о том, как имя будут сокращать родные, друзья и одноклассники.

Сравните написание
В Узбекистане имя пишут латиницей, кириллицей, а в документах для поездок — ещё и в международной транслитерации. Заранее договоритесь, какую форму будете использовать. С 22 апреля 2027 года вступает в силу новый узбекский латинский алфавит, и часть имён будет писаться по-новому: например, O‘tkir станет Ötkir.

Не путайте похожие имена
Похожие по звучанию имена не всегда означают одно и то же. Проверяйте значение конкретного написания, а не «соседнего» варианта.

Обсудите выбор с семьёй
Отправьте страницы понравившихся имён близким в Telegram и выслушайте их мнение. Окончательное решение остаётся за родителями, но спокойное обсуждение помогает избежать обид. Избранное хранится в вашем браузере, поэтому итоговый список полезно записать отдельно.`,
  },
  {
    id: 'builtin-en-choose-name', lang: 'en', group: 'choose-name', slug: 'how-to-choose-a-baby-name', category: 'For parents',
    title: 'How to choose a baby name: a practical guide',
    excerpt: 'Compare meaning, sound and spelling, and agree on a name together as a family.',
    seo_title: 'How to choose a baby name: a practical guide | Bolagaism.uz',
    seo_description: 'How to choose a baby name: compare meaning, sound and spelling, check how it works with the surname and agree on the final choice as a family.',
    content: `Your child will carry their name for life, so it is worth choosing without rushing. Here is a simple routine that helps you compare options instead of scrolling through endless lists.

Start with a short list
Save five to ten names you both like. Read the meaning of each one and write down what exactly you like about it. If the meaning matters to you, check which source the explanation is based on.

Say it with the surname
Say the full name out loud, together with the surname (and the patronymic, if your family uses one). Is it easy to pronounce? Do any sounds clash? Think about the nicknames relatives, friends and classmates are likely to use.

Compare spellings
Uzbek names are written in Latin and Cyrillic letters, and passports for travel use an international transliteration as well. Agree in advance which form you will use. A new Uzbek Latin alphabet comes into force on 22 April 2027, so some names will be spelled differently: for example, O‘tkir becomes Ötkir.

Do not mix up similar names
Names that sound alike do not always mean the same thing. Check the meaning of the exact spelling you plan to use.

Decide together
Send the pages of your favourite names to your family on Telegram and listen to their opinions. The final decision belongs to the parents, but a calm conversation helps avoid hurt feelings. Saved names are kept in your browser, so it is a good idea to write your final list down separately.`,
  },

  // ---------------------------------------------------------- compound names
  {
    id: 'builtin-uz-qoshma-ismlar', lang: 'uz', group: 'compound-names', slug: 'qoshma-ismlar', category: 'Ismlar haqida',
    title: 'Qo‘shma ismlar: -bek, -jon, -xon, -oy, -gul qo‘shimchalari nimani anglatadi',
    excerpt: 'O‘zbek ismlarining ko‘pi ikki qismdan tuzilgan. Ikkinchi qism ismga qanday ma’no qo‘shishini ko‘rib chiqamiz.',
    seo_title: 'Qo‘shma ismlar: -bek, -jon, -xon, -oy, -gul ma’nosi | Bolagaism.uz',
    seo_description: 'O‘zbek qo‘shma ismlari: -bek, -jon, -xon, -boy, -mirzo, -oy, -gul, -bonu, -niso kabi qismlar ismga qanday ma’no qo‘shadi va ismni qanday tanlash kerak.',
    content: `O‘zbek ismlarining katta qismi ikki qismdan tuzilgan: asosiy ism va unga qo‘shilgan so‘z. Masalan, Abbosbek — Abbos va bek, Aminaoy — Amina va oy. Bolagaism.uz katalogida bunday ismlar sahifasida «Ism tarkibi» bo‘limi bor: har bir qismning ma’nosini alohida ochib ko‘rishingiz mumkin.

O‘g‘il bolalar ismlarida
-bek — hukmdor, janob ma’nosidagi unvon. Katalogda -bek bilan tugaydigan 370 dan ortiq ism bor: Abbosbek, Jasurbek, Sardorbek.
-jon — «jon, aziz» ma’nosidagi erkalovchi qism: Alijon, Valijon.
-xon — xon, hukmdor unvoni; qiz bolalar ismlarida hurmat qo‘shimchasi sifatida ham keladi.
-boy — boy, badavlat; farovonlik tilagi bilan qo‘yiladi.
-mirzo — «amirzoda», keyinchalik o‘qimishli, kotib ma’nosida ishlatilgan.
-xo‘ja va -qul — diniy-ma’naviy mazmundagi qismlar: xo‘ja — muhtaram nasl vakili, qul — «banda, xizmatkor» (ko‘pincha Allohning bandasi ma’nosida).

Qiz bolalar ismlarida
-oy — oy; go‘zallik va nurlilik ramzi: Oydin, Aminaoy.
-gul — gul; nafislik ramzi: Aminagul, Gulafruza.
-bonu, -bibi, -begim — bonu, xonim, hurmatli ayol ma’nosidagi qismlar.
-niso — arabcha «ayol» so‘zidan.
-poshsha — malika, poshsho; erka va hurmatli qiz.

Tanlashda nimaga e’tibor berish kerak
Qo‘shma ismning ma’nosi odatda ikki qism ma’nosining yig‘indisi. Shuning uchun avval asosiy ismning ma’nosini tekshiring, keyin qo‘shimcha unga mos kelishini ko‘ring. Ismni familiya bilan birga aytib ko‘ring: juda uzun bo‘lib ketmayaptimi? Ba’zi oilalar rasmiy hujjatda qisqa ismni yozib, uyda -jon yoki -xon qo‘shib chaqiradi — bu ham yaxshi yechim.`,
  },
  {
    id: 'builtin-ru-sostavnye-imena', lang: 'ru', group: 'compound-names', slug: 'sostavnye-uzbekskie-imena', category: 'Об именах',
    title: 'Составные узбекские имена: что значат -bek, -jon, -xon, -oy и -gul',
    excerpt: 'Многие узбекские имена состоят из двух частей. Разбираем, какой смысл добавляет вторая часть.',
    seo_title: 'Составные узбекские имена: -bek, -jon, -xon, -oy, -gul | Bolagaism.uz',
    seo_description: 'Составные узбекские имена: что означают части -bek, -jon, -xon, -boy, -mirzo, -oy, -gul, -bonu и -niso и как выбрать такое имя ребёнку.',
    content: `Большая часть узбекских имён состоит из двух частей: основного имени и присоединённого к нему слова. Например, Аббосбек — это Аббос и бек, Аминаой — Амина и ой. На страницах таких имён в каталоге Bolagaism.uz есть блок «Состав имени»: значение каждой части можно открыть отдельно.

В мужских именах
-bek (-бек) — титул со значением «господин, правитель». В каталоге больше 370 имён на -бек: Аббосбек, Жасурбек, Сардорбек.
-jon (-жон) — ласковая часть со значением «душа, дорогой»: Алижон, Валижон.
-xon (-хон) — титул «хан, правитель»; в женских именах — почтительная частица.
-boy (-бой) — «богатый»; имя дают с пожеланием достатка.
-mirzo (-мирзо) — от «амирзода», «сын эмира»; позже — образованный человек, писарь.
-xo‘ja (-ходжа) и -qul (-кул) — части с религиозным смыслом: ходжа — представитель почитаемого рода, кул — «раб, слуга» (чаще всего — раб Божий).

В женских именах
-oy (-ой) — «луна», символ красоты и света: Ойдин, Аминаой.
-gul (-гуль) — «цветок», символ изящества: Аминагуль, Гулафруза.
-bonu, -bibi, -begim (-бону, -биби, -бегим) — «госпожа, почтенная женщина».
-niso (-нисо) — от арабского слова «женщина».
-poshsha (-пошша) — «царица»; так называют любимую и уважаемую дочь.

На что обратить внимание
Значение составного имени обычно складывается из значений двух частей. Поэтому сначала проверьте значение основного имени, а потом — подходит ли к нему вторая часть. Произнесите имя вместе с фамилией и отчеством: не получается ли слишком длинно? Многие семьи записывают в документах короткое имя, а дома добавляют -жон или -хон — это тоже хорошее решение.`,
  },
  {
    id: 'builtin-en-compound-names', lang: 'en', group: 'compound-names', slug: 'uzbek-compound-names', category: 'About names',
    title: 'Uzbek compound names: what -bek, -jon, -xon, -oy and -gul mean',
    excerpt: 'Many Uzbek names are made of two parts. Here is what the second part adds to the meaning.',
    seo_title: 'Uzbek compound names: -bek, -jon, -xon, -oy, -gul | Bolagaism.uz',
    seo_description: 'Uzbek compound names explained: what -bek, -jon, -xon, -boy, -mirzo, -oy, -gul, -bonu and -niso mean and how to choose such a name for your baby.',
    content: `Many Uzbek names are built from two parts: a base name and a word attached to it. Abbosbek, for example, is Abbos plus bek, and Aminaoy is Amina plus oy. Pages of such names on Bolagaism.uz have a “Name parts” block, so you can open the meaning of each part separately.

In boy names
-bek is a title meaning “lord, ruler”. The catalogue has more than 370 names ending in -bek: Abbosbek, Jasurbek, Sardorbek.
-jon is an affectionate part meaning “soul, dear”: Alijon, Valijon.
-xon means “khan, ruler”; in girl names it is used as an honorific.
-boy means “rich” and expresses a wish for prosperity.
-mirzo comes from amirzoda, “son of an emir”, and later came to mean an educated man or scribe.
-xo‘ja and -qul have a religious sense: a khoja belongs to a revered lineage, and qul means “servant”, most often “servant of God”.

In girl names
-oy means “moon”, a symbol of beauty and light: Oydin, Aminaoy.
-gul means “flower”, a symbol of grace: Aminagul, Gulafruza.
-bonu, -bibi and -begim mean “lady, honoured woman”.
-niso comes from the Arabic word for “woman”.
-poshsha means “queen” and is used for a beloved, respected daughter.

What to keep in mind
The meaning of a compound name is usually the sum of its two parts. Check the meaning of the base name first, then see whether the second part suits it. Say the name together with the surname: is it getting too long? Many families register a short name in official documents and add -jon or -xon at home, which works well too.`,
  },

  // ------------------------------------------------------------ new alphabet
  {
    id: 'builtin-uz-yangi-alifbo', lang: 'uz', group: 'new-alphabet', slug: 'yangi-alifbo-ismlar', category: 'Yangiliklar',
    title: 'Yangi o‘zbek alifbosi: ismlar qanday yoziladi',
    excerpt: '2027-yil 22-apreldan O‘, G‘, Sh va Ch harflari Ö, Ğ, Ş va Ç bilan almashtiriladi. Bu ismlarning yozilishiga qanday ta’sir qiladi?',
    seo_title: 'Yangi o‘zbek alifbosi 2027: ismlar qanday yoziladi | Bolagaism.uz',
    seo_description: 'O‘RQ-1184-son qonun: 2027-yil 22-apreldan O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. Ismlarning yangi yozilishi va Bolagaism.uz katalogida nima o‘zgardi.',
    content: `2026-yil 21-oktabrda Prezident «Lotin yozuviga asoslangan o‘zbek alifbosini joriy etish to‘g‘risida»gi Qonunga o‘zgartirish kiritish haqidagi O‘RQ-1184-son Qonunni imzoladi. Qonun 2027-yil 22-apreldan kuchga kiradi.

Nima o‘zgaradi
Alifbo 26 ta harf va 3 ta harf birikmasi o‘rniga 28 ta harf va 1 ta tutuq belgisidan iborat bo‘ladi. To‘rtta harf yangi shaklga o‘tadi: O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. Ng alifbodagi alohida birlik sifatida chiqariladi, lekin so‘zlarda yozilaveradi. Tutuq belgisi saqlanadi: Is’hoq, Ra’no kabi ismlar avvalgidek yoziladi.

Ismlarga ta’siri
Tarkibida shu harflar bor ismlar yangi shaklda yoziladi: O‘tkir → Ötkir, G‘ayrat → Ğayrat, Shohruh → Şohruh, Chinor → Çinor. Ma’nosi va talaffuzi o‘zgarmaydi — faqat yozilishi.

Bolagaism.uz katalogida
O‘zbekcha sahifalarimiz yangi alifboda. Odamlar hali eski yozuvda ham qidirgani uchun, o‘zgargan ismlar sahifasida eski yozilishi ham ko‘rsatilgan: «Eski yozuvda: O‘tkir». Qidiruv ikkala shaklni ham topadi. Sahifa manzillari o‘zgarmadi.

Hujjatlar haqida
Hujjatlarni almashtirish tartibi qonun va unga asosan qabul qilinadigan hujjatlar bilan belgilanadi. Farzandingiz hujjatlari bo‘yicha savollarni rasmiy manbalardan — lex.uz va davlat xizmatlaridan aniqlang.`,
  },
  {
    id: 'builtin-ru-novyj-alfavit', lang: 'ru', group: 'new-alphabet', slug: 'novyj-uzbekskij-alfavit-imena', category: 'Новости',
    title: 'Новый узбекский алфавит: как теперь пишутся имена',
    excerpt: 'С 22 апреля 2027 года буквы O‘, G‘, Sh и Ch заменяются на Ö, Ğ, Ş и Ç. Что это значит для написания имён.',
    seo_title: 'Новый узбекский алфавит 2027: как пишутся имена | Bolagaism.uz',
    seo_description: 'Закон O‘RQ-1184: с 22 апреля 2027 года O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. Как меняется написание узбекских имён латиницей и что изменилось на Bolagaism.uz.',
    content: `21 октября 2026 года президент подписал закон O‘RQ-1184 об изменении закона «О введении узбекского алфавита, основанного на латинской графике». Закон вступает в силу 22 апреля 2027 года.

Что меняется
Вместо 26 букв и 3 буквосочетаний алфавит будет состоять из 28 букв и одного знака апострофа (тутук). Четыре буквы получают новую форму: O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. Сочетание ng перестаёт считаться отдельной единицей алфавита, но в словах продолжает писаться. Апостроф-тутук сохраняется: имена вроде Is’hoq и Ra’no пишутся как раньше.

Как это касается имён
Имена с этими буквами в узбекской латинице будут писаться по-новому: O‘tkir → Ötkir, G‘ayrat → Ğayrat, Shohruh → Şohruh, Chinor → Çinor. Значение и произношение имени не меняются — меняется только написание. В кириллице и в русском написании (Уткир, Гайрат, Шохрух) ничего не меняется.

Что изменилось на Bolagaism.uz
Узбекские страницы сайта уже на новом алфавите. Пока многие ищут по-старому, у изменившихся имён указано и прежнее написание, а поиск находит оба варианта. На русских страницах в строке «По-узбекски» показаны обе формы. Адреса страниц не изменились.

О документах
Порядок замены документов определяется законом и принятыми на его основе актами. Вопросы о документах ребёнка уточняйте в официальных источниках — на lex.uz и в центрах госуслуг.`,
  },
  {
    id: 'builtin-en-new-alphabet', lang: 'en', group: 'new-alphabet', slug: 'new-uzbek-alphabet-names', category: 'News',
    title: 'The new Uzbek alphabet: how names are spelled now',
    excerpt: 'From 22 April 2027 the letters O‘, G‘, Sh and Ch are replaced by Ö, Ğ, Ş and Ç. Here is what that means for names.',
    seo_title: 'New Uzbek alphabet 2027: how names are spelled | Bolagaism.uz',
    seo_description: 'Law O‘RQ-1184: from 22 April 2027 O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. How Uzbek names are spelled in the new Latin alphabet and what changed on Bolagaism.uz.',
    content: `On 21 October 2026 the President of Uzbekistan signed law O‘RQ-1184, which amends the law on the introduction of the Uzbek alphabet based on the Latin script. The law comes into force on 22 April 2027.

What changes
Instead of 26 letters and 3 letter combinations, the alphabet will have 28 letters and one apostrophe sign (tutuq). Four letters get a new form: O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. The combination ng is no longer counted as a separate unit of the alphabet, but it is still written in words. The tutuq apostrophe stays, so names such as Is’hoq and Ra’no are spelled as before.

What it means for names
Names with these letters are spelled differently in Uzbek Latin: O‘tkir → Ötkir, G‘ayrat → Ğayrat, Shohruh → Şohruh, Chinor → Çinor. The meaning and pronunciation stay the same; only the spelling changes. Cyrillic spellings do not change.

What changed on Bolagaism.uz
Our Uzbek pages already use the new alphabet. Since many people still search with the old spelling, pages of names that change also show the old form, and the search finds both. English pages show Uzbek names in the new letters with the old spelling noted. Page addresses have not changed.

About documents
How documents are reissued is defined by the law and the regulations based on it. For questions about your child’s documents, check official sources such as lex.uz and public service centres.`,
  },
];

export const SEED_VIDEOS = [
  // Russian
  { lang: 'ru', video_id: 'QZ0lPMEYm3o', order: 1, title: 'Как правильно выбрать имя ребёнку — советы перинатального психолога', description: 'Перинатальный психолог Лариса Пульная о том, как родителям выбрать имя спокойно и осознанно.' },
  { lang: 'ru', video_id: 'KlH2WCjyraQ', order: 2, title: 'Как выбрать имя ребёнку и не поссориться с близкими', description: 'Канал «Далай Мама»: как договориться об имени с родственниками и сохранить хорошие отношения.' },
  { lang: 'ru', video_id: 'OxmpK551QP8', order: 3, title: 'Как выбрать хорошее имя ребёнку — Муфтий Менк', description: 'Муфтий Менк о том, каким должно быть хорошее имя для ребёнка в исламской традиции (русский перевод, канал ISLAM DOSE).' },
  { lang: 'ru', video_id: 'kTnSFoJm2Q0', order: 4, title: 'Узбекские имена и традиции узбеков', description: 'Онлайн-школа узбекского языка Uzbekonline рассказывает об узбекских именах и связанных с ними традициях.' },
  { lang: 'ru', video_id: 'MD97s770Xwo', order: 5, title: 'Лучшее мусульманское имя для дочери', description: 'Канал «Ислам LIFE» о выборе имени для девочки в мусульманской семье.' },
  { lang: 'ru', video_id: 'b-GIFRHb--g', order: 6, title: 'Арабские мусульманские женские имена и их значение', description: 'Подборка арабских женских имён с толкованием значений — многие из них популярны и в Узбекистане.' },
  { lang: 'ru', video_id: 'gIxJzfpFn7k', order: 7, title: 'Редкие мужские мусульманские имена и их значение', description: 'Редкие мужские имена арабского происхождения и их значения.' },
  // English
  { lang: 'en', video_id: 'gxGsKSgKW44', order: 1, title: 'How to choose a good name for a baby — Mufti Menk', description: 'Mufti Menk on what makes a good name for a child in the Islamic tradition.' },
  { lang: 'en', video_id: 'Bv-NAPBDRsM', order: 2, title: 'How (not) to name a baby — Eleanor Turner, TEDx', description: 'A TEDx talk on how names shape first impressions and what parents can learn from that.' },
  { lang: 'en', video_id: '93D4x6ZU4gc', order: 3, title: 'Advice for choosing a baby name — Mumsnet', description: 'Parents share practical advice on finding a name that the whole family is happy with.' },
  { lang: 'en', video_id: 'O-ga6IJMoms', order: 4, title: 'Tips for choosing a baby name you won’t hate later', description: 'Tamron Hall Show: expert tips for picking a name that still feels right years from now.' },
  { lang: 'en', video_id: 'pBM1S9y4LUY', order: 5, title: 'Avoid these mistakes when naming your baby', description: 'Dad University on common naming mistakes, from tricky spellings to unfortunate initials.' },
  { lang: 'en', video_id: '3Z8pge1DKfM', order: 6, title: 'Baby girl names inspired by the Quran', description: 'Girl names from the Quran with their meanings; many are used in Uzbekistan as well.' },
  { lang: 'en', video_id: '1mOfOKJImeM', order: 7, title: 'Modern Muslim baby boy names with meanings', description: 'FirstCry Parenting: popular modern Muslim boy names and what they mean.' },
];
