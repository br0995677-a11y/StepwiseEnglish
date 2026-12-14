
/* O'zbekcha sarlavhalar (data.js dan keyin, app.js dan oldin) */
(() => {
  const t = {
    // =========================
    // A1 READING
    // =========================
    "a1-2": "Markning yangi uy hayvoni",
    "a1-3": "Gavayidan xat",
    "a1-4": "Omadsiz soch turmagi",
    "a1-5": "Pechenye yeyish musobaqasi",
    "a1-6": "O'rmondagi do'stlar",
    "a1-7": "Sotiladi",
    "a1-8": "Kitlar",
    "a1-9": "Tushlik menyusi",
    "a1-10": "Yenot va asalarilar",
    "a1-11": "Maktab sayohati rejasi",
    "a1-12": "Sehrli tuxumlar",
    "a1-13": "Ertaga piknik",
    "a1-14": "Jorj Vashington",
    "a1-15": "Maymunlar yangiliklarda",
    "a1-16": "Tayger Vuds",
    "a1-17": "Hayvonot bog'iga sayohat",
    "a1-18": "Zaya, do'stona kuchuk",
    "a1-19": "Maxsus buterbrod",
    "a1-20": "Oliviya",
    "a1-21": "Meri orzu qilgan kasb",

    // =========================
    // A2 READING
    // =========================
    "a2-1": "Telefonsiz bir kun",
    "a2-2": "Yangi o'quvchi",
    "a2-3": "Birinchi ish suhbati",
    "a2-4": "Tog'da dam olish kunlari",
    "a2-5": "Yo'qolgan shaharga sayohat",
    "a2-6": "Sayohatchining ilk safari",
    "a2-7": "Londonda adashib qolish",
    "a2-8": "Oroldagi sarguzasht",
    "a2-9": "Yo'qolgan marjon",
    "a2-10": "G'alati xabar",
    "a2-11": "Eski uyning siri",
    "a2-12": "Maktab kubogini kim oldi?",
    "a2-13": "Asalarilar nima uchun muhim?",
    "a2-14": "Okean ostidagi hayot",
    "a2-15": "Samolyotlar qanday uchadi?",
    "a2-16": "Har qanday sharoitda yashay oladigan hayvonlar",
    "a2-17": "Orzulari sari intilgan qiz",
    "a2-18": "Amelia Earhart hayoti",
    "a2-19": "Yosh ixtirochining hikoyasi",
    "a2-20": "Kichik qishloqdan katta dunyoga",
    "a2-21": "Buyuk Xitoy devori tarixi",
    "a2-22": "Dunyo bo'ylab festivallar",
    "a2-23": "Shokolad qanday mashhur bo'ldi?",
    "a2-24": "Sehrli kutubxona",
    "a2-25": "Kutilmagan mehmon",
    "a2-26": "Kelajakdan kelgan xat",
    "a2-27": "Uyga qaytgan so'nggi poyezd",
    "a2-28": "Nima uchun tillarni o'rganish muhim?",
    "a2-29": "O'quvchilar maktab formasi kiyishi kerakmi?",
    "a2-30": "Shaharlarimizning kelajagi",

    // =========================
    // B1 READING
    // =========================
    "b1-1": "Kichik odatlarning kuchi",
    "b1-2": "Muvaffaqiyatsizlikdan saboq olish",
    "b1-3": "Sayohat insonlarni qanday o'zgartiradi?",
    "b1-4": "Qaror qabul qilish san'ati",
    "b1-5": "Birinchi taassurot nima uchun muhim?",
    "b1-6": "O'z yo'lingni topish",
    "b1-7": "Ko'ngillilikning qadri",

    "b1-8": "Ijtimoiy tarmoqlar muloqotni qanday o'zgartiradi?",
    "b1-9": "Robotlar inson ishchilarining o'rnini bosa oladimi?",
    "b1-10": "Onlayn ta'limning rivojlanishi",
    "b1-11": "Raqamli dunyoda yashash",
    "b1-12": "Sun'iy intellektning foydalari va xavflari",
    "b1-13": "Texnologiya nogironligi bo'lgan insonlarga qanday yordam beradi?",
    "b1-14": "Biz boshqa sayyoralarda yashay olamizmi?",

    "b1-15": "Inson miyasining yashirin dunyosi",
    "b1-16": "Uyqu nima uchun o'rganish uchun muhim?",
    "b1-17": "Plastik ifloslanish muammosi",
    "b1-18": "Iqlim o'zgarishi hayotimizga qanday ta'sir qiladi?",
    "b1-19": "Baxt ortidagi ilm-fan",
    "b1-20": "Koinotdagi hayratlanarli kashfiyotlar",
    "b1-21": "Yo'qolib ketish xavfi ostidagi hayvonlarni himoya qila olamizmi?",

    "b1-22": "Nima uchun ayrim insonlar tezroq o'rganadi?",
    "b1-23": "Ta'limdagi teng imkoniyatlarning ahamiyati",
    "b1-24": "Turli madaniyatlarda ulg'ayish",
    "b1-25": "Maktab darslari kechroq boshlanishi kerakmi?",
    "b1-26": "Muvaffaqiyatli jamoa hikoyasi",
    "b1-27": "Tillar insonlarni qanday birlashtiradi?",
    "b1-28": "Shaharlar qanday qilib yashash uchun qulayroq bo'lishi mumkin?",

    "b1-29": "To'g'ri kasbni tanlash",
    "b1-30": "Kichik bizneslar qanday boshlanadi?",
    "b1-31": "Pul tejash nima uchun muhim?",
    "b1-32": "Mehnat dunyosining o'zgarishi",
    "b1-33": "Bitta inson o'zgarish yarata oladimi?",
    "b1-34": "Qayta tiklanuvchi energiyaning kelajagi",
    "b1-35": "2050-yilda dunyo qanday ko'rinishda bo'ladi?",

    // =========================
    // B2 READING
    // =========================
    "b2-1": "Kelajak shaharlari"
  };

  READINGS.forEach((r) => {
    r.uzTitle ||= t[r.id] || "";
  });
})();
