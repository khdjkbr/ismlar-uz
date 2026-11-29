// Built-in articles and videos for each site language. Inserted with INSERT OR IGNORE,
// so anything an editor changes (or archives) in the admin panel is never overwritten.
// Uzbek texts are written in the current Latin alphabet; pages show them in the 2027 alphabet.

export const SEED_ARTICLES = [
  // The original Uzbek article (already on the site).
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
  // ------------------------------------------------ naming a child in Islam
  {
    id: 'builtin-uz-islomda-ism', lang: 'uz', group: 'islam-naming', slug: 'islomda-ism-qoyish', category: 'Islom va ism',
    title: 'Islomda farzandga ism qo‘yish: sunnatda nimalar aytilgan',
    excerpt: 'Payg‘ambarimiz (s.a.v.) qanday ismlarni yaxshi ko‘rgan, qaysi ismlarni o‘zgartirgan va ism tanlashda nimalarga e’tibor berish kerak.',
    seo_title: 'Islomda farzandga ism qo‘yish: sunnat va odoblar | Bolagaism.uz',
    seo_description: 'Islomda farzandga ism qo‘yish: Allohga eng sevimli ismlar, Payg‘ambarimiz (s.a.v.) o‘zgartirgan ismlar, qo‘yilmaydigan ismlar va tanlash bo‘yicha maslahatlar.',
    content: `Farzandga chiroyli ism qo‘yish ota-onaning unga qiladigan birinchi yaxshiliklaridan biri. Ism bola bilan butun umr birga bo‘ladi, shuning uchun musulmon oilalar uni ma’nosiga qarab, duo bilan tanlaydi.

Allohga eng sevimli ismlar
Abdulloh ibn Umar (r.a.) rivoyat qilgan hadisda Payg‘ambarimiz (s.a.v.): «Allohga eng sevimli ismlaringiz Abdulloh va Abdurrohmandir», deganlar (Imom Muslim rivoyati). Shu sababli «Abdu» — «bandasi» so‘zi Allohning go‘zal ismlaridan biriga qo‘shilgan ismlar ko‘p qo‘yiladi: [Abdurahmon](/ism/abdurahmon/), Abdulaziz, Abdulkarim va boshqalar.

Payg‘ambarlar ismlari
Payg‘ambarimiz (s.a.v.) o‘g‘illariga bobolari Ibrohim (a.s.) ismini qo‘yganlar (Imom Muslim rivoyati). Payg‘ambarlar ismlari musulmonlar orasida eng ko‘p qo‘yiladigan ismlardandir: [Muhammad](/ism/muhammad/), [Ibrohim](/ism/ibrohim/), [Yusuf](/ism/yusuf/), [Ismoil](/ism/ismoil/), [Muso](/ism/muso/), [Yahyo](/ism/yahyo/).

Ma’nosi yaxshi bo‘lsin
Payg‘ambarimiz (s.a.v.) ma’nosi yoqimsiz ismlarni chiroyli ismga almashtirganlar. Masalan, Umar (r.a.)ning qizi Osiya («itoatsiz») ismini [Jamila](/ism/jamila/) («go‘zal»)ga o‘zgartirganlar (Imom Muslim rivoyati). Shuning uchun ism tanlashda uning ma’nosini albatta tekshiring — har bir ism sahifasida ma’nosi va kelib chiqishi berilgan.

Qanday ismlar qo‘yilmaydi
Ulamolar Allohdan boshqaga bandalikni bildiradigan ismlarni (masalan, «Abdunnabiy» — «Payg‘ambar bandasi») qo‘ymaslikni aytganlar. Faqat Allohga xos ismlar «Abdu»siz yolg‘iz qo‘yilmaydi: Alloh, ar-Rohman, al-Xoliq. Lekin insonga ham sifat bo‘la oladigan ismlar — [Karim](/ism/karim/), [Aziz](/ism/aziz/), Rahim — qo‘yilaveradi. Ma’nosi yomon yoki kulgili ismlardan ham saqlanish kerak.

Amaliy maslahatlar
Bir nechta ismni tanlab, ularning ma’nosini solishtiring va oilangiz bilan maslahatlashing. Fiqhiy savollar bo‘yicha mahallangiz imomiga yoki O‘zbekiston musulmonlari idorasi mutaxassislariga murojaat qiling. Alloh farzandingizni ismiga monand solih inson qilsin.`,
  },
  {
    id: 'builtin-ru-imya-v-islame', lang: 'ru', group: 'islam-naming', slug: 'imya-rebenku-v-islame', category: 'Ислам и имя',
    title: 'Имя ребёнку в исламе: что говорит Сунна',
    excerpt: 'Какие имена любил Пророк ﷺ, какие имена он менял и на что обратить внимание, выбирая имя ребёнку.',
    seo_title: 'Имя ребёнку в исламе: что говорит Сунна | Bolagaism.uz',
    seo_description: 'Как выбрать имя ребёнку в исламе: самые любимые Аллаху имена, имена, которые менял Пророк ﷺ, какие имена не дают и практические советы родителям.',
    content: `Красивое имя — одно из первых благ, которые родители дарят ребёнку. Имя остаётся с человеком на всю жизнь, поэтому в мусульманских семьях его выбирают по смыслу и с мольбой.

Самые любимые Аллаху имена
В хадисе от Абдуллаха ибн Умара (да будет доволен им Аллах) Пророк ﷺ сказал: «Самые любимые Аллаху ваши имена — Абдуллах и Абдуррахман» (передал Муслим). Поэтому популярны имена, в которых слово «Абд» — «раб» — соединено с одним из прекрасных имён Аллаха: [Абдурахмон](/ism/abdurahmon/), Абдулазиз, Абдулкарим и другие.

Имена пророков
Пророк ﷺ назвал своего сына Ибрахимом — в честь своего предка, пророка Ибрахима (мир ему) (передал Муслим). Имена пророков — одни из самых распространённых у мусульман: [Мухаммад](/ru/imya/muhammad/), [Ибрахим](/ru/imya/ibrohim/), [Юсуф](/ru/imya/yusuf/), [Исмаил](/ru/imya/ismoil/), [Муса](/ru/imya/muso/), [Яхья](/ru/imya/yahyo/).

Важно хорошее значение
Пророк ﷺ менял имена с неблагозвучным смыслом на красивые. Например, дочь Умара (да будет доволен им Аллах) звали Асия — «непокорная», и Пророк ﷺ дал ей имя [Джамиля](/ru/imya/jamila/) — «красивая» (передал Муслим). Поэтому обязательно проверяйте значение имени: на странице каждого имени в каталоге указаны его значение и происхождение.

Какие имена не дают
Учёные говорят, что нельзя давать имена, означающие служение кому-либо, кроме Аллаха (например, «Абдун-Наби» — «раб Пророка»). Имена, присущие только Аллаху, не дают без слова «Абд»: Аллах, ар-Рахман, аль-Халик. А имена, которые могут описывать и человека, — [Карим](/ru/imya/karim/), [Азиз](/ru/imya/aziz/), Рахим — давать можно. Стоит избегать и имён с плохим или смешным значением.

Практические советы
Выберите несколько имён, сравните их значения и посоветуйтесь с семьёй. С вопросами фикха обращайтесь к имаму вашей мечети или к специалистам Управления мусульман Узбекистана. Пусть Аллах сделает вашего ребёнка праведным человеком, достойным своего имени.`,
  },
  {
    id: 'builtin-en-islam-naming', lang: 'en', group: 'islam-naming', slug: 'naming-a-child-in-islam', category: 'Islam and names',
    title: 'Naming a child in Islam: what the Sunnah teaches',
    excerpt: 'Which names the Prophet ﷺ loved, which names he changed, and what to keep in mind when choosing a name for your child.',
    seo_title: 'Naming a child in Islam: what the Sunnah teaches | Bolagaism.uz',
    seo_description: 'How to name a child in Islam: the names most beloved to Allah, names the Prophet ﷺ changed, names to avoid and practical advice for Muslim parents.',
    content: `A good name is one of the first gifts parents give their child. It stays with a person for life, so Muslim families choose it for its meaning and with a prayer.

The names most beloved to Allah
In a hadith narrated by Abdullah ibn Umar (may Allah be pleased with him), the Prophet ﷺ said: “The most beloved of your names to Allah are Abdullah and Abdur-Rahman” (narrated by Muslim). That is why names joining “Abd”, “servant”, with one of Allah’s beautiful names are so common: [Abdurahmon](/en/name/abdurahmon/), Abdulaziz, Abdulkarim and others.

Names of the prophets
The Prophet ﷺ named his son Ibrahim after his forefather, the Prophet Ibrahim (peace be upon him) (narrated by Muslim). Names of prophets are among the most popular Muslim names: [Muhammad](/en/name/muhammad/), [Ibrohim](/en/name/ibrohim/), [Yusuf](/en/name/yusuf/), [Ismoil](/en/name/ismoil/), [Muso](/en/name/muso/), [Yahyo](/en/name/yahyo/).

A good meaning matters
The Prophet ﷺ changed names with an unpleasant meaning into good ones. The daughter of Umar (may Allah be pleased with him) was called Asiya, “disobedient”, and the Prophet ﷺ renamed her [Jamila](/en/name/jamila/), “beautiful” (narrated by Muslim). So always check what a name means: every name page in our catalogue shows its meaning and origin.

Names to avoid
Scholars say a child should not be given a name that means servitude to anyone other than Allah, such as “Abdun-Nabi”, “servant of the Prophet”. Names that belong to Allah alone are not given without “Abd”: Allah, ar-Rahman, al-Khaliq. Names that can also describe a person, such as [Karim](/en/name/karim/), [Aziz](/en/name/aziz/) and Rahim, are fine. Names with a bad or ridiculous meaning are best avoided too.

Practical advice
Shortlist a few names, compare their meanings and talk them over with your family. For questions of fiqh, ask the imam of your local mosque or a qualified scholar. May Allah make your child a righteous person worthy of their name.`,
  },

  // ------------------------------------------- welcoming a newborn: adhan, naming, aqiqah
  {
    id: 'builtin-uz-chaqaloq-sunnatlari', lang: 'uz', group: 'newborn-sunnah', slug: 'chaqaloq-azon-aqiqa', category: 'Islom va ism',
    title: 'Chaqaloq tug‘ilganda: azon, ism qo‘yish va aqiqa',
    excerpt: 'Yangi tug‘ilgan farzand qulog‘iga azon aytish, tahnik, ism qo‘yish vaqti va aqiqa haqida qisqacha.',
    seo_title: 'Chaqaloq tug‘ilganda: azon, ism qo‘yish va aqiqa | Bolagaism.uz',
    seo_description: 'Farzand tug‘ilganda qilinadigan sunnatlar: qulog‘iga azon aytish, tahnik, ism qo‘yish vaqti, aqiqa qurbonligi va sochini olish. O‘zbek an’analari bilan.',
    content: `Farzand tug‘ilishi oila uchun katta ne’mat. Islomda yangi tug‘ilgan chaqaloqni kutib olishning chiroyli odoblari bor, ularning ko‘pi o‘zbek xonadonlarida asrlar davomida saqlanib kelmoqda.

Qulog‘iga azon aytish
Abu Rofe’ (r.a.) Payg‘ambarimiz (s.a.v.) Fotima (r.a.) Hasanni tuqqanda uning qulog‘iga namoz azonini aytganlarini ko‘rganini rivoyat qilgan (Abu Dovud va Termiziy rivoyati). Bizda odatda o‘ng qulog‘iga azon, chap qulog‘iga takbir aytiladi va shu bilan birga ismi aytilib, duo qilinadi. Buni ko‘pincha oilaning hurmatli keksasi yoki mahalla imomi bajaradi.

Tahnik
Abu Muso (r.a.) aytadi: «O‘g‘lim tug‘ildi, uni Payg‘ambar (s.a.v.)ning huzurlariga olib bordim. U zot unga Ibrohim deb ism qo‘ydilar, xurmoni chaynab, og‘ziga surtdilar va unga baraka so‘rab duo qildilar» (Imom Buxoriy rivoyati). Bu amal tahnik deyiladi.

Ism qachon qo‘yiladi
Yuqoridagi hadisdan ismni tug‘ilgan kuniyoq qo‘yish mumkinligi ma’lum bo‘ladi. Boshqa bir hadisda yettinchi kuni aqiqa so‘yilishi, sochi olinishi va ism qo‘yilishi zikr qilingan (Abu Dovud va Termiziy rivoyati). Demak, ikkala yo‘l ham joiz.

Aqiqa
Aqiqa — farzand tug‘ilganiga shukr sifatida so‘yiladigan qurbonlik. Hadislarda o‘g‘il bola uchun ikki, qiz bola uchun bir qo‘y so‘yish zikr qilingan (Abu Dovud rivoyati). Hanafiy mazhabida aqiqa vojib emas, mustahab amal hisoblanadi; uni qilish imkoni bo‘lmasa, gunoh bo‘lmaydi. Go‘shti qarindoshlar, qo‘shnilar va muhtojlarga ulashiladi.

Sochini olish
Rivoyatlarda chaqaloqning sochini olib, og‘irligicha kumush sadaqa qilish zikr qilingan. Ko‘p oilalar bugun ham shu odatni davom ettiradi.

O‘zbek an’analari
Beshik to‘yi, chilla kabi odatlar diniy amal emas, xalq an’analari. Ularni isrofsiz va oilaga og‘ir kelmaydigan tarzda o‘tkazish maqsadga muvofiq. Fiqhiy savollar bo‘yicha mahallangiz imomiga murojaat qiling.`,
  },
  {
    id: 'builtin-ru-sunny-novorozhdennogo', lang: 'ru', group: 'newborn-sunnah', slug: 'azan-imyanarechenie-akika', category: 'Ислам и имя',
    title: 'Рождение ребёнка в исламе: азан, имянаречение и акика',
    excerpt: 'Коротко о том, как в исламе встречают новорождённого: азан в ухо, тахник, когда давать имя и что такое акика.',
    seo_title: 'Рождение ребёнка в исламе: азан, имя и акика | Bolagaism.uz',
    seo_description: 'Сунны при рождении ребёнка: азан в ухо новорождённого, тахник, когда давать имя, жертвоприношение акика и бритьё волос. С учётом узбекских традиций.',
    content: `Рождение ребёнка — большая милость для семьи. В исламе есть красивые обычаи встречи новорождённого, и многие из них веками сохраняются в узбекских домах.

Азан в ухо новорождённого
Абу Рафи (да будет доволен им Аллах) передал, что видел, как Посланник Аллаха ﷺ произнёс азан в ухо аль-Хасана, когда его родила Фатима (передали Абу Дауд и ат-Тирмизи). У нас обычно читают азан в правое ухо и икамат в левое, затем произносят имя ребёнка и делают дуа. Часто это делает уважаемый старший в семье или имам махалли.

Тахник
Абу Муса (да будет доволен им Аллах) рассказывал: «У меня родился сын, и я принёс его к Пророку ﷺ. Он назвал его Ибрахимом, разжевал финик, помазал им нёбо младенца и попросил для него благодати» (передал аль-Бухари). Это действие называется тахник.

Когда давать имя
Из этого хадиса видно, что имя можно дать в день рождения. В другом хадисе упоминается, что на седьмой день за ребёнка совершают акику, бреют ему голову и дают имя (передали Абу Дауд и ат-Тирмизи). Значит, допустимы оба варианта.

Акика
Акика — жертвоприношение в благодарность за рождение ребёнка. В хадисах упоминается два барана за мальчика и один за девочку (передал Абу Дауд). В ханафитском мазхабе, которого придерживается большинство мусульман Узбекистана, акика — желательное, но не обязательное действие: если возможности нет, греха в этом нет. Мясо раздают родственникам, соседям и нуждающимся.

Бритьё волос
В преданиях упоминается, что новорождённому бреют голову и раздают в виде милостыни серебро по весу волос. Многие семьи сохраняют этот обычай и сегодня.

Узбекские традиции
Бешик-туй и чилля — народные обычаи, а не религиозные обряды. Их лучше проводить скромно, без расточительства и без лишней нагрузки на семью. С вопросами фикха обращайтесь к имаму вашей мечети.`,
  },
  {
    id: 'builtin-en-newborn-sunnah', lang: 'en', group: 'newborn-sunnah', slug: 'newborn-adhan-naming-aqiqah', category: 'Islam and names',
    title: 'Welcoming a newborn in Islam: adhan, naming and aqiqah',
    excerpt: 'A short guide to the Sunnah of welcoming a baby: the adhan in the ear, tahnik, when to give the name and the aqiqah.',
    seo_title: 'Welcoming a newborn in Islam: adhan, name, aqiqah | Bolagaism.uz',
    seo_description: 'The Sunnah of welcoming a newborn: adhan in the baby’s ear, tahnik, when to give the name, the aqiqah sacrifice and shaving the hair, with Uzbek traditions.',
    content: `The birth of a child is a great blessing for a family. Islam has beautiful customs for welcoming a newborn, and many of them have been kept in Uzbek homes for centuries.

The adhan in the baby’s ear
Abu Rafi‘ (may Allah be pleased with him) reported that he saw the Messenger of Allah ﷺ call the adhan in the ear of al-Hasan when Fatima gave birth to him (narrated by Abu Dawud and at-Tirmidhi). In Uzbekistan the adhan is usually said in the right ear and the iqamah in the left, then the child’s name is spoken and a prayer is made. This is often done by a respected elder of the family or the local imam.

Tahnik
Abu Musa (may Allah be pleased with him) said: “A son was born to me and I brought him to the Prophet ﷺ. He named him Ibrahim, chewed a date, rubbed it on his palate and prayed for blessings for him” (narrated by al-Bukhari). This is called tahnik.

When to give the name
This hadith shows that a name can be given on the day of birth. Another hadith mentions that on the seventh day the aqiqah is offered for the child, the head is shaved and the name is given (narrated by Abu Dawud and at-Tirmidhi). So both are permissible.

The aqiqah
The aqiqah is a sacrifice offered in gratitude for the birth of a child. The hadiths mention two sheep for a boy and one for a girl (narrated by Abu Dawud). In the Hanafi school, followed by most Muslims in Uzbekistan, the aqiqah is recommended but not obligatory, so there is no sin if a family cannot afford it. The meat is shared with relatives, neighbours and those in need.

Shaving the hair
Narrations mention shaving the newborn’s head and giving the weight of the hair in silver as charity. Many families keep this custom today.

Uzbek traditions
The beshik-to‘y (cradle celebration) and chilla are folk customs, not religious rites. It is best to hold them modestly, without waste and without burdening the family. For questions of fiqh, ask the imam of your local mosque.`,
  },

  // --------------------------------------------------- names of prophets and companions
  {
    id: 'builtin-uz-paygambarlar-ismlari', lang: 'uz', group: 'prophet-names', slug: 'paygambarlar-va-sahobalar-ismlari', category: 'Islom va ism',
    title: 'Payg‘ambarlar va sahobalar ismlari',
    excerpt: 'Qur’onda nomi zikr qilingan 25 payg‘ambar, xalifalar, sahobalar va muborak ayollar ismlari.',
    seo_title: 'Payg‘ambarlar va sahobalar ismlari | Bolagaism.uz',
    seo_description: 'Qur’onda nomi zikr qilingan 25 payg‘ambar ismlari, to‘rt xalifa, sahobalar va muborak ayollar ismlari — o‘g‘il va qiz bolalar uchun barakali ismlar.',
    content: `Ko‘p musulmon oilalar farzandiga payg‘ambarlar yoki sahobalar ismini qo‘yadi. Bunda ism bilan birga o‘sha zotlarning go‘zal xulqiga ergashish niyati ham bor.

Qur’onda nomi zikr qilingan 25 payg‘ambar
Odam, Idris, Nuh, Hud, Solih, Ibrohim, Lut, Ismoil, Is’hoq, Ya’qub, Yusuf, Ayyub, Shuayb, Muso, Horun, Zulkifl, Dovud, Sulaymon, Ilyos, Alyasa’, Yunus, Zakariyo, Yahyo, Iso va Muhammad (alayhimus-salom).

Bizda ko‘p qo‘yiladiganlari
[Muhammad](/ism/muhammad/), [Ibrohim](/ism/ibrohim/), [Yusuf](/ism/yusuf/), [Ismoil](/ism/ismoil/), [Muso](/ism/muso/), [Yahyo](/ism/yahyo/), [Dovud](/ism/dovud/), [Ilyos](/ism/ilyos/), [Yunus](/ism/yunus/), [Yoqub](/ism/yoqub/). Bulardan qo‘shma ismlar ham yasaladi: Muhammadali, Yusufbek, Ibrohimjon.

Xalifalar va sahobalar
To‘rt xalifa — Abu Bakr, [Umar](/ism/umar/), [Usmon](/ism/usmon/) va [Ali](/ism/ali/) (r.a.) ismlari xalqimizda juda hurmatli. Payg‘ambarimiz (s.a.v.)ning amakilari [Hamza](/ism/hamza/) va [Abbos](/ism/abbos/), ilk muazzin [Bilol](/ism/bilol/) ismlari ham ko‘p uchraydi.

Muborak ayollar ismlari
Qur’onda nomi alohida sura bilan zikr qilingan yagona ayol — [Maryam](/ism/maryam/) (r.a.). Payg‘ambarimiz (s.a.v.)ning ahli baytidan [Xadicha](/ism/xadicha/), [Oysha](/ism/oysha/) va [Fotima](/ism/fotima/) (r.a.), mo‘minlar onasi [Safiya](/ism/safiya/) (r.a.) ismlari qizlarga eng ko‘p qo‘yiladigan ismlardandir.

Tanlashda
Ismning to‘g‘ri yozilishiga e’tibor bering: bir ism turli tillarda turlicha yoziladi (Ibrohim — Ibrahim, Yoqub — Ya’qub). Katalogimizda har bir ism sahifasida ma’nosi, kelib chiqishi va yozilish variantlari berilgan.`,
  },
  {
    id: 'builtin-ru-imena-prorokov', lang: 'ru', group: 'prophet-names', slug: 'imena-prorokov-i-spodvizhnikov', category: 'Ислам и имя',
    title: 'Имена пророков и сподвижников',
    excerpt: '25 пророков, упомянутых в Коране, праведные халифы, сподвижники и благословенные женщины ислама.',
    seo_title: 'Имена пророков и сподвижников для ребёнка | Bolagaism.uz',
    seo_description: 'Имена 25 пророков, упомянутых в Коране, праведных халифов, сподвижников и благословенных женщин ислама — имена для мальчиков и девочек с узбекским написанием.',
    content: `Многие мусульманские семьи называют детей в честь пророков и сподвижников. Вместе с именем родители выражают надежду, что ребёнок будет следовать их прекрасному нраву.

25 пророков, упомянутых в Коране
Адам, Идрис, Нух, Худ, Салих, Ибрахим, Лут, Исмаил, Исхак, Якуб, Юсуф, Айюб, Шуайб, Муса, Харун, Зуль-Кифль, Дауд, Сулейман, Ильяс, аль-Ясаа, Юнус, Закария, Яхья, Иса и Мухаммад (мир им всем).

Популярные в Узбекистане
По-узбекски многие из этих имён пишутся иначе, чем по-арабски: [Мухаммад](/ru/imya/muhammad/), [Иброхим](/ru/imya/ibrohim/), [Юсуф](/ru/imya/yusuf/), [Исмоил](/ru/imya/ismoil/), [Мусо](/ru/imya/muso/), [Яхё](/ru/imya/yahyo/), [Довуд](/ru/imya/dovud/), [Ильёс](/ru/imya/ilyos/), [Юнус](/ru/imya/yunus/), [Ёкуб](/ru/imya/yoqub/). От них образуют и составные имена: Мухаммадали, Юсуфбек, Иброхимжон.

Халифы и сподвижники
Имена четырёх праведных халифов — Абу Бакра, [Умара](/ru/imya/umar/), [Усмона (Усмана)](/ru/imya/usmon/) и [Али](/ru/imya/ali/) (да будет доволен ими Аллах) — особенно почитаются в Узбекистане. Часто встречаются имена дядей Пророка ﷺ [Хамзы](/ru/imya/hamza/) и [Аббоса (Аббаса)](/ru/imya/abbos/), а также первого муэдзина [Билола (Биляля)](/ru/imya/bilol/).

Благословенные женщины
Единственная женщина, чьим именем названа сура Корана, — [Марьям](/ru/imya/maryam/) (мир ей). Имена из семьи Пророка ﷺ — [Хадича](/ru/imya/xadicha/), [Ойша (Аиша)](/ru/imya/oysha/) и [Фотима (Фатима)](/ru/imya/fotima/), а также матери правоверных [Сафия](/ru/imya/safiya/) — одни из самых любимых женских имён.

При выборе
Обратите внимание на написание: одно и то же имя по-узбекски и по-арабски пишется по-разному (Иброхим — Ибрахим, Ёкуб — Якуб). На странице каждого имени в каталоге указаны значение, происхождение и узбекское написание.`,
  },
  {
    id: 'builtin-en-prophet-names', lang: 'en', group: 'prophet-names', slug: 'names-of-prophets-and-companions', category: 'Islam and names',
    title: 'Names of the prophets and companions',
    excerpt: 'The 25 prophets named in the Quran, the rightly guided caliphs, the companions and the blessed women of Islam.',
    seo_title: 'Names of prophets and companions for your baby | Bolagaism.uz',
    seo_description: 'Names of the 25 prophets mentioned in the Quran, the rightly guided caliphs, companions and blessed women of Islam — boy and girl names with Uzbek spellings.',
    content: `Many Muslim families name their children after prophets and companions. With the name, parents express the hope that the child will follow their noble character.

The 25 prophets named in the Quran
Adam, Idris, Nuh, Hud, Salih, Ibrahim, Lut, Ismail, Ishaq, Yaqub, Yusuf, Ayyub, Shuayb, Musa, Harun, Dhul-Kifl, Dawud, Sulayman, Ilyas, al-Yasa, Yunus, Zakariya, Yahya, Isa and Muhammad (peace be upon them all).

Popular in Uzbekistan
In Uzbek many of these names are spelled differently from Arabic: [Muhammad](/en/name/muhammad/), [Ibrohim](/en/name/ibrohim/), [Yusuf](/en/name/yusuf/), [Ismoil](/en/name/ismoil/), [Muso](/en/name/muso/), [Yahyo](/en/name/yahyo/), [Dovud](/en/name/dovud/), [Ilyos](/en/name/ilyos/), [Yunus](/en/name/yunus/), [Yoqub](/en/name/yoqub/). Compound names are formed from them too: Muhammadali, Yusufbek, Ibrohimjon.

Caliphs and companions
The names of the four rightly guided caliphs, Abu Bakr, [Umar](/en/name/umar/), [Usmon (Uthman)](/en/name/usmon/) and [Ali](/en/name/ali/) (may Allah be pleased with them), are especially honoured in Uzbekistan. The names of the Prophet’s ﷺ uncles [Hamza](/en/name/hamza/) and [Abbos (Abbas)](/en/name/abbos/), and of the first muezzin [Bilol (Bilal)](/en/name/bilol/), are common as well.

Blessed women
The only woman after whom a surah of the Quran is named is [Maryam](/en/name/maryam/) (peace be upon her). Names from the Prophet’s ﷺ family, [Xadicha (Khadija)](/en/name/xadicha/), [Oysha (Aisha)](/en/name/oysha/) and [Fotima (Fatima)](/en/name/fotima/), and of the mother of the believers [Safiya](/en/name/safiya/), are among the most loved girl names.

When choosing
Pay attention to spelling: the same name is written differently in Uzbek and in Arabic (Ibrohim and Ibrahim, Yoqub and Yaqub). Every name page in our catalogue shows the meaning, origin and Uzbek spelling.`,
  },
];

export const SEED_VIDEOS = [
  // Russian: traditional, mainstream sources (muftiates, well-known imams)
  { lang: 'ru', video_id: 'G6vFyUGg-v0', order: 1, title: 'Имянаречение: как дать имя ребёнку — урок с муфтием Айнуром Биргалиным', description: 'Практический урок Духовного управления мусульман Республики Башкортостан: как по сунне проводится имянаречение новорождённого.' },
  { lang: 'ru', video_id: '5qesAny4-v0', order: 2, title: 'Чтение азана и икамата новорождённому ребёнку', description: 'Канал «Умма» имама Шамиля Аляутдинова: как читают азан и икамат в уши новорождённого и в чём смысл этой сунны.' },
  { lang: 'ru', video_id: 's6-rnf7ulCw', order: 3, title: 'Как дать имя ребёнку: обряд имянаречения', description: 'Имам Тимур Шабакаев показывает и объясняет обряд имянаречения (исем кушу) — азан, икамат и произнесение имени.' },
  { lang: 'ru', video_id: 'jAGyVioj-i0', order: 4, title: 'Какое имя является мусульманским?', description: 'Короткий ответ на частый вопрос: какие имена считаются мусульманскими и на что смотреть при выборе.' },
  { lang: 'ru', video_id: 'WQOb4xtytxw', order: 5, title: 'Имена, которыми Пророк ﷺ запрещал называть детей', description: 'ИсламДаг о том, каких имён следует избегать мусульманам и почему.' },
  { lang: 'ru', video_id: 'OxmpK551QP8', order: 6, title: 'Как выбрать хорошее имя ребёнку — Муфтий Менк', description: 'Муфтий Исмаил Менк о том, каким должно быть хорошее имя в исламе (русский перевод).' },
  { lang: 'ru', video_id: 'cgx_iRZoXfo', order: 7, title: 'Тахник — сунна новорождённого', description: 'Муфтий Менк о тахнике: почему новорождённому дают финик и как это делал Пророк ﷺ (русский перевод).' },
  // English
  { lang: 'en', video_id: 'gxGsKSgKW44', order: 1, title: 'How to choose a good name for your child — Mufti Menk', description: 'Mufti Ismail Menk on what makes a good name in Islam and how parents should choose one.' },
  { lang: 'en', video_id: 'upm3V2z5nuk', order: 2, title: 'Sunnah of welcoming a newborn child — Sheikh Muiz Bukhary', description: 'The Sunnah practices when a baby is born: adhan, tahnik, naming, aqiqah and more.' },
  { lang: 'en', video_id: '6bTKWnlkbp4', order: 3, title: 'What are the rules of aqiqah?', description: 'Islam Channel explains the aqiqah sacrifice for a newborn: when it is done and how.' },
  { lang: 'en', video_id: 'qZeolw7GVT0', order: 4, title: 'Etiquettes of the aqiqah from the Sunnah — Yasir Qadhi', description: 'A short lecture on the etiquettes of welcoming a child: the aqiqah, naming and shaving the hair.' },
  { lang: 'en', video_id: 'Yq3y-V8sud8', order: 5, title: 'The importance of a good name — Dr. Omar Suleiman', description: 'Dr. Omar Suleiman on why a good name matters in Islam.' },
  { lang: 'en', video_id: 'RH-b2fZ0C78', order: 6, title: 'Effects of calling your children bad names — Mufti Menk', description: 'Mufti Menk on the names and nicknames parents use for their children every day.' },
];
