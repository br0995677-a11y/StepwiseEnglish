/* =====================================================================
   PRE-A1 (0 dan o'rganayotganlar uchun)
   Bu fayl data.js DAN KEYIN ulanadi va o'zini o'zi ro'yxatga oladi:
     - GRAMMAR_LEVELS boshiga "Pre-A1" darajasini qo'shadi
     - GRAMMAR_TOPICS boshiga Pre-A1 mavzularini qo'shadi
   data.js ga hech narsa o'zgartirish shart emas.

   Qo'shimcha maydon (ixtiyoriy):
     listen: [ { title, items: [ { en, uz, say, sayUK, sayUS } ] } ]
       en     — kartochkada ko'rinadigan matn
       uz     — kichik izoh (o'zbekcha talaffuz / tarjima)
       say    — ovoz chiqariladigan matn (bo'lmasa en olinadi)
       sayUK  — faqat Britaniya talaffuzi uchun alohida matn
       sayUS  — faqat Amerika talaffuzi uchun alohida matn
   ===================================================================== */
(function () {
    if (typeof GRAMMAR_LEVELS === "undefined" || typeof GRAMMAR_TOPICS === "undefined") {
        console.error("pre-a1.js: avval data.js ulanishi kerak.");
        return;
    }
    if (GRAMMAR_LEVELS.some((l) => l.code === "Pre-A1")) return; // ikki marta ulanib qolsa

    /* Qisqa yordamchi: tinglash kartochkasi */
    const it = (en, uz, say, extra) =>
        Object.assign({ en, uz: uz || "" }, say ? { say } : {}, extra || {});

    /* Alifbo: [harf, o'zbekcha o'qilishi, TTS uchun matn, (ixtiyoriy) US varianti]
       Eslatma: ba'zi brauzer ovozlari bitta harfni noto'g'ri o'qiydi, shuning
       uchun "say" ga harf nomining so'zga yaqin yozilishi berilgan. */
    const LETTERS = [
        ["A", "ey", "ay"], ["B", "bi", "bee"], ["C", "si", "see"], ["D", "di", "dee"],
        ["E", "i", "ee"], ["F", "ef", "eff"], ["G", "ji", "gee"], ["H", "eych", "aitch"],
        ["I", "ay", "eye"], ["J", "jey", "jay"], ["K", "key", "kay"], ["L", "el", "el"],
        ["M", "em", "em"], ["N", "en", "en"], ["O", "ou", "oh"], ["P", "pi", "pea"],
        ["Q", "kyu", "queue"], ["R", "ar", "are"], ["S", "es", "ess"], ["T", "ti", "tea"],
        ["U", "yu", "you"], ["V", "vi", "vee"], ["W", "dabl-yu", "double you"],
        ["X", "eks", "ex"], ["Y", "uay", "why"], ["Z", "zed (UK) / zi (US)", "zed", "zee"]
    ].map(([en, uz, say, us]) => it(en, uz, say, us ? { sayUS: us } : null));

    const TRICKY = [
        it("W", "dabl-yu (v emas!)", "double you"),
        it("Q", "kyu (o'zbekcha q emas)", "queue"),
        it("J", "jey (dj kabi)", "jay"),
        it("H", "eych (x emas, yengil nafas)", "aitch"),
        it("G", "ji (g emas)", "gee"),
        it("Y", "uay", "why"),
        it("X", "eks (o'zbekcha x emas)", "ex"),
        it("Z", "zed (UK) / zi (US)", "zed", { sayUS: "zee" })
    ];

    const PRE_A1_TOPICS = [
        /* ---------- A. Alifbo, o'qish va talaffuz ---------- */
        {
            id: "pre-a1-alphabet", level: "Pre-A1",
            title: "The English Alphabet & Spelling",
            uz: "Ingliz alifbosi va harflab aytish",
            situation: "Mehmonxonada ro'yxatdan o'tyapsiz yoki telefonda ismingizni aytyapsiz. Xodim so'raydi: «Can you spell your name?» — ya'ni ismingizni harflab aytishingiz kerak.",
            rule: "Ingliz alifbosida 26 ta harf bor: 5 ta unli (A, E, I, O, U) va 21 ta undosh. Muhim: harfning NOMI va uning so'z ichidagi TOVUSHI har doim bir xil emas (masalan, W harfining nomi «dabl-yu», lekin «water» so'zida u /w/ tovushini beradi). Ism yoki so'zni harflab aytganda faqat harf NOMLARINI ishlating. Bir xil harf ketma-ket kelsa, «double» deyiladi: LL — double L. Z harfi Britaniyada «zed», Amerikada «zee» deb aytiladi.",
            formula: "spell = harf nomlarini ketma-ket aytish: H-E-L-L-O → aitch, ee, el, el, oh",
            compare: "O'zbek tilida «o'», «g'» kabi harflar va «sh», «ch» kabi tovushlar bor; ingliz alifbosida «o'» va «g'» yo'q, «sh» va «ch» esa ikki harf birikmasi bilan yoziladi (she, chair). W, Q, J, H, G, Y, X, Z harflari o'zbekchadan farqli o'qiladi: W — «dabl-yu» (v emas), Q — «kyu» (q emas), H — «eych» (x emas), G — «ji» (g emas), X — «eks» (x emas).",
            examples: [
                { en: "My name is Sam. S-A-M.", uz: "Mening ismim Sam. S-A-M." },
                { en: "How do you spell your surname?", uz: "Familiyangiz qanday yoziladi?" },
                { en: "Can you spell that, please?", uz: "Iltimos, buni harflab bera olasizmi?" },
                { en: "Double L, not single L.", uz: "Bitta L emas, ikkita L." },
                { en: "W as in water.", uz: "«Water» dagi W." }
            ],
            mistake: {
                wrong: "W = «ve», Q = «qe», H = «xa», G = «ge»",
                right: "W = double you, Q = queue, H = aitch, G = gee",
                note: "O'zbekcha harf nomlari bilan harflamang: ingliz tilida har bir harfning o'z nomi bor. Ayniqsa W ni «v», H ni «x» deb aytish tushunmovchilik keltirib chiqaradi."
            },
            exercises: [
                { uz: "Iltimos, ismingizni harflab ayting.", answers: ["Please spell your name.", "Spell your name, please."], hint: "spell — harflab aytmoq" },
                { uz: "Buni qanday harflab aytasiz?", answers: ["How do you spell that?", "How do you spell it?", "How do I spell that?"], hint: "How do you ...? — qanday ...?" },
                { uz: "Familiyangiz nima?", answers: ["What is your surname?", "What is your last name?", "What is your family name?"], hint: "surname / last name — familiya" },
                { uz: "Mening ismim Ali. A-L-I.", answers: ["My name is Ali. A-L-I.", "My name is Ali. A L I.", "My name is Ali, A-L-I."], hint: "Harflarni defis bilan yozing: A-L-I" },
                { uz: "Buni harflab bera olasizmi?", answers: ["Can you spell that?", "Can you spell that, please?", "Could you spell that?", "Could you spell that, please?"], hint: "Can you ...? — ...a olasizmi?" }
            ],
            listen: [
                { title: "A dan Z gacha", items: LETTERS },
                { title: "Diqqat: o'zbekchadan farqli o'qiladigan harflar", items: TRICKY },
                {
                    title: "Ism va so'zni harflab aytish",
                    items: [
                        it("H-E-L-L-O", "aitch, ee, el, el, oh", "aitch ee el el oh"),
                        it("S-A-M", "es, ey, em", "ess ay em"),
                        it("double L", "LL — ikkita L", "double el"),
                        it("W as in water", "«water» dagi W", "double you, as in water")
                    ]
                }
            ]
        },

        {
            id: "pre-a1-vowels-consonants", level: "Pre-A1",
            title: "Vowels & Consonants",
            uz: "Unli va undosh tovushlar",
            situation: "Siz «ship» (kema) demoqchisiz, lekin «sheep» (qo'y) deb yuboryapsiz. Qisqa va uzun unlini ajratish — to'g'ri tushunish va tushunilishning birinchi qadami.",
            rule: "Ingliz tilida 5 ta unli HARF (A, E, I, O, U) bor, lekin unli TOVUSHLAR ancha ko'p (taxminan 20 ta), undosh tovushlar esa taxminan 24 ta. Qisqa unli tez aytiladi: cat, bed, sit, hot, cup. Uzun unli cho'ziladi: see, car, saw, too, bird (lug'atda ikki nuqta bilan beriladi: /iː/). Diftong — bitta bo'g'inda bir unlidan ikkinchisiga siljish: day /eɪ/, my /aɪ/, boy /ɔɪ/, now /aʊ/, go /əʊ/. Harf nomi bilan tovushni aralashtirmang: A harfi «cat» da /æ/, «name» da /eɪ/, «car» da /ɑː/ deb o'qiladi.",
            formula: "qisqa unli: sit /ɪ/ | uzun unli: seat /iː/ | diftong: say /eɪ/",
            compare: "O'zbek tilida unlining uzun-qisqaligi so'z ma'nosini o'zgartirmaydi. Ingliz tilida esa o'zgartiradi: ship (kema) — sheep (qo'y), full (to'la) — fool (ahmoq). O'zbek tilida so'zlashuvchilar ko'pincha ikkalasini bir xil aytadi.",
            examples: [
                { en: "ship — sheep", uz: "kema — qo'y" },
                { en: "bit — beat", uz: "bir parcha — urmoq" },
                { en: "full — fool", uz: "to'la — ahmoq" },
                { en: "cat — cart", uz: "mushuk — aravacha" },
                { en: "bad — bed", uz: "yomon — karavot" }
            ],
            mistake: {
                wrong: "sheep = ship, bed = bad, full = fool (hammasi bir xil aytiladi)",
                right: "sheep /iː/ ≠ ship /ɪ/, bed /e/ ≠ bad /æ/, full /ʊ/ ≠ fool /uː/",
                note: "Uzun unlini cho'zib, qisqasini qisqa ayting. Pastdagi juftliklarni UK va US ovozida birma-bir tinglang."
            },
            exercises: [
                { uz: "Cat so'zida qisqa unli bor.", answers: ["The word cat has a short vowel.", "Cat has a short vowel.", "The word cat has a short vowel sound."], hint: "has — ega bo'lmoq; a short vowel — qisqa unli" },
                { uz: "See so'zida uzun unli bor.", answers: ["The word see has a long vowel.", "See has a long vowel.", "The word see has a long vowel sound."], hint: "long — uzun" },
                { uz: "Bu undosh harf.", answers: ["This is a consonant.", "It is a consonant.", "This is a consonant letter.", "It is a consonant letter."], hint: "consonant — undosh (c- undosh tovush, shuning uchun a)" },
                { uz: "Ingliz tilida beshta unli harf bor.", answers: ["There are five vowels in English.", "There are 5 vowels in English.", "There are five vowel letters in English.", "There are 5 vowel letters in English."], hint: "There are ... — ... bor (ko'plik)" },
                { uz: "Ship va sheep bir xil emas.", answers: ["Ship and sheep are not the same.", "Ship and sheep are different."], hint: "not the same / different — bir xil emas / boshqacha" }
            ],
            listen: [
                { title: "Qisqa unlilar", items: [it("cat", "/æ/"), it("bed", "/e/"), it("sit", "/ɪ/"), it("hot", "/ɒ/ (UK) · /ɑː/ (US)"), it("cup", "/ʌ/"), it("book", "/ʊ/")] },
                { title: "Uzun unlilar", items: [it("see", "/iː/"), it("car", "/ɑː/"), it("saw", "/ɔː/"), it("too", "/uː/"), it("bird", "/ɜː/")] },
                { title: "Diftonglar", items: [it("day", "/eɪ/"), it("my", "/aɪ/"), it("boy", "/ɔɪ/"), it("now", "/aʊ/"), it("go", "/əʊ/ (UK) · /oʊ/ (US)")] },
                {
                    title: "Minimal juftliklar (farqni eshiting)",
                    items: [
                        it("ship", "kema", "ship"), it("sheep", "qo'y", "sheep"),
                        it("full", "to'la", "full"), it("fool", "ahmoq", "fool"),
                        it("bad", "yomon", "bad"), it("bed", "karavot", "bed")
                    ]
                },
                {
                    title: "UK va US farqi",
                    items: [
                        it("water", "UK: «uota» · US: «uora»", "water"),
                        it("bath", "UK: uzun «a» · US: qisqa «æ»", "bath"),
                        it("schedule", "UK: «shedyul» · US: «skedjul»", "schedule"),
                        it("tomato", "UK: «tomato» · US: «tomeyto»", "tomato"),
                        it("can't", "UK: «kant» · US: «kæent»", "can't")
                    ]
                }
            ]
        },

        {
            id: "pre-a1-reading-stress", level: "Pre-A1",
            title: "Basic Reading Rules & Stress",
            uz: "O'qish qoidalari, jim harflar va urg'u",
            situation: "Siz «know» so'zini «knou» deb o'qiyapsiz, aslida u «nou» deb aytiladi. «Hour» ni esa «hour» deb emas, «aua» deb aytish kerak. Bundan tashqari, urg'u noto'g'ri bo'g'inga tushsa, suhbatdosh tushunmay qolishi mumkin.",
            rule: "Ingliz tilida yozilish va aytilish doim ham mos kelmaydi. Asosiy qoidalar: 1) Jim harflar: kn- (know, knife), wr- (write, wrong), h (hour, honest), -mb (climb), -lk (walk, talk), -ght (night, light). 2) Yopiq bo'g'in (undosh bilan tugaydi) odatda qisqa unli beradi: cat, bed, sit. 3) «Magic e»: so'z oxiridagi jim e oldingi unlini uzun qiladi: cap → cape, kit → kite, hop → hope. 4) Urg'u: ko'p bo'g'inli so'zda bitta bo'g'in kuchliroq va balandroq aytiladi: ba-NA-na, PHO-to-graph, im-POR-tant. Ikki bo'g'inli otlarda urg'u ko'pincha birinchi bo'g'inda (TA-ble), fe'llarda ko'pincha ikkinchisida (be-GIN).",
            formula: "kn- → n | wr- → r | cap + e → cape | ba-NA-na (urg'u — katta harflarda)",
            compare: "O'zbek tilida so'z deyarli yozilgani kabi o'qiladi va urg'u odatda oxirgi bo'g'inga tushadi. Ingliz tilida esa yozuvga ishonib bo'lmaydi, urg'u har so'zda har xil joyda bo'ladi va ba'zan ma'noni ham o'zgartiradi: PRE-sent (sovg'a) — pre-SENT (taqdim etmoq).",
            examples: [
                { en: "I know the answer.", uz: "Men javobni bilaman." },
                { en: "Please write your name.", uz: "Iltimos, ismingizni yozing." },
                { en: "Wait here for an hour.", uz: "Bu yerda bir soat kuting." },
                { en: "We walk home at night.", uz: "Biz kechasi uyga piyoda boramiz." },
                { en: "I like bananas.", uz: "Men banan yoqtiraman. (ba-NA-na)" }
            ],
            mistake: {
                wrong: "k-now, w-rite, h-our (barcha harflarni o'qish)",
                right: "know = /nəʊ/, write = /raɪt/, hour = /aʊə/",
                note: "Jim harflarni o'qimang. Yangi so'zni o'rganganda har doim uning urg'usini ham eshiting va yodlang."
            },
            exercises: [
                { uz: "Men javobni bilaman.", answers: ["I know the answer."], hint: "know — bilmoq (k jim); answer — javob" },
                { uz: "Iltimos, buni yozing.", answers: ["Please write this.", "Please write that.", "Please write it.", "Write this, please."], hint: "write — yozmoq (w jim)" },
                { uz: "Bu yerda bir soat kuting.", answers: ["Wait here for an hour.", "Please wait here for an hour."], hint: "hour — soat, h jim, shuning uchun «an hour»" },
                { uz: "Urg'u muhim.", answers: ["Stress is important.", "The stress is important."], hint: "stress — urg'u; important — muhim" },
                { uz: "Urg'u birinchi bo'g'inda.", answers: ["The stress is on the first syllable.", "Stress is on the first syllable."], hint: "syllable — bo'g'in; first — birinchi" }
            ],
            listen: [
                {
                    title: "Jim harflar",
                    items: [
                        it("know", "k jim: «nou»"), it("knife", "k jim: «nayf»"), it("write", "w jim: «rayt»"),
                        it("wrong", "w jim: «rong»"), it("hour", "h jim: «aua»"), it("honest", "h jim: «onist»"),
                        it("climb", "b jim: «klaym»"), it("walk", "l jim: «uok»"), it("night", "gh jim: «nayt»"),
                        it("island", "s jim: «ayland»")
                    ]
                },
                {
                    title: "«Magic e»: qisqa → uzun",
                    items: [it("cap", "qisqa"), it("cape", "uzun"), it("kit", "qisqa"), it("kite", "uzun"), it("hop", "qisqa"), it("hope", "uzun")]
                },
                {
                    title: "Urg'u (kuchli bo'g'in katta harflarda)",
                    items: [
                        it("banana", "ba-NA-na"), it("photograph", "PHO-to-graph"), it("important", "im-POR-tant"),
                        it("begin", "be-GIN"), it("relax", "re-LAX"), it("table", "TA-ble")
                    ]
                }
            ]
        },

        /* ---------- B. Kundalik tayanch so'z boyligi va vaqt ---------- */
        {
            id: "pre-a1-numbers", level: "Pre-A1",
            title: "Numbers (0–100+) & Ordinals",
            uz: "Sanoq va tartib sonlar",
            situation: "Do'konda narxni so'rayapsiz, yoshingizni va telefon raqamingizni aytyapsiz yoki uyingiz nechanchi qavatda ekanini tushuntiryapsiz.",
            rule: "Sanoq sonlar: 0 zero, 1 one ... 12 twelve — ularni yodlash kerak. 13–19 oxiri -teen (thirteen, fourteen, fifteen, eighteen), o'nliklar esa -ty (twenty, thirty, forty, fifty). 21–99 da o'nlik va birlik defis bilan yoziladi: twenty-one, sixty-five. 100 — one hundred, 1000 — one thousand; hundred va thousand ko'plik -s olmaydi (two hundred, five thousand). Tartib sonlar: first, second, third — alohida shakllar; qolganlari son + -th: fourth, sixth, tenth; five → fifth, eight → eighth, nine → ninth, twelve → twelfth; twenty → twentieth; 21-chi — twenty-first. Qisqa yozuv: 1st, 2nd, 3rd, 4th.",
            formula: "13–19: son + teen | 20, 30...: son + ty | 21–99: twenty-one | tartib: the + first / second / third / fourth...",
            compare: "O'zbek tilida tartib son «-inchi» bilan yasaladi (beshinchi), inglizchada -th, lekin 1, 2, 3 uchun alohida so'zlar bor (first, second, third). Yana bir farq: o'zbekchada «besh kitob» (birlikda), inglizchada esa son bilan ot ko'plikda keladi: five books. Thirteen (thir-TEEN) va thirty (THIR-ty) ni urg'usi bilan farqlang.",
            examples: [
                { en: "I am fifteen years old.", uz: "Men o'n besh yoshdaman." },
                { en: "It is twenty-one dollars.", uz: "Narxi yigirma bir dollar." },
                { en: "She lives on the third floor.", uz: "U uchinchi qavatda yashaydi." },
                { en: "This is my first lesson.", uz: "Bu mening birinchi darsim." },
                { en: "We have two hundred students.", uz: "Bizda ikki yuz o'quvchi bor." }
            ],
            mistake: {
                wrong: "I have five book. / two hundreds students / fiveth floor",
                right: "I have five books. / two hundred students / fifth floor",
                note: "Son bilan ot ko'plikda keladi, hundred va thousand -s olmaydi, five tartib sonda fifth bo'ladi (fiveth emas)."
            },
            exercises: [
                { uz: "Men o'n besh yoshdaman.", answers: ["I am fifteen years old.", "I am 15 years old.", "I am fifteen.", "I am 15."], hint: "fifteen — 15; years old — yoshda" },
                { uz: "Narxi yigirma bir dollar.", answers: ["It is twenty-one dollars.", "It is twenty one dollars.", "It is 21 dollars.", "The price is twenty-one dollars.", "The price is twenty one dollars."], hint: "21 — twenty-one (defis bilan), dollars — ko'plikda" },
                { uz: "U uchinchi qavatda yashaydi.", answers: ["He lives on the third floor.", "She lives on the third floor."], hint: "uchinchi — third; qavat oldidan on the" },
                { uz: "Bu mening birinchi darsim.", answers: ["This is my first lesson.", "It is my first lesson.", "This is my first class.", "It is my first class."], hint: "first — birinchi; lesson — dars" },
                { uz: "Bizda ikki yuz o'quvchi bor.", answers: ["We have two hundred students.", "We have 200 students.", "We have two hundred pupils."], hint: "hundred -s olmaydi, student esa ko'plikda" }
            ],
            listen: [
                {
                    title: "0 dan 12 gacha",
                    items: [
                        it("0", "zero", "zero"), it("1", "one", "one"), it("2", "two", "two"), it("3", "three", "three"),
                        it("4", "four", "four"), it("5", "five", "five"), it("6", "six", "six"), it("7", "seven", "seven"),
                        it("8", "eight", "eight"), it("9", "nine", "nine"), it("10", "ten", "ten"),
                        it("11", "eleven", "eleven"), it("12", "twelve", "twelve")
                    ]
                },
                {
                    title: "13–19 va o'nliklar",
                    items: [
                        it("13", "thirteen", "thirteen"), it("14", "fourteen", "fourteen"), it("15", "fifteen", "fifteen"),
                        it("18", "eighteen", "eighteen"), it("19", "nineteen", "nineteen"),
                        it("20", "twenty", "twenty"), it("30", "thirty", "thirty"), it("40", "forty", "forty"),
                        it("50", "fifty", "fifty"), it("90", "ninety", "ninety"), it("21", "twenty-one", "twenty one"),
                        it("65", "sixty-five", "sixty five")
                    ]
                },
                {
                    title: "100 va undan katta",
                    items: [it("100", "one hundred", "one hundred"), it("250", "two hundred and fifty", "two hundred and fifty", { sayUS: "two hundred fifty" }), it("1,000", "one thousand", "one thousand"), it("1,000,000", "one million", "one million")]
                },
                {
                    title: "Tartib sonlar",
                    items: [
                        it("1st", "first", "first"), it("2nd", "second", "second"), it("3rd", "third", "third"),
                        it("4th", "fourth", "fourth"), it("5th", "fifth", "fifth"), it("8th", "eighth", "eighth"),
                        it("9th", "ninth", "ninth"), it("10th", "tenth", "tenth"), it("12th", "twelfth", "twelfth"),
                        it("20th", "twentieth", "twentieth"), it("21st", "twenty-first", "twenty first")
                    ]
                }
            ]
        },

        {
            id: "pre-a1-days-months", level: "Pre-A1",
            title: "Days of the Week & Months",
            uz: "Hafta kunlari, oylar va fasllar",
            situation: "Siz do'stingiz bilan uchrashuv belgilayapsiz yoki tug'ilgan kuningiz qachonligini aytyapsiz: «My birthday is in May. See you on Friday!»",
            rule: "Hafta kunlari: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Oylar: January, February, March, April, May, June, July, August, September, October, November, December. Fasllar: spring, summer, autumn (AQShda fall), winter. Kun, oy va fasl nomlari ingliz tilida doim BOSH harf bilan yoziladi (fasllar bundan mustasno: ular kichik harf bilan yoziladi). Predloglar: kun oldidan ON (on Monday), oy va fasl oldidan IN (in May, in winter), aniq sana oldidan ON (on 5 May — UK; on May 5 — US).",
            formula: "on + kun / sana (on Monday) | in + oy / fasl (in May, in winter)",
            compare: "O'zbek tilida kun va oy nomlari kichik harf bilan yoziladi (dushanba, may), inglizchada esa bosh harf bilan (Monday, May). Predlog o'zbekchada qo'shimcha bilan beriladi (dushanba kuni, may oyida), inglizchada esa alohida so'z: on, in.",
            examples: [
                { en: "I work on Monday.", uz: "Men dushanba kuni ishlayman." },
                { en: "My birthday is in May.", uz: "Mening tug'ilgan kunim may oyida." },
                { en: "It is cold in winter.", uz: "Qishda sovuq bo'ladi." },
                { en: "The class starts on Friday.", uz: "Dars juma kuni boshlanadi." },
                { en: "Today is Sunday.", uz: "Bugun yakshanba." }
            ],
            mistake: {
                wrong: "I work in Monday. / My birthday is on May. / today is monday.",
                right: "I work on Monday. / My birthday is in May. / Today is Monday.",
                note: "Kun oldidan on, oy va fasl oldidan in ishlating. Kun va oy nomlarini bosh harf bilan yozing."
            },
            exercises: [
                { uz: "Men dushanba kuni ishlayman.", answers: ["I work on Monday.", "I work on Mondays."], hint: "dushanba kuni — on Monday" },
                { uz: "Mening tug'ilgan kunim may oyida.", answers: ["My birthday is in May."], hint: "oy oldidan in" },
                { uz: "Qishda sovuq bo'ladi.", answers: ["It is cold in winter.", "It is cold in the winter."], hint: "fasl oldidan in; cold — sovuq" },
                { uz: "Dars juma kuni boshlanadi.", answers: ["The class starts on Friday.", "The lesson starts on Friday.", "The class begins on Friday.", "The lesson begins on Friday."], hint: "starts / begins — boshlanadi" },
                { uz: "Bugun qaysi kun?", answers: ["What day is it today?", "What day is today?", "What day is it?"], hint: "What day ...? — qaysi kun?" }
            ],
            listen: [
                {
                    title: "Hafta kunlari",
                    items: [
                        it("Monday", "dushanba"), it("Tuesday", "seshanba"), it("Wednesday", "chorshanba"),
                        it("Thursday", "payshanba"), it("Friday", "juma"), it("Saturday", "shanba"), it("Sunday", "yakshanba")
                    ]
                },
                {
                    title: "Oylar",
                    items: [
                        it("January", "yanvar"), it("February", "fevral"), it("March", "mart"), it("April", "aprel"),
                        it("May", "may"), it("June", "iyun"), it("July", "iyul"), it("August", "avgust"),
                        it("September", "sentabr"), it("October", "oktabr"), it("November", "noyabr"), it("December", "dekabr")
                    ]
                },
                {
                    title: "Fasllar",
                    items: [it("spring", "bahor"), it("summer", "yoz"), it("autumn", "kuz (UK)"), it("fall", "kuz (US)"), it("winter", "qish")]
                },
                {
                    title: "Sodda iboralar",
                    items: [it("on Monday", "dushanba kuni"), it("in May", "may oyida"), it("in winter", "qishda"), it("on 5 May", "5-may kuni (UK)", "on the fifth of May", { sayUS: "on May fifth" })]
                }
            ]
        },

        {
            id: "pre-a1-time", level: "Pre-A1",
            title: "Telling the Time & Basic Time Words",
            uz: "Soatni aytish va vaqt so'zlari",
            situation: "Do'stingiz so'raydi: «What time is it?» yoki «When is the lesson?». Siz soatni va ertaga, kecha, ertalab kabi so'zlarni to'g'ri ishlatishingiz kerak.",
            rule: "Soatni so'rash: What time is it? Javob: It's + vaqt. To'liq soat: It's three o'clock. Yarim: half past (soatdan 30 daqiqa o'tgan): half past seven = 7:30. Chorak: quarter past (15 daqiqa o'tgan): quarter past four = 4:15; quarter to (15 daqiqa qolgan): quarter to five = 4:45. Raqamlar bilan ham aytish mumkin: seven thirty, four forty-five. Vaqt so'zlari: today, tomorrow, yesterday, morning, afternoon, evening, night. Predloglar: at + soat (at six), in the morning / afternoon / evening, lekin at night. a.m. — kechadan tushgacha, p.m. — tushdan keyin. UK va US farqi: «quarter past four» (UK) — «a quarter after four» (US).",
            formula: "It's + soat + o'clock | half past + soat | quarter past / quarter to + soat | at + vaqt",
            compare: "O'zbek tilida «soat yetti yarim» (7:30) va «beshga chorak qoldi» (4:45) deyiladi; inglizchada «half past seven» va «quarter to five». Mantiq o'xshash, lekin «past» (o'tgan) va «to» (qolgan) so'zlarini aralashtirmang: past — soatdan keyin, to — soatga qadar.",
            examples: [
                { en: "What time is it? — It's three o'clock.", uz: "Soat nechi? — Soat uch." },
                { en: "It's half past seven.", uz: "Soat yetti yarim." },
                { en: "It's quarter to five.", uz: "Soat beshga chorak qoldi (4:45)." },
                { en: "I wake up at six in the morning.", uz: "Men ertalab soat oltida uyg'onaman." },
                { en: "See you tomorrow evening.", uz: "Ertaga kechqurun ko'rishamiz." }
            ],
            mistake: {
                wrong: "It is quarter past five. (4:45 uchun) / I wake up in six. / at the morning",
                right: "It is quarter to five. / I wake up at six. / in the morning",
                note: "Aniq soat oldidan at, kunning qismi (ertalab, tushdan keyin, kechqurun) oldidan in ishlatiladi; faqat «night» bilan at night aytiladi."
            },
            exercises: [
                { uz: "Soat nechi?", answers: ["What time is it?", "What is the time?"], hint: "What time is it?" },
                { uz: "Soat uch.", answers: ["It is three o'clock.", "It is 3 o'clock."], hint: "o'clock — to'liq soat" },
                { uz: "Soat yetti yarim.", answers: ["It is half past seven.", "It is half seven.", "It is seven thirty.", "It is 7:30."], hint: "half past — yarim o'tgan" },
                { uz: "Soat beshga chorak qoldi.", answers: ["It is quarter to five.", "It is a quarter to five.", "It is four forty-five.", "It is 4:45."], hint: "quarter to — chorak qolgan" },
                { uz: "Ertaga ko'rishamiz.", answers: ["See you tomorrow."], hint: "See you ... — ... ko'rishamiz" }
            ],
            listen: [
                {
                    title: "Soatni aytish",
                    items: [
                        it("three o'clock", "soat uch"), it("half past seven", "yetti yarim", "half past seven"),
                        it("quarter past four", "UK: quarter past · US: a quarter after", "quarter past four", { sayUS: "a quarter after four" }),
                        it("quarter to five", "beshga chorak qoldi", "quarter to five", { sayUS: "a quarter to five" }),
                        it("ten past two", "ikkidan o'n daqiqa o'tdi", "ten past two", { sayUS: "ten after two" }),
                        it("seven thirty", "7:30", "seven thirty")
                    ]
                },
                {
                    title: "Vaqt so'zlari",
                    items: [
                        it("today", "bugun"), it("tomorrow", "ertaga"), it("yesterday", "kecha"),
                        it("morning", "ertalab"), it("afternoon", "tushdan keyin"), it("evening", "kechqurun"), it("night", "tun")
                    ]
                },
                {
                    title: "Foydali iboralar",
                    items: [it("What time is it?", "Soat nechi?"), it("at six o'clock", "soat oltida"), it("in the morning", "ertalab"), it("at night", "kechasi")]
                }
            ]
        },

        {
            id: "pre-a1-greetings", level: "Pre-A1",
            title: "Greetings, Farewells & Polite Phrases",
            uz: "Salomlashish, xayrlashish va xushmuomala iboralar",
            situation: "Siz yangi guruhga keldingiz. Salomlashasiz, o'zingizni tanishtirasiz, tushunmasangiz — kechirim so'rab qayta so'raysiz, ketishda esa xayrlashasiz.",
            rule: "Salomlashish: Hello / Hi (norasmiy); Good morning (ertalab, tushgacha), Good afternoon (tushdan keyin), Good evening (kechqurun). Good night — faqat xayrlashganda yoki uxlashdan oldin aytiladi. Hol so'rash: How are you? — I'm fine, thank you. And you? Tanishish: My name is ... / I'm ...; Nice to meet you. Xayrlashish: Goodbye, Bye, See you later, See you tomorrow. Zarur iboralar: Please (iltimos), Thank you (rahmat), You're welcome (arzimaydi), Sorry (uzr), Excuse me (kechirasiz), I don't understand (tushunmadim), Can you repeat that, please? (takrorlay olasizmi?), Can you speak slowly, please? (sekinroq gapira olasizmi?).",
            formula: "Hello! → How are you? → I'm fine, thank you. And you? → Nice to meet you.",
            compare: "O'zbek tilida «Assalomu alaykum» kunning har qanday vaqtida aytiladi; inglizchada esa Hello / Hi yoki vaqtga qarab Good morning / afternoon / evening ishlatiladi. Ingliz tilida Please va Thank you o'zbekchadagidan tez-tez aytiladi. «Sorry» — xato qilganda uzr, «Excuse me» — e'tiborni jalb qilish yoki o'tish uchun ruxsat so'rash.",
            examples: [
                { en: "Hello! How are you?", uz: "Salom! Ishlaringiz qalay?" },
                { en: "I'm fine, thank you. And you?", uz: "Yaxshiman, rahmat. O'zingiz-chi?" },
                { en: "Nice to meet you.", uz: "Tanishganimdan xursandman." },
                { en: "Excuse me, where is the station?", uz: "Kechirasiz, vokzal qayerda?" },
                { en: "Sorry, I don't understand.", uz: "Uzr, tushunmadim." }
            ],
            mistake: {
                wrong: "Good night, teacher! (kechki darsga kirayotib)",
                right: "Good evening, teacher!",
                note: "Good night — faqat xayrlashish yoki uxlashdan oldin. «Thank you» ga javob esa «You're welcome» bo'ladi."
            },
            exercises: [
                { uz: "Salom!", answers: ["Hello!", "Hi!", "Hello", "Hi"], hint: "Hello yoki Hi" },
                { uz: "Xayr, ko'rishguncha!", answers: ["Goodbye!", "Bye!", "Bye bye!", "See you later!", "Goodbye", "Bye"], hint: "Goodbye / Bye / See you later" },
                { uz: "Iltimos, yordam bering.", answers: ["Please help me.", "Help me, please.", "Please help."], hint: "Please — iltimos; help — yordam bermoq" },
                { uz: "Kechirasiz, tushunmadim.", answers: ["Sorry, I don't understand.", "Excuse me, I don't understand.", "I'm sorry, I don't understand.", "Sorry, I do not understand.", "I don't understand, sorry."], hint: "I don't understand — tushunmayman" },
                { uz: "Tanishganimdan xursandman.", answers: ["Nice to meet you.", "Pleased to meet you."], hint: "Nice to meet you" }
            ],
            listen: [
                {
                    title: "Salomlashish va tanishish",
                    items: [
                        it("Hello!", "Salom!"), it("Hi!", "Salom! (norasmiy)"), it("Good morning.", "Xayrli tong."),
                        it("Good afternoon.", "Xayrli kun."), it("Good evening.", "Xayrli kech."),
                        it("How are you?", "Ishlaringiz qalay?"), it("I'm fine, thank you.", "Yaxshiman, rahmat."),
                        it("My name is Ali.", "Mening ismim Ali."), it("Nice to meet you.", "Tanishganimdan xursandman.")
                    ]
                },
                {
                    title: "Xayrlashish",
                    items: [it("Goodbye.", "Xayr."), it("Bye!", "Xayr! (norasmiy)"), it("See you later.", "Ko'rishguncha."), it("See you tomorrow.", "Ertaga ko'rishamiz."), it("Good night.", "Xayrli tun.")]
                },
                {
                    title: "Zarur iboralar",
                    items: [
                        it("Please.", "Iltimos."), it("Thank you.", "Rahmat."), it("You're welcome.", "Arzimaydi."),
                        it("Sorry.", "Uzr."), it("Excuse me.", "Kechirasiz."), it("I don't understand.", "Tushunmadim."),
                        it("Can you repeat that, please?", "Takrorlay olasizmi?"),
                        it("Can you speak slowly, please?", "Sekinroq gapira olasizmi?")
                    ]
                }
            ]
        },

        /* ---------- C. So'z turkumlari va sodda gap skeleti ---------- */
        {
            id: "pre-a1-parts-of-speech", level: "Pre-A1",
            title: "Parts of Speech Overview",
            uz: "So'z turkumlari bilan tanishuv",
            situation: "Darslikda «noun», «verb», «adjective» kabi atamalarni ko'rasiz. Ularni o'zbekcha ot, fe'l, sifat bilan bog'lasangiz, qoidalarni tushunish ancha osonlashadi.",
            rule: "Ingliz tilidagi so'zlar gapdagi vazifasiga qarab turkumlarga bo'linadi. Noun (ot) — kim? nima?: teacher, book, Tashkent. Verb (fe'l) — nima qilmoq?: read, go, be. Adjective (sifat) — qanday?: big, red, good. Adverb (ravish) — qanday qilib? qachon? qayerda?: quickly, today, here. Pronoun (olmosh) — ot o'rniga: I, you, he, she, it, we, they. Preposition (predlog) — so'zlar orasidagi bog'liqlikni bildiradi: in, on, at, to, with. Bitta so'z gapga qarab turkumini o'zgartirishi mumkin: work — ish (noun) va ishlamoq (verb).",
            formula: "Noun = kim/nima | Verb = nima qildi | Adjective = qanday | Adverb = qanday/qachon | Pronoun = men/u | Preposition = in/on/at",
            compare: "O'zbek tilida so'z turkumi ko'pincha qo'shimchalardan bilinadi (kitob-lar, o'qi-ydi). Inglizchada qo'shimcha kam, shuning uchun turkumni gapdagi O'RNIGA qarab aniqlash kerak. O'zbekchadagi ko'makchiga inglizchada predlog mos keladi, lekin predlog ot OLDIDAN keladi (in the room), o'zbekchada esa ko'makchi ot KEYIN turadi (xonada, stol ustida).",
            examples: [
                { en: "The student reads a book.", uz: "student, book — ot; reads — fe'l" },
                { en: "She has a big red bag.", uz: "She — olmosh; big, red — sifat; bag — ot" },
                { en: "He walks quickly.", uz: "walks — fe'l; quickly — ravish" },
                { en: "The book is on the table.", uz: "on — predlog; book, table — ot" },
                { en: "They live here.", uz: "They — olmosh; live — fe'l; here — ravish" }
            ],
            mistake: {
                wrong: "She is quick walks. / He is a happily boy.",
                right: "She walks quickly. / He is a happy boy.",
                note: "Otni sifat tasvirlaydi (a happy boy), fe'lni esa ravish tasvirlaydi (walks quickly)."
            },
            exercises: [
                { uz: "Bu ot.", answers: ["This is a noun.", "It is a noun."], hint: "noun — ot; n undosh, lekin «noun» undosh tovush bilan boshlanadi → a" },
                { uz: "Run so'zi fe'l.", answers: ["Run is a verb.", "The word run is a verb."], hint: "verb — fe'l" },
                { uz: "Big so'zi sifat.", answers: ["Big is an adjective.", "The word big is an adjective."], hint: "adjective unli tovush bilan boshlanadi → an" },
                { uz: "Quickly so'zi ravish.", answers: ["Quickly is an adverb.", "The word quickly is an adverb."], hint: "adverb unli tovush bilan boshlanadi → an" },
                { uz: "In so'zi predlog.", answers: ["In is a preposition.", "The word in is a preposition."], hint: "preposition — predlog" }
            ]
        },

        {
            id: "pre-a1-word-order", level: "Pre-A1",
            title: "Basic Word Order (S + V + O)",
            uz: "Gapda so'z tartibi: ega + fe'l + to'ldiruvchi",
            situation: "Siz «Men kitob o'qiyman» demoqchisiz. O'zbekchada fe'l gap oxirida turadi, inglizchada esa egadan keyin darhol keladi: I read a book.",
            rule: "Oddiy darak gapda tartib qat'iy: Subject (ega) + Verb (fe'l) + Object (to'ldiruvchi). Ega — kim ish qilyapti; fe'l — nima qilyapti; to'ldiruvchi — nimani yoki kimni. Ega gapda doim bo'lishi shart («Boraman» emas, I go). Ma'no qo'shimchalar bilan emas, TARTIB bilan beriladi: The dog bites the man ≠ The man bites the dog. Joy va vaqt odatda gap oxirida keladi: I read a book at home every day.",
            formula: "S + V + O → I + read + a book. | + joy + vaqt: I read a book at home.",
            compare: "O'zbek tilida tartib erkin va odatda ega + to'ldiruvchi + FE'L (Men kitob o'qiyman); ma'no kelishik qo'shimchalari bilan beriladi (kitobni, Aliga). Ingliz tilida kelishik qo'shimchalari yo'q, shuning uchun fe'l oxirda emas, egadan keyin turadi: Men + o'qiyman + kitob.",
            examples: [
                { en: "I read a book.", uz: "Men kitob o'qiyman." },
                { en: "She eats an apple.", uz: "U olma yeydi." },
                { en: "We play football.", uz: "Biz futbol o'ynaymiz." },
                { en: "Ali drinks tea.", uz: "Ali choy ichadi." },
                { en: "They learn English.", uz: "Ular ingliz tilini o'rganishadi." }
            ],
            mistake: {
                wrong: "I a book read. / Ali tea drinks.",
                right: "I read a book. / Ali drinks tea.",
                note: "Fe'lni o'zbekchadagidek oxiriga qo'ymang. (He / She / It dan keyin fe'lga -s qo'shiladi: eats, drinks — bu A1 darajasida batafsil o'rganiladi.)"
            },
            exercises: [
                { uz: "Men kitob o'qiyman.", answers: ["I read a book.", "I read books.", "I read the book."], hint: "Ega + fe'l + to'ldiruvchi: I + read + ..." },
                { uz: "U olma yeydi.", answers: ["She eats an apple.", "He eats an apple.", "She eats apples.", "He eats apples."], hint: "He/She dan keyin fe'lga -s; apple unli bilan boshlanadi → an" },
                { uz: "Biz futbol o'ynaymiz.", answers: ["We play football.", "We play soccer."], hint: "play — o'ynamoq" },
                { uz: "Ali choy ichadi.", answers: ["Ali drinks tea."], hint: "drink — ichmoq, Ali — bitta shaxs → drinks" },
                { uz: "Ular ingliz tilini o'rganishadi.", answers: ["They learn English.", "They study English."], hint: "learn / study — o'rganmoq" }
            ]
        },

        {
            id: "pre-a1-nouns-adjectives", level: "Pre-A1",
            title: "Nouns & Adjectives Basics",
            uz: "Otlar va sifatlar asoslari",
            situation: "Siz biror narsani tasvirlamoqchisiz: «Menda qizil mashina bor», «U yaxshi talaba». Sifatning o'rni va shaklini bilsangiz, bunday gaplarni xatosiz tuzasiz.",
            rule: "Noun (ot) — odam, hayvon, joy yoki narsa nomi. Sanaladigan otlar birlik va ko'plikda keladi; ko'plik odatda -s bilan yasaladi (car → cars; batafsil A1 «Plurals» darsida). Adjective (sifat) — otning belgisini bildiradi va OT OLDIDAN keladi: a red car, a good student. Sifat ko'plikda O'ZGARMAYDI: red cars, good students (reds, goods emas). Sifat «be» fe'lidan keyin ham kelishi mumkin: The car is red. Artikl sifat oldida turadi va tanlovi sifatning birinchi TOVUSHIGA bog'liq: a big house, an old house.",
            formula: "a / an + sifat + ot (an old car) | sifat + ko'plik ot (old cars) | ot + is / are + sifat",
            compare: "O'zbek tilida ham sifat otdan oldin keladi (qizil mashina) va ko'plikda o'zgarmaydi (qizil mashinalar) — bu yerda o'xshashlik bor. Farq shundaki, inglizchada birlikdagi sanaladigan ot oldida a/an kerak (a good student), o'zbekchada esa «yaxshi talaba» deyiladi.",
            examples: [
                { en: "I have a red car.", uz: "Menda qizil mashina bor." },
                { en: "I have red cars.", uz: "Menda qizil mashinalar bor." },
                { en: "She is a good student.", uz: "U yaxshi talaba." },
                { en: "They are good students.", uz: "Ular yaxshi talabalar." },
                { en: "This is an old house.", uz: "Bu eski uy." }
            ],
            mistake: {
                wrong: "reds cars / goods students / a car red",
                right: "red cars / good students / a red car",
                note: "Sifatga -s qo'shmang va uni otdan keyin qo'ymang (be fe'lisiz). Sifat doim ot oldida turadi."
            },
            exercises: [
                { uz: "Menda qizil mashinalar bor.", answers: ["I have red cars."], hint: "sifat + ko'plik ot; red -s olmaydi" },
                { uz: "U yaxshi talaba.", answers: ["She is a good student.", "He is a good student."], hint: "a + sifat + ot" },
                { uz: "Ular yaxshi talabalar.", answers: ["They are good students."], hint: "They are + sifat + ko'plik ot (a yo'q)" },
                { uz: "Bu katta uy.", answers: ["This is a big house.", "It is a big house.", "This is a large house.", "It is a large house."], hint: "big — katta; a + sifat + ot" },
                { uz: "Bu go'zal shahar.", answers: ["This is a beautiful city.", "It is a beautiful city.", "This is a beautiful town.", "It is a beautiful town."], hint: "beautiful — go'zal (b undosh → a)" }
            ]
        }
    ];

    GRAMMAR_LEVELS.unshift({
        code: "Pre-A1",
        name: "Starter",
        desc: "Ingliz tilini 0 dan boshlayotganlar uchun: alifbo, talaffuz, sonlar, vaqt, salomlashish va gapning eng sodda skeleti. Ko'p mavzularda Britaniya (UK) va Amerika (US) talaffuzini tinglash mumkin."
    });
    GRAMMAR_TOPICS.unshift(...PRE_A1_TOPICS);
})();
