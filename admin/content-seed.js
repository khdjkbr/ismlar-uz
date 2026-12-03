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
  // ------------------------------------------------ duas for a newborn
  {
    id: 'builtin-uz-farzand-duolari', lang: 'uz', group: 'newborn-duas', slug: 'farzand-uchun-duolar', category: 'Islom va ism',
    title: 'Farzand uchun duolar: tug‘ilganda va ism qo‘yishda',
    excerpt: 'Qur’on va sunnatdagi farzand duolari, chaqaloqni himoya qilish duosi va tabrik so‘zlari.',
    seo_title: 'Farzand uchun duolar va tabriklar | Bolagaism.uz',
    seo_description: 'Farzand so‘rab qilinadigan Qur’ondagi duolar, chaqaloqni himoya qilish duosi, ism qo‘yishda nimalar qilinadi va tug‘ilgan farzand bilan qanday tabriklanadi.',
    content: `Musulmon oilada farzand duo bilan kutiladi, duo bilan kutib olinadi va ismi ham duo bilan qo‘yiladi. Quyida Qur’on va sunnatda kelgan eng ma’lum duolar jamlangan.

Ism qo‘yishning maxsus duosi bormi
Sunnatda ism qo‘yish uchun alohida, majburiy duo matni kelmagan. Payg‘ambarimiz (s.a.v.) chaqaloqqa ism qo‘yib, uning tanglayiga xurmo surtar (tahnik) va unga baraka so‘rab duo qilar edilar (Buxoriy va Muslim). Shuning uchun ism qo‘yishda istalgan yaxshi duoni o‘z tilingizda qilishingiz mumkin. Chaqaloq qulog‘iga azon aytish, tahnik, ism qo‘yish va aqiqa haqida batafsil: [Chaqaloq tug‘ilganda: azon, ism qo‘yish va aqiqa](/maqolalar/chaqaloq-azon-aqiqa/).

Farzand so‘rab qilinadigan duolar
Ibrohim (a.s.) duosi: «Robbi hab li minas-solihin» — «Robbim, menga solihlardan (farzand) ato et» (Soffot surasi, 100-oyat).
Zakariyo (a.s.) duosi: «Robbi hab li min ladunka zurriyyatan toyyibatan, innaka sami’ud-du’o» — «Robbim, menga O‘z huzuringdan pokiza zurriyot ato et, albatta Sen duoni eshituvchisan» (Oli Imron surasi, 38-oyat).
Oila uchun duo: «Robbana hab lana min azvajina va zurriyyatina qurrata a’yunin vaj’alna lil-muttaqina imama» — «Robbimiz, bizga juftlarimiz va zurriyotlarimizdan ko‘zlarimiz quvonchini ato et va bizni taqvodorlarga peshvo qil» (Furqon surasi, 74-oyat).

Chaqaloqni himoya qilish duosi
Payg‘ambarimiz (s.a.v.) nabiralari Hasan va Husaynni shu duo bilan panohga olar edilar: «U’izukuma bi kalimatillahit-tammati min kulli shaytonin va hammatin va min kulli ’aynin lammah» — «Sizlarni Allohning mukammal so‘zlari bilan har bir shayton va zararli jonzotdan hamda har bir yomon ko‘zdan panoh so‘rayman» (Buxoriy). Bitta bola uchun «u’izuka» deyiladi.

Tabrik qanday aytiladi
Yangi tug‘ilgan farzand bilan tabriklashda Hasan Basriydan rivoyat qilingan so‘zlar ma’lum: «Bor kallohu laka fil-mavhubi laka, va shakarta al-vahiba, va balag‘a ashuddahu, va ruziqta birrahu» — «Alloh senga hadya qilingan farzandni muborak qilsin, Hadya qiluvchiga shukr qil, farzanding kamolga yetsin va uning yaxshiligini ko‘r». Tabriklangan kishi «Allohu yubarik laka va baroka ’alayk» deb javob qaytaradi.

Yaxshi ism ham duodir
Ma’nosi yaxshi ism bolaga butun umr hamroh bo‘ladigan duodir. Payg‘ambarlar va sahobalar ismlari: [Payg‘ambarlar ismlari](/mavzuli-ismlar/paygambarlar-ismlari/), [Sahobalar ismlari](/mavzuli-ismlar/sahobalar-ismlari/).`,
  },
  {
    id: 'builtin-ru-molitvy-rebenok', lang: 'ru', group: 'newborn-duas', slug: 'molitvy-pri-rozhdenii-rebenka', category: 'Ислам и имя',
    title: 'Дуа за ребёнка: при рождении и имянаречении',
    excerpt: 'Дуа о потомстве из Корана, дуа-защита для младенца и слова поздравления с рождением ребёнка.',
    seo_title: 'Дуа за ребёнка при рождении и имянаречении | Bolagaism.uz',
    seo_description: 'Дуа о потомстве из Корана, дуа для защиты младенца, есть ли особая молитва при имянаречении и как поздравить с рождением ребёнка по сунне.',
    content: `В мусульманской семье ребёнка ждут с дуа, встречают с дуа и имя ему тоже дают с дуа. Ниже собраны самые известные мольбы из Корана и сунны.

Есть ли особое дуа при имянаречении
Отдельного обязательного текста для имянаречения в сунне нет. Пророк ﷺ давал младенцу имя, делал тахник — смазывал нёбо разжёванным фиником — и просил для него баракята (аль-Бухари и Муслим). Поэтому при имянаречении можно сделать любое благое дуа своими словами. Об азане, тахнике, имени и акыке: [Азан, имянаречение и акыка](/ru/stati/azan-imyanarechenie-akika/).

Дуа о потомстве
Дуа Ибрахима (мир ему): «Рабби хаб ли минас-салихин» — «Господи, даруй мне праведного потомка» (сура ас-Саффат, 100).
Дуа Закарии (мир ему): «Рабби хаб ли мин ладунка зуррийятан таййибатан, иннака сами‘уд-ду‘а» — «Господи, даруй мне от Тебя благое потомство, ведь Ты слышишь мольбу» (сура Аль Имран, 38).
Дуа за семью: «Раббана хаб лана мин азваджина ва зуррийятина куррата а‘йунин ва-дж‘альна лил-муттакина имама» — «Господь наш, даруй нам в наших супругах и потомстве отраду для глаз и сделай нас примером для богобоязненных» (сура аль-Фуркан, 74).

Дуа для защиты младенца
Этими словами Пророк ﷺ просил защиты для внуков Хасана и Хусейна: «У‘изукума би-калиматиллахи-т-таммати мин кулли шайтанин ва хаммах, ва мин кулли ‘айнин ламмах» — «Прибегаю к совершенным словам Аллаха, чтобы защитить вас от всякого шайтана и вредного существа и от всякого дурного глаза» (аль-Бухари). Для одного ребёнка говорят «у‘изука».

Как поздравить с рождением
Известны слова, переданные от Хасана аль-Басри: «Барака-ллаху ляка филь-мавхуби ляк, ва шакарта-ль-вахиб, ва балага ашуддах, ва рузикта биррах» — «Да благословит тебя Аллах в дарованном, будь благодарен Дарующему, пусть он достигнет зрелости, и пусть тебе будет дано его почтение». В ответ говорят: «Аллаху йубарику ляка ва барака ‘алейк».

Хорошее имя — тоже дуа
Имя с хорошим значением сопровождает человека всю жизнь как пожелание. Подборки: [Имена пророков](/ru/podborki-imen/imena-prorokov/), [Имена сподвижников](/ru/podborki-imen/imena-spodvizhnikov/).`,
  },
  {
    id: 'builtin-en-newborn-duas', lang: 'en', group: 'newborn-duas', slug: 'duas-for-a-newborn', category: 'Islam and names',
    title: 'Duas for a child: at birth and when naming',
    excerpt: 'Quranic duas for children, the dua of protection for a baby and the words of congratulation on a birth.',
    seo_title: 'Duas for a Newborn: at Birth and When Naming | Bolagaism.uz',
    seo_description: 'Quranic duas for righteous children, the Prophet’s dua of protection for a baby, whether there is a special dua for naming, and how to congratulate on a birth.',
    content: `In a Muslim family a child is awaited with dua, welcomed with dua and named with dua. Here are the best-known supplications from the Quran and the Sunnah.

Is there a special dua for naming
The Sunnah has no fixed, required text for giving a name. The Prophet ﷺ would name a baby, rub a chewed date on its palate (tahnik) and pray for blessing for it (al-Bukhari and Muslim). So any good dua in your own words is fine when you name your child. On the adhan, tahnik, naming and aqiqah: [Adhan, naming and aqiqah](/en/articles/newborn-adhan-naming-aqiqah/).

Duas for children
The dua of Ibrahim (peace be upon him): «Rabbi hab li minas-salihin» — «My Lord, grant me a righteous child» (as-Saffat 37:100).
The dua of Zakariyya (peace be upon him): «Rabbi hab li min ladunka dhurriyyatan tayyibatan, innaka sami‘ud-du‘a» — «My Lord, grant me from Yourself good offspring; You hear every prayer» (Al ‘Imran 3:38).
A dua for the family: «Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yunin waj‘alna lil-muttaqina imama» — «Our Lord, grant us joy in our spouses and children and make us leaders of the God-conscious» (al-Furqan 25:74).

The dua of protection for a baby
The Prophet ﷺ sought protection for his grandsons Hasan and Husayn with these words: «U‘idhukuma bi kalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli ‘aynin lammah» — «I seek protection for you both in the perfect words of God from every devil and harmful creature, and from every evil eye» (al-Bukhari). For one child say «u‘idhuka».

Congratulating on a birth
Words reported from al-Hasan al-Basri are often used: «Barakallahu laka fil-mawhubi lak, wa shakartal-wahib, wa balagha ashuddah, wa ruziqta birrah» — «May God bless you in the one given to you; may you thank the Giver, may the child reach maturity, and may you be granted its kindness». The reply is: «Allahu yubariku laka wa baraka ‘alayk».

A good name is a dua too
A name with a good meaning goes with a person all their life as a wish. Lists: [Names of the prophets](/en/name-lists/names-of-prophets/), [Names of the Companions](/en/name-lists/names-of-companions/).`,
  },
  // ------------------------------------------------ changing a name in Uzbekistan
  {
    id: 'builtin-uz-ism-ozgartirish', lang: 'uz', group: 'name-change', slug: 'ismni-ozgartirish-tartibi', category: 'Ota-onalar uchun',
    title: 'Ismni o‘zgartirish tartibi: FHDYO, hujjatlar va muddatlar',
    excerpt: 'O‘zbekistonda bola va kattalar ismini qanday o‘zgartirish mumkin: kim ariza beradi, qaysi asoslar bilan va qancha vaqt ketadi.',
    seo_title: 'Ismni o‘zgartirish tartibi: FHDYO | Bolagaism.uz',
    seo_description: 'O‘zbekistonda ism, familiya va ota ismini o‘zgartirish: 16 yoshgacha va undan keyin, asoslar, ichki ishlar organi xulosasi, muddatlar va davlat boji.',
    content: `Ism bir marta tanlanadi, lekin ba’zan uni o‘zgartirishga to‘g‘ri keladi. O‘zbekistonda bu FHDYO (fuqarolik holati dalolatnomalarini yozish) organlari orqali amalga oshiriladi. Quyida rasmiy manbalardagi asosiy qoidalar qisqacha berilgan; to‘lov miqdori va hujjatlar ro‘yxati o‘zgarishi mumkin, ariza berishdan oldin my.gov.uz yoki FHDYO bo‘limida aniqlashtiring.

16 yoshgacha bo‘lgan bola
Bola 16 yoshga to‘lgunga qadar uning ismi ota-onaning birgalikdagi arizasi bilan o‘zgartiriladi; FHDYO organi bolaning manfaatidan kelib chiqib qaror qiladi. Bola 10 yoshga to‘lgan bo‘lsa, ismini o‘zgartirish faqat uning roziligi bilan mumkin (Oila kodeksi). Ota-ona ajrashgan bo‘lsa, ikkinchi ota-onaning yozma roziligi talab qilinadi.

16 yoshdan keyin
16 yoshga to‘lgan shaxs familiya, ism va ota ismini o‘zgartirish uchun o‘zi ariza beradi. 16 yoshdan 18 yoshgacha bo‘lganlar uchun ota-onaning yozma roziligi ham kerak. Arizani FHDYO bo‘limiga yoki Yagona interaktiv davlat xizmatlari portali (my.gov.uz) orqali berish mumkin.

Qanday asoslar bilan
Ariza, jumladan, quyidagi hollarda ko‘rib chiqiladi: ism yoki familiya eshitilishda yoqimsiz bo‘lsa; millatiga to‘g‘ri kelmasa; nikohgacha bo‘lgan familiyaga qaytilsa; «Davlat tili haqida»gi Qonunning 15-moddasiga ko‘ra; sud qarori asosida va FHDYO organi uzrli deb topgan boshqa sabablar bilan.

Jarayon va muddatlar
O‘zgartirish ichki ishlar organlarining xulosasi asosida amalga oshiriladi. Rasmiy tushuntirishlarga ko‘ra, ichki ishlar organi hujjatlarni 20 kun ichida o‘rganadi, FHDYO esa xulosa kelgan kundan boshlab 10 kun ichida qaror qabul qiladi. Ariza umumiy holda 2 oy ichida ko‘rib chiqiladi, uzrli sabab bo‘lsa bu muddat 1 oyga uzaytirilishi mumkin. Rad etilgan qaror ustidan sudga shikoyat qilish mumkin.

To‘lov
O‘zgartirishni qayd etganlik uchun davlat boji olinadi; uning miqdori yoshga qarab farq qiladi (voyaga yetmaganlar uchun kamroq). Aniq summani my.gov.uz da tekshiring.

Yaxshisi — birinchi marta to‘g‘ri tanlash
Ism tanlashda ma’nosi, talaffuzi va familiya bilan mosligini oldindan tekshiring: [Ism va familiya mosligi](/maqolalar/ism-va-familiya-mosligi/), [Farzandga ism tanlash](/maqolalar/ism-tanlash/).

Manbalar: gov.uz va advice.adliya.uz («Familiya, ism va ota ismini o‘zgartirish»), FHDYO qoidalari (Vazirlar Mahkamasining 387-son qarori), Oila kodeksi.`,
  },
  {
    id: 'builtin-ru-smena-imeni', lang: 'ru', group: 'name-change', slug: 'kak-pomenyat-imya-v-uzbekistane', category: 'Родителям',
    title: 'Как поменять имя в Узбекистане: ЗАГС, документы и сроки',
    excerpt: 'Смена имени ребёнку и взрослому: кто подаёт заявление, по каким основаниям и сколько это занимает.',
    seo_title: 'Как поменять имя в Узбекистане | Bolagaism.uz',
    seo_description: 'Смена имени, фамилии и отчества в Узбекистане: до 16 лет и после, основания, заключение органов внутренних дел, сроки рассмотрения и госпошлина.',
    content: `Имя выбирают один раз, но иногда его приходится менять. В Узбекистане это делает орган ЗАГС. Ниже кратко изложены основные правила из официальных источников; размер пошлины и перечень документов могут меняться, поэтому перед подачей уточните их на my.gov.uz или в отделе ЗАГС.

Ребёнок до 16 лет
До 16 лет имя ребёнка меняют по совместному заявлению родителей; ЗАГС решает, исходя из интересов ребёнка. Если ребёнку исполнилось 10 лет, сменить имя можно только с его согласия (Семейный кодекс). Если родители в разводе, нужно письменное согласие второго родителя.

После 16 лет
С 16 лет человек сам подаёт заявление о перемене фамилии, имени и отчества. Для тех, кому от 16 до 18 лет, дополнительно нужно письменное согласие родителей. Заявление подают в ЗАГС или через Единый портал интерактивных госуслуг my.gov.uz.

Основания
Заявление рассматривается, в частности, если имя или фамилия неблагозвучны; не соответствуют национальности; при возврате добрачной фамилии; по статье 15 Закона «О государственном языке»; на основании решения суда и по другим причинам, которые ЗАГС признает уважительными.

Порядок и сроки
Перемена производится на основании заключения органов внутренних дел. По официальным разъяснениям, ОВД изучает документы в течение 20 дней, а ЗАГС принимает решение в течение 10 дней после получения заключения. В целом заявление рассматривается в течение 2 месяцев; при уважительных причинах срок могут продлить ещё на месяц. Отказ можно обжаловать в суде.

Пошлина
За регистрацию перемены взимается госпошлина; её размер зависит от возраста (для несовершеннолетних меньше). Точную сумму проверьте на my.gov.uz.

Лучше выбрать правильно с первого раза
Проверьте значение, произношение и сочетание с фамилией заранее: [Сочетание имени и фамилии](/ru/stati/sochetanie-imeni-i-familii/).

Источники: gov.uz и advice.adliya.uz («Перемена фамилии, имени и отчества»), Правила регистрации актов гражданского состояния (постановление Кабинета Министров № 387), Семейный кодекс.`,
  },
  {
    id: 'builtin-en-name-change', lang: 'en', group: 'name-change', slug: 'changing-a-name-in-uzbekistan', category: 'For parents',
    title: 'Changing a name in Uzbekistan: civil registry, documents and timelines',
    excerpt: 'How a child’s or an adult’s name is changed in Uzbekistan: who applies, on what grounds and how long it takes.',
    seo_title: 'Changing a Name in Uzbekistan | Bolagaism.uz',
    seo_description: 'Changing a first name, surname or patronymic in Uzbekistan: before and after 16, grounds, the police review, decision timelines and the state fee.',
    content: `A name is chosen once, but sometimes it has to be changed. In Uzbekistan this is done by the civil registry office (FHDYO, ZAGS). Below is a short summary of the main rules from official sources; fees and document lists can change, so check them on my.gov.uz or at the registry office before applying.

A child under 16
Until a child turns 16, the name is changed on the joint application of both parents; the registry decides in the child’s interest. From the age of 10 the child’s own consent is required (Family Code). If the parents are divorced, the other parent’s written consent is needed.

From the age of 16
From 16 a person applies personally to change their surname, first name or patronymic. Applicants aged 16 to 18 also need their parents’ written consent. Applications go to a registry office or through the Unified Portal of Interactive Public Services, my.gov.uz.

Grounds
Applications are considered, among other cases, when a name or surname sounds unpleasant; does not match the person’s nationality; when returning to a premarital surname; under Article 15 of the State Language Law; on a court decision; and for other reasons the registry accepts as valid.

Procedure and timelines
The change is made on the basis of an opinion from the internal affairs bodies. According to official guidance, the police review the documents within 20 days and the registry decides within 10 days of receiving the opinion. Overall an application is decided within 2 months, extendable by one more month for good reason. A refusal can be appealed in court.

Fee
A state fee is charged for registering the change; the amount depends on age (lower for minors). Check the current amount on my.gov.uz.

Better to choose well the first time
Check the meaning, pronunciation and fit with the surname in advance: [First name and surname](/en/articles/first-name-and-surname/).

Sources: gov.uz and advice.adliya.uz («Changing a surname, first name and patronymic»), Rules for registering civil status acts (Cabinet of Ministers resolution No. 387), Family Code of Uzbekistan.`,
  },
  // ------------------------------------------------ names for twins
  {
    id: 'builtin-uz-egizaklar', lang: 'uz', group: 'twins-names', slug: 'egizaklar-uchun-ismlar', category: 'Ota-onalar uchun',
    title: 'Egizaklar uchun ismlar: juft ismlar va tanlash maslahatlari',
    excerpt: 'Hasan va Husan, Fotima va Zuhra, Sitora va Yulduz — egizaklar uchun mos juft ismlar va ularni tanlash qoidalari.',
    seo_title: 'Egizaklar uchun ismlar: juft ismlar | Bolagaism.uz',
    seo_description: 'Egizaklar uchun juft ismlar: Hasan va Husan, Fotima va Zuhra, Sitora va Yulduz, Oybek va Mohinur. Egizaklarga ism tanlashda nimalarga e’tibor berish kerak.',
    content: `Egizaklarga ism tanlash ikki barobar quvonch va ikki barobar mas’uliyat. Ko‘p oilalar ismlar bir-biriga hamohang bo‘lishini xohlaydi, lekin har bir bola o‘z ismi bilan alohida shaxs ekanini ham unutmaslik kerak.

An’anaviy juftliklar
O‘zbek oilalarida egizak o‘g‘illarga eng ko‘p qo‘yiladigan juftlik — [Hasan](/ism/hasan/) va [Husan](/ism/husan/) (yoki [Husayn](/ism/husayn/)). Bu Payg‘ambarimiz (s.a.v.)ning nabiralari ismlari. Egizak qizlarga ko‘pincha [Fotima](/ism/fotima/) va [Zuhra](/ism/zuhra/) yoki [Zahro](/ism/zahro/) qo‘yiladi.

Ma’nosi bog‘langan juftliklar
O‘g‘illar uchun: [Umar](/ism/umar/) va [Usmon](/ism/usmon/) (xalifalar), [Sardor](/ism/sardor/) va [Sarvar](/ism/sarvar/) (yetakchi), [Jasur](/ism/jasur/) va [Botir](/ism/botir/) (mard), [Iskandar](/ism/iskandar/) va [Samandar](/ism/samandar/).
Qizlar uchun: [Sitora](/ism/sitora/) va [Yulduz](/ism/yulduz/) (yulduz), [Asal](/ism/asal/) va [Shirin](/ism/shirin/) (shirin), [Nilufar](/ism/nilufar/) va [Nargiza](/ism/nargiza/) (gullar).
O‘g‘il va qiz uchun: [Oybek](/ism/oybek/) va [Mohinur](/ism/mohinur/) — ikkalasi ham oy bilan bog‘liq.

Tanlash maslahatlari
Bo‘g‘in soni yaqin bo‘lsin: ikki ism yonma-yon aytilganda biri juda uzun, ikkinchisi juda qisqa bo‘lmagani ma’qul.
Juda o‘xshash ismlardan ehtiyot bo‘ling: farqi bitta harf bo‘lgan ismlar maktabda, hujjatlarda va kundalik chaqiriqda chalkashlik keltiradi.
Har bir ismning ma’nosini alohida tekshiring: juftlik chiroyli eshitilishi uchun ma’nosi zaif ismni tanlamang.
Erkalatma shakllarini o‘ylab ko‘ring: Hasanjon va Husanjon kabi qisqartmalar ham bir-biridan farqlansin.
Ikkala ismni familiya bilan aytib ko‘ring: [Ism va familiya mosligi](/maqolalar/ism-va-familiya-mosligi/).

Ko‘proq g‘oyalar uchun [Mavzuli ismlar](/mavzuli-ismlar/) bo‘limini ko‘ring.`,
  },
  {
    id: 'builtin-ru-bliznecy', lang: 'ru', group: 'twins-names', slug: 'imena-dlya-bliznecov', category: 'Родителям',
    title: 'Имена для близнецов: узбекские пары имён и советы',
    excerpt: 'Хасан и Хусан, Фотима и Зухра, Ситора и Юлдуз — парные узбекские имена для близнецов и как их выбирать.',
    seo_title: 'Имена для близнецов: узбекские пары | Bolagaism.uz',
    seo_description: 'Парные узбекские имена для близнецов: Хасан и Хусан, Фотима и Зухра, Ситора и Юлдуз, Ойбек и Мохинур. На что смотреть при выборе имён близнецам.',
    content: `Выбрать имена близнецам — двойная радость и двойная ответственность. Многие семьи хотят, чтобы имена звучали в паре, но важно помнить, что каждый ребёнок — отдельная личность со своим именем.

Традиционные пары
Самая частая пара для близнецов-мальчиков в узбекских семьях — [Хасан](/ru/imya/hasan/) и [Хусан](/ru/imya/husan/) (или [Хусайн](/ru/imya/husayn/)): так звали внуков Пророка ﷺ. Девочек-близнецов часто называют [Фотима](/ru/imya/fotima/) и [Зухра](/ru/imya/zuhra/) или [Захро](/ru/imya/zahro/).

Пары, связанные по смыслу
Для мальчиков: [Умар](/ru/imya/umar/) и [Усмон](/ru/imya/usmon/) (праведные халифы), [Сардор](/ru/imya/sardor/) и [Сарвар](/ru/imya/sarvar/) (предводитель), [Жасур](/ru/imya/jasur/) и [Ботир](/ru/imya/botir/) (храбрый), [Искандар](/ru/imya/iskandar/) и [Самандар](/ru/imya/samandar/).
Для девочек: [Ситора](/ru/imya/sitora/) и [Юлдуз](/ru/imya/yulduz/) (звезда), [Асал](/ru/imya/asal/) и [Ширин](/ru/imya/shirin/) (сладкая), [Нилуфар](/ru/imya/nilufar/) и [Наргиза](/ru/imya/nargiza/) (цветы).
Мальчик и девочка: [Ойбек](/ru/imya/oybek/) и [Мохинур](/ru/imya/mohinur/) — оба имени связаны с луной.

Советы
Пусть число слогов будет близким: когда имена звучат рядом, одно не должно быть намного длиннее другого.
Избегайте слишком похожих имён: если они отличаются одной буквой, в школе, документах и дома будет путаница.
Проверяйте значение каждого имени отдельно: не выбирайте имя со слабым значением только ради созвучия.
Подумайте о ласковых формах: Хасанжон и Хусанжон тоже должны различаться.
Произнесите оба имени с фамилией: [Сочетание имени и фамилии](/ru/stati/sochetanie-imeni-i-familii/).

Больше идей — в разделе [Подборки имён](/ru/podborki-imen/).`,
  },
  {
    id: 'builtin-en-twins', lang: 'en', group: 'twins-names', slug: 'names-for-twins', category: 'For parents',
    title: 'Names for twins: Uzbek name pairs and tips',
    excerpt: 'Hasan and Husan, Fotima and Zuhra, Sitora and Yulduz: Uzbek name pairs for twins and how to choose them.',
    seo_title: 'Uzbek Names for Twins | Bolagaism.uz',
    seo_description: 'Uzbek name pairs for twins: Hasan and Husan, Fotima and Zuhra, Sitora and Yulduz, Oybek and Mohinur, plus what to keep in mind when naming twins.',
    content: `Naming twins is double the joy and double the responsibility. Many families want the names to sound like a pair, while remembering that each child is a person in their own right.

Traditional pairs
The most common pair for twin boys in Uzbek families is [Hasan](/en/name/hasan/) and [Husan](/en/name/husan/) (or [Husayn](/en/name/husayn/)), the names of the Prophet’s ﷺ grandsons. Twin girls are often named [Fotima](/en/name/fotima/) and [Zuhra](/en/name/zuhra/) or [Zahro](/en/name/zahro/).

Pairs linked by meaning
Boys: [Umar](/en/name/umar/) and [Usmon](/en/name/usmon/) (the caliphs), [Sardor](/en/name/sardor/) and [Sarvar](/en/name/sarvar/) (leader), [Jasur](/en/name/jasur/) and [Botir](/en/name/botir/) (brave), [Iskandar](/en/name/iskandar/) and [Samandar](/en/name/samandar/).
Girls: [Sitora](/en/name/sitora/) and [Yulduz](/en/name/yulduz/) (star), [Asal](/en/name/asal/) and [Shirin](/en/name/shirin/) (sweet), [Nilufar](/en/name/nilufar/) and [Nargiza](/en/name/nargiza/) (flowers).
A boy and a girl: [Oybek](/en/name/oybek/) and [Mohinur](/en/name/mohinur/), both linked to the moon.

Tips
Keep the number of syllables close, so neither name sounds much longer when said together.
Avoid names that differ by one letter: they cause mix-ups at school, in documents and at home.
Check each meaning on its own; do not settle for a weak meaning just for the rhyme.
Think about pet forms: Hasanjon and Husanjon should still be easy to tell apart.
Say both names with the surname: [First name and surname](/en/articles/first-name-and-surname/).

More ideas: [Uzbek name lists](/en/name-lists/).`,
  },
  // ------------------------------------------------ name and surname
  {
    id: 'builtin-uz-ism-familiya', lang: 'uz', group: 'name-surname', slug: 'ism-va-familiya-mosligi', category: 'Ota-onalar uchun',
    title: 'Ism va familiya mosligi: 7 ta amaliy maslahat',
    excerpt: 'Ism familiya va ota ismi bilan qanday uyg‘unlashadi: bo‘g‘inlar, tovushlar, bosh harflar va hujjatdagi yozilish.',
    seo_title: 'Ism va familiya mosligi: 7 ta maslahat | Bolagaism.uz',
    seo_description: 'Farzand ismi familiya va ota ismi bilan mos kelishi uchun 7 maslahat: bo‘g‘inlar ritmi, tovushlar to‘qnashuvi, bosh harflar, qisqartma va hujjatdagi yozilish.',
    content: `Bola ismini ko‘pincha familiyasi va ota ismi bilan birga eshitadi: maktabda, hujjatlarda, ishda. Shuning uchun ism yolg‘iz emas, to‘liq shaklida ham chiroyli eshitilishi kerak.

1. Ovoz chiqarib ayting
Ism, ota ismi va familiyani bir necha marta baland ovozda ayting: «Sardor Jasurovich Karimov». Tilingiz qoqilmasa va nafasingiz yetsa — yaxshi belgi.

2. Bo‘g‘inlar ritmi
Uzun familiyaga qisqa ism, qisqa familiyaga esa uzunroq ism ko‘pincha yaxshi tushadi. Ikkalasi ham juda uzun bo‘lsa, to‘liq ism og‘ir eshitiladi.

3. Tovushlar to‘qnashuvi
Ism oxiri va familiya boshi bir xil tovush bo‘lsa (masalan, «Asal Lutfullayeva»), so‘zlar qo‘shilib eshitiladi. Bunday juftliklarni sinab ko‘ring.

4. Bosh harflar
Ism va familiya bosh harflari qanday qisqartma hosil qilishiga qarang. Kulgili yoki noqulay qisqartma bola uchun keraksiz laqabga aylanishi mumkin.

5. Ma’no bir-biriga zid bo‘lmasin
Familiya ma’noli so‘zdan yasalgan bo‘lsa, ism ma’nosi bilan kulgili qarama-qarshilik chiqmasligini tekshiring.

6. Hujjatdagi yozilish
Pasportda ism lotin yozuvida yoziladi, chet elda esa boshqacha o‘qilishi mumkin. 2027-yil 22-apreldan yangi alifbo kuchga kiradi: har bir ism sahifasida yangi yozilish ham ko‘rsatilgan. Apostrofli (o‘, g‘) ismlar ba’zi tizimlarda turlicha yozilishini hisobga oling.

7. Erkalatma shakli
Uyda ism qanday qisqartiriladi? Erkalatma familiya bilan ham, alohida ham yoqimli bo‘lsin.

Variantlarni [qidiruv](/qidiruv/) orqali toping va yoqqanlarini tanlanganlarga qo‘shing. Batafsil: [Farzandga ism tanlash](/maqolalar/ism-tanlash/).`,
  },
  {
    id: 'builtin-ru-imya-familiya', lang: 'ru', group: 'name-surname', slug: 'sochetanie-imeni-i-familii', category: 'Родителям',
    title: 'Сочетание имени и фамилии: 7 практических советов',
    excerpt: 'Как имя сочетается с фамилией и отчеством: слоги, звуки, инициалы и написание в документах.',
    seo_title: 'Сочетание имени и фамилии: 7 советов | Bolagaism.uz',
    seo_description: 'Как выбрать имя, которое хорошо сочетается с фамилией и отчеством: ритм слогов, стык звуков, инициалы, сокращения и написание в паспорте.',
    content: `Ребёнок чаще всего слышит своё имя вместе с отчеством и фамилией — в школе, в документах, на работе. Поэтому имя должно хорошо звучать не только само по себе, но и полностью.

1. Произнесите вслух
Скажите имя, отчество и фамилию несколько раз громко: «Сардор Жасурович Каримов». Если язык не спотыкается и хватает дыхания — хороший знак.

2. Ритм слогов
К длинной фамилии часто подходит короткое имя, к короткой — подлиннее. Если длинные оба, полное имя звучит тяжело.

3. Стык звуков
Если имя заканчивается тем же звуком, с которого начинается фамилия, слова сливаются. Проверьте такие сочетания на слух.

4. Инициалы
Посмотрите, какое сокращение дают инициалы. Смешная или неловкая аббревиатура может превратиться в ненужное прозвище.

5. Значения не должны спорить
Если фамилия образована от слова со значением, проверьте, нет ли смешного противоречия со значением имени.

6. Написание в документах
В паспорте имя пишется латиницей, а за рубежом его могут прочитать иначе. С 22 апреля 2027 года в Узбекистане вводится новый латинский алфавит — на странице каждого имени указано и новое написание. Имена с апострофом (o‘, g‘) в разных системах пишутся по-разному.

7. Ласковая форма
Как имя будут сокращать дома? Ласковая форма тоже должна звучать хорошо.

Варианты удобно искать через [поиск](/ru/poisk/) и сохранять в [избранное](/ru/izbrannoe/). Ещё: [Имена для близнецов](/ru/stati/imena-dlya-bliznecov/).`,
  },
  {
    id: 'builtin-en-name-surname', lang: 'en', group: 'name-surname', slug: 'first-name-and-surname', category: 'For parents',
    title: 'First name and surname: 7 practical tips',
    excerpt: 'How a first name fits the surname and patronymic: syllables, sounds, initials and spelling in documents.',
    seo_title: 'Matching a First Name and Surname: 7 Tips | Bolagaism.uz',
    seo_description: 'How to choose a first name that fits the surname and patronymic: rhythm of syllables, clashing sounds, initials, pet forms and passport spelling.',
    content: `A child hears their name most often together with the patronymic and surname: at school, in documents, at work. So a name should sound good not only on its own but in full.

1. Say it out loud
Say the first name, patronymic and surname several times: «Sardor Jasurovich Karimov». If it flows and you do not run out of breath, that is a good sign.

2. Rhythm of syllables
A long surname often suits a short first name, and a short surname a longer one. When both are long, the full name sounds heavy.

3. Clashing sounds
If the name ends with the sound the surname begins with, the two words run together. Test such pairs by ear.

4. Initials
Look at what the initials spell. A funny or awkward abbreviation can turn into an unwanted nickname.

5. Meanings should not clash
If the surname comes from a word with a meaning, make sure it does not contradict the meaning of the first name in a funny way.

6. Spelling in documents
Uzbek passports spell names in Latin letters, and abroad they may be read differently. A new Latin alphabet comes into force in Uzbekistan on 22 April 2027; every name page also shows the new spelling. Names with an apostrophe (o‘, g‘) are written differently by different systems.

7. Pet forms
How will the name be shortened at home? The pet form should sound good too.

Search for options with [name search](/en/search/) and keep favourites in [your list](/en/favorites/). More: [Names for twins](/en/articles/names-for-twins/).`,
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
