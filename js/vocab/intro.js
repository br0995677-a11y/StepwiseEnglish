/* StepwiseSchool: Vocabulary kirish kartalari (matnlarni shu yerda tahrirlang) */
const INTRO_DATA = {
  topic: {
    image: 'reading-imgs/topic.jpeg',
    icon: '📚',
    title: 'What is Vocabulary?',
    uzTitle: "Vocabulary — lug'at boyligi nima?",
    example: 'book, teacher, city, happiness, improve, beautiful',
    lead: "Vocabulary — bu biror tilda mavjud bo'lgan va inson tushunadigan yoki ishlata oladigan so'zlar to'plami. O'zbek tilida uni lug'at boyligi deb ataymiz. Ingliz tilini o'rganishda faqat grammatikani bilish yetarli emas: o'z fikrimizni ifodalash, suhbatlarni tushunish, matnlarni o'qish va yozish uchun ham so'zlarni bilishimiz kerak. Vocabulary ikki asosiy guruhga bo'linadi: Active Vocabulary — tushunib, gapirish va yozishda mustaqil ishlata oladigan so'zlarimiz; Passive Vocabulary — o'qish yoki tinglashda tushunadigan, lekin hali mustaqil ishlata olmaydigan so'zlarimiz. Maqsadimiz passiv lug'at boyligimizni asta-sekin faol lug'at boyligiga aylantirishdir.",
    sections: [
      {
        en: 'Nouns',
        uz: 'Otlar',
        desc: "Odam, joy, narsa yoki tushuncha nomlarini bildiradi. Masalan, book — kitob, teacher — o'qituvchi. Nouns yordamida kim yoki nima haqida gapirayotganimizni bildiramiz.",
        ex: ['book', 'teacher', 'city', 'happiness']
      },
      {
        en: 'Verbs',
        uz: "Fe'llar",
        desc: "Harakat yoki holatni bildiradi. Gapda nima sodir bo'layotganini yoki kim nima qilayotganini ifodalashga yordam beradi.",
        ex: ['go', 'eat', 'study', 'understand']
      },
      {
        en: 'Adjectives',
        uz: 'Sifatlar',
        desc: "Odam, narsa yoki joyning xususiyatini bildiradi. Masalan, katta, chiroyli yoki qiziqarli kabi ma'nolarni ifodalaydi.",
        ex: ['beautiful', 'big', 'interesting', 'happy']
      },
      {
        en: 'Adverbs',
        uz: 'Ravishlar',
        desc: "Harakat qanday, qachon yoki qanchalik bajarilishini bildiradi. Masalan, quickly — tez, carefully — ehtiyotkorlik bilan.",
        ex: ['quickly', 'slowly', 'carefully', 'always']
      },
      {
        en: 'Prepositions',
        uz: 'Predloglar',
        desc: "So'zlar orasidagi joy, vaqt yoki boshqa munosabatlarni ko'rsatadi. Ular gapdagi so'zlarning bir-biriga qanday bog'langanini tushunishga yordam beradi.",
        ex: ['in', 'on', 'at', 'under', 'between']
      },
      {
        en: 'Pronouns',
        uz: 'Olmoshlar',
        desc: "Otlar o'rnida ishlatiladi. Bir xil ism yoki narsani qayta-qayta takrorlamaslikka yordam beradi.",
        ex: ['I', 'you', 'he', 'she', 'they']
      }
    ]
  },

  collocation: {
    image: 'reading-imgs/collocations.jpeg',
    icon: '🔗',
    title: 'What are Collocations?',
    uzTitle: 'Collocation nima?',
    example: 'make a decision, heavy rain, strong coffee, pay attention',
    lead: "Collocations — ingliz tilida odatda birga ishlatiladigan ikki yoki undan ortiq so'zlarning tabiiy birikmalaridir. Masalan, ingliz tilida 'make a decision' (qaror qabul qilmoq) deyiladi, lekin 'do a decision' deyilmaydi. Garchi make va do ikkalasi ham 'qilmoq' deb tarjima qilinsa-da, ular har xil so'zlar bilan ishlatiladi. Native speakerlar bunday birikmalardan tabiiy va ravon gapirish uchun foydalanadilar. Muhim jihati shundaki, barcha collocations bir xil darajada fixed emas: ayrimlari juda mustahkam birikmalar, boshqalariga esa qo'shimcha so'zlar qo'shish yoki ularni o'zgartirish mumkin.",
    sections: [
      {
        en: 'What is a Collocation?',
        uz: 'Collocation nima?',
        desc: "Collocation — odatda birga ishlatiladigan va ingliz tilida tabiiy eshitiladigan so'zlar birikmasi. Masalan, 'make a decision' — qaror qabul qilmoq. Bu yerda make va decision alohida so'zlar bo'lsa ham, ular birgalikda odatiy va tabiiy birikma hosil qiladi. Collocationlar ingliz tilida fikrni tabiiyroq ifodalashga yordam beradi.",
        ex: ['make a decision', 'heavy rain', 'strong coffee', 'take a break']
      },
      {
        en: 'Why are Collocations Important?',
        uz: 'Collocationlar nima uchun muhim?',
        desc: "Alohida so'zlarni bilish har doim ham tabiiy gapirish uchun yetarli emas. Ingliz tilida ayrim so'zlar odatda muayyan boshqa so'zlar bilan birga ishlatiladi. Collocationlarni o'rganish orqali qaysi so'zlarni birlashtirish tabiiy ekanini bilib olasiz. Natijada speaking va writing ko'nikmalaringiz ravonroq va tabiiyroq bo'ladi.",
        ex: ['make friends', 'do homework', 'keep in touch', 'save time']
      },
      {
        en: 'Common Types of Collocations',
        uz: 'Collocationlarning keng tarqalgan turlari',
        desc: "Collocationlar turli grammatik shakllarda kelishi mumkin. Eng ko'p uchraydiganlari: verb + noun (fe'l + ot), adjective + noun (sifat + ot), adverb + adjective (ravish + sifat), verb + adverb (fe'l + ravish) va noun + noun (ot + ot). Ularni shakllar bo'yicha o'rganish so'zlarning qanday birikishini tushunishni osonlashtiradi.",
        ex: ['make a mistake (verb + noun)', 'heavy traffic (adjective + noun)', 'deeply disappointed (adverb + adjective)', 'whisper quietly (verb + adverb)', 'a school bus (noun + noun)']
      },
      {
        en: 'Natural vs Unnatural Combinations',
        uz: 'Tabiiy va notabiiy birikmalar',
        desc: "Ba'zi so'zlar grammatik jihatdan birlashtirilishi mumkin, ammo bu ularning ingliz tilida tabiiy eshitilishini anglatmaydi. Masalan, 'make a decision' tabiiy birikma, 'do a decision' esa bu ma'noda noto'g'ri tanlov hisoblanadi. Shuning uchun so'zlarni faqat tarjimasiga qarab emas, balki ular odatda qaysi so'zlar bilan ishlatilishiga qarab o'rganish kerak.",
        ex: ['make a decision ✓', 'do a decision ✗', 'heavy rain ✓', 'strong rain ✗']
      },
      {
        en: 'Fixed vs Flexible Collocations',
        uz: "O'zgarmas va o'zgaruvchan collocationlar",
        desc: "Barcha collocationlar bir xil darajada fixed emas. Ayrim birikmalarda so'zlarni almashtirish juda qiyin, chunki ular odatda ma'lum shaklda ishlatiladi. Boshqa birikmalarda esa qo'shimcha so'zlar yoki sifatlar qo'shish mumkin. Masalan, 'make a decision' birikmasiga 'big', 'important' yoki 'difficult' kabi sifatlarni qo'shish mumkin: 'make an important decision'. Demak, collocationlar mustahkamlik darajasi bo'yicha farqlanadi.",
        ex: ['heavy rain', 'make a decision', 'make a big decision', 'make an important decision']
      },
      {
        en: 'How Do Native Speakers Use Collocations?',
        uz: 'Native speakerlar collocationlardan qanday foydalanadi?',
        desc: "Native speakerlar ko'pincha so'zlarni alohida-alohida tanlab, har safar yangi birikma tuzmaydilar. Ular tilni o'rganish va kundalik tajriba davomida shakllangan tabiiy birikmalardan foydalanadilar. Shu sababli collocationlarni o'rganish ingliz tilida tabiiyroq gapirish, tezroq fikr bildirish va suhbatlarni yaxshiroq tushunishga yordam beradi.",
        ex: ['pay attention', 'catch a bus', 'have a good time', 'make progress']
      },
      {
        en: 'Collocations vs Individual Words',
        uz: "Alohida so'zlar va collocationlar farqi",
        desc: "Alohida so'z o'rganish uning ma'nosini bilishga yordam beradi, collocation o'rganish esa uni boshqa so'zlar bilan qanday ishlatishni ko'rsatadi. Masalan, 'decision' — qaror degani. Ammo 'make a decision' — qaror qabul qilmoq degan tabiiy birikmadir. Shuning uchun yangi so'zlarni o'rganayotganda ular bilan ishlatiladigan boshqa so'zlarni ham o'rganishga odatlaning.",
        ex: ['decision → make a decision', 'mistake → make a mistake', 'homework → do homework', 'attention → pay attention']
      },
      {
        en: 'How to Learn Collocations',
        uz: "Collocationlarni qanday o'rganish kerak?",
        desc: "Yangi collocationlarni alohida so'zlar sifatida emas, tayyor birikma sifatida o'rganing. Ularning ma'nosini tushuning, talaffuzini tinglang, gaplarda qanday ishlatilishini kuzating va o'zingiz misollar tuzing. Yangi birikmalarni muntazam takrorlash va speaking yoki writingda qo'llash ularni faol lug'at boyligingizga aylantirishga yordam beradi.",
        ex: ['Learn: make a decision', 'Understand: qaror qabul qilmoq', 'Practice: I need to make a decision.', 'Use it: Make your own sentence.']
      }
    ]
  },

  phrasal: {
    image: 'reading-imgs/phrasal-verbs.jpeg',
    icon: '🔄',
    title: 'What are Phrasal Verbs?',
    uzTitle: 'Phrasal verb nima?',
    example: 'give up, wake up, turn on, find out, look for',
    lead: "Phrasal verbs — fe'l va uning yoniga qo'shiladigan kichik so'z (particle) birikmasidan hosil bo'ladigan ifodalardir. Ular ko'pincha oddiy fe'lning ma'nosini o'zgartiradi. Masalan, 'give' — bermoq, 'up' — yuqoriga, lekin 'give up' — taslim bo'lmoq degan ma'noni anglatadi. Demak, phrasal verbni tushunish uchun uning tarkibidagi so'zlarni alohida tarjima qilish har doim ham yetarli emas. Ularni yaxlit birikma sifatida o'rganish kerak. Phrasal verbs kundalik suhbatlarda, filmlarda, ish joyida va kundalik hayotda juda ko'p ishlatiladi. Ularni o'rganish ingliz tilini tabiiyroq tushunish va gapirishga yordam beradi.",
    sections: [
      {
        en: 'What is a Phrasal Verb?',
        uz: 'Phrasal verb nima?',
        desc: "Phrasal verb — fe'l (verb) va undan keyin keladigan particle deb ataluvchi kichik so'zning birikmasidir. Particle ko'pincha up, down, on, off, out yoki away kabi so'zlardan biri bo'ladi. Bu ikki qism birlashganda yangi ma'no hosil qilishi mumkin. Masalan, 'give' — bermoq, 'up' — yuqoriga, ammo 'give up' — taslim bo'lmoq. Shuning uchun phrasal verblarni alohida so'zlar emas, yaxlit birikmalar sifatida o'rganamiz.",
        ex: ["give up — taslim bo'lmoq", "wake up — uyg'onmoq", 'turn on — yoqmoq', 'find out — bilib olmoq']
      },
      {
        en: 'How Do Phrasal Verbs Work?',
        uz: 'Phrasal verblar qanday ishlaydi?',
        desc: "Phrasal verblarda asosiy fe'l va particle birgalikda ishlaydi. Ba'zan birikmaning ma'nosi uning qismlaridan taxmin qilinishi mumkin, ba'zan esa butunlay boshqacha ma'no paydo bo'ladi. Masalan, 'sit down' — o'tirmoq, bunda ma'noni tushunish oson. Ammo 'give up' — taslim bo'lmoq, bunda up so'zining alohida tarjimasi birikmaning ma'nosini tushuntirib bermaydi.",
        ex: ["sit down — o'tirmoq", "stand up — o'rnidan turmoq", 'take off — yechmoq / havoga ko‘tarilmoq', "give up — taslim bo'lmoq"]
      },
      {
        en: 'Literal vs Non-literal Meaning',
        uz: "To'g'ridan-to'g'ri va ko'chma ma'no",
        desc: "Phrasal verblarning ayrimlari to'g'ridan-to'g'ri ma'noda ishlatiladi, boshqalari esa ko'chma yoki yangi ma'noga ega bo'ladi. Masalan, 'sit down' iborasida sit va down ma'nolari bir-biriga yaqin. 'Give up' esa taslim bo'lmoq degan alohida ma'noni bildiradi. Bir xil particle turli fe'llar bilan kelganda har xil ma'no berishi mumkin. Shu sababli ularni faqat particle tarjimasiga qarab tushunishga urinmaslik kerak.",
        ex: ["sit down — o'tirmoq", "stand up — o'rnidan turmoq", "give up — taslim bo'lmoq", "bring up — mavzuni ko'tarmoq"]
      },
      {
        en: 'Common Phrasal Verb Patterns',
        uz: 'Phrasal verblarning keng tarqalgan tuzilishlari',
        desc: "Phrasal verblar turli shakllarda ishlatiladi. Ba'zilari obyekt talab qilmaydi, ba'zilari esa o'zidan keyin obyekt oladi. Ayrim obyektli phrasal verblarda obyektni fe'l bilan particle orasiga ham, birikmadan keyin ham qo'yish mumkin. Boshqalarida esa so'zlar tartibini o'zgartirib bo'lmaydi.",
        ex: ["wake up — uyg'onmoq(verb + particle)", 'turn on the light — chiroqni yoqmoq', 'turn the light on — chiroqni yoqmoq', 'look for your keys — kalitlaringni qidirmoq']
      },
      {
        en: 'Separable vs Inseparable Phrasal Verbs',
        uz: "Ajraladigan va ajralmaydigan phrasal verblar",
        desc: "Ba'zi phrasal verblarda fe'l va particle orasiga obyekt qo'yish mumkin. Bular separable phrasal verbs deyiladi. Masalan, 'turn on the TV' va 'turn the TV on' ikkalasi ham to'g'ri. Agar obyekt olmosh bo'lsa (it, them, him), u ajraladigan phrasal verblarda fe'l va particle orasida kelishi kerak: 'turn it on'. Inseparable phrasal verblarda esa obyektni ular orasiga qo'yib bo'lmaydi. Masalan, 'look for someone' to'g'ri, 'look someone for' noto'g'ri.",
        ex: ['turn on the TV', 'turn the TV on', 'turn it on', 'look for your phone']
      },
      {
        en: 'Phrasal Verbs in Everyday English',
        uz: 'Kundalik ingliz tilida phrasal verblar',
        desc: "Native speakerlar phrasal verblardan kundalik suhbatlarda juda ko'p foydalanadilar. Ularni uyda, ko'chada, ishda, sayohatda va do'stlar bilan muloqotda uchratish mumkin. Ko'pincha phrasal verb oddiyroq yoki rasmiyroq fe'lga qaraganda kundalik suhbatda tabiiyroq eshitiladi. Masalan, 'continue' o'rniga 'carry on', 'discover' o'rniga esa ko'p vaziyatlarda 'find out' ishlatilishi mumkin. Biroq ular har doim ham barcha kontekstlarda bir-birining o'rnini bosa olmaydi.",
        ex: ["wake up — uyg'onmoq", "hang out — vaqt o'tkazmoq", "pick up — olib ketmoq / ko'tarmoq", 'carry on — davom ettirmoq']
      },
      {
        en: 'Phrasal Verbs vs Single Verbs',
        uz: "Phrasal verb va oddiy fe'l farqi",
        desc: "Ba'zi phrasal verblar bitta oddiy fe'lga yaqin ma'noni anglatadi. Masalan, 'find out' — discover, 'give up' — quit, 'put off' — postpone. Oddiy fe'llar ko'pincha rasmiyroq matnlarda uchrashi mumkin, phrasal verblar esa kundalik muloqotda juda keng tarqalgan. Lekin ularning uslubiy farqi vaziyatga bog'liq.",
        ex: ['find out — discover', 'give up — quit', 'put off — postpone', 'look after — take care of']
      },
      {
        en: 'Phrasal Verbs vs Idioms',
        uz: 'Phrasal verb va idiom farqi',
        desc: "Phrasal verb va idiom bir xil tushuncha emas. Phrasal verb odatda fe'l va particle birikmasidan tashkil topadi. Idiom esa ko'chma ma'noga ega bo'lgan tayyor iboradir. Phrasal verb idiomatik ma'noga ega bo'lishi mumkin, ammo barcha phrasal verblar idiom hisoblanmaydi. Masalan, 'sit down' — phrasal verb, lekin uning ma'nosi tushunarli. 'Break the ice' esa idiom bo'lib, noqulay yoki rasmiy vaziyatda suhbatni boshlab, muhitni erkinlashtirishni anglatadi.",
        ex: ['sit down — phrasal verb', 'give up — phrasal verb', 'break the ice — idiom', 'piece of cake — idiom']
      },
      {
        en: 'How to Learn Phrasal Verbs',
        uz: "Phrasal verblarni qanday o'rganish kerak?",
        desc: "Phrasal verblarni o'rganayotganda fe'l va particleni alohida tarjima qilish bilan cheklanib qolmang. Butun birikmaning ma'nosini, talaffuzini va gapda qanday ishlatilishini o'rganing. Uning obyekt bilan ishlatilishini, ajraladigan yoki ajralmaydigan ekanini ham kuzating. Birikmani real hayotiy vaziyatlarda ishlatib, o'zingiz gaplar tuzing. Yangi o'rgangan phrasal verblarni muntazam takrorlash ularni faol lug'at boyligingizga aylantiradi.",
        ex: ['Learn: give up', "Understand: taslim bo'lmoq", 'Practice: Never give up!', 'Use it: Make your own sentence.']
      }
    ]
  },

  idiom: {
    image: "reading-imgs/idioms.jpeg",
    icon: "💬",
    title: "What are Idioms?",
    uzTitle: "Idiom nima?",
    example: "break the ice, piece of cake, under the weather, once in a blue moon",
    lead: "Idioms — ingliz tilida ko'chma ma'noda ishlatiladigan tayyor so'z birikmalari yoki iboralardir. Ularning umumiy ma'nosi ko'pincha tarkibidagi so'zlarning alohida ma'nosidan kelib chiqmaydi. Masalan, \"piece of cake\" so'zma-so'z \"bir bo'lak tort\" degani, ammo idiom sifatida \"juda oson\" degan ma'noni anglatadi. Native speakerlar idiomlardan fikrlarini rang-barang, ta'sirchan va tabiiy ifodalash uchun foydalanadilar. Idiomlarni to'g'ri tushunish uchun ularni so'zma-so'z tarjima qilish emas, balki yaxlit ibora va uning ishlatiladigan vaziyatini o'rganish kerak.",

    sections: [
      {
        en: "What is an Idiom?",
        uz: "Idiom nima?",
        desc: "Idiom — ko'chma ma'noga ega bo'lgan tayyor ibora. Uning haqiqiy ma'nosi ko'pincha tarkibidagi alohida so'zlarning ma'nosidan farq qiladi. Masalan, \"break the ice\" so'zma-so'z \"muzni sindirmoq\" degani, lekin aslida yangi yoki noqulay vaziyatda suhbatni boshlab, muhitni erkinlashtirishni anglatadi. Shuning uchun idiomlarni alohida so'zlar sifatida emas, yaxlit ma'noga ega iboralar sifatida o'rganamiz.",
        ex: [
          "break the ice — suhbatni boshlab, muhitni erkinlashtirmoq",
          "piece of cake — juda oson",
          "under the weather — o'zini biroz yomon his qilmoq",
          "once in a blue moon — juda kamdan-kam"
        ]
      },
      {
        en: "Literal vs Figurative Meaning",
        uz: "So'zma-so'z va ko'chma ma'no",
        desc: "Idiomlarni tushunishda eng muhim jihatlardan biri — so'zma-so'z ma'no bilan haqiqiy ma'noni farqlashdir. So'zma-so'z tarjima iboradagi so'zlarning alohida ma'nosini ko'rsatadi. Ko'chma ma'no esa butun ibora nimani anglatishini tushuntiradi. Masalan, \"spill the beans\" so'zma-so'z \"loviya to'kmoq\" degani, ammo aslida sirni oshkor qilmoq ma'nosida ishlatiladi.",
        ex: [
          "spill the beans — sirni oshkor qilmoq",
          "hit the books — astoydil o'qishga kirishmoq",
          "break a leg — omad tilamoq",
          "cost an arm and a leg — juda qimmat turmoq"
        ]
      },
      {
        en: "Why Are Idioms Important?",
        uz: "Idiomlar nima uchun muhim?",
        desc: "Idiomlarni bilish ingliz tilidagi kundalik suhbatlar, filmlar, seriallar va kitoblarni yaxshiroq tushunishga yordam beradi. Native speakerlar ayrim fikrlarni oddiy so'zlar bilan emas, balki idiomlar orqali ifodalashadi. Idiomlarni o'rganish tinglab tushunish va o'qish ko'nikmalarini rivojlantiradi, shuningdek, mos vaziyatlarda tabiiyroq gapirishga yordam beradi. Biroq har bir suhbatda idiom ishlatish shart emas: eng muhimi, ularni to'g'ri vaziyatda qo'llashdir.",
        ex: [
          "It's a piece of cake — Bu juda oson.",
          "Let's break the ice — Keling, suhbatni boshlab olaylik.",
          "I am feeling under the weather — O'zimni biroz yomon his qilyapman.",
          "He told me to keep an eye on it — U menga buni kuzatib turishni aytdi."
        ]
      },
      {
        en: "Common Types of Idioms",
        uz: "Idiomlarning keng tarqalgan turlari",
        desc: "Idiomlar turli vaziyat va mavzularda ishlatiladi. Ular his-tuyg'ularni, munosabatlarni, kundalik voqealarni, muvaffaqiyat yoki qiyinchiliklarni ifodalashi mumkin. Ayrimlari odamlarning xarakteri va xatti-harakatlarini tasvirlaydi, boshqalari esa maslahat yoki fikr bildiradi. Ularni mavzular bo'yicha o'rganish eslab qolishni osonlashtiradi.",
        ex: [
          "Feelings: under the weather — o'zini yomon his qilmoq",
          "Success: hit the jackpot — katta muvaffaqiyatga erishmoq",
          "Difficulty: a tough nut to crack — hal qilish qiyin bo'lgan narsa",
          "Time: in the nick of time — ayni vaqtida"
        ]
      },
      {
        en: "Idioms in Everyday English",
        uz: "Kundalik ingliz tilida idiomlar",
        desc: "Ko'plab idiomlar kundalik suhbatlarda ishlatiladi. Ularni do'stlar bilan gaplashganda, ish joyida, filmlarda va ijtimoiy vaziyatlarda uchratish mumkin. Biroq ayrim idiomlar norasmiy, ayrimlari esa neytral yoki rasmiyroq vaziyatlarda ishlatiladi. Shuning uchun iboraning ma'nosi bilan birga uning uslubini va qaysi vaziyatga mos kelishini ham o'rganish kerak.",
        ex: [
          "No worries — Hechqisi yo'q.",
          "It's up to you — O'zingizga bog'liq.",
          "Keep an eye on it — Buni kuzatib turing.",
          "Call it a day — Bugungi ishni tugatmoq."
        ]
      },
      {
        en: "Idioms vs Collocations",
        uz: "Idiom va collocation farqi",
        desc: "Collocation — odatda birga ishlatiladigan tabiiy so'zlar birikmasi. Idiom esa ko'chma ma'noga ega bo'lgan ibora. Collocationning ma'nosi ko'pincha tarkibidagi so'zlardan tushuniladi, idiomning ma'nosi esa har doim ham alohida so'zlardan anglashilmaydi. Masalan, \"heavy rain\" — tabiiy collocation, chunki kuchli yomg'ir ma'nosini so'zlardan tushunish mumkin. \"Piece of cake\" esa idiom, chunki u \"juda oson\" degan ma'noni anglatadi.",
        ex: [
          "heavy rain — collocation",
          "make a decision — collocation",
          "piece of cake — idiom",
          "break the ice — idiom"
        ]
      },
      {
        en: "Idioms vs Phrasal Verbs",
        uz: "Idiom va phrasal verb farqi",
        desc: "Phrasal verb odatda fe'l va particle birikmasidan tashkil topadi, masalan, \"give up\" yoki \"find out\". Idiom esa ko'chma ma'noga ega bo'lgan ibora bo'lib, uning tarkibida turli so'z turkumlari qatnashishi mumkin. Ba'zi phrasal verblar ham ko'chma ma'noda ishlatiladi, ammo bu ularning barchasi idiom degani emas. Masalan, \"sit down\" — ma'nosi tushunarli phrasal verb, \"break the ice\" esa idiom hisoblanadi.",
        ex: [
          "sit down — phrasal verb",
          "give up — phrasal verb",
          "break the ice — idiom",
          "a piece of cake — idiom"
        ]
      },
      {
        en: "How to Use Idioms Naturally",
        uz: "Idiomlardan tabiiy foydalanish",
        desc: "Idiomlarni o'rganish bilan birga ularning qaysi vaziyatlarda ishlatilishini ham bilish kerak. Har bir idiom har qanday suhbatga mos kelavermaydi. Avval uning ma'nosini tushuning, keyin real misollarni o'rganing va o'zingiz gaplar tuzing. Idiomni faqat yodlab olish emas, balki mos kontekstda to'g'ri ishlatish muhim. Ortiqcha idiom ishlatish esa nutqni sun'iy eshittirishi mumkin.",
        ex: [
          "This test is a piece of cake.",
          "We told a joke to break the ice.",
          "I only see him once in a blue moon.",
          "Let's call it a day."
        ]
      },
      {
        en: "How to Learn Idioms",
        uz: "Idiomlarni qanday o'rganish kerak?",
        desc: "Yangi idiomni o'rganayotganda uning so'zma-so'z va haqiqiy ma'nosini solishtiring. Talaffuzini tinglang, qaysi vaziyatda ishlatilishini tushuning va misol gaplarni o'rganing. Idiomning rasmiy yoki norasmiy ekaniga ham e'tibor bering. Keyin o'zingiz yangi gap tuzing va uni suhbatda ishlatishga harakat qiling. Eng yaxshi usul — idiomlarni real hayotiy vaziyatlar orqali o'rganish va muntazam takrorlash.",
        ex: [
          "Learn: piece of cake",
          "Understand: juda oson",
          "Practice: This exercise is a piece of cake.",
          "Use it: Make your own sentence."
        ]
      }
    ]
  },
};