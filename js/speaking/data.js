/* =====================================================================
   data.js — Speaking kontenti. Yangi karta qo‘shish: tegishli massivdagi
   obyektdan nusxa oling, id ni noyob qiling, qolganini o‘zgartiring.
   • topic — "Umumiy topiclar" chip’lari va qidiruv shu maydondan quriladi.
     Yangi topic yozsangiz, chip avtomatik paydo bo‘ladi.
   • **shu tarzda** belgilangan qism ajratib (highlight) ko‘rsatiladi;
     Friday AI ham shu belgilangan iboralarni javobda qidiradi.
   • Daraja kalitlari: low / mid / high (yorliqlar SPEAKING_LEVELS da).
   • Friday AI savollarni speakingQuestions dan, qoliplarni speakingChunks
     dan oladi — ya’ni yangi savol qo‘shsangiz, Friday ham undan foydalanadi.
   ===================================================================== */

const SPEAKING_LEVELS = {
  questions: { low: "Band 5.0–5.5", mid: "Band 7.0", high: "Band 8.0–9.0" },
  chunks: { low: "5.5", mid: "7.0", high: "8.5+" },
  grammar: { low: "5.5", mid: "7.0", high: "8.5+" }
};

/* Ixtiyoriy: topic nomi ostidagi o‘zbekcha izoh (guruh sarlavhasida ko‘rinadi) */
const SPEAKING_TOPIC_UZ = {
  "Starting": "Gapni boshlash",
  "Connecting & Expanding": "Fikrni bog‘lash va kengaytirish",
  "Concluding": "Gapni yakunlash"
};

/* ---------- 1. QUESTIONS ---------- */
/*------------------------part-1-start---------------------------*/
const speakingQuestions = [
  {
    id: "cam18-p1-sleep-hours", part: "Part 1", topic: "Sleep",
    question: "How many hours do you usually sleep at night?",
    levels: {
      low: {
        en: "I usually **sleep for about seven hours** at night. Sometimes I **stay up late** using my phone, so I **feel tired** the next morning. On weekends, I **sleep longer**.",
        uz: "Men odatda kechasi taxminan yetti soat uxlayman. Ba’zan telefon ishlatib kech yotaman, shuning uchun ertasi kuni ertalab o‘zimni charchagan his qilaman. Dam olish kunlari ko‘proq uxlayman.",
        analysis: "Grammatika sodda va to‘g‘ri, lekin gaplar asosan qisqa va uzuq-yuluq (“sometimes… so…”, “on weekends…”). So‘z boyligi kundalik va umumiy (“stay up late”, “feel tired”, “sleep longer”). Fikr faqat aytib o‘tilgan, batafsil ochilmagan — bu javobni 5.0–5.5 atrofida ushlab turadi."
      },
      mid: {
        en: "I generally **get around seven to eight hours** of sleep a night, **depending on** my schedule. **Although** I try to keep a **consistent routine**, busy days occasionally push my bedtime back, **which makes it harder** to wake up early.",
        uz: "Jadvalimga qarab, kechasi odatda yetti-sakkiz soat atrofida uxlayman. Doimiy tartibni saqlashga harakat qilsam-da, tig‘iz kunlar ba’zan uyquga ketish vaqtimni kechiktiradi, bu esa erta turishni qiyinlashtiradi.",
        analysis: "5.5 dan farqi: (1) “get around seven to eight hours”, “consistent routine” kabi tabiiy kollokatsiyalar; (2) “depending on”, “although”, “which makes it harder” kabi bog‘lovchi va nisbiy ergash gaplar; (3) odat va istisno mantiqiy uyg‘unlashgan — Fluency va Lexical Resource’ni 7.0 darajasiga olib chiqadi."
      },
      high: {
        en: "Most nights I **aim for a solid seven and a half hours**, as **quality rest** really **sets the tone** for my day. **That said**, if I’m **wrapped up in** a project late at night, I’ll **cut corners on sleep** and **catch up on rest** over the weekend.",
        uz: "Ko‘pchilik kechalari yetti yarim soat to‘liq uxlashga harakat qilaman, chunki sifatli dam olish kunimning kayfiyatini belgilab beradi. Shunday bo‘lsa-da, kechqurun biror loyihaga berilib ketsam, uyqu vaqtidan qisqartiraman va dam olish kunlari uyquni to‘ldirib olaman.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “aim for a solid…” (tabiiy, aniq ifoda), “sets the tone for my day”, “wrapped up in”, “cut corners on sleep” va “catch up on rest” kabi tirik iboralar. Fikr izchil rivojlangan va nutq erkin, sun’iy yodlangan gaplarga o‘xshamaydi."
      }
    }
  },
  {
    id: "cam18-p1-sleep-daytime", part: "Part 1", topic: "Sleep",
    question: "Do you sometimes sleep during the day? [Why/Why not?]",
    levels: {
      low: {
        en: "No, I usually **don’t sleep during the day**, because I study and I have **no time**. Sometimes I **feel sleepy** in the afternoon, so I **drink tea** or **wash my face** and keep working.",
        uz: "Yo‘q, odatda kunduzi uxlamayman, chunki o‘qiyman va vaqtim yo‘q. Ba’zan tushdan keyin uyqum keladi, shuning uchun choy ichaman yoki yuzimni yuvib, ishlashda davom etaman.",
        analysis: "Grammatika tushunarli va to‘g‘ri, lekin gap tuzilishi bir xil (“because…”, “so…”). So‘z boyligi oddiy va takrorlanuvchi (“sleep during the day”, “feel sleepy”). Sabab aytilgan, ammo natija va odat chuqurroq ochilmagan — 5.0–5.5 darajasiga mos."
      },
      mid: {
        en: "Rarely, **to be honest**. A **short power nap** can be refreshing when I’m **exhausted**, **but** sleeping in the afternoon often **leaves me groggy** and **ruins my sleep at night**, so I generally **avoid it**.",
        uz: "To‘g‘risini aytsam, kamdan-kam. Qattiq charchaganimda qisqa muddatli quvvat tiklovchi uyqu tetiklashtirishi mumkin, lekin tushdan keyin uxlash ko‘pincha meni gangitib qo‘yadi va kechasi uxlashimni buzadi, shuning uchun odatda bundan tiyilaman.",
        analysis: "5.5 dan farqi: (1) “to be honest”, “short power nap”, “leaves me groggy” kabi tabiiy va aniq ifodalar; (2) “but… so…” orqali ijobiy va salbiy tomonlar qiyoslangan; (3) sabab-oqibat mantiqi aniq bo‘lib, Fluency va Lexical Resource’ni 7.0 ga olib chiqadi."
      },
      high: {
        en: "Only **once in a blue moon**, usually when I’ve **pulled a late night**. I’m a bit **wary of daytime naps** because even a twenty-minute snooze can **throw off my body clock** and make it tough to **drift off** later that evening.",
        uz: "Faqat juda kamdan-kam hollarda, odatda kechasi kechgacha ishlab chiqqanimda. Kunduzgi qisqa uyquga biroz ehtiyotkorlik bilan qarayman, chunki hatto yigirma daqiqalik mizg‘ish ham biologik soatimni izdan chiqarishi va kechqurun keyinroq uyquga ketishni qiyinlashtirishi mumkin.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “once in a blue moon” (o‘rnida ishlatilgan idioma), “pulled a late night”, “wary of”, “throw off my body clock” va “drift off” kabi tabiiy kollokatsiyalar. Sabab va oqibat silliq bog‘langan, nutq tabiiy va erkin eshitiladi."
      }
    }
  },
  {
    id: "cam18-p1-sleep-cant-sleep", part: "Part 1", topic: "Sleep",
    question: "What do you do if you can't get to sleep at night? [Why?]",
    levels: {
      low: {
        en: "When I **can’t sleep**, I usually **check my phone** or **listen to music**. Sometimes I **drink warm water** and try to **close my eyes** again. It helps me **feel relaxed**.",
        uz: "Uxlay olmaganimda odatda telefonimni tekshiraman yoki musiqa tinglayman. Ba’zan iliq suv ichaman va yana ko‘zimni yumishga harakat qilaman. Bu menga bo‘shashishga yordam beradi.",
        analysis: "Grammatika xatosiz, ammo gaplar sodda va bir xil qolipda (“When I…”, “Sometimes I…”). Leksika oddiy: “check my phone”, “feel relaxed”. Sabab qisqa aytilgan (“helps me feel relaxed”), lekin nega aynan shu usul ishlashi tushuntirilmagan — 5.0–5.5 darajasi."
      },
      mid: {
        en: "If I’m **having trouble falling asleep**, I usually **put on a calm podcast** or **read a few pages** of a book. Looking at a bright screen tends to **keep me awake**, **whereas** reading helps **slow my thoughts down** so I can **drift off** more easily.",
        uz: "Agar uxlab qolishga qiynalsam, odatda sokin podkast qo‘yaman yoki kitobning bir necha sahifasini o‘qiyman. Yorqin ekranga qarash meni uyg‘oq ushlab turishga moyil, o‘qish esa fikrlarimni sekinlashtirishga yordam beradi va natijada osonroq uxlab qolaman.",
        analysis: "5.5 dan farqi: (1) “having trouble falling asleep”, “slow my thoughts down”, “drift off” kabi tabiiy birikmalar; (2) “whereas” yordamida ekran va kitob o‘qish o‘rtasida aniq qiyos berilgan; (3) sabab-oqibat mantiqi to‘liq ochilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Rather than **tossing and turning** in bed, I usually get up and **listen to a low-key audio program** in the dark. I’ve found that **taking my mind off** the fact that I’m wide awake **takes the pressure off**, and before I know it, I’m **fast asleep**.",
        uz: "To‘shakda u yoqdan-bu yoqqa ag‘darilib yotish o‘rniga, odatda o‘rnimdan turib, qorong‘ida sokin audio dastur tinglayman. Payqadimki, uyg‘oq ekanligim haqidagi fikrdan chalg‘ish bosimni kamaytiradi va o‘zim ham sezmagan holda qattiq uxlab qolaman.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “Rather than tossing and turning” (tabiiy kirish va idioma), “taking my mind off”, “takes the pressure off” va “before I know it, I’m fast asleep” kabi jonli konstruksiyalar. Nutq ravon, chuqur va tabiiy."
      }
    }
  },
  {
    id: "cam18-p1-sleep-dreams", part: "Part 1", topic: "Sleep",
    question: "Do you ever remember the dreams you've had while you were asleep?",
    levels: {
      low: {
        en: "Sometimes I **remember my dreams**, and sometimes I **forget them** quickly. Often they are **a bit strange**, and when I **wake up**, I only remember **one or two parts**.",
        uz: "Ba’zan tushlarimni eslayman, ba’zan esa tez unutib qo‘yaman. Ko‘pincha ular biroz g‘alati bo‘ladi va uyg‘onganimda faqat bitta-ikkita qismini eslay olaman.",
        analysis: "Grammatika sodda va tushunarli, lekin gaplar asosan qisqa (“Sometimes…, and sometimes…”, “when I…, I only…”). So‘z boyligi umumiy (“remember my dreams”, “a bit strange”). Fikr qisqa bayon etilgan, tafsilotlar kam — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Every now and then I **recall fragments of a dream**, **especially if** I wake up right in the middle of it. Most of the time, **though**, the details **fade away** within a few minutes of **getting out of bed**.",
        uz: "Vaqti-vaqti bilan tushning ayrim parchalarini eslayman, ayniqsa uning ayni qizg‘in paytida uyg‘onib ketsam. Ko‘p hollarda esa o‘rindan turganimdan keyin bir necha daqiqa ichida tafsilotlar xiralashib, yo‘qolib ketadi.",
        analysis: "5.5 dan farqi: (1) “recall fragments of a dream”, “fade away” kabi tabiiy va aniq birikmalar; (2) “especially if” va “though” orqali shart va qarama-qarshilik silliq ifodalangan; (3) hodisaning qanday kechishi izchil tushuntirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "It’s **hit or miss**, really. Vivid dreams sometimes **stay with me** all morning if they **strike a chord**, whereas mundane ones **vanish into thin air** the moment my alarm goes off.",
        uz: "Bu aslida vaziyatga bog‘liq, aniq emas. Agar biror jihati yuragimga yaqin tegsa, yorqin tushlar ba’zan butun ertalab xayolimda turadi; oddiy tushlar esa budilnik jiringlagan zahoti izsiz yo‘qolib ketadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “hit or miss” (tabiiy, so‘zlashuvga mos ibora), “stay with me”, “strike a chord” va “vanish into thin air” kabi ifodalar. “Whereas” bilan ikki xil holat aniq qarama-qarshi qo‘yilgan, nutq erkin va tabiiy."
      }
    }
  },
  {
    id: "cam18-t2-p1-online-shopping-how-often",
    part: "Part 1",
    topic: "Online shopping",
    question: "How often do you buy things online? [Why?]",
    levels: {
      low: {
        en: "I buy things online **about two or three times a month**. It is **very convenient** because I don’t need to **go to the shops**, and the **prices are often cheaper**. Mostly I order **books and small electronics**.",
        uz: "Men oyiga taxminan ikki-uch marta onlayn narsalar sotib olaman. Bu juda qulay, chunki do‘konlarga borishim shart emas va narxlar ko‘pincha arzonroq bo‘ladi. Asosan kitoblar va kichik elektronika buyurtma qilaman.",
        analysis: "Savolga aniq javob va ikkita asosiy sabab (“convenient”, “prices are cheaper”) berilgan. Biroq gap tuzilishi sodda va bir xil (“because…”, “and…”), leksika esa umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I’d say I **shop online a couple of times a month**, mainly for **everyday essentials** or books. It **saves me a lot of time** since I don’t have to **browse through crowded stores**, and it’s much easier to **compare prices** across different platforms.",
        uz: "Aytardimki, oyiga bir-ikki marta onlayn xarid qilaman, asosan kundalik zarur narsalar yoki kitoblar uchun. Bu ko‘p vaqtimni tejaydi, chunki gavjum do‘konlarni aylanib yurishimga to‘g‘ri kelmaydi va turli platformalardagi narxlarni solishtirish ancha oson.",
        analysis: "5.5 dan farqi: (1) “everyday essentials”, “browse through crowded stores”, “compare prices” kabi tabiiy kollokatsiyalar; (2) “since” orqali sabab mantiqiy asoslangan va nutq silliq — 7.0 darajasiga mos."
      },
      high: {
        en: "Pretty regularly—probably **once every couple of weeks** or so. For me, the biggest draw is **sheer convenience**: being able to **filter through options** in seconds and have items **delivered straight to my doorstep** beats **running errands** in person any day.",
        uz: "Ancha muntazam — taxminan har ikki haftada bir marta. Men uchun eng katta ustunlik — mutlaq qulaylik: bir necha soniya ichida variantlarni saralab olish va buyumlarni to‘g‘ridan-to‘g‘ri ostonamgacha yetkazib berishlari shaxsan borib yugurib yurishdan har qachon ustun.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “sheer convenience”, “filter through options”, “delivered straight to my doorstep” va “running errands” kabi jonli, tabiiy iboralar. Qiyoslash (“beats… any day”) nutqni erkin va ishonarli qiladi."
      }
    }
  },
  {
    id: "cam18-t2-p1-online-shopping-last-thing",
    part: "Part 1",
    topic: "Online shopping",
    question: "What was the last thing you bought online?",
    levels: {
      low: {
        en: "The last thing I bought online was **a wireless mouse** for my laptop. I ordered it **last week** because my old mouse **stopped working**. It **arrived in two days** and works **very well**.",
        uz: "Oxirgi marta onlayn sotib olgan narsam noutbukim uchun simsiz sichqoncha bo‘ldi. Uni o‘tgan hafta buyurtma qildim, chunki eski sichqoncham ishlamay qolgandi. Ikki kunda yetib keldi va juda yaxshi ishlayapti.",
        analysis: "O‘tgan zamon fe’llari to‘g‘ri ishlatilgan (“bought”, “ordered”, “stopped”, “arrived”), lekin gaplar qisqa va sodda. Tafsilotlar kam, leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Just last week, I ordered **a couple of English study books** from a local delivery app. I couldn’t **find them in nearby bookstores**, so ordering online was the **quickest solution**, and the package **showed up** right on schedule.",
        uz: "Shundoqqina o‘tgan hafta mahalliy yetkazib berish ilovasidan bir nechta ingliz tili o‘quv kitoblarini buyurtma qildim. Ularni yaqin atrofdagi kitob do‘konlaridan topa olmadim, shuning uchun onlayn buyurtma berish eng tez yechim bo‘ldi va posilka aynan belgilangan vaqtda yetib keldi.",
        analysis: "5.5 dan farqi: (1) “local delivery app”, “quickest solution”, “showed up right on schedule” kabi tabiiy birikmalar; (2) muammo va uning yechimi “so” orqali mantiqiy bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "Actually, just a few days ago I **picked up a set of notebooks and highlighters** for my study notes. I’d been **meaning to restock** for a while, and since I stumbled across a **decent bundle deal**, I **placed the order** on the spot.",
        uz: "Aslida, bor-yo‘g‘i bir necha kun oldin o‘quv qaydlarim uchun daftarlar va markerlar to‘plamini oldim. Anchadan beri zaxiramni yangilab olmoqchi edim va yaxshi to‘plamli chegirmaga duch kelganim uchun darhol buyurtma berdim.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “picked up”, “meaning to restock”, “stumbled across a decent bundle deal” va “on the spot” kabi tabiiy so‘zlashuv iboralari. Qisqa savolga jonli va batafsil javob berilgan."
      }
    }
  },
  {
    id: "cam18-t2-p1-online-shopping-showrooming",
    part: "Part 1",
    topic: "Online shopping",
    question: "Do you ever see things in shops and then buy them online? [Why/Why not?]",
    levels: {
      low: {
        en: "Yes, sometimes I do that, especially with **clothes or shoes**. In the shop, I can **check the size and quality**, and then I buy the same thing online if there is a **discount**. It helps me **save money**.",
        uz: "Ha, ba’zan shunday qilaman, ayniqsa kiyim yoki poyabzal bilan. Do‘konda o‘lchami va sifatini tekshirib ko‘rishim mumkin, keyin esa chegirma bo‘lsa, xuddi o‘sha narsani onlayn sotib olaman. Bu menga pul tejashga yordam beradi.",
        analysis: "Mantiqiy misol keltirilgan (“clothes or shoes”, “check the size”), ammo tuzilma oddiy (“In the shop…, and then… if…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Occasionally, yes, **particularly with gadgets or footwear**. Seeing the product **in person** lets me **judge the build quality or fit**, **after which** I’ll check online to see if there’s a **better deal or promo code** available.",
        uz: "Vaqti-vaqti bilan ha, ayniqsa gadjetlar yoki poyabzallar borasida. Mahsulotni jonli ko‘rish menga yig‘ilish sifati yoki o‘lchamini baholash imkonini beradi, shundan so‘ng yaxshiroq taklif yoki promokod bor-yo‘qligini tekshirish uchun onlayn qarayman.",
        analysis: "5.5 dan farqi: (1) “in person”, “build quality or fit”, “promo code” kabi aniq kollokatsiyalar; (2) “after which” nisbiy bog‘lovchisi gapni murakkablashtirgan va ravonlikni oshirgan — 7.0 darajasiga mos."
      },
      high: {
        en: "All the time, especially with items where **sizing or texture really matters**, like shoes or headphones. I like to **get a feel for the product** in a physical store first, and if the **online markup is lower** or there’s a **flash sale**, ordering it digitally is a **no-brainer**.",
        uz: "Doim shunday qilaman, ayniqsa o‘lcham yoki material tuzilishi haqiqatan muhim bo‘lgan poyabzal yoki quloqchin kabi narsalarda. Avval oddiy do‘konda mahsulotni ushlab ko‘rib his qilishni yoqtiraman, agar onlayn narx pastroq bo‘lsa yoki tezkor chegirma ketsa, uni raqamli tarzda buyurtma qilish o‘ylab o‘tirishga ham arzimaydigan oson tanlov.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “sizing or texture really matters”, “get a feel for the product”, “flash sale” va “no-brainer” kabi tabiiy idiomatik iboralar. Fikr izchil va tabiiy ohangda rivojlangan."
      }
    }
  },
  {
    id: "cam18-t2-p1-online-shopping-town-centre",
    part: "Part 1",
    topic: "Online shopping",
    question: "Do you think the popularity of online shopping is changing your town or city centre? [Why/Why not?]",
    levels: {
      low: {
        en: "Yes, I think it is **changing a little**. Nowadays, fewer people go to **small clothes shops** because they order from **apps**. Some shops have **closed down**, while **cafes and restaurants** are still very busy.",
        uz: "Ha, menimcha, biroz o‘zgartiryapti. Hozirgi kunda kichik kiyim do‘konlariga kamroq odam boradi, chunki ilovalardan buyurtma berishadi. Ba’zi do‘konlar yopilgan, kafe va restoranlar esa hali ham juda gavjum.",
        analysis: "Kuzatuv aniq (“small clothes shops”, “cafes and restaurants”), lekin gaplar sodda va qisqa. Sabab-oqibat tahlili chuqur emas, so‘z boyligi oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "To some extent, yes. Traditional **retail stores** seem to be **facing tougher competition**, so you see fewer people browsing for clothes or electronics downtown. **At the same time**, the city centre is shifting more toward **social spaces like cafes and eateries**, which you obviously can’t experience online.",
        uz: "Ma’lum darajada, ha. An’anaviy chakana savdo do‘konlari kuchliroq raqobatga duch kelayotganga o‘xshaydi, shuning uchun shahar markazida kiyim yoki elektronika qidirib yurgan odamlar kamroq ko‘rinadi. Shu bilan birga, shahar markazi ko‘proq kafe va ovqatlanish joylari kabi ijtimoiy maskanlarga aylanib bormoqda, bularni esa onlayn his qilib bo‘lmaydi.",
        analysis: "5.5 dan farqi: (1) “To some extent”, “retail stores”, “facing tougher competition”, “social spaces” kabi aniq iboralar; (2) “At the same time” bilan o‘zgarishning ikkinchi tomoni ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Noticeably so. Several **brick-and-mortar shops** have struggled to **keep pace with e-commerce**, leaving certain shopping streets quieter than they used to be. **Interestingly, though**, the centre is **reinventing itself** around **experience-driven venues**—like coffee shops and entertainment spots—that **draw people out** regardless of online convenience.",
        uz: "Sezilarli darajada shunday. Bir nechta an’anaviy do‘konlar elektron tijorat bilan hamqadam bo‘lishga qiynaldi, natijada ayrim savdo ko‘chalari avvalgidan sokinroq bo‘lib qoldi. Qizig‘i shundaki, markaz onlayn qulayliklardan qat’i nazar odamlarni ko‘chaga olib chiqadigan qahvaxonalar va ko‘ngilochar maskanlar kabi tajribaga asoslangan joylar atrofida o‘zini qayta kashf etmoqda.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “Noticeably so”, “brick-and-mortar shops”, “keep pace with e-commerce”, “reinventing itself” va “experience-driven venues” kabi yuqori darajadagi leksika. Shahar markazidagi transformatsiya aniq va chuqur tahlil qilingan."
      }
    }
  },
  {
    id: "cam18-t3-p1-science-at-school",
    part: "Part 1",
    topic: "Science",
    question: "Did you like studying science when you were at school? [Why/Why not?]",
    levels: {
      low: {
        en: "Yes, I liked studying science at school, **especially biology and physics**. The lessons were **interesting** when we did **simple experiments**. Sometimes the **formulas and rules** were **difficult to remember**, so I had to study hard.",
        uz: "Ha, maktabda fanlarni (tabiiy fanlarni) o‘qish menga yoqardi, ayniqsa biologiya va fizika. Oddiy tajribalar o‘tkazganimizda darslar qiziqarli bo‘lardi. Ba’zan formula va qoidalarni eslab qolish qiyin bo‘lardi, shuning uchun ko‘proq o‘qishimga to‘g‘ri kelardi.",
        analysis: "Javob aniq va sababi ko‘rsatilgan (“simple experiments”), ammo gaplar sodda va bir xil (“Yes, I liked…”, “The lessons were…”, “Sometimes…”). Leksika umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Overall, yes—I **enjoyed science at school**, **particularly when** we got to **run hands-on experiments** rather than just **memorizing definitions**. Theory-heavy chapters could feel **a bit dry**, **but** seeing how **scientific principles** work in real life made it worthwhile.",
        uz: "Umuman olganda, ha — maktabda tabiiy fanlar menga yoqardi, ayniqsa shunchaki ta’riflarni yodlash o‘rniga amaliy tajribalar o‘tkazish imkoni bo‘lganda. Nazariyaga boy boblar biroz zerikarli tuyulishi mumkin edi, lekin ilmiy qonuniyatlarning real hayotda qanday ishlashini ko‘rish bunga arzirdi.",
        analysis: "5.5 dan farqi: (1) “hands-on experiments”, “memorizing definitions”, “scientific principles” kabi aniq birikmalar; (2) “particularly when” va “but” orqali qiziqarli va murakkab jihatlar muvozanatlangan — 7.0 darajasiga mos."
      },
      high: {
        en: "For the most part, yes—I **had a real soft spot for science** in school whenever classes **sparked my curiosity** through **practical demonstrations** and **problem-solving**. **Rote memorization** of formulas wasn’t my favorite, **yet** grasping the **underlying logic** behind everyday phenomena gave me **a genuine sense of discovery**.",
        uz: "Ko‘p jihatdan ha — maktabda darslar amaliy ko‘rgazmalar va muammo yechish orqali qiziquvchanligimni uyg‘otganda, tabiiy fanlarga alohida mehrim tushardi. Formulalarni yodlab olish menga unchalik yoqmasdi, biroq kundalik hodisalar ortidagi asl mantiqni tushunish menga chinakam kashfiyot hissini berardi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “had a real soft spot for”, “sparked my curiosity”, “rote memorization”, “underlying logic” va “a genuine sense of discovery” kabi ifodali va tabiiy konstruksiyalar. Ichki kechinma nozik va ravon ifodalangan."
      }
    }
  },
  {
    id: "cam18-t3-p1-science-teachers",
    part: "Part 1",
    topic: "Science",
    question: "What do you remember about your science teachers at school?",
    levels: {
      low: {
        en: "I remember that my science teachers were **strict but helpful**. They explained **hard topics** slowly and **answered our questions** in class. One teacher always **brought models** to show how things worked, which made lessons **easier to understand**.",
        uz: "Esimda, maktabdagi tabiiy fan o‘qituvchilarim talabchan, lekin yordam beruvchi edi. Ular qiyin mavzularni sekin tushuntirardi va darsda savollarimizga javob berardi. Bir o‘qituvchim narsalar qanday ishlashini ko‘rsatish uchun doim modellar olib kelardi, bu esa darslarni tushunishni osonlashtirardi.",
        analysis: "Xotira aniq va izchil bayon etilgan, lekin gap tuzilishi oddiy (“I remember that…”, “They explained…”, “One teacher always…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Most of my science teachers were **knowledgeable and encouraging**, **especially** when students struggled with **abstract concepts**. I particularly remember one teacher who **used real-life analogies** and **encouraged us to ask why**, **which** made the subject far **more engaging**.",
        uz: "Tabiiy fan o‘qituvchilarimning aksariyati bilimli va ruhlantiruvchi edi, ayniqsa o‘quvchilar mavhum tushunchalarni tushunishga qiynalganda. Ayniqsa hayotiy o‘xshatishlardan foydalangan va bizni «nega?» deb savol berishga undagan bir o‘qituvchimni yaxshi eslayman — bu fanni ancha qiziqarliroq qilardi.",
        analysis: "5.5 dan farqi: (1) “knowledgeable and encouraging”, “abstract concepts”, “real-life analogies” kabi aniq birikmalar; (2) “which” nisbiy ergash gap yordamida ta’siri ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "What **sticks with me most** is how **passionate and patient** the best ones were when **demystifying complex ideas**. One teacher in particular had a knack for **turning dry textbook theory** into **vivid mental pictures**, pushing us to **question assumptions** rather than simply **accepting facts at face value**.",
        uz: "Xotiramda eng ko‘p saqlanib qolgani — eng yaxshi o‘qituvchilarning murakkab g‘oyalarni tushunarli qilishda naqadar ishtiyoqli va sabrli bo‘lganidir. Ayniqsa bitta o‘qituvchim darslikdagi quruq nazariyani yorqin tasavvurlarga aylantirishga usta edi va faktlarni shunchaki ko‘rinishidek qabul qilish o‘rniga, taxminlarni shubha ostiga olishga undardi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “sticks with me most”, “demystifying complex ideas”, “turning dry textbook theory into vivid mental pictures” va “accepting facts at face value” kabi yuqori darajadagi birikmalar. O‘qituvchi uslubi aniq va jonli tasvirlangan."
      }
    }
  },
  {
    id: "cam18-t3-p1-science-interest-now",
    part: "Part 1",
    topic: "Science",
    question: "How interested are you in science now? [Why/Why not?]",
    levels: {
      low: {
        en: "I am **still interested** in science now, because it helps us **understand the world**. Sometimes I **watch short videos** or **read articles** about **new inventions** and technology. It is useful to **know new things**.",
        uz: "Hozir ham tabiiy fanlarga qiziqaman, chunki ular bizga dunyoni tushunishga yordam beradi. Ba’zan yangi ixtirolar va texnologiyalar haqida qisqa videolar ko‘raman yoki maqolalar o‘qiyman. Yangi narsalarni bilish foydali.",
        analysis: "Hozirgi qiziqish va sababi aniq aytilgan, ammo gaplar sodda va qisqa (“I am still… because…”, “Sometimes I…”, “It is useful…”). Leksika umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I’m **fairly interested**, **especially in** fields that **intersect with technology and everyday life**. While I don’t read **academic journals**, I enjoy **watching science explainers** or reading **accessible articles** whenever a **new discovery** catches my attention.",
        uz: "Ancha qiziqaman, ayniqsa texnologiya va kundalik hayot bilan kesishadigan sohalarga. Akademik jurnallarni o‘qimasam-da, yangi kashfiyot e’tiborimni tortgan paytlarda ilmiy tushuntiruvchi videolarni ko‘rish yoki tushunarli maqolalar o‘qish menga yoqadi.",
        analysis: "5.5 dan farqi: (1) “intersect with technology”, “science explainers”, “accessible articles”, “catches my attention” kabi tabiiy birikmalar; (2) “While” bilan qiyos kiritilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "I’d say my interest is **pretty strong**, particularly where **science meets practical innovation** like **computing, medicine, and energy**. I’m not **poring over dense research papers** every day, **but** I do follow **well-crafted commentary** on **emerging breakthroughs**—mostly because it **keeps my perspective sharp**.",
        uz: "Aytardimki, qiziqishim ancha kuchli, ayniqsa ilm-fan hisoblash texnologiyalari, tibbiyot va energetika kabi amaliy innovatsiyalar bilan tutashgan nuqtalarda. Har kuni og‘ir ilmiy maqolalarga mukkasidan ketib o‘tirmayman, lekin paydo bo‘layotgan yutuqlar haqidagi puxta tahlillarni kuzatib boraman — asosan bu qarashlarimni tiniq va dolzarb saqlab turgani uchun.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “pretty strong”, “science meets practical innovation”, “poring over dense research papers” va “keeps my perspective sharp” kabi yuqori darajadagi va tabiiy birikmalar. Javob tabiiy va izchil."
      }
    }
  },
  {
    id: "cam18-t3-p1-science-recent-development",
    part: "Part 1",
    topic: "Science",
    question: "What do you think has been an important recent scientific development? [Why?]",
    levels: {
      low: {
        en: "I think **artificial intelligence** is a very important **recent development**. People use AI to **write text, translate languages, and solve problems** faster. It is important because it **saves time** and helps in **education and work**.",
        uz: "Menimcha, sun’iy intellekt juda muhim yangi yutuqdir. Odamlar matn yozish, tillarni tarjima qilish va muammolarni tezroq yechish uchun sun’iy intellektdan foydalanadi. Bu muhim, chunki vaqtni tejaydi hamda o‘qish va ishda yordam beradi.",
        analysis: "Zamonaviy mavzu aniq tanlangan (“artificial intelligence”), lekin gap tuzilishi sodda va leksikasi umumiy (“very important”, “saves time”, “helps in education and work”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "One of the most significant recent developments is **advances in artificial intelligence**, **particularly in language and data processing**. It’s transformative because it **automates routine tasks**, **accelerates research**, and **makes information more accessible**, **though** it also raises **ethical questions** we need to manage carefully.",
        uz: "Eng muhim yaqin yutuqlardan biri — sun’iy intellektdagi, ayniqsa til va ma’lumotlarni qayta ishlash sohasidagi taraqqiyotdir. U o‘zgartiruvchi kuchga ega, chunki kundalik bir xil vazifalarni avtomatlashtiradi, tadqiqotlarni tezlashtiradi va ma’lumotni osonroq ochiq qiladi, garchi biz ehtiyotkorlik bilan boshqarishimiz kerak bo‘lgan axloqiy savollarni ham ko‘tarsa-da.",
        analysis: "5.5 dan farqi: (1) “advances in artificial intelligence”, “automates routine tasks”, “accelerates research”, “ethical questions” kabi aniq birikmalar; (2) “though” orqali foyda va ehtiyotkorlik jihati birlashtirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "To me, **rapid breakthroughs in applied AI**—alongside **progress in mRNA and gene-editing therapies**—stand out as **pivotal recent developments**. AI matters so much because it acts as a **force multiplier** across **scientific discovery, coding, and diagnostics**, compressing years of **trial and error** into far shorter cycles.",
        uz: "Menimcha, mRNA va genlarni tahrirlash terapiyalaridagi taraqqiyot bilan bir qatorda, amaliy sun’iy intellektdagi tezkor yutuqlar yaqin davrning eng burilishli yutuqlari sifatida ajralib turadi. Sun’iy intellektning ahamiyati shundaki, u ilmiy kashfiyotlar, dasturlash va diagnostika sohalarida imkoniyatlarni karra-karra oshiruvchi omil bo‘lib xizmat qiladi hamda yillar davom etadigan sinov va xatolar jarayonini ancha qisqa sikllarga siqadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “pivotal recent developments”, “force multiplier”, “diagnostics” va “trial and error” kabi yuqori darajadagi va aniq iboralar. Sabab texnologik va amaliy jihatdan chuqur asoslangan."
      }
    }
  },
  {
    id: "cam18-t4-p1-bills-what-kinds",
    part: "Part 1",
    topic: "Paying bills",
    question: "What kinds of bills do you have to pay?",
    levels: {
      low: {
        en: "Every month, I mainly pay **my phone bill** and **the internet bill** at home. Sometimes I also help my family pay for **electricity and gas**. These are **regular bills** that everyone has to pay.",
        uz: "Har oy asosan telefon to‘lovimni va uydagi internet to‘lovini to‘layman. Ba’zan oilamga elektr energiyasi va gaz uchun to‘lashda ham yordam beraman. Bular hamma to‘lashi kerak bo‘lgan muntazam to‘lovlardir.",
        analysis: "Asosiy to‘lov turlari aniq sanab o‘tilgan (“phone bill”, “internet bill”, “electricity and gas”), ammo gaplar sodda va umumiy (“Every month…”, “Sometimes I also…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "At this stage in my life, my main personal expenses are **my mobile plan** and **home Wi-Fi**, though I also pitch in with **household utility bills** like electricity and gas. Fortunately, I don’t have to worry about **rent or a mortgage** yet.",
        uz: "Hayotimning hozirgi bosqichida asosiy shaxsiy xarajatlarim mobil tarifim va uy Wi-Fi to‘lovidan iborat, garchi elektr energiyasi va gaz kabi kommunal to‘lovlarga ham o‘z hissamni qo‘shsam-da. Baxtimga, hozircha ijara yoki ipoteka haqida qayg‘urishimga hojat yo‘q.",
        analysis: "5.5 dan farqi: (1) “At this stage in my life”, “mobile plan”, “pitch in with”, “household utility bills” kabi tabiiy kollokatsiyalar; (2) “though” orqali shaxsiy va oilaviy xarajatlar silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "Mostly **recurring digital and household expenses**—my **mobile data package**, our **high-speed internet subscription**, and occasionally **monthly utilities** like electricity and heating. Since I live with family, I’m spared **major overheads** like rent, which keeps my **fixed costs** pretty manageable.",
        uz: "Asosan muntazam raqamli va uy-ro‘zg‘or xarajatlari — mobil internet paketim, yuqori tezlikdagi uy interneti obunam va vaqti-vaqti bilan elektr hamda isitish kabi oylik kommunal to‘lovlar. Oilam bilan yashaganim uchun ijara kabi yirik doimiy xarajatlardan xoliman, bu esa qat’iy xarajatlarimni ancha boshqariladigan darajada ushlab turadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “recurring digital and household expenses”, “spared major overheads” va “fixed costs” kabi aniq va tabiiy moliyaviy-kundalik leksika. Javob tabiiy va izchil."
      }
    }
  },
  {
    id: "cam18-t4-p1-bills-how-pay",
    part: "Part 1",
    topic: "Paying bills",
    question: "How do you usually pay your bills, in cash or by another method? [Why?]",
    levels: {
      low: {
        en: "I usually pay my bills **online using a mobile app** on my phone. It is **very fast and easy**, and I do not need to **stand in long queues** at the bank. I almost never pay **in cash** anymore.",
        uz: "Men odatda to‘lovlarimni telefonimdagi mobil ilova orqali onlayn to‘layman. Bu juda tez va oson, bankda uzun navbatlarda turishimga hojat qolmaydi. Endi deyarli hech qachon naqd pulda to‘lamayman.",
        analysis: "Usul va sababi tushunarli aytilgan (“mobile app”, “stand in long queues”), lekin gap tuzilishi sodda (“I usually…”, “It is…”, “I almost never…”). Leksika umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I almost exclusively pay **digitally through mobile banking apps**. It’s **far more convenient** than carrying cash, takes **less than a minute**, and automatically saves **digital receipts**, which makes it easy to **track my spending**.",
        uz: "Men deyarli faqat mobil banking ilovalari orqali raqamli tarzda to‘layman. Bu naqd pul olib yurishdan ko‘ra ancha qulay, bir daqiqadan kam vaqt oladi va avtomatik ravishda elektron kvitansiyalarni saqlab qoladi, bu esa xarajatlarimni kuzatib borishni osonlashtiradi.",
        analysis: "5.5 dan farqi: (1) “almost exclusively”, “mobile banking apps”, “digital receipts”, “track my spending” kabi aniq birikmalar; (2) uchta sabab bitta silliq gapga mantiqiy birlashtirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "I’ve completely **gone cashless** for bills—everything goes through **mobile payment apps** linked to my card. Aside from **saving a trip to a payment kiosk**, having **instant transaction history** and **automated reminders** takes all the friction out of managing **monthly payments**.",
        uz: "To‘lovlar borasida men butunlay naqd pulsiz tizimga o‘tganman — hamma narsa kartamga ulangan mobil to‘lov ilovalari orqali amalga oshiriladi. To‘lov shoxobchasiga borish ovoragarchiligidan qutulishdan tashqari, bir zumlik tranzaksiyalar tarixi va avtomatik eslatmalarning mavjudligi oylik to‘lovlarni boshqarishdagi barcha noqulayliklarni yo‘qotadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “gone cashless”, “instant transaction history”, “automated reminders” va “takes all the friction out of” kabi yuqori darajadagi va tabiiy iboralar. Nutq erkin va ravon."
      }
    }
  },
  {
    id: "cam18-t4-p1-bills-ever-forgotten",
    part: "Part 1",
    topic: "Paying bills",
    question: "Have you ever forgotten to pay a bill? [Why/Why not?]",
    levels: {
      low: {
        en: "Yes, it happened **once with my internet bill**. I was **very busy studying** for exams, so I **forgot the due date**. Suddenly the internet **stopped working**, and I had to **pay immediately** using my phone.",
        uz: "Ha, bir marta internet to‘lovim bilan shunday bo‘lgan. Imtihonlarga tayyorlanib juda band edim, shuning uchun to‘lov muddatini unutib qo‘yganman. To‘satdan internet ishlamay qoldi va telefonim orqali darhol to‘lashimga to‘g‘ri keldi.",
        analysis: "Aniq bir voqea hikoya qilingan (“internet bill”, “busy studying”, “stopped working”), ammo gaplar sodda va bog‘lovchilar oddiy (“so…”, “Suddenly…”, “and…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Yes, **a few months ago** I completely **forgot to top up my home internet** because I was **caught up with deadlines**. I only realized it when my connection **suddenly cut off** in the middle of an online lesson, **which** prompted me to **set up automatic reminders**.",
        uz: "Ha, bir necha oy oldin muddatli ishlar bilan band bo‘lib qolganim sababli uy interneti hisobini to‘ldirishni butunlay unutib qo‘yganman. Buni faqat onlayn dars o‘rtasida aloqam to‘satdan uzilib qolgandagina payqadim, bu esa meni avtomatik eslatmalarni yoqib qo‘yishga undadi.",
        analysis: "5.5 dan farqi: (1) “top up my home internet”, “caught up with deadlines”, “cut off” kabi tabiiy birikmalar; (2) “which prompted me to…” orqali voqeadan chiqarilgan xulosa silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "Unfortunately, yes—it **slipped my mind** once during a **hectic week of exams**, and my Wi-Fi was **suspended right in the middle** of a late-night study session. It was a minor hassle to **settle the balance** on the spot, **but** it taught me to **enable auto-pay** so it wouldn’t happen again.",
        uz: "Afsuski, ha — tig‘iz imtihonlar haftasida bir marta xayolimdan ko‘tarilib qolgan va kechki o‘qish mashg‘ulotining ayni o‘rtasida Wi-Fi tarmog‘im o‘chirib qo‘yilgan. O‘sha zahoti qarzni yopish biroz noqulaylik tug‘dirdi, lekin bu menga qayta takrorlanmasligi uchun avtomatik to‘lovni yoqib qo‘yishni o‘rgatdi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “slipped my mind”, “suspended”, “settle the balance”, “on the spot” va “enable auto-pay” kabi tabiiy va aniq birikmalar. Qisqa voqea jonli va ravon tasvirlangan."
      }
    }
  },
  {
    id: "cam18-t4-p1-bills-make-cheaper",
    part: "Part 1",
    topic: "Paying bills",
    question: "Is there anything you could do to make your bills cheaper? [Why/Why not?]",
    levels: {
      low: {
        en: "Yes, I think I could **use less electricity** by **turning off lights** and **unplugging chargers** when I don’t need them. Also, I could choose a **cheaper mobile internet plan** because I usually stay at home and use **Wi-Fi**.",
        uz: "Ha, menimcha, kerak bo‘lmaganda chiroqlarni o‘chirish va quvvatlagichlarni rozetkadan sug‘urib qo‘yish orqali kamroq elektr energiyasi sarflashim mumkin. Shuningdek, arzonroq mobil internet tarifini tanlashim mumkin, chunki odatda uyda qolaman va Wi-Fi ishlataman.",
        analysis: "Ikkita amaliy chora keltirilgan (“turning off lights”, “cheaper mobile internet plan”), lekin tuzilma sodda (“Yes, I think… by…”, “Also, I could… because…”). Leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Definitely. At home, being more mindful about **switching off unused electronics** and **lowering the heating** slightly would **cut down our electricity and gas bills**. On a personal level, I could **downgrade my mobile data plan**, **since** I’m connected to **home Wi-Fi** most of the day.",
        uz: "Albatta. Uyda ishlatilmayotgan elektron jihozlarni o‘chirish va isitishni biroz pasaytirishga e’tiborliroq bo‘lish elektr va gaz to‘lovlarimizni kamaytirgan bo‘lardi. Shaxsiy darajada esa mobil internet tarifimni arzonrog‘iga o‘zgartirishim mumkin, chunki kunning ko‘p qismida uy Wi-Fi tarmog‘iga ulangan bo‘laman.",
        analysis: "5.5 dan farqi: (1) “being more mindful about”, “cut down”, “downgrade my mobile data plan” kabi tabiiy kollokatsiyalar; (2) uy va shaxsiy xarajatlar mantiqiy ajratib ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "For sure—both **small habit tweaks** and **smarter plan choices** would help. Cutting back on **standby power consumption** and **insulating windows properly** during winter would **trim utility costs** noticeably, while **auditing my phone tariff** to stop paying for **unused mobile data** would eliminate unnecessary waste.",
        uz: "Albatta — ham kichik odatlarni o‘zgartirish, ham oqilona tarif tanlash yordam bergan bo‘lardi. Kutish rejimidagi elektr sarfini kamaytirish va qishda derazalarni yaxshilab izolyatsiya qilish kommunal xarajatlarni sezilarli darajada qisqartiradi, ishlatilmaydigan mobil trafik uchun pul to‘lashni to‘xtatish maqsadida telefon tarifimni qayta ko‘rib chiqish esa keraksiz isrofgarchilikni bartaraf etadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “small habit tweaks”, “standby power consumption”, “trim utility costs” va “auditing my phone tariff” kabi aniq va yuqori darajadagi birikmalar. Yechimlar aniq va asosli."
      }
    }
  },
  /*---------------------------------part-1-end-----------------------------------*/
  /*---------------------------------part-2-start-----------------------------------*/
  {
    id: "cam18-p2-good-friend",
    part: "Part 2",
    topic: "Friendship",
    question: "Describe a time when you met someone who you became good friends with.\nYou should say:\n- who you met\n- when and where you met this person\n- what you thought about this person when you first met\nand explain why you think you became good friends with this person.",
    levels: {
      low: {
        en: "I want to talk about my good friend Aziz. We **met about two years ago** at an English language course in my town. It was the first day of class, and we **sat next to each other**. At first, I thought he was **very quiet and shy** because he **didn't talk much** to anyone. Honestly, I thought we would not become close because I am **more talkative**. However, after the lesson, we started talking about **learning English** and our future plans. We realized we had **similar goals**. After that day, we always **studied together** and helped each other with homework. I think we became good friends because we **supported each other** and shared the same interests.",
        uz: "Men yaxshi do‘stim Aziz haqida gapirmoqchiman. Biz taxminan ikki yil oldin shahrimdagi ingliz tili kursida tanishganmiz. Darsning birinchi kuni edi va biz yonma-yon o‘tirdik. Boshida men uni juda kamgap va uyatchan deb o‘ylagandim, chunki u hech kim bilan ko‘p gaplashmasdi. Rostini aytsam, yaqin bo‘lib ketamiz deb o‘ylamagandim, chunki men ko‘proq gapirishni yaxshi ko‘raman. Lekin darsdan keyin ingliz tilini o‘rganish va kelajakdagi rejalarimiz haqida gaplasha boshladik. Maqsadlarimiz o‘xshash ekanini tushundik. O‘sha kundan keyin doim birga o‘qidik va uy vazifalarida bir-birimizga yordam berdik. Menimcha, bir-birimizni qo‘llab-quvvatlaganimiz va qiziqishlarimiz bir xil bo‘lgani uchun yaxshi do‘st bo‘lib ketdik.",
        analysis: "Barcha 4 ta punktni qamrab olgan va voqealar ketma-ketligi tushunarli. Biroq gap tuzilishi asosan sodda (“It was…”, “At first…”, “However…”, “After that day…”), bog‘lovchilar esa oddiy (because, so, however). Leksika takrorlanuvchi va umumiy (“very quiet”, “similar goals”, “good friends”). Shu sabab 5.0–5.5 darajasiga mos."
      },
      mid: {
        en: "I’d like to talk about a close friend of mine named Aziz, whom I **crossed paths with** about two years ago at a local English course. It was the opening day of the term, and we **ended up sitting** at the same desk. My **initial impression** was that he was quite **reserved and serious**, since he kept to himself and barely said a word during the warm-up. Because of that, I assumed we wouldn’t **have much in common**. **As it turned out**, once the class finished, we **struck up a conversation** about our study routines and realized we were both preparing for the same exams. Over the next few weeks, we started **revising together** and **swapping study resources**. Looking back, I think our friendship really clicked because we **were on the same wavelength** and genuinely **pushed each other** to stay disciplined.",
        uz: "Men yaqin do‘stim Aziz haqida gapirmoqchiman, u bilan taxminan ikki yil oldin mahalliy ingliz tili kursida tasodifan uchrashib qolganmiz. O‘quv davrining birinchi kuni edi va biz bir partaga o‘tirib qoldik. Dastlabki taassurotim shunday ediki, u ancha bosiq va jiddiy ko‘ringan, chunki o‘zini chetga olib, kirish qismida deyarli og‘iz ochmagandi. Shu sababli umumiy jihatlarimiz kam bo‘lsa kerak deb taxmin qilgandim. Ma’lum bo‘lishicha, dars tugagach, o‘qish tartibimiz haqida suhbat boshlab yubordik va ikkalamiz ham bir xil imtihonlarga tayyorlanayotganimizni bildik. Keyingi bir necha hafta ichida birga takrorlashni va o‘quv materiallari almashishni boshladik. Ortga nazar tashlasam, do‘stligimiz haqiqatan o‘xshab ketganining sababi — fikrlashimiz bir joydan chiqqani va intizomni saqlashda bir-birimizga chin dildan turtki berganimiz bo‘lgan.",
        analysis: "5.5 dan farqi: (1) “crossed paths with”, “initial impression”, “struck up a conversation”, “on the same wavelength” kabi tabiiy kollokatsiyalar; (2) “whom”, “since”, “As it turned out”, “Looking back” orqali hikoya silliq va bog‘langan tarzda rivojlangan; (3) dastlabki noto‘g‘ri taassurot va keyingi o‘zgarish aniq kontrast qilingan — 7.0 darajasiga mos."
      },
      high: {
        en: "Someone who immediately **springs to mind** is my close friend Aziz, whom I met roughly two years ago at an intensive English course in my hometown. It was the very first session, and we **happened to take** the last two seats at the back. To be completely honest, my **first impression couldn’t have been further from the truth**—he came across as **aloof and overly serious**, barely cracking a smile while everyone else was mingling. Naturally, I figured we wouldn’t **hit it off**. Yet, the moment class wrapped up, we **got talking about** self-study techniques, and that **broke the ice** instantly. It quickly became clear that his quiet demeanor wasn’t arrogance at all, just focus. Before long, we were **bouncing ideas off each other** daily and **holding each other accountable** for our goals. Ultimately, I think our bond grew so strong because our personalities **complemented each other**—his calm focus balanced out my energy, built on **mutual respect** and shared ambition.",
        uz: "Xayolimga darhol keladigan inson — yaqin do‘stim Aziz, u bilan taxminan ikki yil oldin ona shahrimdagi intensiv ingliz tili kursida tanishganman. Bu eng birinchi dars edi va biz tasodifan orqa qatordagi oxirgi ikkita bo‘sh joyga o‘tirib qoldik. Rostini aytsam, dastlabki taassurotim haqiqatdan mutlaqo yiroq edi — hamma bir-biri bilan tanishib turgan paytda u deyarli tabassum qilmay, o‘zini chetga oladigan va haddan tashqari jiddiy odamdek ko‘ringan. Tabiiyki, chiqishib ketamiz deb o‘ylamagandim. Biroq dars tugashi bilan mustaqil o‘qish usullari haqida gaplashib ketdik va bu darhol o‘rtadagi muzni eritdi. Tez orada uning sokinligi takabburlik emas, shunchaki diqqatni jamlash odati ekani ayon bo‘ldi. Ko‘p o‘tmay, har kuni fikr almashadigan va maqsadlarimiz uchun bir-birimizni nazorat qilib turadigan bo‘ldik. Oxir-oqibat, rishtalarimiz bunchalik mustahkamlanishiga xarakterlarimiz bir-birini to‘ldirgani sabab bo‘ldi deb o‘ylayman — uning bosiq diqqati mening g‘ayratimni muvozanatlab turardi va hammasi o‘zaro hurmat hamda umumiy intilish ustiga qurilgandi.",
        analysis: "8.0–9.0 darajasini beradigan omillar: “springs to mind”, “couldn’t have been further from the truth”, “hit it off”, “broke the ice”, “holding each other accountable” va “complemented each other” kabi yuqori darajadagi idiomatik va tabiiy iboralar. Hikoya dramatik burilish (“Yet, the moment…”) va chuqur psixologik tahlil bilan yakunlangan — nutq jonli va yuqori darajada."
      }
    }
  },
  {
    id: "cam18-t2-p2-family-visit",
    part: "Part 2",
    topic: "Family visit",
    question: "Describe a time when you enjoyed visiting a member of your family in their home.\nYou should say:\n- who you visited and where they lived\n- why you made this visit\n- what happened during this visit\nand explain what you enjoyed about this visit.",
    levels: {
      low: {
        en: "I want to talk about visiting **my uncle’s family** last summer. They live in a **quiet village** about two hours away from my home. I went there during my **summer holidays** because I had **finished my exams** and wanted to **rest for a few days**. When I arrived, my uncle and aunt **welcomed me very warmly** and cooked **delicious traditional food**. During the day, my cousins and I **walked around the garden**, **ate fresh fruit**, and **played chess** in the evening. We also **sat together and talked** until late at night. What I enjoyed most was the **peaceful atmosphere** and **spending quality time** with my relatives without thinking about my phone or studies.",
        uz: "O‘tgan yozda amakimning oilasiga mehmonga borganim haqida gapirmoqchiman. Ular uyimdan taxminan ikki soatlik masofadagi sokin qishloqda yashashadi. Men u yerga yozgi ta’til paytida bordim, chunki imtihonlarimni tugatgandim va bir necha kun dam olishni xohlagandim. Borganimda amakim va kelinoyim meni juda iliq kutib olishdi va mazali milliy taomlar pishirishdi. Kunduzi amakivachchalarim bilan bog‘ni aylandik, yangi uzilgan mevalar yedik va kechqurun shaxmat o‘ynadik. Shuningdek, kechasi allamahalgacha birga o‘tirib suhbatlashdik. Menga eng yoqqan narsa — tinch muhit hamda telefonim yoki o‘qishim haqida o‘ylamasdan qarindoshlarim bilan mazmunli vaqt o‘tkazish bo‘ldi.",
        analysis: "Barcha 4 ta band to‘liq yoritilgan va hikoya tushunarli tartibda bayon etilgan. Biroq gaplar asosan sodda va o‘xshash tuzilishda (“When I arrived…”, “During the day…”, “We also…”), leksika esa kundalik darajada (“very warmly”, “delicious traditional food”, “peaceful atmosphere”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I’d like to describe a memorable visit I paid to **my aunt and uncle**, who live in a **picturesque rural area** a couple of hours’ drive from my hometown. I decided to **head over there** last summer right after **wrapping up a stressful exam period**, hoping to **recharge my batteries** for a few days. The moment I stepped through the door, they **gave me a warm welcome** and laid out a **generous spread of homemade dishes**. Throughout my stay, my cousins and I **strolled through their orchard**, picked fresh fruit straight off the trees, and **had lively conversations** over tea in the courtyard. What made the visit truly enjoyable was the **unhurried pace of life** and the chance to **disconnect from screens** while **catching up with family** in such a **comforting environment**.",
        uz: "Ona shahrimdan bir necha soatlik yo‘l naridagi go‘zal qishloq hududida yashovchi amakim va kelinoyimnikiga qilgan unutilmas tashrifimni tasvirlab bermoqchiman. O‘tgan yozda mashaqqatli imtihon davrini tugatishim bilanoq, bir necha kun kuch-quvvatimni tiklab olish umidida u yerga borishga qaror qildim. Ostonadan hatlab kirishim bilanoq ular meni iliq kutib olishdi va uy taomlaridan iborat to‘kin dasturxon yozishdi. U yerda bo‘lgan vaqtim davomida amakivachchalarim bilan mevali bog‘ni aylandik, daraxtlardan shundoqqina yangi uzilgan mevalarni terdik va hovlida choy ustida qizg‘in suhbatlar qurdik. Tashrifni chinakamiga yoqimli qilgan narsa — hayotning shoshilinchsiz maromi va shunday shinam muhitda oila a’zolari bilan diydorlashib, ekranlardan uzilish imkoniyati bo‘ldi.",
        analysis: "5.5 dan farqi: (1) “picturesque rural area”, “recharge my batteries”, “generous spread of homemade dishes”, “unhurried pace of life” kabi tabiiy kollokatsiyalar; (2) “who”, “right after wrapping up”, “while catching up” orqali gaplar silliq bog‘langan va hikoya jonli tasvirlangan — 7.0 darajasiga mos."
      },
      high: {
        en: "A family visit that **stands out vividly in my memory** was a weekend trip I took to **my uncle’s house** in a **tranquil countryside village** roughly two hours from where I live. I’d just come off the back of an **exhausting stretch of exams**, so I went there primarily to **unwind** and **get a change of scenery**. From the second I arrived, their **hospitality was second to none**—my aunt had prepared an **elaborate home-cooked meal**, and the whole household **made me feel right at home**. Over the next couple of days, we **wandered through the garden**, shared **childhood stories** over endless pots of tea, and stayed up late playing board games. Looking back, what I cherished most wasn’t any single activity, but the **sense of warmth and effortless connection**—being able to **slow down**, step away from **daily pressures**, and simply **be present** with people who genuinely care.",
        uz: "Xotiramda yorqin muhrlanib qolgan oilaviy tashrif — men yashaydigan joydan taxminan ikki soatlik masofadagi sokin qishloqda joylashgan amakimning uyiga dam olish kunlari qilgan safarim bo‘ldi. Men endigina holdan toydiruvchi imtihonlar davrini yakunlagan edim, shu bois u yerga asosan hordiq chiqarish va muhitni o‘zgartirish uchun bordim. Yetib borgan soniyamdan boshlab ularning mehmondo‘stligi tengsiz edi — kelinoyim dabdabali uy taomini tayyorlab qo‘ygandi va butun xonadon meni o‘zimni xuddi o‘z uyimdagidek his qilishimga sharoit yaratdi. Keyingi bir-ikki kun ichida bog‘ni aylandik, tugamaydigan choynaklarda choy ichib bolalik xotiralarini bo‘lishdik va kechgacha stol o‘yinlari o‘ynab o‘tirdik. Ortga nazar tashlasam, men uchun eng qadrlisi qandaydir alohida mashg‘ulot emas, balki samimiylik va tabiiy yaqinlik tuyg‘usi bo‘ldi — kundalik bosimlardan chetga chiqib, sekinlashish va chin dildan qayg‘uradigan insonlar davrasida shunchaki hozir bo‘lish imkoniyati edi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “stands out vividly in my memory”, “get a change of scenery”, “hospitality was second to none”, “made me feel right at home” va “sense of warmth and effortless connection” kabi yuqori darajadagi idiomatik va ifodali birikmalar. Hikoya chuqur hissiy tahlil va tabiiy ohang bilan yakunlangan."
      }
    }
  },
  {
    id: "cam18-t3-p2-tourist-attraction",
    part: "Part 2",
    topic: "Tourist attraction",
    question: "Describe a tourist attraction in your country that you would recommend.\nYou should say:\n- what the tourist attraction is\n- where in your country this tourist attraction is\n- what visitors can see and do at this tourist attraction\nand explain why you would recommend this tourist attraction.",
    levels: {
      low: {
        en: "I would like to recommend **Registan Square** in **Samarkand**, which is one of the most **famous historical places** in Uzbekistan. It is located in the **center of Samarkand**, in the eastern part of the country. When visitors go there, they can see **three large madrasahs** with **beautiful blue tiles** and old architecture. People can **walk around the square**, **take photos**, buy **traditional souvenirs** in small shops, and watch a **light show** in the evening. I would recommend this place because it shows our **rich history and culture**, and the buildings look **amazing**, especially at sunset.",
        uz: "Men O‘zbekistondagi eng mashhur tarixiy joylardan biri bo‘lgan Samarqanddagi Registon maydonini tavsiya qilmoqchiman. U mamlakatning sharqiy qismidagi Samarqand shahrining markazida joylashgan. Tashrif buyuruvchilar u yerga borganlarida chiroyli ko‘k koshinli va qadimiy me’morchilikka ega uchta katta madrasani ko‘rishlari mumkin. Odamlar maydon bo‘ylab sayr qilishlari, suratga tushishlari, kichik do‘konlardan milliy esdalik sovg‘alari sotib olishlari va kechqurun chiroqlar shousini tomosha qilishlari mumkin. Bu joyni tavsiya qilishimning sababi — u boy tariximiz va madaniyatimizni ko‘rsatadi hamda binolar, ayniqsa quyosh botayotganda, ajoyib ko‘rinadi.",
        analysis: "Barcha 4 ta band to‘liq yoritilgan va ma’lumotlar aniq (“Registan Square”, “center of Samarkand”, “three large madrasahs”). Biroq gaplar sodda va o‘xshash qolipda (“When visitors…”, “People can…”, “I would recommend…”), leksika esa oddiy (“famous”, “beautiful”, “amazing”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "A tourist attraction I’d strongly recommend is **Registan Square**, an **iconic architectural complex** situated right in the **heart of Samarkand**, in southeastern Uzbekistan. The square is framed by **three grand madrasahs** covered in **intricate turquoise mosaics** and calligraphy. Visitors can **explore the inner courtyards**, browse **local artisan workshops** selling ceramics and silk, and stay until dusk to watch the **illuminated night show**, which brings the monument’s history to life. I’d recommend it because it offers an **unforgettable glimpse into Silk Road heritage** while remaining **vibrant, accessible, and deeply atmospheric**.",
        uz: "Men qat’iy tavsiya qiladigan sayyohlik maskani — O‘zbekistonning janubi-sharqidagi Samarqandning qoq markazida joylashgan mashhur me’moriy majmua bo‘lmish Registon maydonidir. Maydon murakkab feruza rangli mozaikalar va xattotlik bezaklari bilan qoplangan uchta ulug‘vor madrasa bilan o‘ralgan. Tashrif buyuruvchilar ichki hovlilarni tomosha qilishlari, sopol buyumlar va ipak mahsulotlari sotiladigan mahalliy hunarmandlar ustaxonalarini aylanishlari hamda qorong‘i tushguncha qolib, yodgorlik tarixini jonlantiradigan yorug‘lik shousini ko‘rishlari mumkin. Uni tavsiya qilishimning sababi — u jonli, borishga qulay va chuqur taassurot qoldiruvchi muhitni saqlagan holda Ipak yo‘li merosiga unutilmas nazar tashlash imkonini beradi.",
        analysis: "5.5 dan farqi: (1) “iconic architectural complex”, “intricate turquoise mosaics”, “artisan workshops”, “Silk Road heritage” kabi aniq va boy leksika; (2) “situated”, “framed by”, “which brings…” orqali murakkab va silliq gap tuzilmalari hosil qilingan — 7.0 darajasiga mos."
      },
      high: {
        en: "If someone were visiting Uzbekistan for the first time, I’d wholeheartedly recommend **Registan Square** in **Samarkand**, a **historic Silk Road crossroads** in the southeastern part of the country. Enclosed by **three monumental madrasahs**, the square is a masterpiece of **Islamic architecture**, renowned for its **soaring domes and shimmering azure tilework**. Beyond **marveling at the craftsmanship**, visitors can step inside the **serene courtyards**, chat with **traditional craftsmen**, and experience the **evening light-and-sound spectacle** that illuminates the facades against the night sky. What makes it truly unmissable is the **sheer sense of scale and history**—standing there at sunset feels like **stepping straight back into another era**, offering both **visual grandeur** and genuine cultural depth.",
        uz: "Agar kimdir O‘zbekistonga birinchi marta tashrif buyurayotgan bo‘lsa, men mamlakatning janubi-sharqiy qismidagi tarixiy Ipak yo‘li chorrahasi bo‘lmish Samarqanddagi Registon maydonini chin dildan tavsiya qilgan bo‘lardim. Uchta ulkan madrasa bilan o‘ralgan bu maydon islom me’morchiligining durdonasi bo‘lib, osmonga bo‘y cho‘zgan gumbazlari va jilvalanuvchi lojuvard koshinlari bilan mashhur. Hunarmandchilik mahoratidan hayratlanishdan tashqari, tashrif buyuruvchilar sokin ichki hovlilarga kirishlari, an’anaviy ustalar bilan suhbatlashishlari va tungi osmon fonida fasadlarni yoritib turadigan kechki nur va ovoz tomoshasini his qilishlari mumkin. Uni chinakamiga ko‘rish shart bo‘lgan maskanga aylantiradigan narsa — ulug‘vorlik va tarixning mutlaq uyg‘unligidir: quyosh botayotganda u yerda turish xuddi boshqa bir davrga qadam qo‘ygandek tuyuladi hamda ham vizual mahobat, ham haqiqiy madaniy teranlikni taqdim etadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “wholeheartedly recommend”, “historic Silk Road crossroads”, “soaring domes and shimmering azure tilework”, “marveling at the craftsmanship” va “stepping straight back into another era” kabi yuqori darajadagi tasviriy va idiomatik iboralar. Nutq jonli, ravon va ta’sirchan."
      }
    }
  },
  {
    id: "cam18-t4-p2-prepare-food-drink",
    part: "Part 2",
    topic: "Food and cooking",
    question: "Describe some food or drink that you learned to prepare.\nYou should say:\n- what food or drink you learned to prepare\n- when and where you learned to prepare this\n- how you learned to prepare this\nand explain how you felt about learning to prepare this food or drink.",
    levels: {
      low: {
        en: "I want to talk about **plov**, which is a **famous traditional dish** in Uzbekistan. I learned how to cook it **about a year ago** in **our kitchen at home**. My grandmother **showed me step by step** how to make it. First, we **cut the carrots and meat**, then we fried them in **hot oil**, added **rice and water**, and cooked it slowly on **low heat**. At first, I was **a little nervous** because it is easy to **burn the rice** or add too much water. However, when it was ready, everyone in my family said it **tasted very good**. I felt **really proud and happy** because I learned an **important life skill**.",
        uz: "Men O‘zbekistondagi mashhur milliy taom bo‘lgan osh (palov) haqida gapirmoqchiman. Uni taxminan bir yil oldin uydagi oshxonamizda pishirishni o‘rgandim. Buvim menga uni qanday tayyorlashni bosqichma-bosqich ko‘rsatib berdilar. Avval sabzi va go‘shtni to‘g‘radik, keyin ularni qizib turgan yog‘da qovurdik, guruch va suv qo‘shdik hamda past olovda sekin pishirdik. Boshida biroz hayajonlandim, chunki guruchni tagiga oldirib qo‘yish yoki suvni ko‘p quyib yuborish oson. Biroq tayyor bo‘lganda oilamdagi hamma uning mazasi juda yaxshi chiqqanini aytdi. Men muhim hayotiy ko‘nikmani o‘rganganim uchun o‘zimni chinakam faxrlangan va baxtli his qildim.",
        analysis: "Barcha 4 ta band to‘liq yoritilgan va tayyorlash jarayoni ketma-ketlikda tushuntirilgan. Biroq gap tuzilishi sodda (“First…”, “then…”, “At first…”, “However…”), leksika esa oddiy (“famous traditional dish”, “step by step”, “tasted very good”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I’d like to describe how I learned to prepare **traditional Uzbek plov**, a **hearty rice dish** that’s central to our cuisine. I picked it up **roughly a year ago** in **my family kitchen**, under the guidance of **my grandmother**, who is an **incredible cook**. Rather than following a written recipe, I learned by **watching her closely** and **helping with each stage**—from **slicing the carrots into thin strips** and searing the meat to **getting the water-to-rice ratio right** and letting it **steam over low heat**. To be honest, I felt **slightly intimidated** at the start since plov requires **precise timing**, **but** once we lifted the lid and saw the rice come out **fluffy and flavorful**, I felt a huge **sense of accomplishment** and far more **self-reliant** in the kitchen.",
        uz: "Men milliy oshxonamizning markazida turadigan to‘yimli guruchli taom — an’anaviy o‘zbek palovini tayyorlashni qanday o‘rganganimni tasvirlab bermoqchiman. Buni taxminan bir yil oldin oilaviy oshxonamizda ajoyib oshpaz bo‘lgan buvimning yo‘l-yo‘rig‘i ostida o‘zlashtirdim. Yozma retseptga amal qilish o‘rniga, uni diqqat bilan kuzatish va har bir bosqichda yordam berish orqali o‘rgandim — sabzini ingichka qilib to‘g‘rash va go‘shtni qovurishdan tortib, suv va guruch nisbatini to‘g‘ri olish hamda past olovda dimlab pishirishgacha. Rostini aytsam, boshida biroz cho‘chidim, chunki palov aniq vaqt o‘lchovini talab qiladi, lekin qopqoqni ochib, guruchning donador va xushta’m bo‘lib pishganini ko‘rganimizda, o‘zimda ulkan muvaffaqiyat hissini tuydim va oshxonada ancha mustaqilroq bo‘lganimni his qildim.",
        analysis: "5.5 dan farqi: (1) “hearty rice dish”, “under the guidance of”, “water-to-rice ratio”, “fluffy and flavorful”, “sense of accomplishment” kabi tabiiy kollokatsiyalar; (2) “Rather than…”, “from… to…”, “since… but…” kabi murakkab tuzilmalar nutqni ravon qilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "A dish I’m genuinely glad I learned to make is **authentic Uzbek plov**, which is practically the **cornerstone of hospitality** in my culture. I mastered the basics **about a year ago** in **our kitchen at home**, with **my grandmother acting as my mentor**. Instead of relying on exact measurements, she taught me **by feel and intuition**—showing me how to **brown the meat properly**, julienne the carrots evenly, balance the **spices and broth**, and **judge the exact moment** to lower the heat so the rice steams without turning mushy. Initially, I was **on edge** because plov has a reputation for being **deceptively tricky**, and one wrong move can **ruin the texture**. Yet, seeing my family **go back for seconds** gave me a real **rush of pride**—it felt like passing a **cultural rite of passage** while gaining a **practical skill** I’ll rely on for life.",
        uz: "Tayyorlashni o‘rganganimdan chin dildan xursand bo‘ladigan taom — bu madaniyatimizda mehmondo‘stlikning deyarli poydevori sanalgan haqiqiy o‘zbek palovidir. Uning asoslarini taxminan bir yil oldin uydagi oshxonamizda buvimning ustozligi ostida o‘zlashtirdim. Aniq o‘lchovlarga tayanish o‘rniga, u menga his va sezgi orqali pishirishni o‘rgatdi — go‘shtni maromida qizartirish, sabzini bir tekis somoncha shaklida to‘g‘rash, ziravorlar va zirvak muvozanatini saqlash hamda guruch ezilib ketmasdan dimlanishi uchun olovni pasaytirishning ayni lahzasini aniqlashni ko‘rsatib berdi. Boshida biroz xavotirda edim, chunki palov ko‘rinishidan oson tuyulsa-da, aslida nozik mahorat talab qilishi bilan mashhur va bitta noto‘g‘ri harakat uning tuzilishini buzib qo‘yishi mumkin. Biroq oilamning ikkinchi marta ham suzib yeganini ko‘rish menga chinakam g‘urur bag‘ishladi — bu xuddi bir umr asqatadigan amaliy ko‘nikmaga ega bo‘lish barobarida o‘ziga xos madaniy sinovdan o‘tgandek tuyuldi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “cornerstone of hospitality”, “by feel and intuition”, “on edge”, “deceptively tricky”, “go back for seconds” va “cultural rite of passage” kabi yuqori darajadagi idiomatik va tasviriy iboralar. Tayyorlash texnikasi hamda hissiy kechinma juda jonli yoritilgan."
      }
    }
  },
  /*---------------------------------part-2-end-----------------------------------*/
  /*---------------------------------part-3-start-----------------------------------*/
  {
    id: "cam18-p3-friends-how-important",
    part: "Part 3",
    topic: "Friends at school",
    question: "How important is it for children to have lots of friends at school?",
    levels: {
      low: {
        en: "I think having friends at school is **important**, because children can **play together** and feel happy. However, having **too many friends** is not always necessary. A few **good friends** are enough to **help each other** and not feel lonely.",
        uz: "Menimcha, maktabda do‘stlar orttirish muhim, chunki bolalar birga o‘ynay oladi va o‘zini baxtli his qiladi. Biroq juda ko‘p do‘stga ega bo‘lish har doim ham shart emas. Bir-biriga yordam berish va yolg‘izlanib qolmaslik uchun bir nechta yaxshi do‘st yetarli.",
        analysis: "Fikr tushunarli ifodalangan, ammo javob qisqa va umumiy (“important”, “play together”, “too many friends”). Sabab va natija oddiy bog‘lovchilar bilan berilgan, farqlash chuqur tahlil qilinmagan — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Having friends at school is definitely **beneficial for children’s social skills**, **though** the **quality of friendships** matters more than the sheer number. A **close-knit circle** often gives a child **a sense of belonging**, **whereas** trying to please everyone can be **overwhelming**.",
        uz: "Maktabda do‘st orttirish bolalarning ijtimoiy ko‘nikmalari uchun, albatta, foydali, garchi do‘stlikning sifati uning sonidan ko‘ra muhimroq bo‘lsa-da. Ahil va yaqin doira bolaga o‘zini biror jamoaga tegishli his qilish tuyg‘usini beradi, hammani rozi qilishga urinish esa og‘irlik qilishi mumkin.",
        analysis: "5.5 dan farqi: (1) “beneficial for children’s social skills”, “quality of friendships”, “close-knit circle”, “a sense of belonging” kabi aniq kollokatsiyalar; (2) “though” va “whereas” orqali miqdor va sifat o‘rtasidagi farq mantiqiy asoslangan — 7.0 darajasiga mos."
      },
      high: {
        en: "To my mind, **social connection at school** plays a huge role in **shaping a child’s confidence**, yet **popularity for its own sake** can be a **double-edged sword**. Having a **handful of genuine peers** fosters **empathy and trust**, while chasing a big crowd sometimes encourages **conformist behavior** just to **fit in**.",
        uz: "Fikrimcha, maktabdagi ijtimoiy aloqalar bolaning o‘ziga ishonchini shakllantirishda katta rol o‘ynaydi, lekin shunchaki mashhurlik ketidan quvish ikki tig‘li qilich bo‘lishi mumkin. Bir necha samimiy tengdoshning bo‘lishi hamdardlik va ishonchni rivojlantiradi, katta davraga intilish esa ba’zan moslashish uchun boshqalarga ko‘r-ko‘rona ergashish odatini kuchaytiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “popularity for its own sake”, “double-edged sword”, “handful of genuine peers”, “conformist behavior” va “fit in” kabi yuqori darajadagi va tabiiy iboralar. Javob “ko‘p/kam” degan oddiy qarashdan chiqib, psixologik va ijtimoiy oqibatlarni nozik farqlaydi."
      }
    }
  },
  {
    id: "cam18-p3-friends-parents-influence",
    part: "Part 3",
    topic: "Friends at school",
    question: "Do you think it is wrong for parents to influence which friends their children have?",
    levels: {
      low: {
        en: "I don’t think it is always wrong, because parents want to **protect their children**. If a friend has **bad habits**, parents can **give advice**. However, parents should **not control** everything because children need to **choose for themselves**.",
        uz: "Menimcha, bu har doim ham noto‘g‘ri emas, chunki ota-onalar bolalarini himoya qilishni xohlaydi. Agar do‘stida yomon odatlar bo‘lsa, ota-onalar maslahat berishi mumkin. Biroq ota-onalar hamma narsani nazorat qilmasligi kerak, chunki bolalar o‘zlari tanlashni o‘rganishi lozim.",
        analysis: "Mavqe aniq (“not always wrong”, “should not control”), lekin gaplar sodda va takrorlanuvchi (“because…”, “If…”, “However…”). So‘z boyligi kundalik (“protect their children”, “bad habits”, “give advice”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "It isn’t necessarily wrong **as long as** parents **guide rather than dictate**. Stepping in when a child’s **well-being or values** are at risk makes sense, **but** being overly restrictive can **backfire** and make children **secretive** about their friendships.",
        uz: "Agar ota-onalar buyruq berish o‘rniga yo‘naltirsa, bu albatta noto‘g‘ri emas. Bolaning farovonligi yoki qadriyatlari xavf ostida qolganda aralashish mantiqiy, lekin haddan tashqari cheklovlar teskari natija berishi va bolalarni do‘stlik munosabatlarini yashiradigan qilib qo‘yishi mumkin.",
        analysis: "5.5 dan farqi: (1) “guide rather than dictate”, “well-being or values”, “backfire” kabi tabiiy va aniq so‘z tanlovi; (2) “as long as” va “but” orqali shart hamda ehtimoliy teskari ta’sir izchil ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "I wouldn’t call it inherently wrong, provided parents **strike a delicate balance** between **safeguarding** and **fostering autonomy**. **Offering perspective** on **toxic dynamics** is constructive, whereas **heavy-handed interference** often **breeds resentment** and **stunts a child’s ability** to **judge character** for themselves.",
        uz: "Agar ota-onalar himoya qilish va mustaqillikni rivojlantirish o‘rtasida nozik muvozanatni saqlasa, buni tubdan noto‘g‘ri demagan bo‘lardim. Zararli munosabatlar bo‘yicha o‘z qarashni bildirish foydali, haddan tashqari qo‘pol aralashuv esa ko‘pincha norozilik uyg‘otadi va bolaning xarakterni mustaqil baholash qobiliyatini susaytiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “strike a delicate balance”, “fostering autonomy”, “toxic dynamics”, “heavy-handed interference” va “breeds resentment” kabi yuqori darajadagi leksik birikmalar. Muvozanatli, tahliliy va tabiiy nutq."
      }
    }
  },
  {
    id: "cam18-p3-friends-different-older",
    part: "Part 3",
    topic: "Friends at school",
    question: "Why do you think children often choose different friends as they get older?",
    levels: {
      low: {
        en: "As children get older, their **interests change** and they **grow up**. When they are young, they only **want to play**, but later they care more about **school, hobbies, and future plans**. That is why they **find new friends** who are **like them**.",
        uz: "Bolalar ulg‘aygan sari qiziqishlari o‘zgaradi va ular katta bo‘ladi. Kichkinaligida faqat o‘ynashni xohlaydi, keyinroq esa o‘qish, hobbi va kelajak rejalariga ko‘proq e’tibor beradi. Shuning uchun o‘ziga o‘xshagan yangi do‘stlar topadi.",
        analysis: "Sabab tushunarli tushuntirilgan, ammo tuzilma oddiy va o‘tishlar sodda (“As children get older…”, “When they are young…, but later…”, “That is why…”). Leksika umumiy (“interests change”, “grow up”, “find new friends”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "As young people mature, their **priorities and identities** naturally **shift**. Early friendships are often **built around convenience or shared games**, **whereas** older students tend to **gravitate toward peers** who share their **academic ambitions, humor, or worldview**.",
        uz: "Yoshlar ulg‘aygani sayin ularning ustuvorliklari va shaxsiy qarashlari tabiiy ravishda o‘zgaradi. Ilk do‘stliklar ko‘pincha qulaylik yoki umumiy o‘yinlar atrofida shakllanadi, katta sinf o‘quvchilari esa o‘quv maqsadlari, hazil tuyg‘usi yoki dunyoqarashi o‘xshash tengdoshlarga intilishga moyil bo‘ladi.",
        analysis: "5.5 dan farqi: (1) “priorities and identities”, “gravitate toward peers”, “worldview” kabi tabiiy kollokatsiyalar; (2) ilk do‘stlik asoslari va keyingi bosqichdagi tanlov mezonlari “whereas” orqali aniq taqqoslangan — 7.0 darajasiga mos."
      },
      high: {
        en: "Growing up involves **a process of self-discovery**, so it’s only natural that **social circles evolve**. Younger kids bond effortlessly over **immediate play**, while adolescents seek **deeper alignment** in **values, aspirations, and emotional maturity**—sometimes **drifting apart** from old friends simply because **their paths diverge**.",
        uz: "Ulg‘ayish o‘zini anglash jarayoni bilan kechadi, shuning uchun ijtimoiy doiralarning o‘zgarib borishi tabiiy hol. Kichik yoshdagi bolalar bevosita o‘yin atrofida oson yaqinlashadi, o‘smirlar esa qadriyatlar, intilishlar va hissiy yetuklik borasida chuqurroq moslikni izlaydi — ba’zan esa yo‘llari ayrilgani sababli eski do‘stlaridan shunchaki uzoqlashib ketadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “process of self-discovery”, “social circles evolve”, “deeper alignment”, “drifting apart” va “their paths diverge” kabi ifodali va tabiiy konstruksiyalar. Rivojlanish jarayoni psixologik jihatdan chuqur va ravon yoritilgan."
      }
    }
  },
  {
    id: "cam18-p3-new-friends-new-town",
    part: "Part 3",
    topic: "Making new friends",
    question: "If a person is moving to a new town, what is a good way for them to make friends?",
    levels: {
      low: {
        en: "When someone moves to a new town, they can **join a sports club** or **take a language course**. Doing hobbies together helps people **talk and become friends**. Also, they can **talk to neighbors** or **colleagues at work** to meet new people.",
        uz: "Biror kishi yangi shaharga ko‘chib o‘tganda, sport klubiga a’zo bo‘lishi yoki til kursiga borishi mumkin. Hobbilar bilan birga shug‘ullanish odamlarga gaplashish va do‘stlashishga yordam beradi. Shuningdek, yangi odamlar bilan tanishish uchun qo‘shnilar yoki ishdagi hamkasblar bilan gaplashishlari mumkin.",
        analysis: "Amaliy misollar keltirilgan (“sports club”, “language course”, “colleagues”), lekin gap tuzilishi sodda va bir xil (“When someone…”, “Also, they can…”). Sabab-oqibat chuqur ochilmagan, leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "One of the most effective ways is to **get involved in community activities** based on personal interests, **such as** a gym class, a book club, or volunteering. **Since** everyone there already **shares a common passion**, **breaking the ice** feels much more natural than trying to chat with strangers on the street.",
        uz: "Eng samarali usullardan biri — shaxsiy qiziqishlarga asoslangan jamoat mashg‘ulotlariga, masalan, sport mashg‘ulotlari, kitob klubi yoki ko‘ngillilik ishlariga qo‘shilishdir. U yerdagi hamma allaqachon umumiy qiziqishga ega bo‘lgani sababli, suhbat boshlash ko‘chada notanish odamlar bilan gaplashishga urinishdan ko‘ra ancha tabiiy kechadi.",
        analysis: "5.5 dan farqi: (1) “get involved in community activities”, “shares a common passion”, “breaking the ice” kabi tabiiy kollokatsiyalar; (2) “Since” bilan sabab asoslangan va muqobil variant bilan taqqoslangan — 7.0 darajasiga mos."
      },
      high: {
        en: "The key is putting yourself in **recurring social environments** where **rapport builds organically**—think **hobby workshops, local volunteer initiatives, or coworking spaces**. Repeated casual interaction **takes the awkwardness out of** networking, allowing acquaintances to **gradually turn into genuine friends** without forcing it.",
        uz: "Asosiy sir — o‘zaro yaqinlik tabiiy ravishda shakllanadigan muntazam ijtimoiy muhitlarga o‘zingizni olib kirishdir: masalan, hobbi ustaxonalari, mahalliy ko‘ngillilar tashabbuslari yoki kovorking markazlari. Takroriy norasmiy muloqot tanishuvdagi noqulaylikni yo‘qotadi va tanishlarning majburlashsiz, asta-sekin haqiqiy do‘stlarga aylanishiga yo‘l ochadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “recurring social environments”, “rapport builds organically”, “takes the awkwardness out of” va “turn into genuine friends” kabi yuqori darajadagi birikmalar. Psixologik mexanizm aniq va ravon tushuntirilgan."
      }
    }
  },
  {
    id: "cam18-p3-new-friends-online-disadvantages",
    part: "Part 3",
    topic: "Making new friends",
    question: "Can you think of any disadvantages of making new friends online?",
    levels: {
      low: {
        en: "Yes, there are some **disadvantages**. First, people can **lie about themselves** on the internet, so it is **not always safe**. Second, online friendships are **less real** because you cannot **meet face to face** and spend time together in real life.",
        uz: "Ha, ba’zi kamchiliklari bor. Birinchidan, odamlar internetda o‘zlari haqida yolg‘on gapirishlari mumkin, shuning uchun bu har doim ham xavfsiz emas. Ikkinchidan, onlayn do‘stlik kamroq haqiqiy bo‘ladi, chunki yuzma-yuz ko‘rishib, real hayotda birga vaqt o‘tkaza olmaysiz.",
        analysis: "Ikki aniq sabab keltirilgan (“First…”, “Second…”), ammo tushuntirish qisqa va umumiy (“lie about themselves”, “not always safe”, “less real”). So‘z boyligi va grammatik konstruksiyalar sodda — 5.0–5.5 darajasi."
      },
      mid: {
        en: "The biggest drawback is a **lack of trust and authenticity**, **as** people often **curate an idealized version** of themselves online. **On top of that**, purely digital friendships can feel somewhat **superficial**, **since** text messages and calls rarely replace the **emotional depth** of **face-to-face interaction**.",
        uz: "Eng katta kamchilik — ishonch va samimiylik yetishmasligi, chunki odamlar internetda ko‘pincha o‘zlarining ideallashtirilgan qiyofasini yaratadilar. Bundan tashqari, faqat raqamli ko‘rinishdagi do‘stlik biroz yuzaki tuyulishi mumkin, sababi matnli xabarlar va qo‘ng‘iroqlar yuzma-yuz muloqotning hissiy chuqurligini kamdan-kam hollarda bosa oladi.",
        analysis: "5.5 dan farqi: (1) “lack of trust and authenticity”, “curate an idealized version”, “superficial”, “emotional depth” kabi kuchli leksika; (2) “On top of that” va “since” orqali g‘oyalar silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "For one thing, **anonymity makes it easy** for people to **misrepresent themselves**, which brings obvious **privacy and safety risks**. Beyond that, online connections often **suffer from a false sense of intimacy**—without **non-verbal cues** or **shared real-world experiences**, those bonds can **fizzle out** just as quickly as they form.",
        uz: "Bir tomondan, anonimlik odamlarga o‘zini boshqacha qilib ko‘rsatishni osonlashtiradi, bu esa aniq maxfiylik va xavfsizlik xavflarini keltirib chiqaradi. Bundan tashqari, onlayn aloqalar ko‘pincha soxta yaqinlik hissiga asoslanadi — noverbal ishoralar yoki real hayotdagi umumiy tajribalarsiz bunday rishtalar qanchalik tez paydo bo‘lsa, shunchalik tez so‘nib ketishi mumkin.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “misrepresent themselves”, “false sense of intimacy”, “non-verbal cues” va “fizzle out” kabi yuqori darajadagi va tabiiy iboralar. Muammo chuqur tahlil qilingan, nutq ravon va ishonarli."
      }
    }
  },
  {
    id: "cam18-p3-new-friends-harder-older",
    part: "Part 3",
    topic: "Making new friends",
    question: "Would you say it is harder for people to make new friends as they get older?",
    levels: {
      low: {
        en: "Yes, I think it is **much harder** for older people. Adults are **very busy with work** and **family responsibilities**, so they have **less free time**. Also, older people are often **more shy** and **less open** to meeting strangers than children.",
        uz: "Ha, menimcha, yoshi kattaroq odamlar uchun bu ancha qiyinroq. Kattalar ish va oilaviy majburiyatlar bilan juda band bo‘lishadi, shuning uchun bo‘sh vaqtlari kamroq. Shuningdek, yoshi kattalar ko‘pincha bolalarga qaraganda uyatchanroq va notanish odamlar bilan tanishishga kamroq ochiq bo‘lishadi.",
        analysis: "Ikki sabab aniq aytilgan (bandlik va ochiqlik), ammo gaplar oddiy va takrorlanuvchi (“Yes, I think…”, “Adults are…”, “Also, older people are…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Definitely, **mainly because** adults have **hectic schedules** and far fewer **built-in social environments** like school or university. **Furthermore**, as people grow older, they tend to become **more selective** about who they **let into their circle**, **which** naturally slows down the process.",
        uz: "Albatta, asosan kattalarning jadvali tig‘iz bo‘lgani va maktab yoki universitet kabi tabiiy ijtimoiy muhitlar ancha kamligi sababli. Bundan tashqari, odamlar ulg‘aygani sari o‘z davrasiga kimni kiritish borasida tanlovchanroq bo‘lib boradilar, bu esa tabiiy ravishda jarayonni sekinlashtiradi.",
        analysis: "5.5 dan farqi: (1) “hectic schedules”, “built-in social environments”, “selective” kabi aniq birikmalar; (2) “mainly because”, “Furthermore”, “which” orqali sabablar mantiqiy rivojlantirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Without a doubt. In youth, friendships happen almost **by default** through **shared routines**, whereas adulthood brings **demanding careers, family commitments, and rigid schedules**. On top of **time constraints**, adults are often **set in their ways** and **guarded with their trust**, making it tougher to **form deep connections from scratch**.",
        uz: "Shubhasiz. Yoshlikda do‘stlik umumiy kundalik tartib orqali deyarli o‘z-o‘zidan yuzaga keladi, katta yoshda esa mashaqqatli karyera, oilaviy majburiyatlar va qat’iy jadvallar paydo bo‘ladi. Vaqt cheklovlaridan tashqari, kattalar ko‘pincha o‘z odatlariga qattiq bog‘lanib qolgan va ishonch borasida ehtiyotkor bo‘lishadi, bu esa noldan chuqur aloqalar o‘rnatishni qiyinlashtiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “by default”, “time constraints”, “set in their ways”, “guarded with their trust” va “from scratch” kabi yuqori darajadagi idiomatik iboralar. Yoshlik va katta yosh o‘rtasidagi farq kuchli kontrast bilan ochib berilgan."
      }
    }
  },
  {
    id: "cam18-t2-p3-family-celebrate-together",
    part: "Part 3",
    topic: "Family occasions",
    question: "When do families celebrate together in your country?",
    levels: {
      low: {
        en: "In my country, families celebrate together during **national holidays** like Navruz and New Year. We also gather for **weddings, birthdays, and religious holidays**. On these days, everyone **cooks special food** and **visits relatives**.",
        uz: "Mening mamlakatimda oilalar Navro‘z va Yangi yil kabi milliy bayramlarda birga nishonlashadi. Shuningdek, to‘ylar, tug‘ilgan kunlar va diniy bayramlarda ham yig‘ilamiz. Bu kunlarda hamma maxsus taomlar pishiradi va qarindoshlarnikiga mehmonga boradi.",
        analysis: "Asosiy bayramlar to‘g‘ri sanab o‘tilgan (“Navruz”, “weddings”, “religious holidays”), ammo gaplar sodda va umumiy (“We also gather…”, “On these days…”). Madaniy ahamiyati chuqur ochilmagan — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Families usually come together for **major national and cultural holidays**, such as Navruz and Eid, **as well as** personal milestones like **weddings and anniversaries**. **On top of that**, even passing a university exam or **buying a new home** often becomes an excuse to **host a family dinner**.",
        uz: "Oilalar odatda Navro‘z va Hayit kabi yirik milliy va madaniy bayramlarda, shuningdek, to‘ylar va yubileylar kabi shaxsiy muhim sanalarda bir joyga yig‘ilishadi. Bundan tashqari, hatto universitet imtihonidan o‘tish yoki yangi uy sotib olish ham ko‘pincha oilaviy kechki ovqat uyushtirish uchun sabab bo‘ladi.",
        analysis: "5.5 dan farqi: (1) “major national and cultural holidays”, “personal milestones”, “host a family dinner” kabi tabiiy birikmalar; (2) “as well as” va “On top of that” orqali ham umumxalq, ham shaxsiy voqealar silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "Beyond **major calendar events** like Navruz, Eid, and New Year, family gatherings in my culture are heavily **anchored around life milestones**—everything from **weddings and milestone birthdays** to welcoming a newborn. **What’s distinctive, though**, is that people don’t always wait for a formal date; **marking small personal achievements** with a **generous meal** is deeply woven into our **sense of hospitality**.",
        uz: "Navro‘z, Hayit va Yangi yil kabi yirik taqvimiy bayramlardan tashqari, bizning madaniyatimizda oilaviy yig‘inlar hayotiy muhim bosqichlar — to‘ylar va yubiley tug‘ilgan kunlardan tortib yangi tug‘ilgan chaqaloqni kutib olishgacha bo‘lgan voqealar atrofida quriladi. Qizig‘i shundaki, odamlar har doim ham rasmiy sanani kutishmaydi; kichik shaxsiy yutuqlarni ham to‘kin dasturxon bilan nishonlash bizning mehmondo‘stlik tuyg‘umizga chuqur singib ketgan.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “anchored around life milestones”, “What’s distinctive, though”, “deeply woven into” va “sense of hospitality” kabi yuqori darajadagi leksika. Oddiy ro‘yxat o‘rniga madaniy xususiyat chuqur tahlil qilingan."
      }
    }
  },
  {
    id: "cam18-t2-p3-family-all-generations",
    part: "Part 3",
    topic: "Family occasions",
    question: "How often do all the generations in a family come together in your country?",
    levels: {
      low: {
        en: "Usually, all generations meet **a few times a year**, especially during **big holidays** or **weddings**. Because some relatives **live in different cities** or **work very hard**, it is **not easy** to meet every week. Still, people try to **visit grandparents** regularly.",
        uz: "Odatda barcha avlodlar yiliga bir necha marta, ayniqsa katta bayramlar yoki to‘ylarda uchrashishadi. Ba’zi qarindoshlar boshqa shaharlarda yashagani yoki juda ko‘p ishlagani uchun har hafta ko‘rishish oson emas. Shunga qaramay, odamlar bobo-buvilarini muntazam ziyorat qilishga harakat qilishadi.",
        analysis: "Chastota va to‘siqlar aniq aytilgan (“a few times a year”, “live in different cities”), lekin tuzilma sodda (“Because…”, “Still…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "In extended families, full reunions typically happen **three or four times a year**, mainly around **major holidays or weddings**. **While** smaller family units might get together every weekend, **modern work schedules and migration** to bigger cities make it harder to **gather everyone under one roof** more frequently.",
        uz: "Katta oilalarda barchaning to‘liq yig‘ilishi odatda yiliga uch-to‘rt marta, asosan yirik bayramlar yoki to‘ylar atrofida sodir bo‘ladi. Kichikroq oila a’zolari har dam olish kuni ko‘rishishi mumkin bo‘lsa-da, zamonaviy ish jadvallari va yirik shaharlarga ko‘chib ketish hammani tez-tez bir tom ostiga yig‘ishni qiyinlashtiradi.",
        analysis: "5.5 dan farqi: (1) “extended families”, “full reunions”, “gather everyone under one roof” kabi tabiiy kollokatsiyalar; (2) “While” orqali kichik va katta oila yig‘inlari o‘rtasidagi farq mantiqiy ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Having **every generation under one roof** usually occurs **a handful of times each year**, typically around **major festive seasons** or significant family events like weddings. **Although** **respect for elders** keeps family ties strong, **urbanization and demanding careers** mean that **large-scale reunions** require far more planning than they did a generation ago.",
        uz: "Barcha avlodlarning bir tom ostida yig‘ilishi odatda yiliga bir necha bor, ko‘pincha yirik bayram mavsumlari yoki to‘ylar kabi muhim oilaviy tadbirlar atrofida yuz beradi. Kattalarga hurmat oilaviy rishtalarni mustahkam ushlab tursa-da, urbanizatsiya va mashaqqatli kasblar keng ko‘lamli yig‘inlar bir avlod oldingiga qaraganda ancha ko‘proq rejalashtirishni talab qilishini anglatadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “a handful of times”, “festive seasons”, “urbanization and demanding careers” va “large-scale reunions” kabi kuchli leksika. Hozirgi davr va o‘tmish o‘rtasidagi nozik qiyos nutqni boyitgan."
      }
    }
  },
  {
    id: "cam18-t2-p3-family-not-enjoy-occasions",
    part: "Part 3",
    topic: "Family occasions",
    question: "Why is it that some people might not enjoy attending family occasions?",
    levels: {
      low: {
        en: "Some people do not enjoy family occasions because relatives often ask **personal questions** about **jobs, salary, or marriage**. Also, there can be **too much noise** and **crowded rooms**, which makes **shy people** feel uncomfortable.",
        uz: "Ba’zi odamlar oilaviy tadbirlarni yoqtirmaydi, chunki qarindoshlar ko‘pincha ish, maosh yoki turmush qurish haqida shaxsiy savollar berishadi. Shuningdek, shovqin juda ko‘p va xonalar gavjum bo‘lishi mumkin, bu esa uyatchan odamlarni noqulay ahvolga soladi.",
        analysis: "Ikkita asosiy sabab aniq keltirilgan (shaxsiy savollar va shovqin), ammo gaplar sodda (“Some people… because…”, “Also, there can be…”). Leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "A common reason is the **social pressure** that often comes with them—relatives may **pry into personal matters** like career plans or marriage, which can feel **intrusive**. **Additionally**, **introverted individuals** might find large, noisy gatherings **mentally draining**, especially if they have **little in common** with distant relatives.",
        uz: "Keng tarqalgan sabablardan biri — ular bilan birga keladigan ijtimoiy bosim: qarindoshlar karyera rejalari yoki turmush qurish kabi shaxsiy masalalarga aralashishi mumkin, bu esa noqulaylik tug‘diradi. Bundan tashqari, introvert insonlar katta va shovqinli yig‘inlarni ruhiy jihatdan charchatuvchi deb bilishlari mumkin, ayniqsa uzoq qarindoshlar bilan umumiy mavzulari kam bo‘lsa.",
        analysis: "5.5 dan farqi: (1) “social pressure”, “pry into personal matters”, “intrusive”, “mentally draining” kabi aniq so‘z tanlovi; (2) “Additionally” va “especially if” orqali sabablar chuqurlashtirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "For many, it comes down to **unsolicited scrutiny**—extended family gatherings frequently bring **pointed questions** about **career milestones, income, or relationship status**, which can put people **on the defensive**. Beyond that, **generational gaps** and **underlying family tensions** mean that spending hours making **obligatory small talk** feels more like a chore than a celebration.",
        uz: "Ko‘pchilik uchun bu istalmagan sinchkovlikka borib taqaladi — katta oilaviy yig‘inlar tez-tez karyera yutuqlari, daromad yoki shaxsiy hayot holati haqidagi o‘tkir savollarni olib keladi, bu esa odamni himoyalanish holatiga solib qo‘yadi. Bundan tashqari, avlodlar o‘rtasidagi tafovutlar va yashirin oilaviy ziddiyatlar soatlab majburiy yuzaki suhbat qurishni bayramdan ko‘ra ko‘proq og‘ir vazifaga aylantiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “unsolicited scrutiny”, “pointed questions”, “on the defensive”, “generational gaps” va “obligatory small talk” kabi yuqori darajadagi birikmalar. Psixologik sabablar aniq va jonli tasvirlangan."
      }
    }
  },
  {
    id: "cam18-t2-p3-everyday-help-schoolwork",
    part: "Part 3",
    topic: "Everyday life in families",
    question: "Do you think it is a good thing for parents to help their children with schoolwork?",
    levels: {
      low: {
        en: "Yes, it is a good thing, especially when children are **young** and do not understand **difficult subjects**. Parents can **explain the rules** and **encourage them**. However, parents should **not do the homework for them**, because children need to **learn by themselves**.",
        uz: "Ha, bu yaxshi narsa, ayniqsa bolalar kichik bo‘lganda va qiyin fanlarni tushunmaganda. Ota-onalar qoidalarni tushuntirishi va ularni ruhlantirishi mumkin. Biroq ota-onalar uy vazifasini ularning o‘rniga bajarib bermasligi kerak, chunki bolalar mustaqil o‘rganishlari lozim.",
        analysis: "Foydali tomoni va chegarasi aniq ko‘rsatilgan, lekin tuzilma sodda (“Yes, it is… especially when…”, “However, parents should…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Yes, **provided** parents act as **guides rather than doing the work themselves**. Offering **encouragement and structure** helps younger students **build confidence** and **develop good study habits**, **whereas** stepping in too much can prevent them from becoming **independent learners**.",
        uz: "Ha, agar ota-onalar ishni o‘zlari bajarish o‘rniga yo‘l-yo‘riq ko‘rsatuvchi sifatida harakat qilsalar. Ruhlantirish va tartib berish kichik yoshdagi o‘quvchilarga o‘ziga ishonch hosil qilish va yaxshi o‘qish odatlarini shakllantirishga yordam beradi, haddan tashqari aralashish esa ularning mustaqil o‘rganuvchiga aylanishiga to‘sqinlik qilishi mumkin.",
        analysis: "5.5 dan farqi: (1) “provided”, “build confidence”, “develop good study habits”, “independent learners” kabi tabiiy birikmalar; (2) “whereas” yordamida to‘g‘ri yordam va ortiqcha aralashuv farqlangan — 7.0 darajasiga mos."
      },
      high: {
        en: "It’s certainly beneficial, **as long as** parents **strike the right balance** between **supporting and overstepping**. Helping a child **break down tricky concepts** fosters **curiosity and self-belief**, yet **spoon-feeding answers** ultimately **undermines problem-solving skills** and **intellectual independence**.",
        uz: "Agar ota-onalar qo‘llab-quvvatlash va chegaradan oshib ketish o‘rtasida to‘g‘ri muvozanatni saqlasa, bu, albatta, foydali. Bolaga murakkab tushunchalarni qismlarga ajratib tushunishga yordam berish qiziquvchanlik va o‘ziga ishonchni rivojlantiradi, biroq tayyor javoblarni og‘ziga solib qo‘yish oxir-oqibat muammo yechish ko‘nikmalari va aqliy mustaqillikka putur yetkazadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “overstepping”, “break down tricky concepts”, “spoon-feeding answers” va “undermines problem-solving skills” kabi yuqori darajadagi idiomatik va akademik iboralar. Tahlil chuqur va muvozanatli."
      }
    }
  },
  {
    id: "cam18-t2-p3-everyday-eat-together",
    part: "Part 3",
    topic: "Everyday life in families",
    question: "How important do you think it is for families to eat together at least once a day?",
    levels: {
      low: {
        en: "I think it is **very important**, because during the day everyone is **busy with school or work**. Sitting together for dinner gives family members a chance to **talk about their day** and **share problems**. It helps keep the family **close and happy**.",
        uz: "Menimcha, bu juda muhim, chunki kunduzi hamma o‘qish yoki ish bilan band bo‘ladi. Kechki ovqatga birga o‘tirish oila a’zolariga kunlari qanday o‘tgani haqida gaplashish va muammolarini bo‘lishish imkonini beradi. Bu oilani ahil va baxtli saqlashga yordam beradi.",
        analysis: "Sabab va foyda tushunarli aytilgan (“busy with school or work”, “talk about their day”), ammo gaplar sodda va takrorlanuvchi. Leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "I’d say it’s **crucial for maintaining strong family bonds**. With everyone caught up in **hectic routines**, a shared meal acts as a **daily anchor** where parents and children can **check in with each other**, **put away their phones**, and **communicate openly**.",
        uz: "Aytardimki, bu mustahkam oilaviy rishtalarni saqlab qolish uchun nihoyatda muhim. Hamma tig‘iz kundalik ishlar bilan band bo‘lgan bir paytda, birgalikdagi taomlanish ota-onalar va bolalar bir-biridan xabar oladigan, telefonlarini chetga surib, ochiq muloqot qiladigan kundalik tayanch nuqta vazifasini o‘taydi.",
        analysis: "5.5 dan farqi: (1) “maintaining strong family bonds”, “hectic routines”, “daily anchor”, “check in with each other” kabi tabiiy kollokatsiyalar; (2) murakkab gap tuzilishi ravonlikni oshirgan — 7.0 darajasiga mos."
      },
      high: {
        en: "In my view, it’s **practically indispensable** in today’s **fast-paced, screen-dominated world**. Sharing even one **unhurried meal** creates a **consistent ritual** that **bridges daily isolation**, allowing family members to **unwind, stay emotionally connected**, and notice early on if someone is **going through a rough patch**.",
        uz: "Mening nazarimda, bugungi tezkor va ekranlar hukmronlik qilayotgan dunyoda bu deyarli ajralmas odat. Hatto bitta shoshilinchsiz taomlanishni baham ko‘rish kundalik yakkalikni bartaraf etadigan doimiy an’anani yaratadi, bu esa oila a’zolariga hordiq chiqarish, hissiy jihatdan bog‘liq qolish va kimdir qiyin davrni boshdan kechirayotgan bo‘lsa, buni ertaroq payqash imkonini beradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “practically indispensable”, “screen-dominated world”, “bridges daily isolation” va “going through a rough patch” kabi yuqori darajadagi birikmalar. Hozirgi zamon konteksti bilan chuqur bog‘langan."
      }
    }
  },
  {
    id: "cam18-t2-p3-everyday-share-chores",
    part: "Part 3",
    topic: "Everyday life in families",
    question: "Do you believe that everyone in a family should share household tasks?",
    levels: {
      low: {
        en: "Yes, I believe everyone should **help with housework**, because it is **not fair** if only one person does everything. When children **clean their rooms** or **wash the dishes**, they learn **responsibility** and become **more independent**.",
        uz: "Ha, menimcha, hamma uy ishlarida yordam berishi kerak, chunki hamma narsani faqat bir kishi qilsa, bu adolatdan emas. Bolalar xonalarini tozalaganda yoki idishlarni yuvganda mas’uliyatni o‘rganadilar va mustaqilroq bo‘ladilar.",
        analysis: "Adolat va tarbiyaviy ahamiyat aniq ko‘rsatilgan (“not fair”, “learn responsibility”), lekin gaplar oddiy (“Yes, I believe… because…”, “When children…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Absolutely. **Splitting household chores** ensures that the **workload doesn’t fall unfairly** on one person, usually the mother. **More importantly**, involving children in **age-appropriate tasks** teaches them **practical life skills** and **a sense of shared responsibility** early on.",
        uz: "Albatta. Uy yumushlarini taqsimlash ish yukining adolatsiz ravishda bir kishining — odatda onaning zimmasiga tushmasligini ta’minlaydi. Eng muhimi, bolalarni yoshiga mos vazifalarga jalb qilish ularga erta yoshdan amaliy hayotiy ko‘nikmalar va umumiy mas’uliyat hissini o‘rgatadi.",
        analysis: "5.5 dan farqi: (1) “Splitting household chores”, “workload doesn’t fall unfairly”, “age-appropriate tasks”, “shared responsibility” kabi tabiiy kollokatsiyalar; (2) “More importantly” orqali fikr kuchaytirilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Without question. A home functions best as a **collective effort**, and **dividing domestic responsibilities** prevents **resentment and burnout** from building up. Beyond mere fairness, getting kids to **pull their weight** instills **self-reliance, discipline, and mutual respect**—habits that **pay dividends** long after they leave home.",
        uz: "Shubhasiz. Uy jamoaviy sa’y-harakat sifatida eng yaxshi ishlaydi va uy-ro‘zg‘or majburiyatlarini taqsimlash norozilik va charchoq to‘planib qolishining oldini oladi. Shunchaki adolatdan tashqari, bolalarni o‘z ulushini qo‘shishga o‘rgatish mustaqillik, intizom va o‘zaro hurmatni singdiradi — bu odatlar ular uydan mustaqil hayotga chiqqanlaridan keyin ham uzoq vaqt o‘z samarasini beradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “collective effort”, “dividing domestic responsibilities”, “pull their weight”, “self-reliance” va “pay dividends” kabi idiomatik va kuchli iboralar. Fikr keng va uzoq muddatli natijalar bilan yakunlangan."
      }
    }
  },
  {
    id: "cam18-t3-p3-museums-popular-local",
    part: "Part 3",
    topic: "Museums and art galleries",
    question: "What are the most popular museums and art galleries in the place where you live?",
    levels: {
      low: {
        en: "In my region, the most popular places are **local history museums** and **traditional craft centers**. Visitors go there to see **old clothes, pottery, and historical photos**. School students also visit them often to **learn about our past**.",
        uz: "Mening hududimda eng mashhur joylar — mahalliy tarix muzeylari va an’anaviy hunarmandchilik markazlari. Tashrif buyuruvchilar u yerga eski kiyimlar, kulolchilik buyumlari va tarixiy suratlarni ko‘rish uchun borishadi. Maktab o‘quvchilari ham o‘tmishimizni o‘rganish uchun ularga tez-tez tashrif buyurishadi.",
        analysis: "Asosiy joylar va eksponatlar aniq sanab o‘tilgan (“local history museums”, “pottery”), ammo gaplar sodda va umumiy (“Visitors go there…”, “School students also…”). Tafsilotlar va farqlash kam — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Where I live, **regional history museums** and **folk art galleries** tend to draw the biggest crowds. They showcase **centuries-old ceramics, silk weaving, and archaeological finds**, **which** gives both tourists and local students a **tangible connection** to our cultural heritage.",
        uz: "Men yashaydigan joyda o‘lkashunoslik muzeylari va xalq amaliy san’ati galereyalari eng ko‘p odamni jalb qiladi. Ularda ko‘p asrlik sopol buyumlar, ipak to‘qish namunalari va arxeologik topilmalar namoyish etiladi, bu esa ham sayyohlarga, ham mahalliy o‘quvchilarga madaniy merosimiz bilan jonli bog‘liqlikni his qilish imkonini beradi.",
        analysis: "5.5 dan farqi: (1) “regional history museums”, “folk art galleries”, “archaeological finds”, “tangible connection” kabi boy va aniq leksika; (2) “which” nisbiy ergash gapi orqali ahamiyati silliq ochib berilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "In my area, **local heritage museums** and **artisan craft galleries** are easily the biggest draws. Rather than focusing on contemporary fine art, they highlight **regional craftsmanship**—such as **intricate ceramics, handwoven silk, and Silk Road artifacts**—offering visitors an **immersive window** into how local traditions evolved over generations.",
        uz: "Mening hududimda mahalliy meros muzeylari va hunarmandchilik galereyalari eng ko‘p tashrif buyuruvchilarni tortadigan maskanlardir. Zamonaviy tasviriy san’atga urg‘u berish o‘rniga, ular mahalliy hunarmandchilikni — masalan, nozik kulolchilik, qo‘lda to‘qilgan ipak va Ipak yo‘li osori-atiqalarini — yoritib beradi hamda tashrif buyuruvchilarga mahalliy an’analar avlodlar davomida qanday rivojlanganiga chuqur nazar tashlash imkonini beradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “biggest draws”, “Rather than focusing on…”, “regional craftsmanship” va “immersive window” kabi yuqori darajadagi birikmalar. Hududning o‘ziga xos xususiyati qiyosiy va ravon tahlil qilingan."
      }
    }
  },
  {
    id: "cam18-t3-p3-museums-should-be-free",
    part: "Part 3",
    topic: "Museums and art galleries",
    question: "Do you believe that all museums and art galleries should be free?",
    levels: {
      low: {
        en: "I think **most museums should be free**, especially for **students and children**, because education is **important for everyone**. However, big museums need **money to pay workers** and protect old things, so **charging a small ticket price** to tourists is okay.",
        uz: "Menimcha, aksariyat muzeylar bepul bo‘lishi kerak, ayniqsa talabalar va bolalar uchun, chunki ta’lim hamma uchun muhim. Biroq katta muzeylarga xodimlarga maosh to‘lash va qadimiy narsalarni asrash uchun pul kerak, shuning uchun sayyohlardan kichik chipta narxi olish to‘g‘ri.",
        analysis: "Ikkala tomon ham hisobga olingan (bepul kirish va moliyaviy xarajatlar), lekin gap tuzilishi oddiy (“I think… because…”, “However… so…”). Leksika kundalik darajada — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Ideally, **permanent collections** should be free so that **culture and education remain accessible** regardless of income. **At the same time**, maintaining historic buildings and **preserving artifacts** is costly, so charging modest fees for **special exhibitions** or adult tourists seems like a **practical compromise**.",
        uz: "Ideal holatda, daromad darajasidan qat’i nazar madaniyat va ta’lim hamma uchun ochiq qolishi uchun doimiy ko‘rgazmalar bepul bo‘lishi kerak. Shu bilan birga, tarixiy binolarni saqlash va eksponatlarni asrash katta xarajat talab qiladi, shuning uchun maxsus ko‘rgazmalar yoki katta yoshli sayyohlar uchun kamtarona to‘lov belgilash amaliy murosa bo‘lib ko‘rinadi.",
        analysis: "5.5 dan farqi: (1) “permanent collections”, “regardless of income”, “preserving artifacts”, “practical compromise” kabi aniq birikmalar; (2) “At the same time” orqali muvozanatli yechim taklif qilingan — 7.0 darajasiga mos."
      },
      high: {
        en: "In principle, **universal free access** to public museums is a great ideal because it **democratizes culture** and removes **financial barriers** for students and low-income families. **That said**, **curating and conserving** world-class collections requires **substantial funding**, so a **tiered pricing model**—free for locals and students, paid for international visitors or **temporary exhibitions**—strikes the smartest balance.",
        uz: "Aslida, davlat muzeylariga hamma uchun bepul kirish ajoyib g‘oya, chunki bu madaniyatni keng ommaga ochiq qiladi hamda talabalar va kam daromadli oilalar uchun moliyaviy to‘siqlarni olib tashlaydi. Shunday bo‘lsa-da, jahon darajasidagi kolleksiyalarni saqlash va boshqarish katta mablag‘ talab qiladi, shu bois tabaqalashtirilgan narx modeli — mahalliy aholi va talabalar uchun bepul, xorijiy mehmonlar yoki vaqtinchalik ko‘rgazmalar uchun pullik — eng oqilona muvozanatni ta’minlaydi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “democratizes culture”, “financial barriers”, “curating and conserving”, “substantial funding” va “tiered pricing model” kabi yuqori darajadagi akademik-tahliliy leksika. Yechim aniq va mantiqiy."
      }
    }
  },
  {
    id: "cam18-t3-p3-museums-what-makes-interesting",
    part: "Part 3",
    topic: "Museums and art galleries",
    question: "What kinds of things make a museum or art gallery an interesting place to visit?",
    levels: {
      low: {
        en: "A museum is interesting when it has **interactive displays** where visitors can **touch things or watch videos**. Also, **good storytelling** and **friendly guides** help people understand the history better, instead of just looking at objects behind **glass boxes**.",
        uz: "Muzey tashrif buyuruvchilar narsalarga tegishi yoki video tomosha qilishi mumkin bo‘lgan interaktiv ko‘rgazmalarga ega bo‘lganda qiziqarli bo‘ladi. Shuningdek, yaxshi hikoya qilish va samimiy gidlar shunchaki shisha qutilar ortidagi buyumlarga qarash o‘rniga odamlarga tarixni yaxshiroq tushunishga yordam beradi.",
        analysis: "Aniq misollar keltirilgan (“interactive displays”, “friendly guides”, “glass boxes”), lekin gap tuzilishi sodda va umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "For me, what makes a museum truly engaging is **interactive technology**—like **audio guides, 3D reconstructions, or hands-on exhibits**—combined with **clear storytelling**. Rather than walking past endless rows of static objects, visitors stay hooked when exhibits **connect historical events to human stories**.",
        uz: "Men uchun muzeyni chinakamiga qiziqarli qiladigan narsa — audio gidlar, 3D rekonstruksiyalar yoki amaliy eksponatlar kabi interaktiv texnologiyalarning aniq hikoya qilish uslubi bilan uyg‘unlashuvidir. Qimirlamasdan turgan buyumlarning cheksiz qatorlari yonidan shunchaki o‘tib ketish o‘rniga, ko‘rgazmalar tarixiy voqealarni insoniy hikoyalar bilan bog‘laganda tashrif buyuruvchilar qiziqib qoladilar.",
        analysis: "5.5 dan farqi: (1) “3D reconstructions”, “hands-on exhibits”, “static objects”, “human stories” kabi aniq leksika; (2) “Rather than…” konstruksiyasi orqali qiyosiy fikr silliq berilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "The most captivating museums move beyond **passive observation** and create a **multisensory, narrative-driven experience**. Features like **augmented reality**, **well-paced audio commentary**, and **thoughtful curation**—where artifacts are placed in **vivid social context** rather than isolated behind glass—transform a routine visit into something genuinely **memorable and thought-provoking**.",
        uz: "Eng maftunkor muzeylar passiv kuzatish doirasidan chiqib, ko‘p hissiyotli va hikoyaga asoslangan tajriba yaratadi. To‘ldirilgan reallik, maromiga yetkazilgan audio sharhlar hamda eksponatlar shisha ortida yakkalab qo‘yilish o‘rniga yorqin ijtimoiy kontekstda joylashtiriladigan puxta kuratorlik kabi jihatlar oddiy tashrifni chinakam unutilmas va mulohazaga chorlovchi voqeaga aylantiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “passive observation”, “multisensory, narrative-driven experience”, “augmented reality”, “thoughtful curation” va “thought-provoking” kabi yuqori darajadagi birikmalar. Tahlil chuqur va professional."
      }
    }
  },
  {
    id: "cam18-t3-p3-holiday-package-vs-independent",
    part: "Part 3",
    topic: "The holiday industry",
    question: "Why, do you think, do some people book package holidays rather than travelling independently?",
    levels: {
      low: {
        en: "Many people book package holidays because it is **easier and less stressful**. The travel company **organizes flights, hotels, and transport**, so tourists do not need to **plan everything themselves**. Also, it feels **safer** when visiting a **foreign country**.",
        uz: "Ko‘p odamlar tayyor turpaketlar sotib olishadi, chunki bu osonroq va kamroq stressli. Sayohat kompaniyasi parvozlar, mehmonxonalar va transportni tashkil qiladi, shuning uchun sayyohlar hamma narsani o‘zlari rejalashtirishlari shart emas. Shuningdek, xorijiy mamlakatga borganda bu xavfsizroq tuyuladi.",
        analysis: "Sabablar tushunarli sanab o‘tilgan (“easier”, “organizes flights”, “safer”), lekin gap tuzilishi sodda (“because…”, “so…”, “Also…”). Leksika umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "The main appeal of package holidays is **convenience and predictability**. Having **flights, accommodation, and transfers bundled together** saves hours of planning and gives travelers **peace of mind**, **especially** if they face a **language barrier** or have **limited vacation time**.",
        uz: "Tayyor turpaketlarning asosiy jozibasi — qulaylik va oldindan aniq rejalashtirilganlikdir. Parvozlar, turar joy va transferlarning bir paketga jamlanishi soatlab rejalashtirish vaqtini tejaydi va sayohatchilarga xotirjamlik beradi, ayniqsa ular til to‘sig‘iga duch kelsa yoki ta’til vaqti cheklangan bo‘lsa.",
        analysis: "5.5 dan farqi: (1) “convenience and predictability”, “bundled together”, “peace of mind”, “language barrier” kabi tabiiy kollokatsiyalar; (2) “especially if” orqali shartlar silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "For a lot of travelers, it comes down to **eliminating logistical friction** and **capping upfront costs**. When **itineraries, accommodation, and local guides** are handled **under one umbrella**, people can **switch off completely** rather than **juggling bookings** in an unfamiliar destination—which is particularly attractive for families or **first-time international travelers**.",
        uz: "Ko‘plab sayohatchilar uchun bu tashkiliy ovoragarchiliklarni bartaraf etish va dastlabki xarajatlarni aniq chegaralashga borib taqaladi. Marshrutlar, turar joy va mahalliy gidlar bir tizim ostida hal qilinganda, odamlar notanish manzilda bronlash ishlari bilan ovora bo‘lish o‘rniga butunlay dam olishlari mumkin — bu ayniqsa oilalar yoki chet elga birinchi marta chiqayotgan sayohatchilar uchun jozibador.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “eliminating logistical friction”, “capping upfront costs”, “under one umbrella”, “switch off completely” va “juggling bookings” kabi yuqori darajadagi idiomatik va aniq birikmalar."
      }
    }
  },
  {
    id: "cam18-t3-p3-holiday-overtourism-locals",
    part: "Part 3",
    topic: "The holiday industry",
    question: "Would you say that large numbers of tourists cause problems for local people?",
    levels: {
      low: {
        en: "Yes, **too many tourists** can cause problems for local people. For example, **streets and public transport become crowded**, and **prices for food and rent go up**. Sometimes tourists also **leave rubbish** or do not respect **local traditions**.",
        uz: "Ha, haddan tashqari ko‘p sayyohlar mahalliy aholi uchun muammolar tug‘dirishi mumkin. Masalan, ko‘chalar va jamoat transporti gavjum bo‘lib ketadi, oziq-ovqat va ijara narxlari ko‘tariladi. Ba’zan sayyohlar chiqindi tashlab ketishadi yoki mahalliy an’analarni hurmat qilishmaydi.",
        analysis: "Aniq muammolar sanab o‘tilgan (“crowded”, “prices go up”, “leave rubbish”), ammo gaplar sodda va bog‘lovchilar oddiy (“For example…”, “Sometimes…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Yes, **mass tourism** often puts **heavy pressure on local infrastructure** and drives up the **cost of living**, especially **housing rents**. **On top of that**, overcrowded neighborhoods and **noise pollution** can disrupt residents’ daily lives, **even though** tourism brings **economic benefits** to the area.",
        uz: "Ha, ommaviy turizm ko‘pincha mahalliy infratuzilmaga og‘ir bosim o‘tkazadi va yashash xarajatlarini, ayniqsa uy-joy ijarasini oshirib yuboradi. Bundan tashqari, haddan tashqari gavjum mahallalar va shovqin ifloslanishi aholining kundalik hayotini buzishi mumkin, garchi turizm hududga iqtisodiy foyda keltirsa ham.",
        analysis: "5.5 dan farqi: (1) “mass tourism”, “local infrastructure”, “cost of living”, “noise pollution” kabi aniq leksika; (2) “even though” orqali iqtisodiy foyda va ijtimoiy muammo muvozanatlangan — 7.0 darajasiga mos."
      },
      high: {
        en: "Undoubtedly—when **visitor numbers outpace** what a city can comfortably absorb, **overtourism** quickly **erodes local quality of life**. Residents often get **priced out of their own neighborhoods** as properties convert into short-term rentals, while **strained transport networks** and **cultural commercialization** can leave locals feeling like **outsiders in their own hometown**.",
        uz: "Shubhasiz — tashrif buyuruvchilar soni shahar bemalol sig‘dira oladigan darajadan oshib ketganda, haddan tashqari turizm mahalliy hayot sifatini tezda yemiradi. Uy-joylar qisqa muddatli ijaraga aylantirilgani sayin aholi ko‘pincha o‘z mahallasidagi narxlarga dosh berolmay siqib chiqariladi, zo‘riqqan transport tarmoqlari va madaniyatning tijoratlashuvi esa mahalliy aholini o‘z ona shahrida begona odamdek his qilishiga olib keladi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “overtourism”, “erodes local quality of life”, “priced out of their own neighborhoods”, “cultural commercialization” va “outsiders in their own hometown” kabi kuchli va ta’sirchan iboralar."
      }
    }
  },
  {
    id: "cam18-t3-p3-holiday-resorts-environment",
    part: "Part 3",
    topic: "The holiday industry",
    question: "What sort of impact can large holiday resorts have on the environment?",
    levels: {
      low: {
        en: "Large holiday resorts can **harm nature** in several ways. Building big hotels often means **cutting down trees** and **destroying animal habitats**. Also, resorts use **a lot of water and electricity** and produce **plastic waste** that pollutes beaches and rivers.",
        uz: "Yirik dam olish maskanlari tabiatga bir necha jihatdan zarar yetkazishi mumkin. Katta mehmonxonalar qurish ko‘pincha daraxtlarni kesish va hayvonlarning yashash joylarini yo‘q qilishni anglatadi. Shuningdek, kurortlar juda ko‘p suv va elektr energiyasidan foydalanadi hamda plyaj va daryolarni ifloslantiruvchi plastik chiqindilar chiqaradi.",
        analysis: "Ekologik zararlar to‘g‘ri sanab o‘tilgan (“cutting down trees”, “animal habitats”, “plastic waste”), lekin gap tuzilishi sodda (“Building…”, “Also, resorts use…”). Leksika umumiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Large resorts often have a **significant environmental footprint**. Constructing them can lead to **deforestation and habitat loss**, while operating them places **intense strain on local water and energy supplies**. **Furthermore**, poorly managed **sewage and single-use plastics** frequently pollute nearby **coastal or mountain ecosystems**.",
        uz: "Yirik kurortlar ko‘pincha sezilarli ekologik iz qoldiradi. Ularni qurish o‘rmonlarning kesilishiga va yashash muhitining yo‘qolishiga olib kelishi mumkin, ularni ishlatish esa mahalliy suv va energiya zaxiralariga kuchli bosim o‘tkazadi. Bundan tashqari, noto‘g‘ri boshqariladigan oqova suvlar va bir martalik plastiklar tez-tez yaqin atrofdagi qirg‘oq yoki tog‘ ekotizimlarini ifloslantiradi.",
        analysis: "5.5 dan farqi: (1) “environmental footprint”, “deforestation and habitat loss”, “intense strain”, “ecosystems” kabi aniq akademik leksika; (2) qurilish va ekspluatatsiya bosqichlari mantiqiy ajratilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Mega-resorts can inflict **severe, long-term ecological damage** if built without **strict sustainability standards**. Land clearing frequently triggers **soil erosion and biodiversity loss**, while **water-intensive amenities** like golf courses and pools can **deplete local aquifers**. On top of that, **unchecked waste runoff** and **carbon-heavy operations** often degrade the very **natural landscapes** that attracted tourists in the first place.",
        uz: "Agar qat’iy barqarorlik standartlarisiz qurilsa, mega-kurortlar jiddiy va uzoq muddatli ekologik zarar yetkazishi mumkin. Yerlarni tozalash tez-tez tuproq eroziyasi va bioxilma-xillikning yo‘qolishiga sabab bo‘ladi, golf maydonlari va basseynlar kabi ko‘p suv talab qiluvchi qulayliklar esa mahalliy yer osti suv zaxiralarini quritishi mumkin. Bundan tashqari, nazoratsiz chiqindi oqimlari va uglerod chiqindisi yuqori bo‘lgan faoliyat dastlab sayyohlarni jalb qilgan tabiiy landshaftlarning o‘zini yemiradi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “inflict severe, long-term ecological damage”, “soil erosion and biodiversity loss”, “deplete local aquifers” va “unchecked waste runoff” kabi yuqori darajadagi ekologik-akademik leksika. Yakuniy ironiya (“degrade the very natural landscapes…”) nutqni juda kuchli qiladi."
      }
    }
  },
  {
    id: "cam18-t4-p3-cooking-what-children-learn",
    part: "Part 3",
    topic: "Young people and cooking",
    question: "What kinds of things can children learn to cook?",
    levels: {
      low: {
        en: "Children can start by learning **simple and safe dishes**, such as **sandwiches, salads, and boiled eggs**. As they get older, they can try making **pasta, omelettes, or simple soups**. These foods do not require **dangerous knives** or complicated steps.",
        uz: "Bolalar sendvichlar, salatlar va qaynatilgan tuxum kabi oddiy hamda xavfsiz taomlarni o‘rganishdan boshlashlari mumkin. Ulg‘aygan sari pasta, omlet yoki oddiy sho‘rvalar tayyorlashga urinib ko‘rishlari mumkin. Bu taomlar xavfli pichoqlar yoki murakkab bosqichlarni talab qilmaydi.",
        analysis: "Yoshga mos taomlar aniq sanab o‘tilgan (“sandwiches”, “omelettes”, “safe dishes”), ammo gap tuzilishi sodda (“Children can start…”, “As they get older…”, “These foods…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Younger children can begin with **no-cook or low-risk recipes**, like **assembling sandwiches, tossing salads, or baking simple muffins**. Once they **develop basic kitchen confidence**, they can gradually move on to **stovetop staples** such as **scrambled eggs, stir-fries, and pasta dishes**.",
        uz: "Kichikroq bolalar olov ishlatilmaydigan yoki xavfi kam bo‘lgan retseptlardan — masalan, sendvich tayyorlash, salat aralashtirish yoki oddiy kekslar pishirishdan boshlashlari mumkin. Oshxonada boshlang‘ich ishonchni hosil qilganlaridan so‘ng, asta-sekin quymoq, qovurilgan sabzavotlar va pasta taomlari kabi plitada pishiriladigan asosiy ovqatlarga o‘tishlari mumkin.",
        analysis: "5.5 dan farqi: (1) “no-cook or low-risk recipes”, “assembling sandwiches”, “kitchen confidence”, “stovetop staples” kabi aniq leksika; (2) yosh va ko‘nikma bosqichlari silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "It’s best to match recipes to their **developmental stage**. Early on, kids can master **cold prep tasks**—measuring ingredients, **whisking batter**, or putting together wraps—before progressing to **foundational stovetop dishes** like **omelettes, pasta sauces, and simple grain bowls** once they’ve learned **basic knife safety and heat control**.",
        uz: "Retseptlarni bolalarning rivojlanish bosqichiga moslashtirish eng ma’qul yo‘ldir. Dastlab bolalar sovuq tayyorgarlik ishlarini — masalliqlarni o‘lchash, xamir ko‘pirtirish yoki lavash o‘rashni o‘zlashtirishlari, pichoqdan xavfsiz foydalanish va olovni boshqarish asoslarini o‘rganganlaridan keyin esa omlet, pasta qaylalari va oddiy donli taomlar kabi plitada pishiriladigan asosiy ovqatlarga o‘tishlari mumkin.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “developmental stage”, “cold prep tasks”, “whisking batter”, “foundational stovetop dishes” va “knife safety and heat control” kabi aniq va tabiiy pazandalik leksikasi. Fikr bosqichma-bosqich va mantiqiy qurilgan."
      }
    }
  },
  {
    id: "cam18-t4-p3-cooking-important-for-children",
    part: "Part 3",
    topic: "Young people and cooking",
    question: "Do you think it is important for children to learn to cook?",
    levels: {
      low: {
        en: "Yes, I think it is **very important** because cooking is a **basic life skill**. When children grow up and **live alone** or go to university, they will not have to **eat fast food** every day. Cooking at home is also **healthier and cheaper**.",
        uz: "Ha, menimcha, bu juda muhim, chunki ovqat pishirish asosiy hayotiy ko‘nikmadir. Bolalar ulg‘ayib yolg‘iz yashaganlarida yoki universitetga borganlarida har kuni fastfud yeyishlariga to‘g‘ri kelmaydi. Uyda ovqat pishirish ham foydaliroq, ham arzonroq.",
        analysis: "Sabablar aniq va hayotiy (“basic life skill”, “eat fast food”, “healthier and cheaper”), ammo gap tuzilishi sodda (“Yes, I think… because…”, “When children…”, “Cooking at home is…”). Leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Definitely—cooking is an **essential life skill** that promotes **independence and healthier eating habits**. Children who understand how meals are made are far less likely to **rely on ultra-processed food** later in life, and they also learn **practical budgeting** by **preparing food from scratch**.",
        uz: "Albatta — ovqat pishirish mustaqillik va sog‘lomroq ovqatlanish odatlarini shakllantiradigan muhim hayotiy ko‘nikmadir. Taomlar qanday tayyorlanishini tushunadigan bolalar keyinchalik o‘ta qayta ishlangan mahsulotlarga tayanib qolish ehtimoli ancha kam bo‘ladi, shuningdek, ovqatni noldan tayyorlash orqali amaliy tejamkorlikni ham o‘rganadilar.",
        analysis: "5.5 dan farqi: (1) “essential life skill”, “rely on ultra-processed food”, “practical budgeting”, “preparing food from scratch” kabi kuchli leksika; (2) salomatlik va moliyaviy foyda birgalikda ochilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Without a doubt. Knowing how to cook is **foundational to self-sufficiency**. Beyond **saving money** when young people eventually **leave the nest**, early exposure to cooking builds **nutritional literacy**—helping them understand what goes into their food so they aren’t **at the mercy of takeout and convenience meals**.",
        uz: "Shubhasiz. Ovqat pishirishni bilish o‘zini o‘zi ta’minlashning poydevoridir. Yoshlar oxir-oqibat ota-ona uyidan mustaqil hayotga chiqqanlarida pul tejashdan tashqari, erta yoshdan pazandalik bilan tanishish ovqatlanish savodxonligini shakllantiradi — bu ularga taom tarkibida nimalar borligini tushunishga yordam beradi, natijada ular tayyor taomlar va yetkazib berish xizmatlariga qaram bo‘lib qolishmaydi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “foundational to self-sufficiency”, “leave the nest”, “nutritional literacy” va “at the mercy of takeout and convenience meals” kabi yuqori darajadagi idiomatik va tahliliy iboralar."
      }
    }
  },
  {
    id: "cam18-t4-p3-cooking-home-or-school",
    part: "Part 3",
    topic: "Young people and cooking",
    question: "Do you think young people should learn to cook at home or at school?",
    levels: {
      low: {
        en: "I think **both places are good**. At home, parents can teach **family recipes** and spend time together. However, some parents are **too busy**, so **school cooking classes** are also useful because every student gets a chance to **learn the basics**.",
        uz: "Menimcha, ikkala joy ham yaxshi. Uyda ota-onalar oilaviy retseptlarni o‘rgatishlari va birga vaqt o‘tkazishlari mumkin. Biroq ba’zi ota-onalar juda band bo‘lishadi, shuning uchun maktabdagi pazandalik darslari ham foydali, chunki har bir o‘quvchi asoslarni o‘rganish imkoniyatiga ega bo‘ladi.",
        analysis: "Ikkala muhitning o‘rni aniq ko‘rsatilgan (“both places are good”, “family recipes”, “too busy”), ammo gap tuzilishi sodda (“At home…”, “However… so…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Ideally, it should be **a combination of both**. Home is the best place to pass down **cultural dishes and everyday habits**, **whereas** schools can **level the playing field** by teaching **nutrition, food hygiene, and basic techniques** to students whose parents lack the time or skills.",
        uz: "Ideal holatda, bu ikkalasining uyg‘unligi bo‘lishi kerak. Uy milliy taomlar va kundalik odatlarni avloddan-avlodga o‘tkazish uchun eng yaxshi joy, maktablar esa ota-onalarining vaqti yoki ko‘nikmasi yetishmaydigan o‘quvchilarga to‘g‘ri ovqatlanish, oziq-ovqat gigiyenasi va asosiy usullarni o‘rgatish orqali hamma uchun teng imkoniyat yaratishi mumkin.",
        analysis: "5.5 dan farqi: (1) “combination of both”, “level the playing field”, “food hygiene” kabi tabiiy birikmalar; (2) “whereas” yordamida uy va maktabning o‘ziga xos vazifalari aniq ajratilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "The two settings really **complement each other**. Learning at home offers **warmth, cultural continuity, and hands-on repetition**, while **structured school classes** provide **equal access** and cover **essential theory**—like **balanced nutrition, kitchen safety, and portion control**—that busy households might otherwise overlook.",
        uz: "Bu ikki muhit aslida bir-birini to‘ldiradi. Uyda o‘rganish samimiylik, madaniy davomiylik va amaliy takrorlashni taqdim etsa, tizimli maktab darslari teng imkoniyat yaratadi hamda band oilalar e’tibordan chetda qoldirishi mumkin bo‘lgan muvozanatli ovqatlanish, oshxona xavfsizligi va porsiya nazorati kabi muhim nazariy asoslarni qamrab oladi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “complement each other”, “cultural continuity”, “structured school classes” va “portion control” kabi yuqori darajadagi birikmalar. Muvozanatli, tahliliy va ravon nutq."
      }
    }
  },
  {
    id: "cam18-t4-p3-chef-how-enjoyable",
    part: "Part 3",
    topic: "Working as a chef",
    question: "How enjoyable do you think it would be to work as a professional chef?",
    levels: {
      low: {
        en: "I think working as a chef can be **exciting** if you **love cooking** and creating new dishes. People feel happy when customers **enjoy their food**. However, it is also **very tiring** because chefs work **long hours**, stand all day, and work in a **hot, busy kitchen**.",
        uz: "Menimcha, agar ovqat pishirishni va yangi taomlar yaratishni yaxshi ko‘rsangiz, oshpaz bo‘lib ishlash qiziqarli bo‘lishi mumkin. Mijozlar taomlardan zavqlanganda odam o‘zini baxtli his qiladi. Biroq bu juda charchatuvchi ham, chunki oshpazlar uzoq soatlab ishlashadi, kun bo‘yi tik oyoqda turishadi va issiq, gavjum oshxonada mehnat qilishadi.",
        analysis: "Kasbning ham ijobiy, ham qiyin tomonlari aniq ko‘rsatilgan (“exciting”, “very tiring”, “long hours”), lekin gap tuzilishi sodda (“I think… if…”, “However, it is…”). Leksika oddiy — 5.0–5.5 darajasi."
      },
      mid: {
        en: "It would probably be **deeply rewarding** for someone who thrives on **creativity and fast-paced teamwork**, especially seeing guests enjoy a dish you designed. **At the same time**, the **grueling hours, intense heat, and constant pressure** during rush hours make it **physically and mentally exhausting**.",
        uz: "Ijodkorlik va tezkor jamoaviy ishdan zavq oladigan inson uchun, ayniqsa o‘zi yaratgan taomdan mehmonlar rohatlanayotganini ko‘rish chuqur mamnuniyat bag‘ishlasa kerak. Shu bilan birga, mashaqqatli ish soatlari, kuchli issiqlik va tig‘iz paytlardagi doimiy bosim bu kasbni jismoniy va ruhiy jihatdan holdan toydiruvchi qiladi.",
        analysis: "5.5 dan farqi: (1) “deeply rewarding”, “fast-paced teamwork”, “grueling hours”, “physically and mentally exhausting” kabi kuchli kollokatsiyalar; (2) “At the same time” orqali ikki qarama-qarshi jihat silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "For someone with a **genuine passion for gastronomy**, it could be **immensely fulfilling**—there’s a real **creative buzz** in **crafting menus** and getting **immediate gratification** from diners. **That said**, commercial kitchens are notoriously **high-pressure environments**; **unsociable hours**, **relentless physical strain**, and **razor-thin margins for error** mean the reality is far less glamorous than TV makes it look.",
        uz: "Gastronomiyaga chinakam ishtiyoqi bor inson uchun bu kasb nihoyatda mamnuniyat baxsh etishi mumkin — menyu yaratish va xo‘randalardan darhol ijobiy munosabat olishda o‘ziga xos ijodiy zavq bor. Shunday bo‘lsa-da, tijorat oshxonalari o‘zining o‘ta yuqori bosimli muhiti bilan tanilgan; noqulay ish soatlari, tinimsiz jismoniy zo‘riqish va xatoga deyarli o‘rin yo‘qligi real hayot televideniyeda ko‘rsatilganidan ancha kamroq jozibador ekanini anglatadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “genuine passion for gastronomy”, “immensely fulfilling”, “creative buzz”, “unsociable hours” va “razor-thin margins for error” kabi yuqori darajadagi idiomatik va professional iboralar."
      }
    }
  },
  {
    id: "cam18-t4-p3-chef-skills-needed",
    part: "Part 3",
    topic: "Working as a chef",
    question: "What skills does a person need to be a great chef?",
    levels: {
      low: {
        en: "First, a great chef needs **strong cooking skills** and knowledge of **flavors and ingredients**. Second, they must be **fast and organized** so orders are ready on time. Finally, **good communication** is important to **lead the kitchen team**.",
        uz: "Birinchidan, zo‘r oshpazga kuchli pazandalik mahorati hamda ta’mlar va masalliqlar bo‘yicha bilim kerak. Ikkinchidan, buyurtmalar o‘z vaqtida tayyor bo‘lishi uchun ular tez va tartibli bo‘lishlari shart. Nihoyat, oshxona jamoasini boshqarish uchun yaxshi muloqot muhim.",
        analysis: "Uchta asosiy ko‘nikma mantiqiy tartibda sanab o‘tilgan (“First…”, “Second…”, “Finally…”), ammo gaplar sodda va umumiy (“strong cooking skills”, “fast and organized”) — 5.0–5.5 darajasi."
      },
      mid: {
        en: "Beyond **technical mastery** and a **refined palate** for balancing flavors, a great chef needs **exceptional time management** to handle dozens of orders simultaneously. **Equally important** are **leadership and calmness under pressure**, **since** a busy kitchen relies on **smooth teamwork**.",
        uz: "Texnik mahorat va ta’mlarni muvozanatlash uchun nozik diddan tashqari, zo‘r oshpazga bir vaqtning o‘zida o‘nlab buyurtmalarni bajarish uchun ajoyib vaqtni boshqarish qobiliyati kerak. Xuddi shuningdek, yetakchilik va bosim ostida xotirjamlikni saqlash ham muhim, chunki gavjum oshxona uyg‘un jamoaviy ishga tayanadi.",
        analysis: "5.5 dan farqi: (1) “technical mastery”, “refined palate”, “exceptional time management”, “calmness under pressure” kabi aniq leksika; (2) “Beyond…” va “Equally important” orqali g‘oyalar silliq bog‘langan — 7.0 darajasiga mos."
      },
      high: {
        en: "Technical precision and a **well-developed palate** are just the **baseline**. What truly separates an exceptional chef is **culinary creativity**, **ruthless organization**, and **composure under fire**. Running a kitchen brigade demands **decisive leadership** and **split-second coordination** so every dish leaves the pass **consistent in both flavor and presentation**.",
        uz: "Texnik aniqlik va yaxshi rivojlangan ta’m bilish qobiliyati shunchaki boshlang‘ich asosdir. Ajoyib oshpazni haqiqatan ajratib turadigan jihatlar — pazandalik ijodkorligi, qat’iy tartib-intizom va tig‘iz vaziyatda o‘zini yo‘qotmaslikdir. Oshxona jamoasini boshqarish qat’iy yetakchilik va soniyalar aniqligidagi muvofiqlashtirishni talab qiladi, shunda har bir taom tarqatish stoliga ham ta’mi, ham ko‘rinishi bir xil mukammallikda chiqadi.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “baseline”, “culinary creativity”, “ruthless organization”, “composure under fire” va “split-second coordination” kabi yuqori darajadagi professional iboralar."
      }
    }
  },
  {
    id: "cam18-t4-p3-chef-celebrity-influence",
    part: "Part 3",
    topic: "Working as a chef",
    question: "How much influence do celebrity/TV chefs have on what ordinary people cook?",
    levels: {
      low: {
        en: "I think TV and social media chefs have **a lot of influence** nowadays. Many people **watch cooking videos** on YouTube or Instagram and **try those recipes at home**. They also inspire people to **buy new ingredients** and **cook more often** instead of ordering food.",
        uz: "Menimcha, hozirgi kunda televideniye va ijtimoiy tarmoqlardagi oshpazlarning ta’siri juda katta. Ko‘p odamlar YouTube yoki Instagramda pazandalik videolarini ko‘rishadi va o‘sha retseptlarni uyda sinab ko‘rishadi. Ular odamlarni yangi masalliqlar sotib olishga va tayyor ovqat buyurtma qilish o‘rniga tez-tez pishirishga ham ilhomlantiradi.",
        analysis: "Hozirgi zamon misollari keltirilgan (“YouTube or Instagram”, “try those recipes”), ammo gap tuzilishi sodda (“I think…”, “Many people…”, “They also…”). Leksika kundalik — 5.0–5.5 darajasi."
      },
      mid: {
        en: "They have **considerable influence**, especially now that **short-form cooking videos** dominate social media. Celebrity chefs **demystify restaurant-style dishes**, encouraging ordinary people to **experiment with international flavors**—**although** everyday meals still mostly depend on **budget, time, and local ingredients**.",
        uz: "Ularning ta’siri sezilarli darajada katta, ayniqsa hozir qisqa formatdagi pazandalik videolari ijtimoiy tarmoqlarda ustunlik qilayotgan bir paytda. Mashhur oshpazlar restoran darajasidagi taomlarni oddiy va tushunarli qilib ko‘rsatib, oddiy odamlarni xalqaro ta’mlar bilan tajriba o‘tkazishga undaydi — garchi kundalik taomlar baribir asosan byudjet, vaqt va mahalliy masalliqlarga bog‘liq bo‘lsa-da.",
        analysis: "5.5 dan farqi: (1) “considerable influence”, “short-form cooking videos”, “demystify restaurant-style dishes”, “experiment with international flavors” kabi aniq birikmalar; (2) “although” bilan real hayotdagi cheklovlar ko‘rsatilgan — 7.0 darajasiga mos."
      },
      high: {
        en: "Quite a substantial amount, particularly in **sparking culinary curiosity** and **popularizing trending ingredients**. Between **cooking shows and viral social media clips**, celebrity chefs have made **home cooks far more adventurous**, **broadening everyday repertoires** beyond traditional staples—**though** on busy weeknights, **practicality and affordability** still dictate what actually ends up on the dinner table.",
        uz: "Ancha salmoqli darajada, ayniqsa pazandalikka qiziqish uyg‘otish va urfga kirayotgan masalliqlarni ommalashtirish borasida. Pazandalik shoulari va ijtimoiy tarmoqlardagi mashhur roliklar tufayli taniqli oshpazlar uy oshpazlarini ancha dadilroq qilib, kundalik menyuni an’anaviy taomlar doirasidan kengaytirdi — garchi tig‘iz ish kunlari kechqurunlarida dasturxonga aslida nima tortilishini baribir amaliylik va hamyonboplik belgilab bersa-da.",
        analysis: "8.0–9.0 darajasini beradigan jihatlar: “sparking culinary curiosity”, “viral social media clips”, “broadening everyday repertoires” va “practicality and affordability” kabi yuqori darajadagi birikmalar. Ta’sir doirasi va real chegarasi muvozanatli tahlil qilingan."
      }
    }
  },
  /*---------------------------------part-3-end-------------------------------------*/
];

/* ---------- 2. CHUNKS (topic = funksiya kategoriyasi) ---------- */
const speakingChunks = [
  // 1. STARTING
  {
    id: "c-start-think",
    topic: "Starting",
    title: "Javobni boshlash va o‘ylash uchun vaqt olish",
    levels: {
      low: {
        pattern: "Well, I think… / Let me think… / Actually, …",
        uz: "Xo‘sh, menimcha… / Bir o‘ylab ko‘ray… / Aslida, …",
        example: "Well, I think living in a quiet town is nicer because there is less traffic.",
        exampleUz: "Xo‘sh, menimcha, sokin shaharchada yashash yaxshiroq, chunki tirbandlik kamroq."
      },
      mid: {
        pattern: "That’s an interesting question. I’d say… / Let me see. I suppose… / Good question—I’d say…",
        uz: "Qiziq savol. Aytardimki… / Qani bir ko‘ray. Menimcha… / Yaxshi savol — aytardimki…",
        example: "That’s an interesting question. I’d say public transport is the biggest challenge here.",
        exampleUz: "Qiziq savol. Aytardimki, bu yerdagi eng katta qiyinchilik jamoat transporti."
      },
      high: {
        pattern: "Off the top of my head, I’d say… / Hmm, put it this way… / That’s a fair point—I’d say…",
        uz: "Birdan esimga kelgani — … / Hmm, shunday deylik… / O‘rinli savol — aytardimki…",
        example: "Off the top of my head, I’d say noise is the main drawback of city life.",
        exampleUz: "Birdan esimga kelgani — shahar hayotining asosiy kamchiligi shovqin."
      }
    }
  },
  {
    id: "c-start-direct",
    topic: "Starting",
    title: "Asosiy fikrni darhol va aniq aytish",
    levels: {
      low: {
        pattern: "I think… / For me, … / In my opinion, …",
        uz: "Menimcha… / Men uchun… / Mening fikrimcha…",
        example: "For me, learning a new language is very useful when you travel.",
        exampleUz: "Men uchun yangi til o‘rganish sayohat qilganingda juda foydali."
      },
      mid: {
        pattern: "I’d say… / To be honest, … / My view is that…",
        uz: "Aytardimki… / Rostini aytsam… / Mening qarashim shuki…",
        example: "To be honest, I find studying in the morning much easier than late at night.",
        exampleUz: "Rostini aytsam, ertalab o‘qish kechasi allamahalgacha o‘qishdan ko‘ra ancha osonroq."
      },
      high: {
        pattern: "To my mind, … / If you ask me, … / Honestly, my take is that…",
        uz: "Fikrimcha… / Mendan so‘rasangiz… / Rostini aytsam, mening yondashuvim shuki…",
        example: "To my mind, practical experience teaches you far more than theory alone.",
        exampleUz: "Fikrimcha, amaliy tajriba shunchaki nazariyaga qaraganda ancha ko‘proq narsa o‘rgatadi."
      }
    }
  },

  // 2. CONNECTING & EXPANDING
  {
    id: "c-add-idea",
    topic: "Connecting & Expanding",
    title: "Fikrga qo‘shimcha qilish",
    levels: {
      low: {
        pattern: "Also, … / And … / Too, …",
        uz: "Bundan tashqari, … / Va … / Hamda …",
        example: "I like working from home. Also, I save money on transport.",
        exampleUz: "Uydan ishlash menga yoqadi. Bundan tashqari, yo‘l haqidan pul tejayman."
      },
      mid: {
        pattern: "Not only that, but also… / In addition, … / Besides that, …",
        uz: "Faqat shu emas, balki … / Bundan tashqari, … / Bundan bo‘lak…",
        example: "Cycling is cheap. Not only that, but it’s also great for your health.",
        exampleUz: "Velosipedda yurish arzon. Faqat shu emas, u sog‘lig‘ingiz uchun ham juda foydali."
      },
      high: {
        pattern: "On top of that, … / Beyond that, … / What’s more, …",
        uz: "Buning ustiga, … / Bundan tashqari, … / Qolaversa, …",
        example: "Reading in English builds vocabulary. On top of that, it helps you think directly in the language.",
        exampleUz: "Ingliz tilida o‘qish so‘z boyligini oshiradi. Buning ustiga, o‘sha tilda to‘g‘ridan-to‘g‘ri fikrlashga yordam beradi."
      }
    }
  },
  {
    id: "c-expand-reason-example",
    topic: "Connecting & Expanding",
    title: "Sabab berish va misol bilan kengaytirish",
    levels: {
      low: {
        pattern: "Because… / For example, … / Like…",
        uz: "Chunki… / Masalan, … / Masalan, … kabi",
        example: "I enjoy cooking at home because it’s healthier. For example, I can use fresh vegetables.",
        exampleUz: "Uyda ovqat pishirish menga yoqadi, chunki u foydaliroq. Masalan, yangi sabzavotlardan foydalanishim mumkin."
      },
      mid: {
        pattern: "The main reason is that… / For instance, … / Since…",
        uz: "Asosiy sabab shuki… / Masalan, … / Chunki…",
        example: "The main reason is that public transport gets crowded at rush hour. For instance, buses can be delayed.",
        exampleUz: "Asosiy sabab shuki, tig‘iz paytlarda jamoat transporti gavjum bo‘ladi. Masalan, avtobuslar kechikishi mumkin."
      },
      high: {
        pattern: "Partly because… / A case in point is… / Which is why…",
        uz: "Qisman shuning uchun… / Bunga yaqqol misol — … / Shuning uchun ham…",
        example: "Many people prefer online shopping partly because of price comparison. A case in point is buying electronics.",
        exampleUz: "Ko‘pchilik onlayn xaridni qisman narxlarni solishtirish imkoniyati uchun afzal ko‘radi. Bunga yaqqol misol — elektronika sotib olish."
      }
    }
  },

  // 3. CONTRASTING & NUANCING
  {
    id: "c-contrast-turn",
    topic: "Contrasting & Nuancing",
    title: "Qarama-qarshilik va istisno bildirish",
    levels: {
      low: { pattern: "", uz: "", example: "", exampleUz: "" },
      mid: { pattern: "", uz: "", example: "", exampleUz: "" },
      high: { pattern: "", uz: "", example: "", exampleUz: "" }
    }
  },
  {
    id: "c-nuance-depend",
    topic: "Contrasting & Nuancing",
    title: "Vaziyatga qarab o‘zgarishini ko‘rsatish",
    levels: {
      low: { pattern: "", uz: "", example: "", exampleUz: "" },
      mid: { pattern: "", uz: "", example: "", exampleUz: "" },
      high: { pattern: "", uz: "", example: "", exampleUz: "" }
    }
  },

  // 4. SPECULATING & EVALUATING
  {
    id: "c-contrast-turn",
    topic: "Contrasting & Nuancing",
    title: "Qarama-qarshilik va istisno bildirish",
    levels: {
      low: {
        pattern: "But… / However, … / Although…",
        uz: "Lekin… / Biroq, … / Garchi…",
        example: "I like summer, but it can be very hot in the afternoon.",
        exampleUz: "Menga yoz yoqadi, lekin tushdan keyin juda issiq bo‘lishi mumkin."
      },
      mid: {
        pattern: "That said, … / Even so, … / While…",
        uz: "Shunday bo‘lsa-da, … / Shunga qaramay, … / Holbuki…",
        example: "Online shopping is convenient. That said, I still like trying clothes on first.",
        exampleUz: "Onlayn xarid qulay. Shunday bo‘lsa-da, kiyimlarni avval kiyib ko‘rishni baribir yoqtiraman."
      },
      high: {
        pattern: "Having said that, … / Be that as it may, … / Then again, …",
        uz: "Shunday deyish bilan birga, … / Qanday bo‘lmasin, … / Boshqa tomondan qaraganda, …",
        example: "Living alone gives you freedom. Having said that, it can feel a bit isolating at times.",
        exampleUz: "Yolg‘iz yashash erkinlik beradi. Shunday deyish bilan birga, ba’zida biroz yolg‘izlik hissi tug‘dirishi mumkin."
      }
    }
  },
  {
    id: "c-nuance-depend",
    topic: "Contrasting & Nuancing",
    title: "Vaziyatga qarab o‘zgarishini ko‘rsatish",
    levels: {
      low: {
        pattern: "Sometimes… / It depends on… / When…",
        uz: "Ba’zan… / Bu …ga bog‘liq / Qachonki…",
        example: "It depends on the weather. When it rains, I stay indoors.",
        exampleUz: "Bu ob-havoga bog‘liq. Yomg‘ir yog‘ganda uyda qolaman."
      },
      mid: {
        pattern: "It really depends on… / In most cases, … / Usually, unless…",
        uz: "Bu haqiqatan …ga bog‘liq / Ko‘p hollarda, … / Odatda, agarda … bo‘lmasa",
        example: "It really depends on the person. In most cases, short breaks help you focus better.",
        exampleUz: "Bu haqiqatan odamga bog‘liq. Ko‘p hollarda qisqa tanaffuslar yaxshiroq diqqat jamlashga yordam beradi."
      },
      high: {
        pattern: "That largely hinges on… / It varies from case to case… / By and large, …",
        uz: "Bu ko‘p jihatdan …ga borib taqaladi / Har bir holatda turlicha bo‘ladi… / Umuman olganda, …",
        example: "Whether people cook from scratch largely hinges on their schedule and energy levels.",
        exampleUz: "Odamlar ovqatni noldan tayyorlash-tayyorlamasligi ko‘p jihatdan ularning jadvali va kuch-quvvatiga bog‘liq."
      }
    }
  },

  // 5. CONCLUDING
  {
    id: "c-conclude",
    topic: "Concluding",
    title: "Javobni yakunlash va umumlashtirish",
    levels: {
      low: {
        pattern: "So, that’s why… / In short, … / Overall, …",
        uz: "Shuning uchun… / Qisqacha aytganda, … / Umuman olganda, …",
        example: "I can relax and talk with family there. So, that’s why I enjoy visiting them.",
        exampleUz: "U yerda dam olaman va oilam bilan suhbatlashaman. Shuning uchun ularnikiga borish menga yoqadi."
      },
      mid: {
        pattern: "All in all, … / Taking everything into account, … / On the whole, …",
        uz: "Umuman olganda, … / Hammasini inobatga olganda, … / Yaxlit olganda, …",
        example: "All in all, I think the benefits of learning to cook outweigh the extra time it takes.",
        exampleUz: "Umuman olganda, ovqat pishirishni o‘rganishning foydalari u oladigan qo‘shimcha vaqtdan ustun, deb o‘ylayman."
      },
      high: {
        pattern: "When all’s said and done, … / Taken together, … / Broadly speaking, …",
        uz: "Oxir-oqibat, … / Bir butun qilib olganda, … / Keng ma’noda aytganda, …",
        example: "When all’s said and done, a museum is memorable when it connects artifacts to real human stories.",
        exampleUz: "Oxir-oqibat, muzey eksponatlarni haqiqiy insoniy hikoyalar bilan bog‘laganda unutilmas bo‘ladi."
      }
    }
  },
  {
    id: "c-conclude-core",
    topic: "Concluding",
    title: "Eng muhim xulosaga urg‘u berib tugatish",
    levels: {
      low: {
        pattern: "The most important thing is… / Most of all, … / In the end, …",
        uz: "Eng muhim narsa shuki… / Hammadan ko‘ra, … / Oxirida…",
        example: "The most important thing is to practice speaking every day.",
        exampleUz: "Eng muhim narsa — har kuni gapirishni mashq qilish."
      },
      mid: {
        pattern: "What matters most is… / The key point for me is… / Ultimately, …",
        uz: "Eng muhimi shuki… / Men uchun asosiy jihat shuki… / Oxir-oqibat, …",
        example: "What matters most is building habits that you can stick with over the long term.",
        exampleUz: "Eng muhimi — uzoq muddat davomida amal qila oladigan odatlarni shakllantirish."
      },
      high: {
        pattern: "At the end of the day, it comes down to… / What it really boils down to is… / Above all, …",
        uz: "Oxir-oqibat, hammasi …ga borib taqaladi / Asl mohiyati shuki… / Eng avvalo, …",
        example: "At the end of the day, it comes down to finding a balance that fits your own lifestyle.",
        exampleUz: "Oxir-oqibat, hammasi o‘z turmush tarzingizga mos muvozanatni topishga borib taqaladi."
      }
    }
  },
];
/* ---------- 3. BASIC GRAMMAR RULES (topic = g‘oya) ---------- */
const speakingGrammar = [
  {
    id: "g-prefs-habits",
    topic: "Preferences & Habits",
    title: "Yoqtirish va odatlar",
    levels: {
      low: {
        formula: "I love / like / enjoy + V-ing / Noun",
        tense: "Present Simple — hozirgi yoqtirish va odat",
        example: "I love cooking for my family on weekends.",
        exampleUz: "Dam olish kunlari oilam uchun ovqat pishirishni yaxshi ko‘raman.",
        coach: "“love / like / enjoy” dan keyin V-ing yoki ot ishlating: “I love cook” ✗ → “I love cooking” ✓. Har gapda faqat “love” ni takrorlamasdan, “like” yoki “enjoy” bilan almashtiring."
      },
      mid: {
        formula: "I used to + V1, but now I + V1 / tend to + V1",
        tense: "Used to & Tend to — o‘tmishdagi odatdan hozirgiga o‘tish",
        example: "I used to play video games every evening, but now I tend to read before sleep.",
        exampleUz: "Har oqshom video o‘yinlar o‘ynardim, lekin hozir uxlashdan oldin kitob o‘qishga moyilman.",
        coach: "“used to” dan keyin har doim fe’lning asosiy shakli (V1) keladi: “I used to went” ✗. “but now…” bilan hozirgi odatni solishtirsangiz, javob ancha tabiiy chiqadi. “I’m used to + V-ing” (ko‘nikkanman) bilan adashtirmang."
      },
      high: {
        formula: "I’d love to / would enjoy + V1, if + S + V2",
        tense: "Second Conditional — real bo‘lmagan istak va faraz",
        example: "I’d really enjoy traveling abroad more often, if I had a bit more spare time.",
        exampleUz: "Agar bo‘sh vaqtim biroz ko‘proq bo‘lganida, chet elga tez-tez sayohat qilishdan juda xursand bo‘lardim.",
        coach: "“if” qismida “would” ishlatmang: “if I would have time” ✗ → “if I had time” ✓. Bu qolip hozirgi paytda amalga oshmayotgan istak uchun ishlatiladi; real imkoniyat bo‘lsa “If I have time, I’ll…” shaklidan foydalaning."
      }
    }
  },
  {
    id: "g-prefs-routines",
    topic: "Preferences & Habits",
    title: "Kundalik odat va moyillikni tabiiy aytish",
    levels: {
      low: {
        formula: "I usually + V1 / I am good at + V-ing",
        tense: "Present Simple — kundalik odat va qobiliyat",
        example: "I usually study in the morning because my mind is fresh.",
        exampleUz: "Men odatda ertalab o‘qiyman, chunki miyam tetik bo‘ladi.",
        coach: "O‘zi (he / she / it) bilan fe’lga “-s” qo‘shishni unutmang: “My brother usually wake up” ✗ → “My brother usually wakes up” ✓. “good at” dan keyin esa “V-ing” keladi."
      },
      mid: {
        formula: "I’m into / keen on + V-ing / Noun",
        tense: "Present Simple — qiziqish va yoqtirish",
        example: "I’m really into listening to podcasts while going for a walk.",
        exampleUz: "Piyoda sayr qilayotgan paytda podkast eshitishga juda qiziqaman.",
        coach: "“into” va “keen on” da “to / on” predlog bo‘lgani uchun ortidan ot yoki “V-ing” keladi: “I’m into play” ✗ → “I’m into playing” ✓. Og‘zaki nutqda “I’m really into…” juda tabiiy eshitiladi."
      },
      high: {
        formula: "I have a real soft spot for + Noun / V-ing",
        tense: "Idiomatic Preference — samimiy mehr yoki zaif nuqta",
        example: "I’ve always had a soft spot for quiet mornings with a cup of tea.",
        exampleUz: "Bir piyola choy bilan o‘tadigan sokin tonglarga har doim alohida mehrim baland bo‘lgan.",
        coach: "“have a soft spot for…” biroz iliq, shaxsiy va tabiiy ohang beradi — ayniqsa Part 1 va Part 2 da. Uni har javobda emas, chinakam yoqtiradigan narsangizni aytayotganda 1 marta qo‘llang."
      }
    }
  },
  {
    id: "g-past-exp",
    topic: "Past Experiences",
    title: "O‘tgan tajribalar va xotiralarni aytish",
    levels: {
      low: {
        formula: "S + V2 / I remember when I + V2",
        tense: "Past Simple — o‘tgan voqea va xotira",
        example: "I remember when I rode a bicycle without training wheels for the first time.",
        exampleUz: "Velosipedni yordamchi g‘ildiraklarsiz birinchi marta haydagan paytim esimda.",
        coach: "O‘tgan zamonni aytganda fe’lni V2 shakliga o‘tkazing: “I remember when I ride” ✗ → “I remember when I rode” ✓. Inkorda esa “didn’t + V1” ishlatiladi (“didn’t ride”, “didn’t go”)."
      },
      mid: {
        formula: "Back then, I used to + V1 / While + S + was/were + V-ing, S + V2",
        tense: "Used to & Past Continuous — o‘tmishdagi holat va fon harakat",
        example: "Back then, I used to spend hours outside while the weather was still warm.",
        exampleUz: "O‘sha paytlari ob-havo hali iliq bo‘lib turganida tashqarida soatlab vaqt o‘tkazardim.",
        coach: "“Back then” va “used to” o‘tmishdagi davomli holatni ko‘rsatadi; “was/were + V-ing” esa boshqa voqea sodir bo‘lgan paytdagi jarayonni bildiradi. “While I was walk” ✗ → “While I was walking” ✓."
      },
      high: {
        formula: "By the time + S + V2, S + had + V3 / If I had + V3, I would have + V3",
        tense: "Past Perfect & Third Conditional — o‘tmishdagi ketma-ketlik va tahlil",
        example: "By the time I arrived at the station, the train had already left.",
        exampleUz: "Stansiyaga yetib borganimda poyezd allaqachon jo‘nab ketgan edi.",
        coach: "O‘tmishdagi ikki voqeadan birinchi bo‘lib tugaganiga “had + V3” bering. Shuningdek, “If I had known earlier, I would have prepared differently” kabi afsus-tahlilni bir javobda faqat 1 marta ishlating."
      }
    }
  },
  {
    id: "g-past-changes",
    topic: "Past Experiences",
    title: "O‘tmishdagi o‘zgarish va bosqichlarni ko‘rsatish",
    levels: {
      low: {
        formula: "At first, … Then / Later, …",
        tense: "Past Simple — voqealar ketma-ketligi",
        example: "At first, speaking in front of people was hard, then I got used to it.",
        exampleUz: "Avvaliga odamlar oldida gapirish qiyin edi, keyin bunga ko‘nikib ketdim.",
        coach: "Voqea rivojini aytganda faqat “and then” ni qayta-qayta ishlatmang. “At first…” bilan boshlab, keyingi o‘zgarishni “Later…” yoki “After a while…” bilan davom ettiring."
      },
      mid: {
        formula: "Over time, I started to + V1 / Gradually, S + V2",
        tense: "Gradual Past Change — asta-sekin o‘zgarish",
        example: "Over time, I started to understand English movies without subtitles.",
        exampleUz: "Vaqt o‘tishi bilan inglizcha filmlarni taglavhasiz tushuna boshladim.",
        coach: "Asta-sekin kechgan o‘zgarishni ko‘rsatishda “Over time” yoki “Gradually” juda foydali (ayniqsa Part 2 da biror ko‘nikmani qanday o‘rganganingizni aytganda)."
      },
      high: {
        formula: "Looking back, … / It wasn’t until + time/clause + that + S + V2",
        tense: "Reflective Past — o‘tmishga nazar va anglash payti",
        example: "Looking back, it wasn’t until I practiced daily that my fluency really improved.",
        exampleUz: "Orqaga nazar tashlasam, har kuni mashq qila boshlaganimdagagina ravonligim chinakamiga yaxshilandi.",
        coach: "“It wasn’t until [vaqt/holat] that [natija]” konstruksiyasi Part 2 va Part 3 da anglash lahzasini kuchli ko‘rsatadi. “didn’t + V1” o‘rniga “wasn’t until” ni to‘g‘ri joylashtiring."
      }
    }
  },
  {
    id: "g-compare-degree",
    topic: "Comparing & Contrasting",
    title: "Daraja va miqdorni taqqoslash",
    levels: {
      low: {
        formula: "A is more / -er than B / A is not as ... as B",
        tense: "Comparative Forms — oddiy taqqoslash",
        example: "Trains are cheaper than flights, and they are not as fast as planes.",
        exampleUz: "Poyezdlar samolyot chiptalaridan arzonroq, lekin samolyotlar kabi tez emas.",
        coach: "Qisqa sifatlarga “-er” qo‘shing (“cheaper”, “older”), uzunlariga “more” (“more expensive”). “more cheaper” ✗ kabi ikki marta qiyosiy shakl ishlatmang; “as ... as” orasida esa oddiy sifat turadi (“as fast as” ✓)."
      },
      mid: {
        formula: "A is much / far + comparative than B / A isn’t nearly as ... as B",
        tense: "Intensified Comparison — farqni kuchaytirib ko‘rsatish",
        example: "Working from home is much more flexible than commuting every day.",
        exampleUz: "Uydan ishlash har kuni qatnashga qaraganda ancha moslashuvchan.",
        coach: "Farq katta ekanini ko‘rsatishda “very more” ✗ o‘rniga “much more” yoki “far more” ishlating. “isn’t nearly as ... as” esa oradagi katta tafovutni juda tabiiy ko‘rsatadi."
      },
      high: {
        formula: "A is considerably / marginally + comparative than B / A is on a par with B",
        tense: "Nuanced Comparison — aniq yoki teng darajadagi taqqoslash",
        example: "Online courses are considerably more cost-effective than private one-on-one tutoring.",
        exampleUz: "Onlayn kurslar yakka tartibdagi xususiy repetitorlikka qaraganda ancha tejamkorroq.",
        coach: "Part 3 da farq katta bo‘lsa “considerably”, kichik bo‘lsa “marginally”, ikki narsa deyarli teng bo‘lsa “on a par with” ishlating — bu baholashni aniq va tabiiy qiladi."
      }
    }
  },
  {
    id: "g-contrast-direct",
    topic: "Comparing & Contrasting",
    title: "Qarama-qarshi jihat va farqni ajratish",
    levels: {
      low: {
        formula: "A is ..., but B is ... / While A is ..., B is ...",
        tense: "Contrast Clauses — ikki tomonni yonma-yon qo‘yish",
        example: "While city life is lively, village life is much quieter.",
        exampleUz: "Shahar hayoti jo‘shqin bo‘lsa-da, qishloq hayoti ancha tinchroq.",
        coach: "“While” bilan boshlangan gapda ikkala qismni ham aniq va qisqa tuting. Bitta gap ichida 3–4 ta qarama-qarshilikni tiqishtirmang — nutq chalkashib ketadi."
      },
      mid: {
        formula: "Whereas A + verb, B + verb / Unlike A, B + verb",
        tense: "Direct Contrast — ikki guruh yoki usulni farqlash",
        example: "Whereas younger people prefer quick updates, older generations often value detailed news.",
        exampleUz: "Yoshlar tezkor yangiliklarni afzal ko‘rsa, katta avlod vakillari ko‘pincha batafsil yangiliklarni qadrlaydi.",
        coach: "“Whereas” ikki farqli guruhni (masalan, “younger people” va “older generations”) solishtirishda juda qulay. “Unlike” dan keyin esa to‘g‘ridan-to‘g‘ri ot yoki “V-ing” keladi (“Unlike books, short videos…”)."
      },
      high: {
        formula: "By contrast, … / In sharp contrast to A, B…",
        tense: "Contrasting Shift — keskin farqqa o‘tish",
        example: "In sharp contrast to big supermarkets, local markets offer a much more personal atmosphere.",
        exampleUz: "Yirik supermarketlardan keskin farqli o‘laroq, mahalliy bozorlar ancha samimiy muhit yaratadi.",
        coach: "Oldingi gapda aytilgan fikrga keskin farq ko‘rsatmoqchi bo‘lsangiz, “By contrast,” yoki “In sharp contrast to…” bilan yangi gap boshlang — Part 3 da mantiqiy bog‘lanishni kuchaytiradi."
      }
    }
  },
  {
    id: "g-hypo-second",
    topic: "Hypotheticals & Wishes",
    title: "Faraziy vaziyat va shartli natijani aytish",
    levels: {
      low: {
        formula: "If I had more time, I would + V1 / It would be nice if + S + V2",
        tense: "Second Conditional — hozirgi real bo‘lmagan faraz",
        example: "If I had more free time, I would read more books.",
        exampleUz: "Agar bo‘sh vaqtim ko‘proq bo‘lganida, ko‘proq kitob o‘qigan bo‘lardim.",
        coach: "Hozirgi vaqtdagi faraziy holatni aytayotganda “if” dan keyin V2 (“had”, “lived”, “knew”) ishlating: “If I have more time, I would read” ✗ → “If I had more time, I would read” ✓."
      },
      mid: {
        formula: "If I had more time, I’d + V1 / It would be great if + S + could + V1",
        tense: "Second Conditional — tabiiy qisqartma (‘d) va imkoniyat farazi",
        example: "It would be great if public libraries stayed open until late in the evening.",
        exampleUz: "Agar jamoat kutubxonalari kechqurun kechgacha ochiq tursa, juda zo‘r bo‘lardi.",
        coach: "Og‘zaki nutqda “I would” o‘rniga “I’d” ancha tabiiy eshitiladi. “if” qismida esa “would” qo‘ymang — “if I had…” yoki “if I could…” shaklida tuzing."
      },
      high: {
        formula: "Were I in their shoes, I’d + V1 / Suppose + S + V2, S + might/could + V1",
        tense: "Inverted / Speculative Conditional — kuchliroq faraziy tahlil",
        example: "Suppose cities invested more in bike lanes; commuting would become much cleaner.",
        exampleUz: "Faraz qilaylik, shaharlar veloyo‘laklarga ko‘proq sarmoya kiritsa; qatnash ancha ekologik toza bo‘lar edi.",
        coach: "Part 3 da “Suppose…” yoki “Were I…” kabi qoliplar fikrni chuqurroq tahlil qilishga yordam beradi. Ularni har gapda emas, muhim farazni ta’kidlash uchun 1 marta ishlating."
      }
    }
  },
  {
    id: "g-hypo-wishes",
    topic: "Hypotheticals & Wishes",
    title: "Istak, afsus va o‘zgarishni xohlash",
    levels: {
      low: {
        formula: "I wish I could + V1 / I would love to + V1",
        tense: "Wish + Could — hozir imkoni bo‘lmagan istak",
        example: "I wish I could speak several foreign languages fluently.",
        exampleUz: "Qaniydi bir nechta chet tilida ravon gapira olsam.",
        coach: "Hozir qila olmayotgan narsangiz haqida orzu qilganda “I wish I can” ✗ emas, “I wish I could” ✓ deb ayting."
      },
      mid: {
        formula: "I wish + S + V2 / I’d love it if + S + V2",
        tense: "Wish for Present Change — hozirgi holat o‘zgarishini xohlash",
        example: "I’d love it if there were more green parks in my neighborhood.",
        exampleUz: "Mahallamda yashil bog‘lar ko‘proq bo‘lsa, juda xursand bo‘lardim.",
        coach: "“I wish” dan keyin o‘tgan zamon shakli keladi, lekin ma’nosi hozirgi vaqtga qaratilgan bo‘ladi (“I wish I lived closer” — hozir yaqinroq yashashni xohlardim)."
      },
      high: {
        formula: "I wish I had + V3 / If only + S + had/would + V1",
        tense: "Past Wish & Strong Desire — o‘tmishdagi afsus yoki kuchli istak",
        example: "I wish I had started practicing public speaking earlier in school.",
        exampleUz: "Qaniydi ommaviy nutq mashqlarini maktabda ertaroq boshlaganimda.",
        coach: "“I wish I had + V3” o‘tmishdagi harakatga nisbatan afsusni bildiradi; “If only…” esa hissiy urg‘uni kuchaytiradi. Ikkalasini ham o‘rinli va me’yorida qo‘llang."
      }
    }
  },
  {
    id: "g-future-plans",
    topic: "Predictions & Future Plans",
    title: "Shaxsiy rejalar va niyatlarni aytish",
    levels: {
      low: {
        formula: "I am going to + V1 / I want to + V1",
        tense: "Going to & Want to — yaqin yoki aniq niyat",
        example: "I’m going to practice speaking English for twenty minutes every evening.",
        exampleUz: "Men har oqshom yigirma daqiqa ingliz tilida gapirishni mashq qilmoqchiman.",
        coach: "Oldindan o‘ylab qo‘yilgan reja uchun “be going to + V1” tabiiy chiqadi (“I’m going to practice”, “We’re going to visit”). “going to” dan keyin V1 shakli o‘zgarmaydi."
      },
      mid: {
        formula: "I’m planning to + V1 / I’m hoping to + V1",
        tense: "Planning / Hoping to — kelajakdagi reja va umid",
        example: "I’m planning to improve my listening skills before taking the exam.",
        exampleUz: "Imtihon topshirishdan oldin tinglab tushunish ko‘nikmalarimni yaxshilashni rejalashtiryapman.",
        coach: "“plan to” va “hope to” dan keyin “to + V1” keladi (“planning to improve”, “hoping to join”). “planning for + noun” bilan farqini sezib ishlating."
      },
      high: {
        formula: "I’m aiming to + V1 / In the near future, I intend to + V1",
        tense: "Target & Intention — maqsad qo‘yish va kelajak niyati",
        example: "In the near future, I’m aiming to build a stronger portfolio of projects.",
        exampleUz: "Yaqin kelajakda loyihalarim portfelini yanada kuchaytirishni maqsad qilganman.",
        coach: "“aiming to…” va “In the near future, …” Part 1 va Part 2 dagi kelajak rejalari savollariga aniq va ishonchli ohang beradi. Har gapda emas, asosiy maqsadni aytayotganda ishlating."
      }
    }
  },
  {
    id: "g-future-predictions",
    topic: "Predictions & Future Plans",
    title: "Kelajakdagi o‘zgarish va ehtimollikni taxmin qilish",
    levels: {
      low: {
        formula: "It will + V1 / Maybe + S + will + V1",
        tense: "Future Simple — umumiy kelajak taxmini",
        example: "Maybe more people will work from home in the future.",
        exampleUz: "Ehtimol, kelajakda ko‘proq odam uydan ishlaydi.",
        coach: "“will” dan keyin “to” ishlatmang: “will to work” ✗ → “will work” ✓. Taxminni biroz yumshatish uchun “maybe” yoki “probably” qo‘shish mumkin."
      },
      mid: {
        formula: "It’s likely to + V1 / S + is/are probably going to + V1",
        tense: "Likely to & Probable Future — ehtimoli yuqori taxmin",
        example: "Digital tools are likely to become even more common in everyday learning.",
        exampleUz: "Raqamli vositalar kundalik o‘rganishda yanada keng tarqalishi ehtimoli yuqori.",
        coach: "Part 3 da “I think it will…” ni takrorlayvermasdan, “It’s likely to + V1” yoki “be unlikely to + V1” dan foydalaning — tahlil ancha tabiiy va aniq eshitiladi."
      },
      high: {
        formula: "There’s a good chance that + S + will/might + V1 / It’s bound to + V1",
        tense: "Probability & Inevitability — ehtimol yoki muqarrar natija",
        example: "As technology advances, routine tasks are bound to become more automated.",
        exampleUz: "Texnologiya rivojlangani sayin kundalik bir xil vazifalar muqarrar ravishda ko‘proq avtomatlashtiriladi.",
        coach: "“be bound to + V1” biror natija deyarli muqarrar ekanini bildiradi, “There’s a good chance that…” esa real ehtimolni ko‘rsatadi. Ikkalasini ham kontekstga qarab o‘rinli qo‘llang."
      }
    }
  },
];
