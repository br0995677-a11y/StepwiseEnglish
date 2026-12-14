/* =========================================================
   StepwiseEnglish — Reading ma'lumotlari
   Yangi reading qo'shish uchun READINGS massiviga obyekt qo'shing.

   text        : abzaclar massivi. Highlight so'z: [[word]]
   translation : to'liq o'zbekcha tarjima (abzaclar massivi)
   vocab       : [inglizcha, o'zbekcha] — pastda ko'rsatiladi
   mcq         : 2 ta test (answer — to'g'ri variant indeksi, 0 dan)
   notes       : 2 ta note completion. Bo'sh joy: {{javob}}
                 Bir nechta to'g'ri javob: {{big|large}}
   ========================================================= */

const READING_LEVELS = [
  { id: "A1", name: "A1", hint: "Boshlang'ich" },
  { id: "A2", name: "A2", hint: "Elementary" },
  { id: "B1", name: "B1", hint: "O'rta" },
  { id: "B2", name: "B2", hint: "O'rta-yuqori" }
];

const READINGS = [
  {
    id: "a1-2", level: "A1", title: "Mark's New Pet",
    text: [
      "I have a new [[pet]]. He is a [[snake]]. His name is Sam.",
      "Snakes are my favorite animals. I like them because they are [[soft]] and [[cool]]. I love to [[pick up]] Sam and hold him.",
      "My friends don't like Sam. They [[run away]] from him. I think he feels [[lonely]]. Dad will buy another snake tomorrow. Then, Sam won't feel lonely!"
    ],
    translation: [
      "Mening yangi uy hayvonim bor. U ilon. Uning ismi Sem.",
      "Ilonlar mening sevimli hayvonlarim. Ular yumshoq va salqin bo'lgani uchun menga yoqadi. Men Semni qo'limga olib, ko'tarib yurishni yaxshi ko'raman.",
      "Do'stlarim Semni yoqtirmaydi. Ular undan qochib ketishadi. Menimcha, u o'zini yolg'iz his qiladi. Dadam ertaga yana bitta ilon sotib oladi. Shunda Sem o'zini yolg'iz his qilmaydi!"
    ],
    vocab: [
      ["pet", "uy hayvoni"],
      ["snake", "ilon"],
      ["soft", "yumshoq"],
      ["cool", "salqin; ajoyib"],
      ["pick up", "qo'lga olmoq, ko'tarmoq"],
      ["run away", "qochib ketmoq"],
      ["lonely", "yolg'iz, kimsasiz"]
    ],
    mcq: [
      { q: "What kind of pet does Mark have?", options: ["A dog", "A snake", "A bird"], answer: 1 },
      { q: "Why do Mark's friends run away from Sam?", options: ["Because they don't like Sam", "Because Sam is big", "Because they are in a hurry"], answer: 0 },
      { q: "What will Dad buy tomorrow?", options: ["A toy", "Food for Sam", "Another snake"], answer: 2 }
    ],
    notes: {
      title: "Sam and Mark",
      items: [
        "Sam's new pet is a {{snake}}.",
        "Mark thinks Sam feels {{lonely}} when his friends run away."
      ]
    }
  },
  {
    id: "a1-3", level: "A1", title: "A Letter from Hawaii",
    text: [
      "Dear Mary,",
      "Hawaii is great! The weather is very nice. There are many flowers, [[butterflies]], and birds. I can swim in the [[ocean]]. I can make [[sand castles]]. Some days, I [[prefer]] to lie on the [[beach]]. Today, I went for a ride on a [[boat]].",
      "But my favorite thing to do is eat [[coconuts]]. I eat three every day.",
      "See you in two days! Your friend, Lara"
    ],
    translation: [
      "Azizim Meri,",
      "Gavayi ajoyib! Ob-havo juda yaxshi. Bu yerda gullar, kapalaklar va qushlar ko'p. Men okeanda suza olaman. Qumdan qal'alar yasay olaman. Ba'zi kunlari sohilda yotishni afzal ko'raman. Bugun qayiqda sayr qildim.",
      "Lekin mening eng sevimli mashg'ulotim — kokos yeyish. Men har kuni uchta yeyman.",
      "Ikki kundan keyin ko'rishguncha! Do'sting, Lara"
    ],
    vocab: [
      ["butterflies", "kapalaklar"],
      ["ocean", "okean"],
      ["sand castles", "qumdan yasalgan qal'alar"],
      ["prefer", "afzal ko'rmoq"],
      ["beach", "sohil, plyaj"],
      ["boat", "qayiq"],
      ["coconuts", "kokoslar"]
    ],
    mcq: [
      { q: "Where is Lara right now?", options: ["At school", "In Hawaii", "On a mountain"], answer: 1 },
      { q: "What did Lara do today?", options: ["She went for a ride on a boat", "She made a sand castle", "She swam in a pool"], answer: 0 },
      { q: "What is Lara's favorite thing to do?", options: ["Swim in the ocean", "Lie on the beach", "Eat coconuts"], answer: 2 }
    ],
    notes: {
      title: "Lara's Vacation",
      items: [
        "Lara can swim in the {{ocean}} and make {{sand castles}}.",
        "She eats {{three|3}} coconuts every day."
      ]
    }
  },
  {
    id: "a1-4", level: "A1", title: "A Bad Haircut",
    text: [
      "Yesterday, I looked [[pretty]]. I was happy. I had long [[blonde]] hair. But today, I got my hair cut. Now, I don't like my hair at all. It is too [[short]].",
      "I look like a boy. I feel sad, and my brother [[laughs]] at me. What a [[terrible]] [[hairdresser]]!",
      "My mom says I still look pretty. I love my Mom!"
    ],
    translation: [
      "Kecha men chiroyli ko'rinardim. Baxtli edim. Uzun sarg'ish (malla) sochlarim bor edi. Lekin bugun sochimni kestirdim. Endi sochim menga umuman yoqmayapti. U juda kalta.",
      "O'g'il bolaga o'xshab qoldim. Xafaman, akam/ukam esa ustimdan kulyapti. Naqadar yomon sartarosh!",
      "Oyim esa baribir chiroyli ko'rinayotganimni aytadi. Oyimni yaxshi ko'raman!"
    ],
    vocab: [
      ["pretty", "chiroyli, yoqimtoy"],
      ["blonde", "sarg'ish, malla"],
      ["short", "kalta, qisqa"],
      ["laughs", "kuladi"],
      ["terrible", "juda yomon, dahshatli"],
      ["hairdresser", "sartarosh"]
    ],
    mcq: [
      { q: "How was the writer's hair yesterday?", options: ["Short and black", "Long and blonde", "Short and brown"], answer: 1 },
      { q: "How does the writer feel today?", options: ["Happy", "Excited", "Sad"], answer: 2 },
      { q: "Who laughs at the writer?", options: ["Her brother", "Her mom", "The hairdresser"], answer: 0 }
    ],
    notes: {
      title: "After the Haircut",
      items: [
        "The writer thinks her new hair is too {{short}}.",
        "Her {{mom}} says she still looks pretty."
      ]
    }
  },
  {
    id: "a1-5", level: "A1", title: "The Cookie-Eating Contest",
    text: [
      "There was a [[cookie-eating]] [[contest]] in the [[park]] on Saturday. Five students were in the contest. There were both girls and boys in the contest. They ate cookies for one minute.",
      "The [[winner]] got $25. Look at the [[graph]]. See how many cookies each student ate. Who ate the [[most]] cookies? Who ate the [[fewest]] cookies? Who ate more than others?"
    ],
    translation: [
      "Shanba kuni bog'da pechenye yeyish musobaqasi bo'lib o'tdi. Musobaqada besh nafar o'quvchi qatnashdi. Musobaqada qizlar ham, o'g'il bolalar ham bor edi. Ular bir daqiqa davomida pechenye yeyishdi.",
      "G'olib $25 oldi. Grafikga qarang. Har bir o'quvchi nechta pechenye yeganini ko'ring. Kim eng ko'p pechenye yedi? Kim eng kam pechenye yedi? Kim boshqalardan ko'proq yedi?"
    ],
    vocab: [
      ["cookie-eating", "pechenye yeyish"],
      ["contest", "musobaqa, bellashuv"],
      ["park", "bog'"],
      ["winner", "g'olib"],
      ["graph", "grafik, diagramma"],
      ["most", "eng ko'p"],
      ["fewest", "eng kam"]
    ],
    mcq: [
      { q: "When was the cookie-eating contest?", options: ["On Friday", "On Saturday", "On Sunday"], answer: 1 },
      { q: "How many students were in the contest?", options: ["Three", "Four", "Five"], answer: 2 },
      { q: "How much did the winner get?", options: ["$25", "$15", "$50"], answer: 0 }
    ],
    notes: {
      title: "Contest Details",
      items: [
        "The contest was in the {{park}} and lasted for {{one|1}} minute.",
        "Both {{girls}} and {{boys}} took part in the contest."
      ]
    }
  },
  {
    id: "a1-6", level: "A1", title: "Forest Friends",
    text: [
      "A [[deer]], a [[squirrel]], and a [[rabbit]] play in the [[forest]]. They see a [[bear]]. The bear is sad. He has no friends to play with.",
      "He asks the animals, \"Can you come back? Come play with me!\" The friends play with the bear. They now have a new friend!"
    ],
    translation: [
      "O'rmonda kiyik, olmaxon va quyon o'ynaydi. Ular ayiqni ko'rishadi. Ayiq xafa. Uning o'ynaydigan do'stlari yo'q.",
      "U hayvonlardan so'raydi: \"Qaytib kela olasizlarmi? Men bilan o'ynagani keling!\" Do'stlar ayiq bilan o'ynashadi. Endi ularning yangi do'sti bor!"
    ],
    vocab: [
      ["deer", "kiyik"],
      ["squirrel", "olmaxon"],
      ["rabbit", "quyon"],
      ["forest", "o'rmon"],
      ["bear", "ayiq"]
    ],
    mcq: [
      { q: "Which animals play in the forest first?", options: ["A deer, a squirrel, and a rabbit", "A bear, a fox, and a wolf", "A dog, a cat, and a bird"], answer: 0 },
      { q: "Why is the bear sad?", options: ["He is hungry", "He has no friends to play with", "He is sleepy"], answer: 1 },
      { q: "What happens at the end?", options: ["The bear goes home", "The animals run away", "The friends play with the bear"], answer: 2 }
    ],
    notes: {
      title: "New Friend",
      items: [
        "The animals play in the {{forest}}.",
        "The {{bear}} wants to play with the other animals."
      ]
    }
  },
  {
    id: "a1-7", level: "A1", title: "For Sale",
    text: [
      "Five [[puppies]] for [[sale]]. Very cute and [[friendly]]. Three white, two brown. Six weeks old. Love to run and play. $10 each. Call Lisa at 222-1345.",
      "Green [[parrot]]. Very pretty. Can sing and talk. $40. Comes with a [[cage]] and food. Call 222-5431. No calls in the morning or on Sunday, please."
    ],
    translation: [
      "Beshta kuchukcha sotiladi. Juda yoqimtoy va do'stona. Uchtasi oq, ikkitasi jigarrang. Olti haftalik. Yugurish va o'ynashni yaxshi ko'rishadi. Har biri $10. Lizaga 222-1345 raqamiga qo'ng'iroq qiling.",
      "Yashil to'tiqush. Juda chiroyli. Qo'shiq aytadi va gapira oladi. $40. Qafasi va ozuqasi bilan birga beriladi. 222-5431 raqamiga qo'ng'iroq qiling. Iltimos, ertalab yoki yakshanba kuni qo'ng'iroq qilmang."
    ],
    vocab: [
      ["puppies", "kuchukchalar"],
      ["sale", "sotuv"],
      ["friendly", "do'stona, mehribon"],
      ["parrot", "to'tiqush"],
      ["cage", "qafas"]
    ],
    mcq: [
      { q: "How much does one puppy cost?", options: ["$5", "$10", "$40"], answer: 1 },
      { q: "What can the green parrot do?", options: ["Run and play", "Sing and talk", "Swim and fly"], answer: 1 },
      { q: "When should you NOT call about the parrot?", options: ["In the afternoon", "On Saturday", "In the morning or on Sunday"], answer: 2 }
    ],
    notes: {
      title: "Pets for Sale",
      items: [
        "There are {{five|5}} puppies for sale, and they are {{six|6}} weeks old.",
        "The parrot comes with a {{cage}} and food."
      ]
    }
  },
  {
    id: "a1-8", level: "A1", title: "Whales",
    text: [
      "[[Whales]] live in [[oceans]] all around the world. They can live to be 40 years old. They can [[grow]] up to be 100 feet long!",
      "They are very [[large]] and very hungry. They eat lots of food.",
      "Whales make [[loud]] sounds. The sounds are songs for other whales. Whales go very far to [[spend time]] with other whales."
    ],
    translation: [
      "Kitlar butun dunyo okeanlarida yashaydi. Ular 40 yoshgacha yashashi mumkin. Ularning uzunligi 100 futgacha (taxminan 30 metr) o'sishi mumkin!",
      "Ular juda katta va juda ochko'z (qorni och). Ular ko'p ovqat yeyishadi.",
      "Kitlar baland tovushlar chiqaradi. Bu tovushlar boshqa kitlar uchun qo'shiqlardir. Kitlar boshqa kitlar bilan vaqt o'tkazish uchun juda uzoq masofalarga borishadi."
    ],
    vocab: [
      ["Whales", "kitlar"],
      ["oceans", "okeanlar"],
      ["grow", "o'smoq"],
      ["large", "katta, ulkan"],
      ["loud", "baland (tovush)"],
      ["spend time", "vaqt o'tkazmoq"]
    ],
    mcq: [
      { q: "Where do whales live?", options: ["In rivers", "In oceans", "In lakes"], answer: 1 },
      { q: "How long can whales grow?", options: ["Up to 40 feet", "Up to 100 feet", "Up to 10 feet"], answer: 1 },
      { q: "Why do whales make loud sounds?", options: ["To scare fish", "They are songs for other whales", "Because they are hungry"], answer: 1 }
    ],
    notes: {
      title: "Facts About Whales",
      items: [
        "Whales can live to be {{forty|40}} years old.",
        "They make loud {{sounds}} to sing to other whales."
      ]
    }
  },
  {
    id: "a1-9", level: "A1", title: "A Lunch Menu",
    text: [
      "At the start of each week, the [[cooks]] at our school make a [[menu]]. It shows what the students will eat for lunch each day.",
      "Sometimes, the students use a [[fork]] and [[knife]] to eat their food. Sometimes, they pick up the food with their hands. They [[look forward to]] eating lunch each day!",
      "But there is no lunch on Wednesday. This Wednesday is a [[holiday]]."
    ],
    translation: [
      "Har hafta boshida maktabimizdagi oshpazlar menyu (taomnoma) tuzadilar. Unda o'quvchilar har kuni tushlikda nima yeyishi ko'rsatiladi.",
      "Ba'zan o'quvchilar ovqatlanish uchun sanchqi va pichoqdan foydalanadilar. Ba'zan esa ovqatni qo'llari bilan olib yeyishadi. Ular har kuni tushlik qilishni intiqlik bilan kutishadi!",
      "Lekin chorshanba kuni tushlik yo'q. Bu chorshanba — bayram (dam olish) kuni."
    ],
    vocab: [
      ["cooks", "oshpazlar"],
      ["menu", "menyu, taomnoma"],
      ["fork", "sanchqi (vilka)"],
      ["knife", "pichoq"],
      ["look forward to", "intiqlik bilan kutmoq"],
      ["holiday", "bayram, dam olish kuni"]
    ],
    mcq: [
      { q: "Who makes the lunch menu at school?", options: ["The teachers", "The cooks", "The students"], answer: 1 },
      { q: "How do students sometimes eat their food?", options: ["With a fork and knife", "Only with a spoon", "They don't eat at school"], answer: 0 },
      { q: "Why is there no lunch this Wednesday?", options: ["The cooks are sick", "There is no food", "It is a holiday"], answer: 2 }
    ],
    notes: {
      title: "School Lunch",
      items: [
        "The {{cooks}} make a new menu at the start of each week.",
        "Students will not have lunch on Wednesday because it is a {{holiday}}."
      ]
    }
  },
  {
    id: "a1-10", level: "A1", title: "The Raccoon and the Bees",
    text: [
      "The [[raccoon]] likes to play in a [[field]]. He likes to [[chase]] animals. They are his friends.",
      "One day, he [[climbs]] a tree. He finds [[honey]]! Yum! He finds [[bees]]! Oh no! He falls from the tree and falls in the field. He is [[covered]] in [[leaves]]!",
      "He runs away from the bees. His friends are too [[scared]] to help him."
    ],
    translation: [
      "Yenot dalada o'ynashni yaxshi ko'radi. U hayvonlarni quvlashni yoqtiradi. Ular uning do'stlari.",
      "Bir kuni u daraxtga chiqadi. U asal topib oladi! Mazali! U asalarilarni topib oladi! Voy, yo'q! U daraxtdan yiqilib, dalaga tushadi. U barglarga ko'milib qoladi!",
      "U asalarilardan qochib ketadi. Do'stlari esa unga yordam berishga juda qo'rqishadi."
    ],
    vocab: [
      ["raccoon", "yenot"],
      ["field", "dala, maydon"],
      ["chase", "quvlamoq"],
      ["climbs", "chiqadi, tirmashib chiqadi"],
      ["honey", "asal"],
      ["bees", "asalarilar"],
      ["covered", "qoplangan, ko'milgan"],
      ["leaves", "barglar"],
      ["scared", "qo'rqqan"]
    ],
    mcq: [
      { q: "Where does the raccoon like to play?", options: ["In a river", "In a field", "In a house"], answer: 1 },
      { q: "What does the raccoon find in the tree?", options: ["Apples and birds", "Nuts and squirrels", "Honey and bees"], answer: 2 },
      { q: "Why don't his friends help him?", options: ["They are too scared", "They are sleeping", "They don't see him"], answer: 0 }
    ],
    notes: {
      title: "The Raccoon's Trouble",
      items: [
        "The raccoon climbs a tree and finds {{honey}} and {{bees}}.",
        "When he falls in the field, he is covered in {{leaves}}."
      ]
    }
  },
  {
    id: "a1-11", level: "A1", title: "A School Trip Plan",
    text: [
      "Bayview School is taking a [[trip]] to the [[zoo]]. The teachers want the students to be [[safe]] and have fun. They made a [[plan]]. It shows what the students will do.",
      "First, everyone will [[meet]] at school at 9:00. Then, they will [[arrive]] at the zoo at 10:00. At the end, they will [[leave]] the zoo at 4:00."
    ],
    translation: [
      "Bayview maktabi hayvonot bog'iga sayohat uyushtirmoqda. O'qituvchilar o'quvchilarning xavfsiz bo'lishini va vaqtlarini chog' o'tkazishini istashadi. Ular reja tuzishdi. Unda o'quvchilar nima qilishlari ko'rsatilgan.",
      "Avval hamma soat 9:00 da maktabda yig'iladi. Keyin ular soat 10:00 da hayvonot bog'iga yetib borishadi. Oxirida esa soat 4:00 da hayvonot bog'idan ketishadi."
    ],
    vocab: [
      ["trip", "sayohat, safar"],
      ["zoo", "hayvonot bog'i"],
      ["safe", "xavfsiz"],
      ["plan", "reja"],
      ["meet", "uchrashmoq, yig'ilmoq"],
      ["arrive", "yetib kelmoq, yetib bormoq"],
      ["leave", "jo'nab ketmoq, tark etmoq"]
    ],
    mcq: [
      { q: "Where is Bayview School taking a trip?", options: ["To the park", "To the zoo", "To the museum"], answer: 1 },
      { q: "What time will everyone meet at school?", options: ["At 9:00", "At 10:00", "At 4:00"], answer: 0 },
      { q: "When will they leave the zoo?", options: ["At 10:00", "At 2:00", "At 4:00"], answer: 2 }
    ],
    notes: {
      title: "Trip Schedule",
      items: [
        "The students will arrive at the {{zoo}} at 10:00.",
        "They will {{leave}} the zoo at 4:00."
      ]
    }
  },
  {
    id: "a1-12", level: "A1", title: "The Magic Eggs",
    text: [
      "Tina lived in a forest with her [[mean]] sister. One day, Tina went to get water. She met a [[kind]] old lady. Tina helped the lady. The lady gave her some [[magic]] eggs.",
      "Tina [[carried]] them with her. Then, the eggs [[changed into]] gold and [[silver]]! Tina then moved to a beautiful [[palace]]. Her sister was not happy!"
    ],
    translation: [
      "Tina o'rmonda yovuz (bag'ritosh) opasi/singlisi bilan yashar edi. Bir kuni Tina suv olib kelishga bordi. U mehribon kampirni uchratdi. Tina kampirga yordam berdi. Kampir unga bir nechta sehrli tuxum berdi.",
      "Tina ularni o'zi bilan olib yurdi. Keyin tuxumlar oltin va kumushga aylandi! Shundan so'ng Tina chiroyli saroyga ko'chib o'tdi. Opasi/singlisi esa bundan xursand emas edi!"
    ],
    vocab: [
      ["mean", "yovuz, bag'ritosh, ziqna"],
      ["kind", "mehribon, rahmdil"],
      ["magic", "sehrli"],
      ["carried", "ko'tarib yurdi, olib yurdi"],
      ["changed into", "aylandi, o'zgardi"],
      ["silver", "kumush"],
      ["palace", "saroy"]
    ],
    mcq: [
      { q: "Who did Tina live with in the forest?", options: ["Her kind friend", "Her mean sister", "An old lady"], answer: 1 },
      { q: "What did the old lady give Tina?", options: ["Gold and silver", "A beautiful palace", "Some magic eggs"], answer: 2 },
      { q: "What happened to the magic eggs?", options: ["They changed into gold and silver", "They broke", "They turned into birds"], answer: 0 }
    ],
    notes: {
      title: "Tina's Good Luck",
      items: [
        "Tina helped a {{kind}} old lady and got some {{magic}} eggs.",
        "After the eggs changed into gold and silver, Tina moved to a beautiful {{palace}}."
      ]
    }
  },
  {
    id: "a1-13", level: "A1", title: "Picnic Tomorrow",
    text: [
      "Today, at the end of [[school]], the [[principal]] talked to the students about their school [[trip]] tomorrow.",
      "\"Good afternoon, students. Don't forget that tomorrow is the school [[picnic]] at the City Zoo. Please bring your own lunch and $5.00 for the zoo [[ticket]]. Be at school 8:45. The buses will leave at 9:00. Don't be late! See you tomorrow!\""
    ],
    translation: [
      "Bugun maktab tugashida direktor o'quvchilarga ertangi maktab sayohati haqida gapirdi.",
      "\"Xayrli kun, o'quvchilar. Ertaga Shahar hayvonot bog'ida maktab piknigi bo'lishini unutmang. Iltimos, o'zingiz bilan tushlik va hayvonot bog'i chiptasi uchun $5.00 olib keling. Maktabda 8:45 da bo'ling. Avtobuslar 9:00 da jo'naydi. Kechikmang! Ertaga ko'rishguncha!\""
    ],
    vocab: [
      ["school", "maktab"],
      ["principal", "direktor (maktab rahbari)"],
      ["trip", "sayohat, safar"],
      ["picnic", "piknik, tabiat qo'ynidagi sayr"],
      ["ticket", "chipta"]
    ],
    mcq: [
      { q: "Where is the school picnic tomorrow?", options: ["At the City Zoo", "In the park", "At the beach"], answer: 0 },
      { q: "How much money do students need for the zoo ticket?", options: ["$3.00", "$5.00", "$10.00"], answer: 1 },
      { q: "What time will the buses leave?", options: ["At 8:45", "At 9:30", "At 9:00"], answer: 2 }
    ],
    notes: {
      title: "Trip Reminders",
      items: [
        "Students need to bring their own {{lunch}} and $5.00 for the {{ticket}}.",
        "They must be at school by {{8:45}}, and buses leave at {{9:00}}."
      ]
    }
  },
  {
    id: "a1-14", level: "A1", title: "George Washington",
    text: [
      "George Washington was born in 1732. Washington was the first person to be [[President]] of the US. He was an important [[leader]].",
      "So, his picture is on the American one-dollar [[bill]]. It is also on a [[coin]]. This coin is called a [[quarter]]. George Washington also has many cities [[named after]] him. He is even on a [[mountain]]!"
    ],
    translation: [
      "Jorj Vashington 1732-yilda tug'ilgan. Vashington AQSHning birinchi Prezidenti bo'lgan. U muhim yo'lboshchi (lider) edi.",
      "Shuning uchun uning surati Amerika bir dollarlik kupyurasida bor. U tangada ham bor. Bu tanga kvoter (25 sentlik tanga) deb ataladi. Shuningdek, ko'plab shaharlarga Jorj Vashington nomi berilgan. U hatto tog'da ham tasvirlangan!"
    ],
    vocab: [
      ["President", "prezident"],
      ["leader", "yo'lboshchi, rahbar, lider"],
      ["bill", "kupyura, qog'oz pul"],
      ["coin", "tanga"],
      ["quarter", "kvoter (25 sentlik tanga; chorak)"],
      ["named after", "sharafiga nomlangan"],
      ["mountain", "tog'"]
    ],
    mcq: [
      { q: "When was George Washington born?", options: ["In 1732", "In 1832", "In 1776"], answer: 0 },
      { q: "Which coin has George Washington's picture on it?", options: ["A penny", "A dime", "A quarter"], answer: 2 },
      { q: "What is true about George Washington?", options: ["He was the second US President", "Many cities are named after him", "His picture is on the five-dollar bill"], answer: 1 }
    ],
    notes: {
      title: "America's First President",
      items: [
        "George Washington was the first {{President}} of the US.",
        "His picture is on the one-dollar {{bill}} and on a coin called a {{quarter}}."
      ]
    }
  },
  {
    id: "a1-15", level: "A1", title: "Monkeys in the News",
    text: [
      "Yesterday at the City Zoo, three small [[monkeys]] [[got out of]] their [[cage]]. There were many children at the zoo because there was a school [[picnic]]. The students were [[scared]], but no one got [[hurt]].",
      "Two [[zookeepers]] put some bananas in the cage. The monkeys went back inside the cage. The zookeepers [[shut]] the door and [[locked]] it. It was a very [[exciting]] day!"
    ],
    translation: [
      "Kecha Shahar hayvonot bog'ida uchta kichkina maymun qafasidan chiqib ketdi. Hayvonot bog'ida bolalar ko'p edi, chunki u yerda maktab piknigi bo'layotgan edi. O'quvchilar qo'rqib ketishdi, lekin hech kim jarohatlanmadi.",
      "Ikki nafar hayvonot bog'i xodimi qafas ichiga bir nechta banan qo'ydi. Maymunlar qafas ichiga qaytib kirishdi. Xodimlar eshikni yopib, qulflab qo'yishdi. Bu juda hayajonli kun bo'ldi!"
    ],
    vocab: [
      ["monkeys", "maymunlar"],
      ["got out of", "chiqib ketdi"],
      ["cage", "qafas"],
      ["picnic", "piknik, sayr"],
      ["scared", "qo'rqqan"],
      ["hurt", "jarohatlangan, zarar ko'rgan"],
      ["zookeepers", "hayvonot bog'i xodimlari"],
      ["shut", "yopmoq"],
      ["locked", "qulfladi"],
      ["exciting", "hayajonli, qiziqarli"]
    ],
    mcq: [
      { q: "How many monkeys got out of their cage?", options: ["Two", "Three", "Four"], answer: 1 },
      { q: "Why were there many children at the zoo?", options: ["Because there was a school picnic", "Because it was a holiday", "Because monkeys were free"], answer: 0 },
      { q: "How did the zookeepers get the monkeys back inside?", options: ["They chased them", "They called the police", "They put some bananas in the cage"], answer: 2 }
    ],
    notes: {
      title: "Zoo Escape",
      items: [
        "Three small monkeys got out of their {{cage}}, and the students were {{scared}}.",
        "Two {{zookeepers}} used {{bananas}} to get the monkeys back inside."
      ]
    }
  },
  {
    id: "a1-16", level: "A1", title: "Tiger Woods",
    text: [
      "Eldrick \"Tiger\" Woods is a [[world-famous]] [[golfer]]. He has won more than 60 [[tournaments]].",
      "Every year, there are four [[major]] [[championships]] in golf. The most famous one is called the Masters Tournament. Woods is the youngest Masters Tournament [[champion]]. He was only 21 years old when he won. [[On top of that]], Woods is also the first golfer to win all four championships in the same year."
    ],
    translation: [
      "Eldrik \"Tayger\" Vuds — dunyoga mashhur golfchi. U 60 dan ortiq turnirlarda g'olib chiqqan.",
      "Har yili golf bo'yicha to'rtta yirik chempionat o'tkaziladi. Ulardan eng mashhuri Masters Turniri deb ataladi. Vuds — Masters Turnirining eng yosh chempioni. U g'olib bo'lganida bor-yo'g'i 21 yoshda edi. Bundan tashqari, Vuds bir yilning o'zida barcha to'rtta chempionatda g'alaba qozongan birinchi golfchi hamdir."
    ],
    vocab: [
      ["world-famous", "dunyoga mashhur"],
      ["golfer", "golfchi"],
      ["tournaments", "turnirlar, musobaqalar"],
      ["major", "yirik, asosiy, muhim"],
      ["championships", "chempionatlar"],
      ["champion", "chempion, g'olib"],
      ["On top of that", "bundan tashqari, ustiga-ustak"]
    ],
    mcq: [
      { q: "What sport does Tiger Woods play?", options: ["Tennis", "Golf", "Baseball"], answer: 1 },
      { q: "How old was Tiger Woods when he won the Masters Tournament?", options: ["21 years old", "25 years old", "60 years old"], answer: 0 },
      { q: "What is special about Tiger Woods?", options: ["He won 4 tournaments in total", "He is the first golfer to win all four major championships in the same year", "He started the Masters Tournament"], answer: 1 }
    ],
    notes: {
      title: "Golf Champion",
      items: [
        "Tiger Woods has won more than {{60|sixty}} tournaments.",
        "He won the Masters Tournament when he was {{21}} years old."
      ]
    }
  },
  {
    id: "a1-17", level: "A1", title: "Going to the Zoo",
    text: [
      "The students of Bayview School went to the [[zoo]]. They saw a lot of animals. When they [[returned]] to school, the teacher asked them which animal was their [[favorite]].",
      "Each student gave an answer. Many students liked the same animal. Some animals were very [[popular]]. Other animals were not. Here is a [[chart]] the students made at school. It shows the animals the students liked the [[most]]."
    ],
    translation: [
      "Bayview maktabi o'quvchilari hayvonot bog'iga borishdi. Ular ko'plab hayvonlarni ko'rishdi. Maktabga qaytishganida, o'qituvchi ulardan qaysi hayvon eng sevimli bo'lganini so'radi.",
      "Har bir o'quvchi javob berdi. Ko'p o'quvchilarga bir xil hayvon yoqdi. Ba'zi hayvonlar juda mashhur bo'ldi. Boshqa hayvonlar esa unchalik emas. Mana, o'quvchilar maktabda tuzgan jadval (diagramma). Unda o'quvchilarga eng ko'p yoqqan hayvonlar ko'rsatilgan."
    ],
    vocab: [
      ["zoo", "hayvonot bog'i"],
      ["returned", "qaytib keldi"],
      ["favorite", "sevimli"],
      ["popular", "mashhur, ko'pchilikka yoqadigan"],
      ["chart", "jadval, diagramma"],
      ["most", "eng ko'p"]
    ],
    mcq: [
      { q: "Where did the students of Bayview School go?", options: ["To the park", "To the zoo", "To the farm"], answer: 1 },
      { q: "What did the teacher ask when they returned to school?", options: ["Which animal was the biggest", "How many animals they saw", "Which animal was their favorite"], answer: 2 },
      { q: "What does the chart show?", options: ["The animals the students liked the most", "The food the animals eat", "The time the zoo opens"], answer: 0 }
    ],
    notes: {
      title: "Favorite Zoo Animals",
      items: [
        "When the students {{returned}} to school, they talked about their {{favorite}} animals.",
        "They made a {{chart}} showing the animals they liked the {{most}}."
      ]
    }
  },
  {
    id: "a1-18", level: "A1", title: "Zaya, the Friendly Dog",
    text: [
      "Zaya is a little, brown dog. She is [[smart]], [[friendly]], and she loves everybody. When she meets people, she [[wags]] her [[tail]]. Wagging her tail means she is happy!",
      "Every day, she [[waits for]] her friend Sarah in the afternoon. Then, Sarah [[returns]] home. They go to the park and play. If Zaya does [[tricks]], Sarah gives her a [[treat]]."
    ],
    translation: [
      "Zaya — kichkina, jigarrang kuchuk. U aqlli, do'stona va hammani yaxshi ko'radi. Odamlarni ko'rganida, u dumini likillatadi. Dumini likillatishi uning xursand ekanini bildiradi!",
      "Har kuni tushdan keyin u do'sti Sarani kutadi. Keyin Sara uyga qaytadi. Ular bog'ga borib o'ynashadi. Agar Zaya tryuklar (harakatlar) ko'rsatsa, Sara unga shirinlik (mukofot) beradi."
    ],
    vocab: [
      ["smart", "aqlli, ziyrak"],
      ["friendly", "do'stona, mehribon"],
      ["wags", "likillatadi (dumni)"],
      ["tail", "dum"],
      ["waits for", "kutadi"],
      ["returns", "qaytadi, qaytib keladi"],
      ["tricks", "tryuklar, hiylalar, o'rgatilgan harakatlar"],
      ["treat", "shirinlik, mukofot (hayvonlar uchun)"]
    ],
    mcq: [
      { q: "What does Zaya do when she meets people?", options: ["She barks loudly", "She wags her tail", "She runs away"], answer: 1 },
      { q: "Where do Zaya and Sarah go to play?", options: ["To the beach", "To the zoo", "To the park"], answer: 2 },
      { q: "When does Sarah give Zaya a treat?", options: ["If Zaya does tricks", "When Zaya sleeps", "In the morning"], answer: 0 }
    ],
    notes: {
      title: "About Zaya",
      items: [
        "When Zaya is happy, she {{wags}} her {{tail}}.",
        "Sarah gives Zaya a {{treat}} when she does {{tricks}}."
      ]
    }
  },
  {
    id: "a1-19", level: "A1", title: "A Special Sandwich",
    text: [
      "First, [[spread]] [[peanut butter]] on one [[slice]] of bread. Put it on the [[plate]].",
      "Next, cut the banana into [[thin]] slices. Put the slices on the peanut butter. Then, spread peanut butter on the other slice of bread. Finally, put the second slice [[on top of]] the first slice. Now, eat it! Yum!"
    ],
    translation: [
      "Avval bir bo'lak nonga yeryong'oq yog'ini surting. Uni likopchaga qo'ying.",
      "Keyin bananni yupqa bo'laklarga kesing. Bo'laklarni yeryong'oq yog'i ustiga qo'ying. So'ngra ikkinchi bo'lak nonga ham yeryong'oq yog'i surting. Nihoyat, ikkinchi bo'lakni birinchi bo'lakning ustiga qo'ying. Endi uni yeng! Mazali!"
    ],
    vocab: [
      ["spread", "surtmoq, yoymoq"],
      ["peanut butter", "yeryong'oq yog'i (pastasi)"],
      ["slice", "bo'lak, tilim (non, meva)"],
      ["plate", "likopcha, tarelka"],
      ["thin", "yupqa, ingichka"],
      ["on top of", "ustiga, ustida"]
    ],
    mcq: [
      { q: "What do you spread on the first slice of bread?", options: ["Jam", "Peanut butter", "Honey"], answer: 1 },
      { q: "How should you cut the banana?", options: ["Into big pieces", "In half", "Into thin slices"], answer: 2 },
      { q: "What is the final step to make the sandwich?", options: ["Put the second slice on top of the first slice", "Cut the bread", "Wash the plate"], answer: 0 }
    ],
    notes: {
      title: "How to Make the Sandwich",
      items: [
        "Spread {{peanut butter}} on two slices of bread.",
        "Cut a banana into {{thin}} slices and put them between the bread slices."
      ]
    }
  },
  {
    id: "a1-20", level: "A1", title: "Olivia",
    text: [
      "Olivia is a [[naughty]] little girl. Olivia likes to [[tease]] her big sister, Kate. When Olivia's big sister tries to read or to study, Olivia [[bothers]] her.",
      "Olivia also likes to [[tickle]] Kate. [[On top of that]], Olivia sits on her or [[plays tricks on]] her. Sometimes, she gets [[mad]] at Olivia. Usually, she [[doesn't mind]]. She loves her little sister, Olivia."
    ],
    translation: [
      "Oliviya — sho'x (quloqsiz) kichkina qizaloq. Oliviya katta opasi Keytning jig'iga tegishni yaxshi ko'radi. Oliviyaning katta opasi kitob o'qishga yoki dars qilishga harakat qilganida, Oliviya unga xalaqit beradi.",
      "Oliviya Keytni qitiqlashni ham yaxshi ko'radi. Bundan tashqari, Oliviya uning ustiga o'tirib oladi yoki unga hazil-huzul (sho'xlik) qiladi. Ba'zan u Oliviyadan jahli chiqadi. Odatda esa u bunga e'tibor bermaydi (xafa bo'lmaydi). U singlisi Oliviyani yaxshi ko'radi."
    ],
    vocab: [
      ["naughty", "sho'x, quloqsiz"],
      ["tease", "jig'iga tegmoq, mazax qilmoq"],
      ["bothers", "xalaqit beradi, bezovta qiladi"],
      ["tickle", "qitiqlamoq"],
      ["On top of that", "bundan tashqari, ustiga-ustak"],
      ["plays tricks on", "hazillashmoq, sho'xlik qilmoq"],
      ["mad", "jahli chiqqan, g'azablangan"],
      ["doesn't mind", "e'tibor bermaydi, qarshi emas"]
    ],
    mcq: [
      { q: "Who is Olivia's big sister?", options: ["Sarah", "Kate", "Lisa"], answer: 1 },
      { q: "What does Olivia do when Kate tries to read or study?", options: ["She helps her", "She bothers her", "She goes to sleep"], answer: 1 },
      { q: "How does Kate usually feel about Olivia's tricks?", options: ["She doesn't mind", "She is always mad", "She cries"], answer: 0 }
    ],
    notes: {
      title: "Sisters",
      items: [
        "Olivia is a {{naughty}} little girl who likes to {{tease}} and {{tickle}} her big sister.",
        "Sometimes Kate gets {{mad}}, but usually she {{doesn't mind}}."
      ]
    }
  },
  {
    id: "a1-21", level: "A1", title: "Mary's Future Job",
    text: [
      "When I grow up, I want to be a [[zookeeper]]. I really love [[elephants]]. They are [[huge]] animals. Children are always [[surprised]] and happy to see how big they are.",
      "It would be fun to [[take care of]] them. I would [[feed]] them and give them a bath. I would even wash their [[tusks]]! Maybe I could [[ride]] an elephant. We could be great friends."
    ],
    translation: [
      "Katta bo'lganimda, hayvonot bog'i xodimi (qarovchisi) bo'lishni xohlayman. Men fillarni juda yaxshi ko'raman. Ular ulkan hayvonlar. Bolalar ularning qanchalik kattaligini ko'rib doimo hayratlanadilar va xursand bo'ladilar.",
      "Ularga g'amxo'rlik qilish qiziqarli bo'lardi. Men ularni boqardim va cho'miltirardim. Hatto tishlarini (qoziqtishlarini) ham yuvardim! Balki filga minishim ham mumkin. Biz ajoyib do'st bo'la olardik."
    ],
    vocab: [
      ["zookeeper", "hayvonot bog'i xodimi, qarovchisi"],
      ["elephants", "fillar"],
      ["huge", "ulkan, juda katta"],
      ["surprised", "hayratlangan, ajablangan"],
      ["take care of", "g'amxo'rlik qilmoq, qaramoq"],
      ["feed", "boqmoq, ovqatlantirmoq"],
      ["tusks", "qoziqtishlar, uzun tishlar (filniki)"],
      ["ride", "minmoq (hayvon, velosiped)"]
    ],
    mcq: [
      { q: "What job does Mary want when she grows up?", options: ["A teacher", "A zookeeper", "A doctor"], answer: 1 },
      { q: "Which animals does Mary really love?", options: ["Lions", "Tigers", "Elephants"], answer: 2 },
      { q: "What would Mary like to do with the elephants?", options: ["Feed them, give them a bath, and wash their tusks", "Keep them in a small room", "Sell them"], answer: 0 }
    ],
    notes: {
      title: "Dream Job",
      items: [
        "Mary wants to be a {{zookeeper}} because she loves {{elephants}}.",
        "She would {{feed}} them, give them a bath, and wash their {{tusks}}."
      ]
    }
  },
  /*------------------------------a1-end------------------------------------*/
  /*------------------------------a2-start----------------------------------*/

  {
    id: "a2-1", level: "A2", title: "A Day Without My Phone",
    text: [
      "Last Sunday, I decided to spend one day without my phone. I usually use it every morning. I check my messages, watch videos, and read the news. Sometimes, I spend too much time on it.",
      "In the morning, I left my phone in my bedroom and went to the kitchen. I had breakfast with my family. We talked about our plans for the day. After breakfast, I went for a walk in the park. The weather was sunny, and many people were outside.",
      "In the afternoon, I helped my mother prepare lunch. Then I read a book and played a board game with my younger brother. We laughed a lot and had a great time.",
      "At first, I wanted to check my phone many times. However, after a few hours, I stopped thinking about it. In the evening, I checked my messages again. I was happy because I had spent more time with my family and enjoyed my day."
    ],
    translation: [
      "O‘tgan yakshanba kuni bir kunni telefonimdan foydalanmasdan o‘tkazishga qaror qildim. Men odatda har kuni ertalab undan foydalanaman. Xabarlarimni tekshiraman, videolar tomosha qilaman va yangiliklarni o‘qiyman. Ba'zan telefonga juda ko‘p vaqt sarflayman.",
      "Ertalab telefonimni yotoqxonamda qoldirib, oshxonaga bordim. Oilam bilan nonushta qildim. Biz kunlik rejalarimiz haqida suhbatlashdik. Nonushtadan keyin bog‘da sayr qildim. Havo quyoshli edi va ko‘plab odamlar tashqarida edi.",
      "Tushdan keyin onamga tushlik tayyorlashda yordam berdim. Keyin kitob o‘qidim va ukam bilan stol o‘yinini o‘ynadim. Biz ko‘p kuldik va vaqtimizni maroqli o‘tkazdik.",
      "Avvaliga telefonimni ko‘p marta tekshirishni xohladim. Biroq bir necha soatdan keyin bu haqda o‘ylamay qo‘ydim. Kechqurun xabarlarimni yana tekshirdim. Oilam bilan ko‘proq vaqt o‘tkazganim va kunimdan zavq olganim uchun xursand edim."
    ],
    vocab: [
      ["decide", "qaror qilmoq"],
      ["spend time", "vaqt o'tkazmoq"],
      ["message", "xabar"],
      ["check", "tekshirmoq"],
      ["bedroom", "yotoqxona"],
      ["plan", "reja"],
      ["go for a walk", "sayrga chiqmoq"],
      ["prepare", "tayyorlamoq"],
      ["board game", "stol o‘yini"],
      ["at first", "avvaliga"],
      ["however", "biroq"],
      ["enjoy", "zavqlanmoq, maroqli o'tkazmoq"]
    ],
    mcq: [
      {
        q: "Why did the writer leave the phone at home?",
        options: [
          "Because the phone was broken",
          "Because the writer wanted a day without it",
          "Because the writer lost it"
        ],
        answer: 1
      },
      {
        q: "What did the writer do after breakfast?",
        options: [
          "Went for a walk",
          "Watched videos",
          "Read the news"
        ],
        answer: 0
      },
      {
        q: "Who played a board game with the writer?",
        options: [
          "A friend",
          "The writer's father",
          "The writer's younger brother"
        ],
        answer: 2
      },
      {
        q: "How did the writer feel at the end of the day?",
        options: [
          "Angry",
          "Happy",
          "Bored"
        ],
        answer: 1
      }
    ],
    notes: {
      title: "A Day Without a Phone",
      items: [
        "The writer left the phone in the {{bedroom}} on Sunday morning.",
        "After breakfast, the writer went for a walk in the {{park}}.",
        "In the afternoon, the writer played a {{board game}} with a younger brother.",
        "In the evening, the writer felt {{happy}} about the day."
      ]
    }
  },

  {
    id: "a2-2", level: "A2", title: "The New Student",
    text: [
      "It was Monday morning, and a new student came to Green Hill School. His name was Daniel. He was twelve years old, and he had just moved to the town with his family. He did not know anyone at his new school.",
      "When Daniel entered the classroom, his teacher smiled and introduced him to the other students. Daniel felt a little nervous. He sat next to a boy named Jack. Jack said hello and asked him about his old school. They started talking about their favourite subjects and hobbies.",
      "At lunchtime, Jack invited Daniel to sit with him and his friends. They ate sandwiches and talked about football, music, and computer games. Daniel began to feel more comfortable. After lunch, they played football together in the school playground.",
      "At the end of the day, Daniel thanked Jack for being friendly. He was no longer worried about his new school. He even looked forward to coming back the next morning. He knew that making new friends could take time, but he was happy to have met Jack."
    ],
    translation: [
      "Dushanba kuni ertalab Green Hill maktabiga yangi o‘quvchi keldi. Uning ismi Daniel edi. U o‘n ikki yoshda edi va yaqinda oilasi bilan shaharga ko‘chib kelgan edi. U yangi maktabida hech kimni tanimasdi.",
      "Daniel sinfxonaga kirganida, o‘qituvchisi tabassum qildi va uni boshqa o‘quvchilar bilan tanishtirdi. Daniel o‘zini biroz hayajonlangan his qildi. U Jack ismli bolaning yoniga o‘tirdi. Jack salomlashdi va undan eski maktabi haqida so‘radi. Ular sevimli fanlari va qiziqishlari haqida suhbatlasha boshlashdi.",
      "Tushlik vaqtida Jack Danielni o‘zi va do‘stlari bilan birga o‘tirishga taklif qildi. Ular sendvich yeyishdi va futbol, musiqa hamda kompyuter o‘yinlari haqida suhbatlashishdi. Daniel o‘zini ancha erkin his qila boshladi. Tushlikdan keyin ular maktab hovlisida birga futbol o‘ynashdi.",
      "Kun oxirida Daniel do‘stona munosabatda bo‘lgani uchun Jackga rahmat aytdi. U endi yangi maktabidan xavotirlanmayotgan edi. Hatto ertasi kuni ertalab yana maktabga kelishni intiqlik bilan kutdi. U yangi do‘stlar orttirish vaqt talab qilishi mumkinligini bilardi, lekin Jack bilan tanishganidan xursand edi."
    ],
    vocab: [
      ["move to", "ko‘chib bormoq"],
      ["introduce", "tanishtirmoq"],
      ["nervous", "hayajonlangan, asabiy"],
      ["classroom", "sinfxona"],
      ["favourite subject", "sevimli fan"],
      ["hobby", "qiziqish, sevimli mashg‘ulot"],
      ["invite", "taklif qilmoq"],
      ["lunchtime", "tushlik vaqti"],
      ["comfortable", "o‘zini qulay his qilgan"],
      ["playground", "maktab o‘yin maydonchasi"],
      ["friendly", "do‘stona, samimiy"],
      ["look forward to", "intiqlik bilan kutmoq"]
    ],
    mcq: [
      {
        q: "Why was Daniel new at Green Hill School?",
        options: [
          "He had moved to the town with his family",
          "He wanted to change his teacher",
          "His old school was closed"
        ],
        answer: 0
      },
      {
        q: "Who sat next to Daniel?",
        options: [
          "His teacher",
          "A boy named Jack",
          "His brother"
        ],
        answer: 1
      },
      {
        q: "What did Daniel and the other students do after lunch?",
        options: [
          "Played football",
          "Watched a film",
          "Read a book"
        ],
        answer: 0
      },
      {
        q: "How did Daniel feel at the end of the day?",
        options: [
          "Angry and tired",
          "Worried and sad",
          "Happy and more comfortable"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Daniel's First Day",
      items: [
        "Daniel was {{twelve}} years old when he started at his new school.",
        "His new classmate was called {{Jack}}.",
        "At lunchtime, they talked about football, music, and {{computer games}}.",
        "After lunch, they played football in the school {{playground}}."
      ]
    }
  },

  {
    id: "a2-3", level: "A2", title: "My First Job Interview",
    text: [
      "Last month, Emma saw an advertisement for a part-time job at a small bookshop. She was a student and wanted to earn some money during the summer holidays. She had never worked before, so she felt a little nervous about the interview.",
      "On Tuesday morning, Emma arrived at the bookshop ten minutes early. The manager, Mr Brown, welcomed her and asked her to sit down. He smiled and asked a few simple questions. He wanted to know why she wanted the job and what she liked doing in her free time.",
      "Emma said that she loved reading books and enjoyed helping people. She also told him that she was friendly, polite, and good at working with others. Mr Brown was happy with her answers. He explained that her main job would be helping customers, putting books on shelves, and keeping the shop clean.",
      "Before Emma left, Mr Brown told her that she could start the following week. Emma thanked him and walked home with a big smile. She was excited because she had found her first job."
    ],
    translation: [
      "O‘tgan oy Emma kichik kitob do‘konida yarim kunlik ish uchun e'lonni ko‘rib qoldi. U o‘quvchi edi va yozgi ta'til davomida pul ishlab topmoqchi edi. U ilgari hech qachon ishlamagan edi, shuning uchun suhbatdan biroz hayajonlandi.",
      "Seshanba kuni ertalab Emma kitob do‘koniga o‘n daqiqa erta yetib keldi. Menejer janob Brown uni kutib oldi va o‘tirishni taklif qildi. U tabassum qildi va bir nechta oddiy savollar berdi. U Emmadan nima uchun bu ishni xohlayotganini va bo‘sh vaqtida nimalar qilishni yoqtirishini bilmoqchi edi.",
      "Emma kitob o‘qishni yaxshi ko‘rishini va odamlarga yordam berishdan zavqlanishini aytdi. Shuningdek, u do‘stona, odobli va boshqalar bilan yaxshi ishlay olishini aytdi. Janob Brown uning javoblaridan mamnun bo‘ldi. U Emmaning asosiy vazifalari mijozlarga yordam berish, kitoblarni javonlarga joylashtirish va do‘konni toza saqlashdan iborat bo‘lishini tushuntirdi.",
      "Emma ketishidan oldin janob Brown unga keyingi haftadan ish boshlashi mumkinligini aytdi. Emma unga rahmat aytdi va yuzida katta tabassum bilan uyiga qaytdi. U birinchi ishini topganidan juda xursand edi."
    ],
    vocab: [
      ["advertisement", "e'lon, reklama"],
      ["part-time job", "yarim kunlik ish"],
      ["earn money", "pul ishlab topmoq"],
      ["interview", "ishga kirish suhbati"],
      ["manager", "menejer, boshqaruvchi"],
      ["welcome", "kutib olmoq"],
      ["free time", "bo‘sh vaqt"],
      ["polite", "odobli, xushmuomala"],
      ["customer", "mijoz"],
      ["shelf", "javon"],
      ["explain", "tushuntirmoq"],
      ["excited", "hayajonlangan, xursand"]
    ],
    mcq: [
      {
        q: "Where did Emma find a job?",
        options: [
          "At a restaurant",
          "At a bookshop",
          "At a school"
        ],
        answer: 1
      },
      {
        q: "Why did Emma want to work?",
        options: [
          "She wanted to earn money",
          "She wanted to leave school",
          "She wanted to meet a famous person"
        ],
        answer: 0
      },
      {
        q: "What did Mr Brown ask Emma about?",
        options: [
          "Her favourite films",
          "Her family holiday",
          "Her interests and reasons for wanting the job"
        ],
        answer: 2
      },
      {
        q: "When could Emma start working?",
        options: [
          "The following week",
          "The next month",
          "The same day"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Emma's First Job",
      items: [
        "Emma found a part-time job at a small {{bookshop}}.",
        "She arrived at the interview ten minutes {{early}}.",
        "Her main duties included helping {{customers}} and putting books on shelves.",
        "Emma could start her new job the following {{week}}."
      ]
    }
  },

  {
    id: "a2-4", level: "A2", title: "A Weekend in the Mountains",
    text: [
      "Last weekend, Tom and his family went to the mountains for two days. They wanted to relax and enjoy the fresh air. They left home early on Saturday morning and drove for three hours. When they arrived, the mountains looked beautiful. There were green trees, small rivers, and many colourful flowers.",
      "After lunch, Tom and his father went for a walk. They followed a small path through the forest. They saw some birds and a rabbit near a tree. Tom took many photos because he wanted to remember the trip. His mother stayed near their house and prepared dinner.",
      "On Sunday morning, the family had breakfast outside. The weather was cool, but the sun was shining. After breakfast, they visited a small village near the mountains. They bought some fresh bread and talked to local people.",
      "In the afternoon, it was time to go home. Tom was a little sad because he wanted to stay longer. However, he was happy with the weekend. He enjoyed spending time with his family and hoped to visit the mountains again."
    ],
    translation: [
      "O‘tgan dam olish kunlari Tom va uning oilasi ikki kunga tog‘larga borishdi. Ular dam olishni va toza havodan bahramand bo‘lishni xohlashdi. Ular shanba kuni ertalab uydan erta chiqishdi va uch soat mashinada yo‘l yurishdi. Yetib kelganlarida tog‘lar juda chiroyli ko‘rinardi. U yerda yashil daraxtlar, kichik daryolar va ko‘plab rang-barang gullar bor edi.",
      "Tushlikdan keyin Tom va otasi sayrga chiqishdi. Ular o‘rmon ichidan o‘tadigan kichik so‘qmoq bo‘ylab yurishdi. Ular bir nechta qushlarni va daraxt yonida quyonni ko‘rishdi. Tom ko‘p suratga oldi, chunki u sayohatni eslab qolishni xohlardi. Onasi esa uy yonida qolib, kechki ovqat tayyorladi.",
      "Yakshanba kuni ertalab oila tashqarida nonushta qildi. Havo salqin edi, ammo quyosh charaqlab turardi. Nonushtadan keyin ular tog‘lar yaqinidagi kichik qishloqqa borishdi. Ular yangi yopilgan non sotib olishdi va mahalliy aholi bilan suhbatlashishdi.",
      "Tushdan keyin uyga qaytish vaqti keldi. Tom biroz xafa bo‘ldi, chunki u yana uzoqroq qolishni xohlardi. Shunga qaramay, u dam olish kunlaridan xursand edi. U oilasi bilan vaqt o‘tkazishdan zavq oldi va yana tog‘larga borishga umid qildi."
    ],
    vocab: [
      ["mountain", "tog‘"],
      ["relax", "dam olmoq"],
      ["fresh air", "toza havo"],
      ["arrive", "yetib kelmoq"],
      ["river", "daryo"],
      ["path", "so‘qmoq, yo‘lak"],
      ["forest", "o‘rmon"],
      ["take photos", "suratga olmoq"],
      ["shine", "nur sochmoq, porlamoq"],
      ["village", "qishloq"],
      ["local people", "mahalliy aholi"],
      ["stay longer", "uzoqroq qolmoq"]
    ],
    mcq: [
      {
        q: "How long did Tom's family stay in the mountains?",
        options: [
          "One day",
          "Two days",
          "One week"
        ],
        answer: 1
      },
      {
        q: "What did Tom and his father do after lunch?",
        options: [
          "They went for a walk",
          "They visited a museum",
          "They played football"
        ],
        answer: 0
      },
      {
        q: "Where did the family go on Sunday?",
        options: [
          "To a large city",
          "To a beach",
          "To a small village"
        ],
        answer: 2
      },
      {
        q: "Why was Tom a little sad in the afternoon?",
        options: [
          "He lost his camera",
          "He wanted to stay longer",
          "He did not like the weather"
        ],
        answer: 1
      }
    ],
    notes: {
      title: "A Weekend Trip",
      items: [
        "Tom's family spent {{two}} days in the mountains.",
        "Tom and his father walked through the {{forest}}.",
        "On Sunday, the family visited a small {{village}}.",
        "Tom wanted to {{stay longer}} because he enjoyed the trip."
      ]
    }
  },

  {
    id: "a2-5", level: "A2", title: "The Journey to a Lost City",
    text: [
      "One summer, Jack and his cousin Emma went on a trip to a small village near a large forest. They stayed with their grandfather, who loved telling stories about the past. One evening, he showed them an old map. He said that it showed the way to a lost city hidden in the forest many years ago.",
      "Jack and Emma were very excited. The next morning, they packed some food, water, and a small camera. They took the map and started walking into the forest. At first, the path was easy to follow. After an hour, they reached a small river. They crossed it using an old wooden bridge.",
      "A little later, Emma noticed some old stones between the trees. They followed them and soon found a large stone wall. Behind it, there were old houses and a small square. The place was quiet, and nobody lived there. It was the lost city from their grandfather's story!",
      "Jack took some photos, and Emma wrote about their discovery in her notebook. Before sunset, they returned to the village. They were tired but very happy. They could not wait to tell their grandfather what they had found."
    ],
    translation: [
      "Bir yozda Jack va uning amakivachchasi Emma katta o‘rmon yaqinidagi kichik qishloqqa sayohat qilishdi. Ular o‘tmish haqida hikoyalar aytishni yaxshi ko‘radigan bobosinikida qolishdi. Bir kuni kechqurun u ularga eski xaritani ko‘rsatdi. Uning aytishicha, bu xaritada ko‘p yillar oldin o‘rmonda yashiringan yo‘qolgan shaharga boradigan yo‘l ko‘rsatilgan edi.",
      "Jack va Emma juda hayajonlanishdi. Ertasi kuni ertalab ular biroz ovqat, suv va kichik fotoapparatni sumkalariga joylashdi. Ular xaritani olib, o‘rmon ichiga yurishni boshlashdi. Avvaliga yo‘lni topish oson edi. Bir soatdan keyin ular kichik daryoga yetib kelishdi. Ular eski yog‘och ko‘prikdan foydalanib, daryodan o‘tishdi.",
      "Birozdan keyin Emma daraxtlar orasidagi eski toshlarni payqab qoldi. Ular toshlar bo‘ylab yurishdi va tez orada katta tosh devorni topishdi. Uning ortida eski uylar va kichik maydon bor edi. Bu joy sokin edi va u yerda hech kim yashamasdi. Bu bobolari hikoya qilgan yo‘qolgan shahar edi!",
      "Jack bir nechta suratga oldi, Emma esa topilma haqida daftariga yozdi. Quyosh botishidan oldin ular qishloqqa qaytishdi. Ular charchagan, lekin juda xursand edilar. Bobolariga nimalarni topganlarini aytishni sabrsizlik bilan kutishardi."
    ],
    vocab: [
      ["cousin", "amakivachcha, xolavachcha"],
      ["forest", "o‘rmon"],
      ["grandfather", "bobo"],
      ["map", "xarita"],
      ["lost city", "yo‘qolgan shahar"],
      ["hidden", "yashiringan"],
      ["pack", "sumkaga joylamoq"],
      ["follow", "ergashmoq, bo‘ylab yurmoq"],
      ["cross", "kesib o‘tmoq"],
      ["wooden bridge", "yog‘och ko‘prik"],
      ["notice", "payqab qolmoq"],
      ["discovery", "kashfiyot, topilma"]
    ],
    mcq: [
      {
        q: "Where did Jack and Emma stay during their trip?",
        options: [
          "At their grandfather's house",
          "At a hotel in the city",
          "At their friend's house"
        ],
        answer: 0
      },
      {
        q: "What did their grandfather show them?",
        options: [
          "An old photograph",
          "An old map",
          "A new book"
        ],
        answer: 1
      },
      {
        q: "How did they cross the river?",
        options: [
          "They swam across it",
          "They used a boat",
          "They crossed an old wooden bridge"
        ],
        answer: 2
      },
      {
        q: "What did Emma do after finding the lost city?",
        options: [
          "She wrote about it in her notebook",
          "She went back to the river",
          "She called her friends"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "The Lost City Adventure",
      items: [
        "Jack and Emma visited their {{grandfather}} in a small village.",
        "They used an old {{map}} to find the lost city.",
        "They crossed a small river using a wooden {{bridge}}.",
        "Before sunset, they returned to the {{village}}."
      ]
    }
  },

  {
    id: "a2-6",
    level: "A2",
    title: "A Backpacker's First Trip",

    text: [
      "Alex was eighteen years old, and he wanted to visit a new city. It was his first trip [[alone]]. He decided to travel by train because it was cheap and comfortable. The night before the trip, he [[packed]] his clothes, a book, some food, and a bottle of water into his [[backpack]]. His parents were a little worried, but they were happy for him.",

      "The next morning, Alex arrived at the [[train station]] early. He checked his [[ticket]] and looked for the right [[platform]]. He did not know where to go, so he asked a station worker for help. The worker showed him the way. Soon, the train arrived, and Alex found his seat near the window.",

      "During the journey, he met a friendly [[traveller]] named Ben. They talked about their hobbies and favourite places. When Alex arrived in the city, he took a bus to a small [[guesthouse]]. After leaving his bag there, he used a [[map]] to find the city centre. He visited a museum and walked around the [[local market]].",

      "In the evening, Alex called his parents and told them about his day. He was tired, but very happy. The next day, he visited two more places before starting his [[return journey]]. The trip taught him that travelling alone was not as difficult as he thought. He wanted to visit another city soon."
    ],

    translation: [
      "Alex o‘n sakkiz yoshda edi va yangi shaharga borishni xohlardi. Bu uning birinchi mustaqil sayohati edi. U poyezdda sayohat qilishga qaror qildi, chunki bu arzon va qulay edi. Sayohatdan oldingi kechada u kiyimlarini, kitobini, ozgina ovqat va bir shisha suvni ryukzagiga joyladi. Ota-onasi biroz xavotirda edi, ammo uning uchun xursand edi.",

      "Ertasi kuni ertalab Alex vokzalga erta yetib keldi. U chiptasini tekshirdi va kerakli platformani qidirdi. Qayerga borishni bilmagani uchun vokzal xodimidan yordam so‘radi. Xodim unga yo‘lni ko‘rsatdi. Ko‘p o‘tmay, poyezd yetib keldi va Alex deraza yonidan o‘z o‘rnini topdi.",

      "Sayohat davomida u Ben ismli do‘stona sayohatchi bilan tanishdi. Ular sevimli mashg‘ulotlari va yoqtirgan joylari haqida suhbatlashishdi. Alex shaharga yetib kelgach, kichik mehmonxonaga borish uchun avtobusga chiqdi. Sumkasini u yerda qoldirgach, shahar markazini topish uchun xaritadan foydalandi. U muzeyga bordi va mahalliy bozor atrofida sayr qildi.",

      "Kechqurun Alex ota-onasiga qo‘ng‘iroq qilib, kuni qanday o‘tganini aytib berdi. U charchagan edi, ammo juda xursand edi. Ertasi kuni qaytish safarini boshlashdan oldin yana ikkita joyga bordi. Bu sayohat unga yolg‘iz sayohat qilish o‘ylaganidek qiyin emasligini o‘rgatdi. U tez orada boshqa shaharga ham borishni xohladi."
    ],

    vocab: [
      ["alone", "yolg‘iz"],
      ["pack", "sumkaga joylamoq"],
      ["backpack", "ryukzak"],
      ["train station", "vokzal"],
      ["ticket", "chipta"],
      ["platform", "platforma"],
      ["traveller", "sayohatchi"],
      ["guesthouse", "kichik mehmonxona"],
      ["map", "xarita"],
      ["local market", "mahalliy bozor"],
      ["return journey", "qaytish safari"],
      ["journey", "sayohat, safar"]
    ],

    mcq: [
      {
        question: "Why did Alex choose to travel by train?",
        options: [
          "Because it was cheap and comfortable",
          "Because his friend worked on the train",
          "Because he did not like buses"
        ],
        answer: 0
      },
      {
        question: "Who helped Alex at the train station?",
        options: [
          "His father",
          "A station worker",
          "His new friend Ben"
        ],
        answer: 1
      },
      {
        question: "Where did Alex go after leaving his bag?",
        options: [
          "To the airport",
          "To a restaurant",
          "To the city centre"
        ],
        answer: 2
      },
      {
        question: "What did Alex learn from his trip?",
        options: [
          "Travelling alone was not very difficult",
          "Travelling by train was boring",
          "He should never visit another city"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Alex was eighteen years old and travelled by {{train}}.",
        "He put his clothes and food into his {{backpack}}.",
        "At the station, a {{worker}} showed him the way.",
        "Alex met a friendly traveller named {{Ben}}.",
        "He visited a museum and a local {{market}}.",
        "The trip taught him that travelling alone was not very {{difficult}}."
      ]
    }
  },

  {
    id: "a2-7",
    level: "A2",
    title: "Lost in London",

    text: [
      "Last summer, Daniel visited London with his family. One afternoon, they went to a busy shopping street. Daniel saw a small bookshop and decided to look inside. He told his parents that he would meet them near a coffee shop in ten minutes. However, he spent more time in the bookshop than he expected. When he came outside, his family was not there.",

      "Daniel looked around, but he could not see anyone he knew. He checked his phone, but the battery was almost empty. He remembered the name of their hotel, but he did not know how to get there. He felt worried because the streets were full of people and cars. He decided to ask someone for help.",

      "A kind woman was standing near a bus stop. Daniel asked her, \"Excuse me, how can I get to this hotel?\" She looked at the address and explained the way. She told him to take bus number 15 and get off at the third stop. Daniel thanked her and waited for the bus. Soon, he was on his way to the hotel.",

      "When Daniel arrived, his parents were waiting for him at the entrance. They were happy to see him. His father said, \"Next time, stay with us, please!\" Daniel smiled and agreed. He was glad that a stranger had helped him. He also learned to keep his phone charged and remember important addresses when visiting a new place."
    ],

    translation: [
      "O‘tgan yozda Daniel oilasi bilan Londonga bordi. Bir kuni tushdan keyin ular gavjum savdo ko‘chasiga borishdi. Daniel kichik kitob do‘konini ko‘rib qoldi va ichkariga kirishga qaror qildi. U ota-onasiga o‘n daqiqadan keyin qahvaxona yonida uchrashishini aytdi. Biroq u kitob do‘konida kutganidan ko‘proq vaqt o‘tkazdi. Tashqariga chiqqanida, oilasi u yerda yo‘q edi.",

      "Daniel atrofga qaradi, ammo tanish hech kimni ko‘rmadi. U telefonini tekshirdi, lekin uning quvvati deyarli tugagan edi. U mehmonxonaning nomini esladi, ammo u yerga qanday borishni bilmasdi. Ko‘chalar odamlar va mashinalarga to‘la bo‘lgani uchun xavotirlandi. U kimdandir yordam so‘rashga qaror qildi.",

      "Avtobus bekati yonida mehribon bir ayol turardi. Daniel undan: «Kechirasiz, bu mehmonxonaga qanday borsam bo‘ladi?» deb so‘radi. Ayol manzilga qarab, unga yo‘lni tushuntirdi. U 15-raqamli avtobusga chiqib, uchinchi bekatda tushishi kerakligini aytdi. Daniel unga rahmat aytdi va avtobusni kutdi. Ko‘p o‘tmay, u mehmonxona tomon yo‘l oldi.",

      "Daniel yetib kelganida, ota-onasi kirish eshigi oldida uni kutib turishgan edi. Ular uni ko‘rib xursand bo‘lishdi. Otasi: «Keyingi safar, iltimos, biz bilan birga yur!» dedi. Daniel jilmayib, rozi bo‘ldi. Begona odam unga yordam berganidan xursand edi. Shuningdek, yangi joyga borganda telefonini quvvatlangan holda saqlash va muhim manzillarni eslab qolish kerakligini tushundi."
    ],

    vocab: [
      ["busy", "gavjum"],
      ["bookshop", "kitob do‘koni"],
      ["decide", "qaror qilmoq"],
      ["look around", "atrofga qaramoq"],
      ["battery", "batareya, quvvat"],
      ["empty", "bo‘sh"],
      ["ask for help", "yordam so‘ramoq"],
      ["bus stop", "avtobus bekati"],
      ["get off", "transportdan tushmoq"],
      ["address", "manzil"],
      ["entrance", "kirish joyi"],
      ["stranger", "begona odam"]
    ],

    mcq: [
      {
        question: "Why did Daniel stay in the bookshop?",
        options: [
          "He was waiting for his parents",
          "He spent more time there than he expected",
          "He wanted to meet a friend"
        ],
        answer: 1
      },
      {
        question: "What was the problem with Daniel's phone?",
        options: [
          "It was broken",
          "He lost it",
          "Its battery was almost empty"
        ],
        answer: 2
      },
      {
        question: "Which bus did Daniel need to take?",
        options: [
          "Number 15",
          "Number 10",
          "Number 5"
        ],
        answer: 0
      },
      {
        question: "What did Daniel learn from the experience?",
        options: [
          "Never visit bookshops",
          "Keep his phone charged and remember important addresses",
          "Always travel by taxi"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Daniel visited London with his {{family}}.",
        "He went inside a small {{bookshop}}.",
        "His phone battery was almost {{empty}}.",
        "A woman near the bus {{stop}} helped him.",
        "Daniel took bus number {{15}}.",
        "He learned to keep his phone {{charged}}."
      ]
    }
  },

  {
    id: "a2-8",
    level: "A2",
    title: "The Island Adventure",

    text: [
      "One Saturday morning, Mia and her brother Leo went on a boat trip with their uncle. The sea was calm, and the sun was shining. After an hour, they arrived at a small island. Their uncle wanted to catch some fish, so Mia and Leo decided to walk around the island. They took some sandwiches and water with them.",

      "At first, everything was easy. They walked along the beach and collected beautiful shells. Then they saw a small path between the trees. They followed it because they wanted to see what was on the other side. After a few minutes, they found a little lake. There were birds near the water, and they could hear the sound of the wind in the trees.",

      "When they decided to return, they could not find the path. They looked around, but all the trees seemed the same. Leo started to worry, but Mia stayed calm. She remembered that they had passed a large rock near the beach. They walked towards it and soon saw the sea again. They were happy to find their way back.",

      "Their uncle was waiting near the boat. He was worried because the children were away for a long time. Mia and Leo told him about the lake and their small adventure. Their uncle smiled and said that they should always tell an adult before going far away. They returned home before sunset and talked about the island all evening."
    ],

    translation: [
      "Shanba kuni ertalab Mia va uning ukasi Leo amakisi bilan qayiq sayohatiga chiqishdi. Dengiz tinch, quyosh esa charaqlab turardi. Bir soatdan keyin ular kichik orolga yetib kelishdi. Amakisi baliq tutmoqchi edi, shuning uchun Mia va Leo orol bo‘ylab sayr qilishga qaror qilishdi. Ular o‘zlari bilan sendvich va suv olishdi.",

      "Avvaliga hammasi oson edi. Ular sohil bo‘ylab yurib, chiroyli chig‘anoqlarni yig‘ishdi. Keyin daraxtlar orasidan o‘tgan kichik so‘qmoqni ko‘rishdi. Boshqa tomonda nima borligini bilmoqchi bo‘lishgani uchun undan yurishdi. Bir necha daqiqadan so‘ng kichik ko‘lni topishdi. Suv yaqinida qushlar bor edi va ular daraxtlar orasidagi shamol ovozini eshitishardi.",

      "Qaytishga qaror qilishganida, so‘qmoqni topa olishmadi. Ular atrofga qarashdi, ammo barcha daraxtlar bir-biriga o‘xshardi. Leo xavotirlana boshladi, lekin Mia xotirjam qoldi. U sohil yaqinidagi katta qoyadan o‘tishganini esladi. Ular o‘sha tomonga yurishdi va tez orada yana dengizni ko‘rishdi. Yo‘lni topganlaridan xursand bo‘lishdi.",

      "Amakisi qayiq yonida ularni kutib turardi. Bolalar uzoq vaqt yo‘q bo‘lgani uchun u xavotirlangan edi. Mia va Leo unga ko‘l va kichik sarguzashtlari haqida aytib berishdi. Amakisi jilmayib, uzoqqa ketishdan oldin har doim kattalarga aytishlari kerakligini tushuntirdi. Ular quyosh botishidan oldin uyga qaytishdi va butun kech davomida orol haqida suhbatlashishdi."
    ],

    vocab: [
      ["boat trip", "qayiq sayohati"],
      ["calm", "tinch, sokin"],
      ["island", "orol"],
      ["collect", "yig‘moq"],
      ["shell", "dengiz chig‘anog‘i"],
      ["path", "so‘qmoq, yo‘lak"],
      ["follow", "ortidan yurmoq"],
      ["lake", "ko‘l"],
      ["wind", "shamol"],
      ["worry", "xavotirlanmoq"],
      ["rock", "qoya, katta tosh"],
      ["sunset", "quyosh botishi"]
    ],

    mcq: [
      {
        question: "Why did Mia and Leo walk around the island?",
        options: [
          "They wanted to catch fish",
          "Their uncle wanted to catch fish",
          "They wanted to find a hotel"
        ],
        answer: 1
      },
      {
        question: "What did they find after following the path?",
        options: [
          "A small lake",
          "A large house",
          "A fishing boat"
        ],
        answer: 0
      },
      {
        question: "How did Mia help them find their way back?",
        options: [
          "She called their parents",
          "She followed the birds",
          "She remembered a large rock near the beach"
        ],
        answer: 2
      },
      {
        question: "What advice did their uncle give them?",
        options: [
          "Always take more food",
          "Tell an adult before going far away",
          "Never go to an island again"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Mia and Leo went on a boat trip with their {{uncle}}.",
        "They collected beautiful {{shells}} on the beach.",
        "They found a small {{lake}} between the trees.",
        "Leo started to {{worry}}, but Mia stayed calm.",
        "Mia remembered a large {{rock}} near the beach.",
        "They returned home before {{sunset}}."
      ]
    }
  },

  {
    id: "a2-9",
    level: "A2",
    title: "The Missing Necklace",

    text: [
      "It was Saturday afternoon, and Emma was getting ready for her grandmother's birthday party. She wanted to wear her favourite necklace. It was a beautiful gold necklace that her grandmother gave her last year. Emma opened her jewellery box, but the necklace was not there. She looked inside again, but she could not find it. She began to feel worried.",

      "Emma asked her mother and younger brother, Tom, if they had seen it. Her mother said she had not touched the jewellery box. Tom said he had seen Emma wearing the necklace in the kitchen that morning. Emma went to the kitchen and looked around. There was a cup of tea on the table and a small cake next to it.",

      "Then Emma noticed something under the table. It was a small gold chain! She looked closer and saw that it was part of her necklace. She checked under the chairs and found the rest of it near the kitchen door. Their little dog, Max, was sitting nearby with a happy face. He had probably taken the necklace from the table and played with it.",

      "Emma picked up the necklace and checked it carefully. Luckily, it was not broken. She cleaned it and put it back in her jewellery box. When her grandmother arrived, Emma showed her the necklace and told her the whole story. Everyone laughed, especially when Max came into the room and sat next to Emma."
    ],

    translation: [
      "Shanba kuni tushdan keyin Emma buvisining tug‘ilgan kuniga tayyorlanayotgan edi. U sevimli marjonini taqmoqchi edi. Bu o‘tgan yili buvisi sovg‘a qilgan chiroyli oltin marjon edi. Emma taqinchoqlar qutisini ochdi, ammo marjon u yerda yo‘q edi. U yana ichkariga qaradi, lekin uni topa olmadi. U xavotirlana boshladi.",

      "Emma onasi va ukasidan marjonni ko‘rishgan-ko‘rishmaganini so‘radi. Onasi taqinchoqlar qutisiga tegmaganini aytdi. Tom esa ertalab oshxonada Emmaning marjon taqib yurganini ko‘rganini aytdi. Emma oshxonaga borib, atrofga qaradi. Stol ustida bir piyola choy va uning yonida kichik tort bor edi.",

      "Keyin Emma stol tagida nimanidir payqab qoldi. Bu kichik oltin zanjir edi! U yaqinroq qarab, bu marjonining bir qismi ekanini ko‘rdi. U stullar tagini tekshirdi va oshxona eshigi yonidan marjonning qolgan qismini topdi. Ularning kichkina iti Max yaqin atrofda xursand ko‘rinishda o‘tirardi. Ehtimol, u marjonni stoldan olib, u bilan o‘ynagandir.",

      "Emma marjonni ko‘tarib, uni diqqat bilan tekshirdi. Yaxshiyamki, u sinmagan edi. U marjonni tozalab, yana taqinchoqlar qutisiga soldi. Buvisi kelganida, Emma unga marjonni ko‘rsatib, butun voqeani aytib berdi. Hamma kuldi, ayniqsa Max xonaga kirib, Emma yoniga o‘tirganida."
    ],

    vocab: [
      ["get ready", "tayyorlanmoq"],
      ["necklace", "marjon"],
      ["jewellery box", "taqinchoqlar qutisi"],
      ["look inside", "ichkariga qaramoq"],
      ["touch", "tegmoq"],
      ["notice", "payqab qolmoq"],
      ["chain", "zanjir"],
      ["nearby", "yaqin atrofda"],
      ["probably", "ehtimol"],
      ["pick up", "yerdan ko‘tarmoq"],
      ["carefully", "diqqat bilan"],
      ["broken", "singan, buzilgan"]
    ],

    mcq: [
      {
        question: "Why did Emma want to wear the necklace?",
        options: [
          "She was going to school",
          "She was going to her grandmother's birthday party",
          "She wanted to visit a shop"
        ],
        answer: 1
      },
      {
        question: "Who saw Emma wearing the necklace that morning?",
        options: [
          "Her mother",
          "Her grandmother",
          "Her brother Tom"
        ],
        answer: 2
      },
      {
        question: "Where did Emma find the necklace?",
        options: [
          "Under the table and near the kitchen door",
          "Inside her school bag",
          "In her bedroom"
        ],
        answer: 0
      },
      {
        question: "What probably happened to the necklace?",
        options: [
          "Tom took it to school",
          "Max took it from the table and played with it",
          "Her mother put it in a box"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Emma wanted to wear her favourite {{necklace}}.",
        "Her grandmother gave it to her last {{year}}.",
        "Tom saw Emma wearing it in the {{kitchen}}.",
        "Emma found a small gold {{chain}} under the table.",
        "Their little dog's name was {{Max}}.",
        "Luckily, the necklace was not {{broken}}."
      ]
    }
  },

  {
    id: "a2-10",
    level: "A2",
    title: "A Strange Message",

    text: [
      "On Friday evening, Oliver was doing his homework when his phone made a sound. He had received a message from an unknown number. It said, \"Meet me at the old park tomorrow at ten. I have something important for you.\" Oliver did not know who had sent it. He read the message again, but there was no name or other information.",

      "Oliver showed the message to his older sister, Lily. She thought it was strange and told him not to go alone. Oliver agreed. He sent a reply and asked, \"Who are you?\" However, nobody answered. The next morning, Oliver and Lily went to the park together. They arrived a little before ten and waited near the main gate.",

      "At ten o'clock, an old man walked towards them. He was holding a small brown bag. He smiled and asked, \"Are you Oliver?\" Oliver said yes. The man explained that he was a friend of Oliver's grandfather. He had found an old photograph of Oliver's family and wanted to give it to him.",

      "Oliver opened the bag and found a beautiful photograph inside. It showed his grandfather as a young man with his friends. Oliver was very happy because he had never seen that picture before. He thanked the man and took the photograph home. The strange message was no longer a mystery, and Oliver decided to show the picture to his parents."
    ],

    translation: [
      "Juma kuni kechqurun Oliver uy vazifasini bajarayotganida, telefonidan ovoz chiqdi. U noma’lum raqamdan xabar olgan edi. Unda: «Ertaga soat o‘nda eski bog‘da men bilan uchrash. Senga muhim bir narsam bor», deb yozilgan edi. Oliver xabarni kim yuborganini bilmasdi. U xabarni yana o‘qidi, ammo unda ism yoki boshqa ma’lumot yo‘q edi.",

      "Oliver xabarni opasi Lilyga ko‘rsatdi. Unga bu g‘alati tuyuldi va yolg‘iz bormaslikni aytdi. Oliver rozi bo‘ldi. U javob yozib: «Siz kimsiz?» deb so‘radi. Biroq hech kim javob bermadi. Ertasi kuni ertalab Oliver va Lily birga bog‘ga borishdi. Ular soat o‘ndan biroz oldin yetib kelib, asosiy darvoza yonida kutishdi.",

      "Soat o‘nda bir keksa kishi ular tomon yurib keldi. Uning qo‘lida kichik jigarrang sumka bor edi. U jilmayib: «Siz Oliver bo‘lasizmi?» deb so‘radi. Oliver ha, deb javob berdi. Erkak Oliverning bobosi bilan do‘st bo‘lganini tushuntirdi. U Oliverning oilasiga tegishli eski suratni topib olgan va uni Oliverga bermoqchi edi.",

      "Oliver sumkani ochdi va ichidan chiroyli surat topdi. Unda uning bobosi yoshligida do‘stlari bilan tasvirlangan edi. Oliver juda xursand bo‘ldi, chunki u bu suratni avval hech qachon ko‘rmagan edi. U erkakka rahmat aytib, suratni uyiga olib ketdi. Sirli xabar endi sir emas edi va Oliver suratni ota-onasiga ko‘rsatishga qaror qildi."
    ],

    vocab: [
      ["unknown", "noma’lum"],
      ["receive", "qabul qilmoq, olmoq"],
      ["message", "xabar"],
      ["strange", "g‘alati"],
      ["reply", "javob bermoq"],
      ["together", "birgalikda"],
      ["main gate", "asosiy darvoza"],
      ["towards", "tomon"],
      ["hold", "ushlab turmoq"],
      ["photograph", "surat"],
      ["young man", "yosh yigit"],
      ["mystery", "sir"]
    ],

    mcq: [
      {
        question: "When did Oliver receive the strange message?",
        options: [
          "On Friday evening",
          "On Saturday afternoon",
          "On Sunday morning"
        ],
        answer: 0
      },
      {
        question: "What did Lily advise Oliver to do?",
        options: [
          "Delete the message",
          "Not go alone",
          "Call his grandfather"
        ],
        answer: 1
      },
      {
        question: "Who sent the message?",
        options: [
          "Oliver's school teacher",
          "His older brother",
          "A friend of his grandfather"
        ],
        answer: 2
      },
      {
        question: "What was inside the brown bag?",
        options: [
          "An old photograph",
          "A new phone",
          "A birthday present"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Oliver received a message from an {{unknown}} number.",
        "The message asked him to meet someone at the old {{park}}.",
        "Oliver went there with his sister {{Lily}}.",
        "An old man was holding a brown {{bag}}.",
        "The man was a friend of Oliver's {{grandfather}}.",
        "Inside the bag, Oliver found an old {{photograph}}."
      ]
    }
  },

  {
    id: "a2-11",
    level: "A2",
    title: "The Secret of the Old House",

    text: [
      "When Jack visited his aunt in the countryside, he noticed an old house next to her garden. Nobody lived there, and its windows were always closed. One afternoon, his aunt told him that the house had belonged to an old teacher many years ago. Jack became interested and wanted to know more about it.",

      "The next day, Jack and his cousin Sophie walked to the house. The front door was open, so they looked inside. The rooms were dusty, and there was old furniture everywhere. They walked slowly and looked at the pictures on the walls. Suddenly, Sophie noticed a small door behind a large bookshelf.",

      "They opened the door and found a narrow room. Inside, there was a wooden desk, a chair, and several boxes. Jack opened one box and found some old letters and photographs. One letter had the teacher's name on it. It said that he had hidden his favourite books in that room because he wanted children to read them one day.",

      "Jack and Sophie told Jack's aunt about their discovery. She was surprised and called the owner of the house. A few days later, the owner visited and decided to give the books to the local school. The children were excited to see them. Jack was happy because he had helped people find something special in the old house."
    ],

    translation: [
      "Jack qishloqdagi xolasinikiga mehmonga borganida, bog‘ yonida eski uyni ko‘rib qoldi. U yerda hech kim yashamasdi va uning derazalari doimo yopiq edi. Bir kuni tushdan keyin xolasi unga bu uy ko‘p yillar oldin bir keksa o‘qituvchiga tegishli bo‘lganini aytdi. Jack bu voqeaga qiziqib qoldi va uy haqida ko‘proq bilishni xohladi.",

      "Ertasi kuni Jack va uning amakivachchasi Sophie uy tomon yurishdi. Old eshik ochiq edi, shuning uchun ular ichkariga qarashdi. Xonalar chang bosgan, hamma joyda eski mebellar bor edi. Ular sekin yurib, devorlardagi rasmlarni tomosha qilishdi. To‘satdan Sophie katta kitob javoni ortida kichik eshikni payqab qoldi.",

      "Ular eshikni ochib, tor bir xonani topishdi. Ichkarida yog‘och stol, stul va bir nechta quti bor edi. Jack qutilardan birini ochib, bir nechta eski xat va suratlarni topdi. Xatlardan birida o‘qituvchining ismi yozilgan edi. Unda o‘qituvchi sevimli kitoblarini shu xonaga yashirgani, chunki bir kun kelib bolalar ularni o‘qishini xohlagani yozilgan edi.",

      "Jack va Sophie topilma haqida Jackning xolasiga aytishdi. U hayron qoldi va uy egasiga qo‘ng‘iroq qildi. Bir necha kundan keyin uy egasi kelib, kitoblarni mahalliy maktabga berishga qaror qildi. Bolalar ularni ko‘rib juda xursand bo‘lishdi. Jack eski uydagi qimmatli narsani odamlarga topishda yordam berganidan mamnun edi."
    ],

    vocab: [
      ["countryside", "qishloq joyi"],
      ["belong to", "tegishli bo‘lmoq"],
      ["notice", "payqab qolmoq"],
      ["dusty", "chang bosgan"],
      ["furniture", "mebel"],
      ["bookshelf", "kitob javoni"],
      ["narrow", "tor"],
      ["wooden", "yog‘ochdan yasalgan"],
      ["letter", "xat"],
      ["hide", "yashirmoq"],
      ["owner", "egasi"],
      ["discovery", "topilma, kashfiyot"]
    ],

    mcq: [
      {
        question: "Who had lived in the old house many years ago?",
        options: [
          "A doctor",
          "An old teacher",
          "A shop owner"
        ],
        answer: 1
      },
      {
        question: "Where did Sophie find the small door?",
        options: [
          "Behind a large bookshelf",
          "Under the wooden desk",
          "Next to the front door"
        ],
        answer: 0
      },
      {
        question: "What did Jack find inside the box?",
        options: [
          "Money and jewellery",
          "Old clothes and shoes",
          "Letters and photographs"
        ],
        answer: 2
      },
      {
        question: "What did the owner decide to do with the books?",
        options: [
          "Sell them",
          "Give them to the local school",
          "Keep them in the house"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "The old house was next to Jack's aunt's {{garden}}.",
        "Jack visited the house with his cousin {{Sophie}}.",
        "They found a small door behind a {{bookshelf}}.",
        "Inside the box, Jack found old letters and {{photographs}}.",
        "The teacher had hidden his favourite {{books}}.",
        "The owner gave the books to the local {{school}}."
      ]
    }
  },

  {
    id: "a2-12",
    level: "A2",
    title: "Who Took the School Trophy?",

    text: [
      "On Monday morning, the students at Green Hill School were getting ready for a sports competition. Their school had won a football trophy the year before, and everyone was proud of it. The trophy was usually in a glass box near the school office. But that morning, the box was empty! The school head teacher, Mr Brown, asked everyone to help find it.",

      "Mr Brown spoke to three students who were near the office on Friday afternoon. First, he talked to Anna. She said she had gone to the library after class. Then he spoke to Ben, who said he had been in the playground with his friends. Finally, he asked Jack. Jack said he had stayed in the classroom to finish his homework.",

      "Mr Brown went to the playground and saw something interesting. There were some small pieces of green paper near the door. He remembered that the trophy box had a green paper decoration. Then he went to the classroom. On Jack's desk, he found a small piece of the same green paper. Jack looked surprised and explained that he had found it on the floor.",

      "Suddenly, Anna came into the office with a big smile. She was holding the trophy! She had found it behind a large box in the library. Someone had moved it there while cleaning the office. Mr Brown thanked Anna for finding it. Everyone was happy, and the students returned to their competition. The mystery was finally solved!"
    ],

    translation: [
      "Dushanba kuni ertalab Green Hill maktabi o‘quvchilari sport musobaqasiga tayyorlanayotgan edi. Ularning maktabi o‘tgan yili futbol musobaqasida sovrin yutgan va hamma bundan faxrlanardi. Sovrin odatda maktab idorasi yonidagi shisha qutida turardi. Ammo o‘sha kuni ertalab quti bo‘sh edi! Maktab direktori janob Brown hammadan uni topishga yordam berishni so‘radi.",

      "Janob Brown juma kuni tushdan keyin idora yaqinida bo‘lgan uch nafar o‘quvchi bilan gaplashdi. Avval Anna bilan suhbatlashdi. U darsdan keyin kutubxonaga borganini aytdi. Keyin do‘stlari bilan sport maydonchasida bo‘lganini aytgan Ben bilan gaplashdi. Oxirida Jackdan so‘radi. Jack uy vazifasini tugatish uchun sinfxonada qolganini aytdi.",

      "Janob Brown sport maydonchasiga borib, qiziq bir narsani ko‘rdi. Eshik yonida bir nechta kichik yashil qog‘oz bo‘laklari bor edi. U sovrin qutisida yashil qog‘oz bezak bo‘lganini esladi. Keyin sinfxonaga bordi. Jackning partasi ustida xuddi shunday yashil qog‘ozning kichik bo‘lagini topdi. Jack hayron bo‘lib, uni poldan topganini tushuntirdi.",

      "To‘satdan Anna katta tabassum bilan idoraga kirdi. Uning qo‘lida sovrin bor edi! U uni kutubxonadagi katta quti ortidan topgan edi. Kimdir idorani tozalayotganda sovrinni o‘sha yerga olib qo‘ygan ekan. Janob Brown sovrinni topgani uchun Annaga rahmat aytdi. Hamma xursand bo‘ldi va o‘quvchilar musobaqalariga qaytishdi. Sir nihoyat hal qilindi!"
    ],

    vocab: [
      ["competition", "musobaqa"],
      ["trophy", "kubok, sovrin"],
      ["be proud of", "faxrlanmoq"],
      ["glass box", "shisha quti"],
      ["head teacher", "maktab direktori"],
      ["playground", "sport maydonchasi"],
      ["piece", "bo‘lak"],
      ["decoration", "bezak"],
      ["floor", "pol"],
      ["surprised", "hayron qolgan"],
      ["solve", "hal qilmoq"],
      ["finally", "nihoyat"]
    ],

    mcq: [
      {
        question: "Where was the trophy usually kept?",
        options: [
          "In the library",
          "In a glass box near the school office",
          "In the classroom"
        ],
        answer: 1
      },
      {
        question: "Where did Anna say she had gone after class?",
        options: [
          "To the library",
          "To the playground",
          "To the sports hall"
        ],
        answer: 0
      },
      {
        question: "What did Mr Brown find on Jack's desk?",
        options: [
          "A small football",
          "A gold medal",
          "A piece of green paper"
        ],
        answer: 2
      },
      {
        question: "Where was the trophy found?",
        options: [
          "Behind a large box in the library",
          "Under Jack's desk",
          "Near the school gate"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "The students were preparing for a sports {{competition}}.",
        "The trophy was usually in a {{glass box}}.",
        "Ben was in the {{playground}} with his friends.",
        "Mr Brown found small pieces of green {{paper}}.",
        "Anna found the trophy in the {{library}}.",
        "The mystery was finally {{solved}}."
      ]
    }
  },

  {
    id: "a2-13",
    level: "A2",
    title: "Why Do Bees Matter?",

    text: [
      "Bees are small insects, but they do a very important job in nature. They fly from flower to flower to collect sweet liquid called nectar. While they do this, small pieces of pollen stick to their bodies. When bees visit other flowers, they carry this pollen with them. This helps plants make seeds and grow new flowers.",

      "Many of the foods we eat come from plants that need bees. Apples, strawberries, and some other fruits grow with the help of these insects. Without bees, farmers would have fewer fruits to sell. People might also have less food to choose from. This is why bees are important for both nature and people.",

      "Bees usually live together in large groups called colonies. Each group has one queen bee and many worker bees. The queen lays eggs, while the workers collect food and look after the young bees. They also build and clean their home, which is called a hive. Every bee has a special job to do.",

      "Sadly, bees sometimes have problems. Some places have fewer flowers, and harmful chemicals can make bees sick. We can help them by planting flowers in our gardens and not hurting them. Even a small garden can give bees food. If we protect bees, we also help plants, animals, and people."
    ],

    translation: [
      "Asalarilar kichik hasharotlardir, ammo ular tabiatda juda muhim vazifani bajaradi. Ular nektar deb ataladigan shirin suyuqlikni yig‘ish uchun guldan gulga uchadi. Shu jarayonda gul changining kichik bo‘laklari ularning tanasiga yopishadi. Asalarilar boshqa gullarga borganda, bu changni o‘zlari bilan olib boradi. Bu o‘simliklarga urug‘ hosil qilish va yangi gullar o‘stirishga yordam beradi.",

      "Biz yeydigan ko‘plab oziq-ovqatlar asalarilarga muhtoj bo‘lgan o‘simliklardan olinadi. Olma, qulupnay va boshqa ba’zi mevalar bu hasharotlar yordamida o‘sadi. Asalarilarsiz fermerlarning sotish uchun mevalari kamroq bo‘lardi. Odamlarda tanlash uchun oziq-ovqat ham kamroq bo‘lishi mumkin. Shuning uchun asalarilar tabiat va insonlar uchun muhimdir.",

      "Asalarilar odatda koloniya deb ataladigan katta guruhlarda yashaydi. Har bir guruhda bitta ona ari va ko‘plab ishchi asalarilar bo‘ladi. Ona ari tuxum qo‘yadi, ishchi asalarilar esa oziq-ovqat yig‘adi va yosh asalarilarga qaraydi. Ular, shuningdek, uya quradi va uni tozalaydi. Har bir asalarining o‘ziga xos vazifasi bor.",

      "Afsuski, asalarilar ba’zan muammolarga duch keladi. Ayrim joylarda gullar kamayib ketgan, zararli kimyoviy moddalar esa asalarilarni kasal qilishi mumkin. Bog‘larimizga gullar ekish va ularga zarar yetkazmaslik orqali yordam bera olamiz. Hatto kichik bog‘ ham asalarilarga oziq-ovqat bera oladi. Agar asalarilarni himoya qilsak, o‘simliklar, hayvonlar va insonlarga ham yordam bergan bo‘lamiz."
    ],

    vocab: [
      ["insect", "hasharot"],
      ["nature", "tabiat"],
      ["nectar", "nektar, gul shirasi"],
      ["pollen", "gul changi"],
      ["carry", "olib yurmoq"],
      ["seed", "urug‘"],
      ["farmer", "fermer, dehqon"],
      ["colony", "koloniya, ari oilasi"],
      ["queen bee", "ona ari"],
      ["worker bee", "ishchi ari"],
      ["hive", "asalari uyasi"],
      ["protect", "himoya qilmoq"]
    ],

    mcq: [
      {
        question: "Why do bees fly from flower to flower?",
        options: [
          "To collect nectar",
          "To find water",
          "To build a new house"
        ],
        answer: 0
      },
      {
        question: "What do bees carry between flowers?",
        options: [
          "Small stones",
          "Pollen",
          "Leaves"
        ],
        answer: 1
      },
      {
        question: "What does the queen bee do?",
        options: [
          "She cleans the hive",
          "She collects all the food",
          "She lays eggs"
        ],
        answer: 2
      },
      {
        question: "How can people help bees?",
        options: [
          "By planting flowers",
          "By removing all the plants",
          "By keeping bees away"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Bees collect sweet liquid called {{nectar}}.",
        "Small pieces of {{pollen}} stick to their bodies.",
        "Bees help plants make {{seeds}}.",
        "A group of bees is called a {{colony}}.",
        "The queen bee {{lays eggs}}.",
        "People can help bees by planting {{flowers}}."
      ]
    }
  },

  {
    id: "a2-14",
    level: "A2",
    title: "Life Under the Ocean",

    text: [
      "The ocean is home to millions of different animals and plants. Some animals live near the surface, where there is a lot of sunlight. Others live deep under the water, where it is dark and cold. Fish, turtles, whales, and many other animals need the ocean to live. Each animal has a special way of finding food and staying safe.",

      "Coral reefs are some of the most beautiful places under the sea. They are home to many small fish, crabs, and other sea animals. These reefs look like colourful gardens under the water. Small fish often hide between the coral to stay safe from larger animals. Many people travel to warm countries to see these amazing places.",

      "Some ocean animals are very interesting. Dolphins are clever and often swim together in groups. They use sounds to communicate with each other. Sea turtles can travel long distances through the ocean. They usually come to beaches to lay their eggs in the sand. When the baby turtles come out, they move towards the water.",

      "Sadly, life under the ocean is not always safe. Plastic bags and other rubbish can hurt sea animals. Some people leave rubbish on beaches, and it can travel into the water. We can help by using less plastic and keeping beaches clean. The ocean gives us food and helps our planet, so we should take care of it."
    ],

    translation: [
      "Okean millionlab turli hayvonlar va o‘simliklarning yashash joyidir. Ba’zi hayvonlar quyosh nuri ko‘p bo‘lgan suv yuzasiga yaqin joylarda yashaydi. Boshqalari esa qorong‘i va sovuq bo‘lgan suvning chuqur joylarida yashaydi. Baliqlar, toshbaqalar, kitlar va boshqa ko‘plab hayvonlar yashash uchun okeanga muhtoj. Har bir hayvon oziq topish va o‘zini himoya qilishning o‘ziga xos usuliga ega.",

      "Marjon riflari dengiz ostidagi eng chiroyli joylardan biridir. Ular ko‘plab kichik baliqlar, qisqichbaqalar va boshqa dengiz hayvonlarining yashash joyidir. Bu riflar suv ostidagi rang-barang bog‘larga o‘xshaydi. Kichik baliqlar ko‘pincha katta hayvonlardan himoyalanish uchun marjonlar orasiga yashirinadi. Ko‘plab odamlar bu ajoyib joylarni ko‘rish uchun iliq mamlakatlarga sayohat qiladi.",

      "Ba’zi okean hayvonlari juda qiziqarli. Delfinlar aqlli bo‘lib, ko‘pincha guruh bo‘lib suzadi. Ular bir-biri bilan muloqot qilish uchun tovushlardan foydalanadi. Dengiz toshbaqalari okean bo‘ylab uzoq masofalarga sayohat qila oladi. Ular odatda tuxum qo‘yish uchun sohillarga chiqadi. Kichkina toshbaqalar tuxumdan chiqqach, suv tomon harakatlanadi.",

      "Afsuski, okean tubidagi hayot har doim ham xavfsiz emas. Plastik paketlar va boshqa chiqindilar dengiz hayvonlariga zarar yetkazishi mumkin. Ba’zi odamlar sohillarda chiqindi qoldiradi va ular suvga tushishi mumkin. Kamroq plastik ishlatish va sohillarni toza saqlash orqali yordam bera olamiz. Okean bizga oziq-ovqat beradi va sayyoramizga yordam beradi, shuning uchun biz unga g‘amxo‘rlik qilishimiz kerak."
    ],

    vocab: [
      ["ocean", "okean"],
      ["surface", "suv yuzasi"],
      ["deep", "chuqur"],
      ["coral reef", "marjon rifi"],
      ["crab", "qisqichbaqa"],
      ["hide", "yashirinmoq"],
      ["clever", "aqlli"],
      ["communicate", "muloqot qilmoq"],
      ["distance", "masofa"],
      ["lay eggs", "tuxum qo‘ymoq"],
      ["rubbish", "chiqindi"],
      ["take care of", "g‘amxo‘rlik qilmoq"]
    ],

    mcq: [
      {
        question: "Where do some ocean animals live?",
        options: [
          "Only on beaches",
          "Near the surface and deep under the water",
          "Only in rivers"
        ],
        answer: 1
      },
      {
        question: "Why do small fish hide between coral?",
        options: [
          "To find books",
          "To sleep all day",
          "To stay safe from larger animals"
        ],
        answer: 2
      },
      {
        question: "How do dolphins communicate?",
        options: [
          "By using sounds",
          "By changing colour",
          "By building nests"
        ],
        answer: 0
      },
      {
        question: "What can people do to protect the ocean?",
        options: [
          "Leave rubbish on beaches",
          "Use less plastic and keep beaches clean",
          "Catch all the sea animals"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "The ocean is home to millions of animals and {{plants}}.",
        "Coral reefs are home to small fish and {{crabs}}.",
        "Dolphins use sounds to {{communicate}}.",
        "Sea turtles come to beaches to {{lay eggs}}.",
        "Plastic bags and rubbish can hurt sea {{animals}}.",
        "People should keep beaches {{clean}}."
      ]
    }
  },

  {
    id: "a2-15",
    level: "A2",
    title: "How Do Planes Fly?",

    text: [
      "Have you ever looked at a plane in the sky and asked yourself how it can fly? Planes are very heavy, but they can travel high above the ground. They have large wings that help them stay in the air. Their engines give them the power to move forward. Without these important parts, a plane could not fly.",

      "Before a plane takes off, it moves quickly along the runway. As it gets faster, air moves around its wings. The wings help push the plane up into the sky. Soon, the plane leaves the ground and starts to fly. Passengers can look through the windows and see the land becoming smaller below them.",

      "A pilot controls the plane during the flight. The pilot sits in the front part of the plane and uses many buttons and tools. They check the weather, watch the instruments, and talk to people at the airport. Modern planes also have computers that help pilots during long journeys. This makes flying easier and safer.",

      "When the plane reaches its destination, it begins to come down slowly. The pilot prepares for landing and moves the plane towards the airport runway. The wheels touch the ground, and the plane slows down. Many people travel by plane every day because it is a fast way to visit different countries. What looks difficult is the result of careful work and modern technology."
    ],

    translation: [
      "Hech qachon osmonda uchayotgan samolyotga qarab, u qanday uchishi haqida o‘ylab ko‘rganmisiz? Samolyotlar juda og‘ir, ammo ular yerdan balandda ucha oladi. Ularning havoda turishiga yordam beradigan katta qanotlari bor. Dvigatellari esa oldinga harakatlanish uchun kuch beradi. Bu muhim qismlarsiz samolyot ucha olmaydi.",

      "Samolyot havoga ko‘tarilishidan oldin, uchish-qo‘nish yo‘lagi bo‘ylab tez harakatlanadi. Tezligi oshganida, havo uning qanotlari atrofida harakatlanadi. Qanotlar samolyotning osmonga ko‘tarilishiga yordam beradi. Ko‘p o‘tmay, samolyot yerdan uzilib, ucha boshlaydi. Yo‘lovchilar derazadan qarab, pastdagi yer tobora kichrayib borayotganini ko‘rishlari mumkin.",

      "Uchuvchi parvoz davomida samolyotni boshqaradi. Uchuvchi samolyotning old qismida o‘tiradi va ko‘plab tugmalar hamda asboblardan foydalanadi. U ob-havoni tekshiradi, ko‘rsatkichlarni kuzatadi va aeroportdagi odamlar bilan gaplashadi. Zamonaviy samolyotlarda uzoq safarlar davomida uchuvchilarga yordam beradigan kompyuterlar ham bor. Bu parvozni osonroq va xavfsizroq qiladi.",

      "Samolyot manziliga yetib borganda, u asta-sekin pastga tusha boshlaydi. Uchuvchi qo‘nishga tayyorlanadi va samolyotni aeroportdagi uchish-qo‘nish yo‘lagi tomon yo‘naltiradi. G‘ildiraklar yerga tegadi va samolyot sekinlashadi. Ko‘plab odamlar har kuni samolyotda sayohat qiladi, chunki bu turli mamlakatlarga borishning tezkor usulidir. Qiyin ko‘ringan bu jarayon ehtiyotkorlik bilan bajarilgan ish va zamonaviy texnologiya natijasidir."
    ],

    vocab: [
      ["engine", "dvigatel"],
      ["wing", "qanot"],
      ["power", "kuch, quvvat"],
      ["take off", "havoga ko‘tarilmoq"],
      ["runway", "uchish-qo‘nish yo‘lagi"],
      ["passenger", "yo‘lovchi"],
      ["pilot", "uchuvchi"],
      ["control", "boshqarmoq"],
      ["instrument", "asbob"],
      ["destination", "manzil"],
      ["landing", "qo‘nish"],
      ["wheel", "g‘ildirak"]
    ],

    mcq: [
      {
        question: "What helps a plane stay in the air?",
        options: [
          "Its large wings",
          "Its windows",
          "Its seats"
        ],
        answer: 0
      },
      {
        question: "What happens before a plane takes off?",
        options: [
          "It stops at the airport",
          "It moves quickly along the runway",
          "Passengers leave the plane"
        ],
        answer: 1
      },
      {
        question: "What does a pilot do during a flight?",
        options: [
          "Serves food to passengers",
          "Cleans the windows",
          "Controls the plane"
        ],
        answer: 2
      },
      {
        question: "Why do many people travel by plane?",
        options: [
          "Because it is a fast way to travel",
          "Because planes are always empty",
          "Because planes never need engines"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "A plane has large {{wings}} that help it stay in the air.",
        "Its {{engines}} give it power to move forward.",
        "Before flying, a plane moves along the {{runway}}.",
        "A {{pilot}} controls the plane during the flight.",
        "The plane moves towards its {{destination}}.",
        "At the end of the flight, the plane makes a {{landing}}."
      ]
    }
  },

  {
    id: "a2-16",
    level: "A2",
    title: "Animals That Can Survive Anything",

    text: [
      "Some animals can live in places where life is very difficult. They can survive extreme heat, cold, and a lack of food or water. These animals have special bodies and habits that help them stay alive. They do not need perfect weather or comfortable homes. Nature has given them different ways to deal with hard conditions.",

      "Camels are famous for living in hot deserts. They can go for a long time without drinking water. Their bodies help them save water, and their wide feet make walking on sand easier. They also have long eyelashes that protect their eyes from sand. Camels can carry people and heavy bags across the desert.",

      "Polar bears live in very cold places near the North Pole. Their thick fur and a layer of fat under their skin help keep them warm. They are strong swimmers and can travel long distances in the cold sea. They mainly eat seals and spend much of their time looking for food. Their white fur also helps them hide in the snow.",

      "Another amazing animal is the kangaroo. It lives in Australia, where some areas are very dry. Kangaroos can move quickly by jumping with their strong back legs. They carry their babies in a special pocket on their bodies. Each animal has its own way of living in nature. By studying them, we can learn how animals adapt to different places."
    ],

    translation: [
      "Ba’zi hayvonlar yashash juda qiyin bo‘lgan joylarda hayot kechira oladi. Ular haddan tashqari issiq, sovuq va oziq-ovqat yoki suv yetishmasligiga chiday oladi. Bu hayvonlarning yashab qolishiga yordam beradigan o‘ziga xos tana tuzilishi va odatlari bor. Ularga mukammal ob-havo yoki qulay uy kerak emas. Tabiat ularga og‘ir sharoitlarga moslashishning turli usullarini bergan.",

      "Tuyalar issiq cho‘llarda yashashi bilan mashhur. Ular uzoq vaqt suv ichmasdan yura oladi. Ularning tanasi suvni tejashga yordam beradi, keng oyoqlari esa qum ustida yurishni osonlashtiradi. Shuningdek, ularning uzun kipriklari ko‘zlarini qumdan himoya qiladi. Tuyalar odamlar va og‘ir yuklarni cho‘l bo‘ylab tashiy oladi.",

      "Oq ayiqlar Shimoliy qutb yaqinidagi juda sovuq joylarda yashaydi. Ularning qalin juni va terisi ostidagi yog‘ qatlami tanasini issiq saqlashga yordam beradi. Ular kuchli suzuvchilar bo‘lib, sovuq dengizda uzoq masofalarga suza oladi. Ular asosan tyulenlar bilan oziqlanadi va ko‘p vaqtini ovqat izlash bilan o‘tkazadi. Oq juni qorda yashirinishga ham yordam beradi.",

      "Yana bir ajoyib hayvon — kenguru. U Avstraliyada yashaydi, u yerdagi ayrim hududlar juda quruq. Kengurular kuchli orqa oyoqlari bilan sakrab, tez harakatlana oladi. Ular bolalarini tanasidagi maxsus xaltada olib yuradi. Har bir hayvon tabiatda yashashning o‘ziga xos usuliga ega. Ularni o‘rganish orqali hayvonlarning turli joylarga qanday moslashishini bilib olishimiz mumkin."
    ],

    vocab: [
      ["survive", "yashab qolmoq"],
      ["extreme", "haddan tashqari"],
      ["lack", "yetishmaslik"],
      ["condition", "sharoit"],
      ["desert", "cho‘l"],
      ["save water", "suvni tejamoq"],
      ["wide", "keng"],
      ["eyelash", "kiprik"],
      ["thick fur", "qalin jun"],
      ["layer", "qatlam"],
      ["pocket", "xalta, cho‘ntak"],
      ["adapt", "moslashmoq"]
    ],

    mcq: [
      {
        question: "What helps camels walk on sand?",
        options: [
          "Their long eyelashes",
          "Their wide feet",
          "Their thick fur"
        ],
        answer: 1
      },
      {
        question: "Where do polar bears live?",
        options: [
          "In hot deserts",
          "In Australia",
          "Near the North Pole"
        ],
        answer: 2
      },
      {
        question: "What helps polar bears stay warm?",
        options: [
          "Their thick fur and a layer of fat",
          "Their wide feet",
          "Their long tails"
        ],
        answer: 0
      },
      {
        question: "Where do kangaroos carry their babies?",
        options: [
          "On their backs",
          "In a special pocket",
          "Under the ground"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Some animals can {{survive}} extreme weather.",
        "Camels are famous for living in hot {{deserts}}.",
        "Their wide feet help them walk on {{sand}}.",
        "Polar bears have thick {{fur}} to stay warm.",
        "Kangaroos carry their babies in a special {{pocket}}.",
        "Animals {{adapt}} to different places."
      ]
    }
  },

  {
    id: "a2-17",
    level: "A2",
    title: "The Girl Who Followed Her Dreams",

    text: [
      "Sofia lived in a small village with her parents and two brothers. When she was a child, she loved looking at the stars at night. She often read books about space and planets. Her biggest dream was to become an astronaut and travel into space one day. Some people thought this dream was too big, but Sofia did not want to give it up.",

      "At school, Sofia worked hard, especially in science and mathematics. She sometimes found these subjects difficult, but she never stopped trying. After school, she watched videos about space and learned new things. Her science teacher noticed her interest and often gave her extra books to read. He also told her to believe in herself.",

      "When Sofia finished school, she moved to a big city to study at a university. Life was not always easy. She missed her family and sometimes felt tired after long days of studying. However, she made new friends and joined a science club. They worked on small projects and learned how to build simple machines together.",

      "Years later, Sofia became a scientist at a space centre. She was not an astronaut yet, but she was working towards her dream. She remembered the little girl who looked at the stars from her village. Sofia understood that big dreams take time, hard work, and patience. She was ready to continue her journey."
    ],

    translation: [
      "Sofia ota-onasi va ikki akasi bilan kichik qishloqda yashardi. U bolaligida kechalari yulduzlarga qarashni yaxshi ko‘rardi. U ko‘pincha koinot va sayyoralar haqidagi kitoblarni o‘qirdi. Uning eng katta orzusi astronavt bo‘lish va bir kun kelib koinotga sayohat qilish edi. Ba’zi odamlar bu orzuni juda katta deb o‘ylashardi, ammo Sofia undan voz kechishni istamasdi.",

      "Maktabda Sofia, ayniqsa, tabiiy fanlar va matematikadan qattiq shug‘ullanardi. Ba’zan bu fanlar unga qiyin tuyulardi, ammo u hech qachon harakat qilishdan to‘xtamasdi. Darslardan keyin u koinot haqidagi videolarni tomosha qilib, yangi narsalarni o‘rganardi. Uning tabiiy fanlar o‘qituvchisi qiziqishini payqab, unga tez-tez qo‘shimcha kitoblar berardi. Shuningdek, u Sofiaga o‘ziga ishonishni aytardi.",

      "Sofia maktabni tugatgach, universitetda o‘qish uchun katta shaharga ko‘chib o‘tdi. Hayot har doim ham oson emas edi. U oilasini sog‘inardi va uzoq o‘qish kunlaridan keyin ba’zan charchardi. Biroq u yangi do‘stlar orttirdi va ilmiy to‘garakka qo‘shildi. Ular kichik loyihalar ustida ishlashdi va birgalikda oddiy mashinalar yasashni o‘rganishdi.",

      "Yillar o‘tib, Sofia kosmik markazda olima bo‘ldi. U hali astronavt emas edi, ammo orzusi sari harakat qilayotgan edi. U qishlog‘ida yulduzlarga qaragan kichkina qizaloqni esladi. Sofia katta orzular vaqt, mehnat va sabr talab qilishini tushundi. U o‘z sayohatini davom ettirishga tayyor edi."
    ],

    vocab: [
      ["astronaut", "astronavt"],
      ["space", "koinot"],
      ["planet", "sayyora"],
      ["give up", "voz kechmoq"],
      ["work hard", "qattiq mehnat qilmoq"],
      ["believe in yourself", "o‘zingga ishonmoq"],
      ["university", "universitet"],
      ["miss", "sog‘inmoq"],
      ["science club", "ilmiy to‘garak"],
      ["project", "loyiha"],
      ["patience", "sabr"],
      ["journey", "sayohat, yo‘l"]
    ],

    mcq: [
      {
        question: "What was Sofia's biggest dream?",
        options: [
          "To become a teacher",
          "To become an astronaut",
          "To become a doctor"
        ],
        answer: 1
      },
      {
        question: "Which subjects did Sofia work hard in?",
        options: [
          "Science and mathematics",
          "History and art",
          "Music and geography"
        ],
        answer: 0
      },
      {
        question: "What did Sofia do after moving to the city?",
        options: [
          "She started working in a shop",
          "She stopped studying",
          "She joined a science club"
        ],
        answer: 2
      },
      {
        question: "What did Sofia learn about big dreams?",
        options: [
          "They happen without effort",
          "They take time, hard work, and patience",
          "They are always easy to achieve"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Sofia wanted to become an {{astronaut}}.",
        "She loved reading books about space and {{planets}}.",
        "Her science teacher gave her extra {{books}}.",
        "She moved to a big city to study at a {{university}}.",
        "Sofia joined a {{science club}}.",
        "She learned that big dreams need hard work and {{patience}}."
      ]
    }
  },

  {
    id: "a2-18",
    level: "A2",
    title: "The Life of Amelia Earhart",

    text: [
      "Amelia Earhart was born in 1897 in the United States. As a child, she was different from many other girls. She loved climbing trees, riding horses, and trying new things. She was also interested in machines and adventures. At that time, many people thought flying was only for men, but Amelia had her own ideas.",

      "In 1920, Amelia went to an air show with her family. She watched a plane fly over the field and felt very excited. After that day, she wanted to learn how to fly. She worked hard to save money for flying lessons. Her first teacher was a woman named Neta Snook. Amelia learned quickly and soon bought her own small plane.",

      "In 1928, Amelia became the first woman to fly across the Atlantic Ocean as a passenger. Four years later, she flew across the ocean alone. This was a very important moment in aviation history. People around the world read about her flights. She became famous and showed women that they could do great things.",

      "In 1937, Amelia started a long flight around the world with her navigator, Fred Noonan. During the journey, their plane disappeared over the Pacific Ocean. Search teams looked for them, but they never found Amelia or Fred. Even today, people remember her courage and love of flying. Her story still inspires many young people."
    ],

    translation: [
      "Amelia Earhart 1897-yilda AQShda tug‘ilgan. Bolaligida u boshqa ko‘plab qizlardan farq qilardi. U daraxtlarga chiqishni, ot minishni va yangi narsalarni sinab ko‘rishni yaxshi ko‘rardi. Shuningdek, u mashinalar va sarguzashtlarga qiziqardi. O‘sha paytda ko‘pchilik uchish faqat erkaklar uchun deb o‘ylardi, ammo Amelianing o‘z qarashlari bor edi.",

      "1920-yilda Amelia oilasi bilan avia-shouga bordi. U samolyotning maydon ustidan uchib o‘tishini tomosha qildi va juda hayajonlandi. O‘sha kundan keyin u uchishni o‘rganishni xohladi. U uchish darslari uchun pul yig‘ish maqsadida qattiq mehnat qildi. Uning birinchi o‘qituvchisi Neta Snook ismli ayol edi. Amelia tez o‘rgandi va ko‘p o‘tmay o‘zining kichik samolyotini sotib oldi.",

      "1928-yilda Amelia yo‘lovchi sifatida Atlantika okeani ustidan uchgan birinchi ayol bo‘ldi. To‘rt yil o‘tib, u okean ustidan yolg‘iz uchib o‘tdi. Bu aviatsiya tarixidagi juda muhim voqea edi. Butun dunyodagi odamlar uning parvozlari haqida o‘qishdi. U mashhur bo‘ldi va ayollarga ham katta ishlarni amalga oshirish mumkinligini ko‘rsatdi.",

      "1937-yilda Amelia navigatori Fred Noonan bilan dunyo bo‘ylab uzoq parvozni boshladi. Safar davomida ularning samolyoti Tinch okeani ustida yo‘qolib qoldi. Qidiruv guruhlari ularni izlashdi, ammo Amelia va Fredni hech qachon topa olishmadi. Bugungi kunda ham odamlar uning jasorati va uchishga bo‘lgan muhabbatini eslashadi. Uning hikoyasi hali ham ko‘plab yoshlarni ilhomlantiradi."
    ],

    vocab: [
      ["climb", "tirmashib chiqmoq"],
      ["adventure", "sarguzasht"],
      ["air show", "aviashou"],
      ["save money", "pul yig‘moq"],
      ["flying lesson", "uchish darsi"],
      ["passenger", "yo‘lovchi"],
      ["alone", "yolg‘iz"],
      ["aviation", "aviatsiya"],
      ["navigator", "navigator, yo‘l ko‘rsatuvchi"],
      ["disappear", "yo‘qolmoq"],
      ["search team", "qidiruv guruhi"],
      ["courage", "jasorat"]
    ],

    mcq: [
      {
        question: "When was Amelia Earhart born?",
        options: [
          "In 1897",
          "In 1920",
          "In 1937"
        ],
        answer: 0
      },
      {
        question: "What made Amelia want to learn how to fly?",
        options: [
          "A book about planes",
          "An air show",
          "A trip to another country"
        ],
        answer: 1
      },
      {
        question: "What did Amelia do in 1932?",
        options: [
          "She bought her first plane",
          "She flew around the world",
          "She flew across the Atlantic Ocean alone"
        ],
        answer: 2
      },
      {
        question: "What happened during her flight around the world?",
        options: [
          "Her plane disappeared over the Pacific Ocean",
          "She returned home safely",
          "She stopped in every country"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Amelia Earhart was born in {{1897}}.",
        "She watched a plane at an {{air show}} in 1920.",
        "Her first flying teacher was {{Neta Snook}}.",
        "In 1928, she flew across the Atlantic as a {{passenger}}.",
        "Her navigator was {{Fred Noonan}}.",
        "Their plane disappeared over the {{Pacific Ocean}}."
      ]
    }
  },

  {
    id: "a2-19",
    level: "A2",
    title: "A Young Inventor's Story",

    text: [
      "Leo was a fourteen-year-old boy who loved making things. He often used old boxes, bottles, and pieces of wood to build small toys. His parents sometimes found his projects on the kitchen table, but they were happy to see his interest. Leo always wanted to create something useful for people.",

      "One summer, Leo visited his grandmother in a small village. He noticed that she had to carry heavy bags of water from a well to her house. The walk was not very long, but it was difficult for her. Leo wanted to help, so he started thinking about a simple machine that could carry the water for her.",

      "When he returned home, Leo drew some pictures and made a plan. He used an old bicycle, two small wheels, and a large box. At first, the machine did not work well. One wheel came off, and the box fell to the ground. Leo felt disappointed, but he did not stop. He asked his father for help and tried again.",

      "After several days, Leo finished his invention. It was a small cart that could carry two large water containers. He took it to his grandmother's house, and she was very happy. Leo learned that a good invention did not have to be expensive or difficult. Sometimes, a simple idea could make someone's life easier."
    ],

    translation: [
      "Leo narsalar yasashni yaxshi ko‘radigan o‘n to‘rt yoshli bola edi. U ko‘pincha eski qutilar, butilkalar va yog‘och bo‘laklaridan kichik o‘yinchoqlar yasardi. Ota-onasi ba’zan uning loyihalarini oshxona stolida ko‘rishardi, ammo uning qiziqishini ko‘rib xursand bo‘lishardi. Leo har doim odamlar uchun foydali biror narsa yaratishni xohlardi.",

      "Bir yozda Leo kichik qishloqda yashaydigan buvisinikiga bordi. U buvisi quduqdan uyigacha og‘ir suv idishlarini ko‘tarib borishiga e’tibor berdi. Yo‘l unchalik uzoq emas edi, ammo buvisi uchun qiyin edi. Leo unga yordam berishni xohladi, shuning uchun suvni uning o‘rniga tashiy oladigan oddiy qurilma haqida o‘ylay boshladi.",

      "Uyiga qaytgach, Leo bir nechta rasm chizdi va reja tuzdi. U eski velosiped, ikkita kichik g‘ildirak va katta qutidan foydalandi. Avvaliga qurilma yaxshi ishlamadi. G‘ildiraklardan biri chiqib ketdi va quti yerga tushdi. Leo hafsalasi pir bo‘ldi, ammo to‘xtamadi. U otasidan yordam so‘radi va yana urinib ko‘rdi.",

      "Bir necha kundan keyin Leo o‘z ixtirosini tugatdi. Bu ikkita katta suv idishini tashiy oladigan kichik aravacha edi. U uni buvisining uyiga olib bordi va buvisi juda xursand bo‘ldi. Leo yaxshi ixtiro qimmat yoki murakkab bo‘lishi shart emasligini tushundi. Ba’zan oddiy g‘oya kimningdir hayotini osonlashtirishi mumkin."
    ],

    vocab: [
      ["inventor", "ixtirochi"],
      ["build", "yasamoq, qurmoq"],
      ["piece", "bo‘lak"],
      ["useful", "foydali"],
      ["well", "quduq"],
      ["machine", "mashina, qurilma"],
      ["draw", "rasm chizmoq"],
      ["wheel", "g‘ildirak"],
      ["disappointed", "hafsalasi pir bo‘lgan"],
      ["invention", "ixtiro"],
      ["cart", "aravacha"],
      ["expensive", "qimmat"]
    ],

    mcq: [
      {
        question: "What did Leo enjoy doing?",
        options: [
          "Making things",
          "Playing football",
          "Cooking food"
        ],
        answer: 0
      },
      {
        question: "What problem did Leo notice at his grandmother's house?",
        options: [
          "She had no food",
          "She had to carry heavy water containers",
          "She could not ride a bicycle"
        ],
        answer: 1
      },
      {
        question: "What did Leo use to make his machine?",
        options: [
          "A new car and a motor",
          "A wooden boat and a rope",
          "An old bicycle, wheels, and a box"
        ],
        answer: 2
      },
      {
        question: "What did Leo learn from his invention?",
        options: [
          "Good inventions must be expensive",
          "Simple ideas can make life easier",
          "It is better not to try difficult things"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Leo was a {{fourteen}}-year-old boy.",
        "He visited his grandmother in a small {{village}}.",
        "His grandmother carried water from a {{well}}.",
        "Leo used an old {{bicycle}} to make his machine.",
        "His invention was a small {{cart}}.",
        "The cart could carry two large water {{containers}}."
      ]
    }
  },

  {
    id: "a2-20",
    level: "A2",
    title: "From a Small Village to the World",

    text: [
      "Adam grew up in a small village with his parents and younger sister. His family did not have much money, and there was only one small school in the village. Adam loved learning, especially English. He often borrowed books from his school library and studied new words at home. He dreamed of visiting other countries and meeting people from different places.",

      "When Adam was fifteen, his English teacher told him about a free online learning website. Adam was very excited. He started using it every evening after school. Sometimes the internet was slow, and he could not watch the lessons. However, he did not give up. He also practised English with his friends and listened to English stories.",

      "A few years later, Adam received a scholarship to study at a university in another country. It was his first time travelling by plane. He felt nervous, but he was also happy. At university, he met students from many countries. They shared their ideas, learned from each other, and became good friends. Adam also joined a student group that helped children in poor villages.",

      "After finishing university, Adam started an online project to help young people learn for free. His project reached students in many countries. He never forgot his small village or the people who helped him. Adam believed that where you come from does not decide where you can go. With education, effort, and hope, people can build a better future."
    ],

    translation: [
      "Adam ota-onasi va singlisi bilan kichik qishloqda ulg‘aydi. Uning oilasida ko‘p pul yo‘q edi va qishloqda faqat bitta kichik maktab bor edi. Adam bilim olishni, ayniqsa ingliz tilini o‘rganishni yaxshi ko‘rardi. U tez-tez maktab kutubxonasidan kitoblar olib, uyda yangi so‘zlarni o‘rganardi. U boshqa mamlakatlarga borishni va turli joylardan kelgan insonlar bilan uchrashishni orzu qilardi.",

      "Adam o‘n besh yoshga kirganida, ingliz tili o‘qituvchisi unga bepul onlayn ta’lim sayti haqida aytdi. Adam juda xursand bo‘ldi. U har kuni kechqurun maktabdan keyin undan foydalanishni boshladi. Ba’zan internet sekin ishlardi va u darslarni tomosha qila olmasdi. Biroq u taslim bo‘lmadi. Shuningdek, do‘stlari bilan ingliz tilini mashq qildi va inglizcha hikoyalarni tingladi.",

      "Bir necha yil o‘tib, Adam boshqa mamlakatdagi universitetda o‘qish uchun grant oldi. Bu uning samolyotda birinchi marta sayohat qilishi edi. U biroz hayajonlandi, ammo ayni paytda xursand ham edi. Universitetda u ko‘plab mamlakatlardan kelgan talabalar bilan tanishdi. Ular o‘z fikrlarini bo‘lishishdi, bir-birlaridan o‘rganishdi va yaxshi do‘stlarga aylanishdi. Adam kambag‘al qishloqlardagi bolalarga yordam beradigan talabalar guruhiga ham qo‘shildi.",

      "Universitetni tugatgach, Adam yoshlarga bepul ta’lim olishda yordam berish uchun onlayn loyiha boshladi. Uning loyihasi ko‘plab mamlakatlardagi o‘quvchilarga yetib bordi. U o‘zining kichik qishlog‘ini va unga yordam bergan insonlarni hech qachon unutmadi. Adam insonning qayerdan kelgani uning qayerga erishishini belgilamasligiga ishonardi. Ta’lim, harakat va umid bilan insonlar yaxshiroq kelajak qura oladi."
    ],

    vocab: [
      ["grow up", "ulg‘aymoq"],
      ["borrow", "qarzga olmoq"],
      ["library", "kutubxona"],
      ["online", "onlayn"],
      ["give up", "taslim bo‘lmoq"],
      ["scholarship", "grant, stipendiya"],
      ["nervous", "hayajonlangan"],
      ["share", "bo‘lishmoq"],
      ["each other", "bir-birini, bir-biriga"],
      ["reach", "yetib bormoq"],
      ["effort", "harakat, sa'y-harakat"],
      ["future", "kelajak"]
    ],

    mcq: [
      {
        question: "What did Adam love learning?",
        options: [
          "French",
          "English",
          "History"
        ],
        answer: 1
      },
      {
        question: "What did Adam's English teacher tell him about?",
        options: [
          "A free online learning website",
          "A new school in another city",
          "A sports competition"
        ],
        answer: 0
      },
      {
        question: "How did Adam go to university in another country?",
        options: [
          "He won a sports prize",
          "His family paid for everything",
          "He received a scholarship"
        ],
        answer: 2
      },
      {
        question: "What did Adam start after university?",
        options: [
          "A travel company",
          "A free online learning project",
          "A new school in his village"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Adam grew up in a small {{village}}.",
        "He often borrowed books from the school {{library}}.",
        "His teacher told him about a free online learning {{website}}.",
        "Adam received a {{scholarship}} to study abroad.",
        "At university, he met students from many {{countries}}.",
        "After university, he started a free online learning {{project}}."
      ]
    }
  },

  {
    id: "a2-21",
    level: "A2",
    title: "The Story of the Great Wall",

    text: [
      "The Great Wall of China is one of the most famous places in the world. It is a very long wall in northern China. People built different parts of it many years ago. They wanted to protect their towns and farms from enemy attacks. The wall went over mountains, across valleys, and through the countryside.",

      "The first walls were not all built at the same time. Different rulers built them to protect their own areas. Later, in the  third century BC, the first emperor of China ordered workers to connect many of these walls. This made a much longer wall. It was not easy to build because workers had to carry heavy stones and other materials.",

      "Over the years, people repaired and changed the wall. Some parts had small towers where soldiers could watch the land. They could also send messages when they saw danger. Many workers spent a long time building and repairing it. Life was difficult for them, especially in cold weather and high mountains.",

      "Today, the Great Wall is a popular place for visitors from around the world. People walk along it, take photos, and enjoy the beautiful views. It is also an important part of Chinese history. The wall reminds us of the people who built it and the hard work they did many years ago."
    ],

    translation: [
      "Buyuk Xitoy devori dunyodagi eng mashhur joylardan biridir. U Xitoyning shimolida joylashgan juda uzun devordir. Odamlar uning turli qismlarini ko‘p yillar oldin qurishgan. Ular o‘z shaharlari va fermalarini dushman hujumlaridan himoya qilishni xohlashgan. Devor tog‘lar ustidan, vodiylar bo‘ylab va qishloq hududlaridan o‘tgan.",

      "Birinchi devorlarning barchasi bir vaqtda qurilmagan. Turli hukmdorlar o‘z hududlarini himoya qilish uchun devorlar qurishgan. Keyinchalik, miloddan avvalgi uchinchi asrda Xitoyning birinchi imperatori ishchilarga ushbu devorlarning ko‘p qismini birlashtirishni buyurgan. Natijada ancha uzun devor paydo bo‘lgan. Uni qurish oson bo‘lmagan, chunki ishchilar og‘ir toshlar va boshqa qurilish materiallarini tashishlari kerak edi.",

      "Yillar davomida odamlar devorni ta’mirlashgan va o‘zgartirishgan. Ayrim qismlarida askarlar hududni kuzatishi uchun kichik minoralar bo‘lgan. Ular xavfni ko‘rganlarida xabarlar ham yuborishlari mumkin edi. Ko‘plab ishchilar uni qurish va ta’mirlash uchun uzoq vaqt sarflashgan. Ayniqsa, sovuq havoda va baland tog‘larda ularning hayoti qiyin bo‘lgan.",

      "Bugungi kunda Buyuk Xitoy devori butun dunyodan kelgan sayyohlar uchun mashhur joydir. Odamlar uning ustida sayr qilishadi, suratga tushishadi va go‘zal manzaralardan zavqlanishadi. Shuningdek, u Xitoy tarixining muhim bir qismidir. Devor bizga uni qurgan insonlarni va ularning ko‘p yillar oldingi mashaqqatli mehnatini eslatadi."
    ],

    vocab: [
      ["wall", "devor"],
      ["protect", "himoya qilmoq"],
      ["enemy", "dushman"],
      ["attack", "hujum"],
      ["ruler", "hukmdor"],
      ["emperor", "imperator"],
      ["connect", "birlashtirmoq"],
      ["stone", "tosh"],
      ["repair", "ta’mirlamoq"],
      ["tower", "minora"],
      ["soldier", "askar"],
      ["visitor", "tashrif buyuruvchi"]
    ],

    mcq: [
      {
        question: "Where is the Great Wall of China?",
        options: [
          "In northern China",
          "In southern Japan",
          "In western India"
        ],
        answer: 0
      },
      {
        question: "Why did people build the first walls?",
        options: [
          "To help people find water",
          "To protect towns and farms",
          "To make roads for visitors"
        ],
        answer: 1
      },
      {
        question: "What did soldiers use the small towers for?",
        options: [
          "To grow food",
          "To sleep during the day",
          "To watch the land and send messages"
        ],
        answer: 2
      },
      {
        question: "Why do people visit the Great Wall today?",
        options: [
          "To enjoy the views and learn about history",
          "To live inside the towers",
          "To build new parts of the wall"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "The Great Wall is in northern {{China}}.",
        "People built walls to {{protect}} their towns and farms.",
        "The first emperor ordered workers to {{connect}} many walls.",
        "Workers carried heavy {{stones}} and other materials.",
        "Some parts of the wall had small {{towers}}.",
        "Today, many {{visitors}} come to see the wall."
      ]
    }
  },

  {
    id: "a2-22",
    level: "A2",
    title: "Festivals Around the World",

    text: [
      "People around the world celebrate many different festivals. These special days bring families and friends together. Some festivals are about religion, while others celebrate history, music, or the seasons. During these events, people often wear special clothes, prepare traditional food, and enjoy time with others.",

      "In India, many people celebrate Diwali, the Festival of Lights. Families clean and decorate their homes with small lights. They also share sweets and visit relatives. At night, the streets and houses look beautiful with colourful lights. It is a happy time when people spend time together.",

      "In Brazil, people celebrate Carnival with music, dancing, and colourful clothes. Many people join large street parties and watch dancers in bright costumes. The music is loud, and everyone has a good time. In Spain, people celebrate La Tomatina, a festival where people throw tomatoes at each other in the streets.",

      "Every festival is different, but they all bring people together. They help families and communities share happy moments and keep their traditions alive. Festivals are also a great way for visitors to learn about other cultures. When people visit a new country, joining a local festival can be a wonderful experience."
    ],

    translation: [
      "Dunyo bo‘ylab odamlar turli bayramlarni nishonlashadi. Bu maxsus kunlar oila a’zolari va do‘stlarni bir joyga to‘playdi. Ba’zi festivallar din bilan bog‘liq bo‘lsa, boshqalari tarix, musiqa yoki fasllarni nishonlaydi. Bunday tadbirlar davomida odamlar ko‘pincha maxsus kiyimlar kiyishadi, milliy taomlar tayyorlashadi va boshqalar bilan vaqtlarini maroqli o‘tkazishadi.",

      "Hindistonda ko‘plab odamlar Chiroqlar bayrami — Diwalini nishonlashadi. Oilalar uylarini tozalashadi va kichik chiroqlar bilan bezatishadi. Shuningdek, ular shirinliklarni bo‘lishishadi va qarindoshlarini ko‘rgani borishadi. Kechasi ko‘chalar va uylar rang-barang chiroqlar bilan chiroyli ko‘rinadi. Bu odamlar birga vaqt o‘tkazadigan quvonchli davrdir.",

      "Braziliyada odamlar Karnavalni musiqa, raqs va rang-barang kiyimlar bilan nishonlashadi. Ko‘pchilik katta ko‘cha bayramlarida qatnashadi va yorqin liboslar kiygan raqqoslarni tomosha qiladi. Musiqa baland yangraydi va hamma vaqtini maroqli o‘tkazadi. Ispaniyada esa odamlar La Tomatina bayramini nishonlashadi. Bu festivalda odamlar ko‘chalarda bir-birlariga pomidor otishadi.",

      "Har bir festival o‘ziga xos, ammo ularning barchasi odamlarni birlashtiradi. Ular oilalar va jamoalarga quvonchli lahzalarni baham ko‘rishga hamda an’analarini saqlab qolishga yordam beradi. Festivallar tashrif buyuruvchilar uchun boshqa madaniyatlarni o‘rganishning ham ajoyib usulidir. Odamlar yangi mamlakatga borganlarida, mahalliy festivalda qatnashish ajoyib tajriba bo‘lishi mumkin."
    ],

    vocab: [
      ["celebrate", "nishonlamoq"],
      ["festival", "festival, bayram"],
      ["special", "maxsus, alohida"],
      ["traditional", "an’anaviy"],
      ["decorate", "bezatmoq"],
      ["relative", "qarindosh"],
      ["colourful", "rang-barang"],
      ["costume", "libos, kostyum"],
      ["community", "jamoa"],
      ["tradition", "an’ana"],
      ["culture", "madaniyat"],
      ["experience", "tajriba"]
    ],

    mcq: [
      {
        question: "What do festivals often bring together?",
        options: [
          "Only teachers and students",
          "Families and friends",
          "People from one school only"
        ],
        answer: 1
      },
      {
        question: "What is Diwali also called?",
        options: [
          "The Festival of Lights",
          "The Festival of Music",
          "The Festival of Food"
        ],
        answer: 0
      },
      {
        question: "What do people do during Carnival in Brazil?",
        options: [
          "Build snowmen",
          "Paint their houses",
          "Dance and enjoy music"
        ],
        answer: 2
      },
      {
        question: "What can visitors learn from local festivals?",
        options: [
          "How to build houses",
          "Other cultures and traditions",
          "How to drive in a new country"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Festivals bring families and {{friends}} together.",
        "Diwali is known as the Festival of {{Lights}}.",
        "During Diwali, families decorate their {{homes}}.",
        "People celebrate Carnival in {{Brazil}}.",
        "La Tomatina is a festival in {{Spain}}.",
        "Festivals help people keep their {{traditions}} alive."
      ]
    }
  },

  {
    id: "a2-23",
    level: "A2",
    title: "How Chocolate Became Popular",

    text: [
      "Today, chocolate is one of the most popular sweets in the world. People enjoy it in cakes, ice cream, drinks, and many other foods. But chocolate has a long history. Hundreds of years ago, people in Central America used cocoa beans to make a special drink. It was very different from the sweet chocolate we eat today.",

      "The Maya and Aztec people knew how to use cocoa beans. They made a dark drink from them and sometimes added spices. The drink was not sweet, and it often had a strong taste. Cocoa beans were very valuable to these people. They were also used to buy and sell things.",

      "In the 1500s, Europeans learned about cocoa after Spanish travellers brought it from the Americas. At first, the drink was still bitter. Later, people started adding sugar and other ingredients to make it sweeter. Chocolate became popular among rich families in Europe. However, it was expensive, so not everyone could enjoy it.",

      "Many years later, new machines made chocolate easier and cheaper to produce. People could now buy chocolate bars and other chocolate products in shops. Today, there are many kinds of chocolate, such as dark, milk, and white chocolate. It has become a favourite treat for millions of people around the world."
    ],

    translation: [
      "Bugungi kunda shokolad dunyodagi eng mashhur shirinliklardan biridir. Odamlar undan tortlar, muzqaymoqlar, ichimliklar va boshqa ko‘plab taomlarda foydalanishadi. Ammo shokolad uzoq tarixga ega. Yuzlab yillar oldin Markaziy Amerikadagi odamlar kakao donalaridan maxsus ichimlik tayyorlashgan. U bugungi kunda biz yeydigan shirin shokoladdan juda farq qilgan.",

      "Mayya va Aztek xalqlari kakao donalaridan qanday foydalanishni bilishgan. Ular ulardan to‘q rangli ichimlik tayyorlashgan va ba’zan unga ziravorlar qo‘shishgan. Bu ichimlik shirin bo‘lmagan va ko‘pincha kuchli ta’mga ega bo‘lgan. Kakao donalari bu xalqlar uchun juda qimmatli edi. Ulardan narsalarni sotib olish va sotishda ham foydalanishgan.",

      "1500-yillarda ispan sayohatchilari Amerikadan kakao olib kelganlaridan keyin yevropaliklar u haqida bilib olishdi. Dastlab ichimlik hali ham achchiq edi. Keyinchalik odamlar uni shirinroq qilish uchun shakar va boshqa masalliqlar qo‘sha boshlashdi. Shokolad Yevropadagi boy oilalar orasida mashhur bo‘ldi. Biroq u qimmat bo‘lgani uchun hamma ham undan bahramand bo‘la olmasdi.",

      "Ko‘p yillar o‘tib, yangi mashinalar shokoladni tayyorlashni osonroq va arzonroq qildi. Endi odamlar do‘konlardan shokolad batonchalari va boshqa shokolad mahsulotlarini sotib olishlari mumkin edi. Bugungi kunda qora, sutli va oq shokolad kabi ko‘plab turlari mavjud. U butun dunyo bo‘ylab millionlab insonlarning sevimli shirinligiga aylangan."
    ],

    vocab: [
      ["sweet", "shirinlik"],
      ["cocoa bean", "kakao donasi"],
      ["Central America", "Markaziy Amerika"],
      ["dark", "to‘q rangli, qora"],
      ["spice", "ziravor"],
      ["valuable", "qimmatli"],
      ["traveller", "sayohatchi"],
      ["bitter", "achchiq"],
      ["ingredient", "masalliq, tarkibiy qism"],
      ["produce", "ishlab chiqarmoq"],
      ["chocolate bar", "shokolad batonchasi"],
      ["treat", "mazali shirinlik, tansiq yegulik"]
    ],

    mcq: [
      {
        question: "What did people in Central America use to make an early chocolate drink?",
        options: [
          "Milk and sugar",
          "Cocoa beans",
          "Coffee beans"
        ],
        answer: 1
      },
      {
        question: "What did the Maya and Aztec people sometimes add to their chocolate drink?",
        options: [
          "Spices",
          "Ice cream",
          "Honey and milk"
        ],
        answer: 0
      },
      {
        question: "Why could not everyone enjoy chocolate in Europe at first?",
        options: [
          "It was difficult to find",
          "It was not sweet",
          "It was expensive"
        ],
        answer: 2
      },
      {
        question: "What made chocolate cheaper and easier to produce?",
        options: [
          "New machines",
          "More travellers",
          "New kinds of cocoa beans"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "People in Central America used {{cocoa beans}} to make an early drink.",
        "The Maya and Aztec people sometimes added {{spices}}.",
        "Cocoa beans were very {{valuable}}.",
        "Spanish {{travellers}} brought cocoa to Europe.",
        "People added {{sugar}} to make chocolate sweeter.",
        "New {{machines}} made chocolate cheaper to produce."
      ]
    }
  },

  {
    id: "a2-24",
    level: "A2",
    title: "The Magic Library",

    text: [
      "One rainy afternoon, Lily was walking home from school when she saw a small old building. She had never noticed it before. A sign above the door said, \"The Magic Library\". Lily was curious, so she opened the door and went inside. There were hundreds of books on tall shelves, but the room was very quiet.",

      "An old woman stood behind a desk. She smiled and asked Lily if she wanted to read a special book. Lily said yes, and the woman gave her a blue book with a golden star on its cover. When Lily opened it, a bright light filled the room. Suddenly, she was standing in a beautiful forest with tall trees and colourful flowers.",

      "Lily walked along a small path and saw a little fox near a tree. The fox could talk! It told her that the forest was in danger because a magic stone was missing. Lily wanted to help. She followed the fox to a small river and found the stone under a large rock. She picked it up and gave it to the fox.",

      "A moment later, Lily was back in the library. The old woman thanked her and smiled. Lily looked at the blue book again, but its pages were now empty. She left the library feeling excited. She wanted to return the next day and discover another story. Perhaps every book in the library had its own secret world."
    ],

    translation: [
      "Bir yomg‘irli tushdan keyin Lily maktabdan uyiga qaytayotganida kichkina eski binoni ko‘rib qoldi. U ilgari bu binoni hech qachon payqamagan edi. Eshik ustidagi yozuvda \"Sehrli kutubxona\" deb yozilgan edi. Lily qiziqib qoldi, shuning uchun eshikni ochib ichkariga kirdi. Baland javonlarda yuzlab kitoblar bor edi, ammo xona juda sokin edi.",

      "Stol ortida keksa ayol turardi. U jilmayib, Lilydan maxsus kitob o‘qishni xohlash-xohlamasligini so‘radi. Lily rozi bo‘ldi va ayol unga muqovasida oltin yulduz bo‘lgan ko‘k kitob berdi. Lily uni ochganida, yorqin nur xonani to‘ldirdi. Birdan u baland daraxtlar va rang-barang gullar bor go‘zal o‘rmonda turganini ko‘rdi.",

      "Lily kichik so‘qmoq bo‘ylab yurdi va daraxt yonida kichkina tulkini ko‘rdi. Tulkicha gapira olardi! U Liliga sehrli tosh yo‘qolgani sababli o‘rmon xavf ostida ekanini aytdi. Lily yordam berishni xohladi. U tulkining ortidan kichik daryogacha bordi va katta tosh tagidan sehrli toshni topdi. U toshni olib, tulkiga berdi.",

      "Bir lahzadan keyin Lily yana kutubxonada edi. Keksa ayol unga rahmat aytib, jilmaydi. Lily ko‘k kitobga yana qaradi, ammo uning sahifalari endi bo‘sh edi. U kutubxonadan hayajonlangan holda chiqdi. U ertasi kuni qaytib, boshqa bir hikoyani kashf qilishni xohladi. Balki kutubxonadagi har bir kitobning o‘ziga xos sirli olami bordir."
    ],

    vocab: [
      ["rainy", "yomg‘irli"],
      ["building", "bino"],
      ["curious", "qiziquvchan"],
      ["shelf", "javon"],
      ["special", "maxsus"],
      ["bright", "yorqin"],
      ["forest", "o‘rmon"],
      ["path", "so‘qmoq, yo‘l"],
      ["fox", "tulki"],
      ["in danger", "xavf ostida"],
      ["missing", "yo‘qolgan"],
      ["discover", "kashf qilmoq"]
    ],

    mcq: [
      {
        question: "What did Lily see on her way home?",
        options: [
          "A new school",
          "A small old building",
          "A beautiful garden"
        ],
        answer: 1
      },
      {
        question: "What was on the cover of the blue book?",
        options: [
          "A golden star",
          "A red flower",
          "A silver moon"
        ],
        answer: 0
      },
      {
        question: "Why was the forest in danger?",
        options: [
          "The trees were falling",
          "The river was dry",
          "A magic stone was missing"
        ],
        answer: 2
      },
      {
        question: "What happened to the blue book at the end?",
        options: [
          "It disappeared",
          "Its pages became empty",
          "It changed into a red book"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Lily found the Magic Library on a {{rainy}} afternoon.",
        "An old woman gave her a {{blue}} book.",
        "The book took Lily to a beautiful {{forest}}.",
        "A little {{fox}} asked Lily for help.",
        "She found the magic stone under a large {{rock}}.",
        "At the end, the book's pages were {{empty}}."
      ]
    }
  },

  {
    id: "a2-25",
    level: "A2",
    title: "The Unexpected Guest",

    text: [
      "It was a cold Saturday evening, and Emma was at home with her younger brother, Jack. Their parents had gone to visit some friends. Emma was making sandwiches in the kitchen while Jack was watching television. Suddenly, someone knocked on the front door. They were not expecting anyone that evening.",

      "Emma opened the door and saw an old man standing outside. He was wearing a long coat and carrying a small black bag. He asked if he could come inside because he was lost and needed to use a phone. Emma felt a little nervous, but she invited him in and gave him a glass of water.",

      "The man thanked her and explained that he was looking for a house nearby. He took a small photograph from his bag and showed it to Emma. It was a picture of her grandfather when he was young. Emma was surprised. The man explained that he had been her grandfather's best friend many years ago, but they had lost contact.",

      "Emma called her grandfather and told him about the visitor. A few minutes later, her grandfather arrived and was very happy to see his old friend. They sat together, talked about their childhood, and laughed at old memories. Emma and Jack listened with interest. What began as a strange evening became a very special one."
    ],

    translation: [
      "Shanba kuni sovuq bir oqshom edi va Emma uyda ukasi Jack bilan birga edi. Ularning ota-onasi do‘stlarinikiga mehmonga ketishgan edi. Emma oshxonada sendvich tayyorlayotgan, Jack esa televizor ko‘rayotgan edi. Birdan kimdir kirish eshigini taqillatdi. Ular o‘sha oqshom hech kimni kutishmayotgan edi.",

      "Emma eshikni ochdi va tashqarida bir keksa odam turganini ko‘rdi. U uzun palto kiygan va kichkina qora sumka ko‘tarib olgan edi. U adashib qolganini va telefondan foydalanishi kerakligini aytib, ichkariga kirishga ruxsat so‘radi. Emma biroz xavotirlandi, ammo uni ichkariga taklif qildi va bir stakan suv berdi.",

      "Erkak unga rahmat aytdi va yaqin atrofdagi bir uyni qidirayotganini tushuntirdi. U sumkasidan kichkina surat olib, Emmaga ko‘rsatdi. Bu uning bobosi yoshligidagi surat edi. Emma hayratda qoldi. Erkak ko‘p yillar oldin bobosining eng yaqin do‘sti bo‘lganini, ammo keyinchalik ular aloqani yo‘qotishganini tushuntirdi.",

      "Emma bobosiga qo‘ng‘iroq qilib, mehmon haqida aytdi. Bir necha daqiqadan keyin bobosi yetib keldi va eski do‘stini ko‘rib juda xursand bo‘ldi. Ular birga o‘tirib, bolaliklari haqida suhbatlashishdi va eski xotiralar ustidan kulishdi. Emma va Jack ularni qiziqish bilan tinglashdi. G‘alati boshlangan oqshom juda o‘zgacha oqshomga aylandi."
    ],

    vocab: [
      ["unexpected", "kutilmagan"],
      ["knock", "taqillatmoq"],
      ["front door", "kirish eshigi"],
      ["coat", "palto"],
      ["lost", "adashgan, yo‘qolgan"],
      ["invite", "taklif qilmoq"],
      ["photograph", "surat"],
      ["surprised", "hayratlangan"],
      ["best friend", "eng yaqin do‘st"],
      ["lose contact", "aloqani yo‘qotmoq"],
      ["memory", "xotira"],
      ["childhood", "bolalik"]
    ],

    mcq: [
      {
        question: "Where were Emma and Jack's parents?",
        options: [
          "At work",
          "Visiting some friends",
          "At the supermarket"
        ],
        answer: 1
      },
      {
        question: "Why did the old man ask to come inside?",
        options: [
          "He was lost and needed a phone",
          "He wanted to watch television",
          "He wanted to buy some food"
        ],
        answer: 0
      },
      {
        question: "Who was in the photograph?",
        options: [
          "Emma's father",
          "Jack's teacher",
          "Emma's grandfather"
        ],
        answer: 2
      },
      {
        question: "How did the evening end?",
        options: [
          "The old man left without speaking",
          "The grandfather met his old friend",
          "Emma and Jack went to school"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Emma was at home with her younger brother, {{Jack}}.",
        "The unexpected guest was an {{old man}}.",
        "He carried a small black {{bag}}.",
        "The man showed Emma a {{photograph}} of her grandfather.",
        "He had been her grandfather's best {{friend}}.",
        "They talked about their {{childhood}} and old memories."
      ]
    }
  },

  {
    id: "a2-26",
    level: "A2",
    title: "A Letter from the Future",

    text: [
      "One Monday morning, Daniel found a strange letter under his bedroom door. There was no name or address on the envelope. On the front, someone had written, \"For Daniel, to read in 2035.\" Daniel was confused because it was still 2026. He opened the letter carefully and began to read.",

      "The letter started with these words: \"Hello, Daniel! I am writing to you from the year 2035. I know you have many dreams, but sometimes you are afraid to try new things. Please do not be afraid. Keep learning, meet new people, and enjoy every day. Your future can be better than you imagine.\" Daniel read the message twice.",

      "At the bottom of the letter, there was one more sentence: \"Remember the red box in your grandfather's garden.\" Daniel quickly went outside and looked around the garden. Behind an old tree, he found a small red box. Inside it, there was an old photograph of his grandfather as a young man and a second letter. This letter said, \"The future begins with what you do today.\"",

      "Daniel returned to his room and looked at the first letter again. He wondered who had written it. Perhaps his grandfather had prepared this surprise many years ago. Daniel smiled and put both letters in a safe place. He did not know what the future would bring, but he decided to work hard and follow his dreams."
    ],

    translation: [
      "Dushanba kuni ertalab Daniel yotoqxonasining eshigi tagidan g‘alati xat topib oldi. Konvertda ism ham, manzil ham yo‘q edi. Uning old tomonida kimdir: \"Daniel uchun, 2035-yilda o‘qish uchun\" deb yozgan edi. Daniel hayron bo‘ldi, chunki hali 2026-yil edi. U xatni ehtiyotkorlik bilan ochib, o‘qishni boshladi.",

      "Xat quyidagi so‘zlar bilan boshlangan edi: \"Salom, Daniel! Men senga 2035-yildan yozyapman. Bilaman, sening ko‘plab orzularing bor, ammo ba’zan yangi narsalarni sinab ko‘rishdan qo‘rqasan. Iltimos, qo‘rqma. O‘rganishda davom et, yangi insonlar bilan tanish va har bir kundan zavqlan. Kelajaging sen tasavvur qilganingdan ham yaxshiroq bo‘lishi mumkin.\" Daniel xabarni ikki marta o‘qidi.",

      "Xatning pastki qismida yana bitta jumla bor edi: \"Bobongning bog‘idagi qizil qutini esla.\" Daniel tezda tashqariga chiqib, bog‘ni ko‘zdan kechirdi. Eski daraxt orqasidan kichkina qizil quti topdi. Uning ichida bobosining yoshligidagi eski surati va ikkinchi xat bor edi. Bu xatda: \"Kelajak bugun qilayotgan ishlaringdan boshlanadi\" deb yozilgan edi.",

      "Daniel xonasiga qaytib, birinchi xatga yana qaradi. U xatni kim yozgan ekan, deb o‘yladi. Balki bobosi bu kutilmagan sovg‘ani ko‘p yillar oldin tayyorlagandir. Daniel jilmayib, ikkala xatni ham xavfsiz joyga qo‘ydi. U kelajakda nimalar bo‘lishini bilmasdi, ammo qattiq mehnat qilishga va orzulari sari intilishga qaror qildi."
    ],

    vocab: [
      ["letter", "xat"],
      ["envelope", "konvert"],
      ["confused", "hayron, boshi qotgan"],
      ["carefully", "ehtiyotkorlik bilan"],
      ["afraid", "qo‘rqqan"],
      ["imagine", "tasavvur qilmoq"],
      ["sentence", "jumla"],
      ["garden", "bog‘"],
      ["surprise", "kutilmagan sovg‘a"],
      ["wonder", "qiziqmoq, o‘ylab ko‘rmoq"],
      ["safe place", "xavfsiz joy"],
      ["decide", "qaror qilmoq"]
    ],

    mcq: [
      {
        question: "Where did Daniel find the first letter?",
        options: [
          "Under his bedroom door",
          "Inside his school bag",
          "In the garden"
        ],
        answer: 0
      },
      {
        question: "Which year was written on the envelope?",
        options: [
          "2026",
          "2035",
          "2040"
        ],
        answer: 1
      },
      {
        question: "Where did Daniel find the red box?",
        options: [
          "Under his bed",
          "Behind an old tree in the garden",
          "Inside his grandfather's house"
        ],
        answer: 1
      },
      {
        question: "What did the second letter say?",
        options: [
          "Never travel alone",
          "The future begins with what you do today",
          "Always wait for the right time"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Daniel found a strange {{letter}} under his bedroom door.",
        "The letter was written for him to read in {{2035}}.",
        "It told him to keep {{learning}} and meet new people.",
        "Daniel found a red box behind an old {{tree}}.",
        "Inside the box, he found a photograph and a second {{letter}}.",
        "Daniel decided to work hard and follow his {{dreams}}."
      ]
    }
  },

  {
    id: "a2-27",
    level: "A2",
    title: "The Last Train Home",

    text: [
      "It was almost midnight when Daniel arrived at the train station. He had spent the weekend visiting his aunt in another town. Now he wanted to go home, but he was late. The last train was leaving in ten minutes. Daniel quickly bought a ticket and ran to the platform. Luckily, he got on the train just before the doors closed.",

      "The train was almost empty. Daniel found a seat near the window and put his bag next to him. A few minutes later, an old woman sat across from him. She was carrying a small suitcase and looked worried. Daniel smiled and asked if she needed help. She explained that she was travelling to visit her daughter, but she was not sure which station to leave at.",

      "Daniel looked at her ticket and found the station name. He knew that the train would stop there in about thirty minutes. He told her the good news, and she looked much happier. They started talking about their families and their hometowns. The woman told Daniel that her daughter had recently moved to a new city for work.",

      "When the train reached her station, Daniel helped the woman carry her suitcase to the door. She thanked him and wished him a safe journey. Daniel returned to his seat and looked out of the window. The city lights were shining in the distance. He was tired, but he felt happy. It was a long night, but a kind act had made it special."
    ],

    translation: [
      "Daniel vokzalga yetib kelganida deyarli yarim tun edi. U dam olish kunlarini boshqa shahardagi xolasinikida o‘tkazgan edi. Endi u uyiga qaytmoqchi edi, ammo kechikayotgan edi. Oxirgi poyezd o‘n daqiqadan keyin jo‘nab ketardi. Daniel tezda chipta sotib olib, platformaga yugurdi. Yaxshiyamki, eshiklar yopilishidan oldin poyezdga chiqishga ulgurdi.",

      "Poyezd deyarli bo‘sh edi. Daniel deraza yonidan joy topib, sumkasini yoniga qo‘ydi. Bir necha daqiqadan keyin uning qarshisiga keksa ayol o‘tirdi. U kichkina chamadon ko‘tarib olgan va xavotirlangandek ko‘rinardi. Daniel jilmayib, yordam kerak yoki yo‘qligini so‘radi. Ayol qizini ko‘rgani ketayotganini, ammo qaysi bekatda tushishini aniq bilmasligini tushuntirdi.",

      "Daniel uning chiptasiga qarab, bekat nomini topdi. U poyezd taxminan o‘ttiz daqiqadan keyin o‘sha bekatda to‘xtashini bilardi. U ayolga yaxshi xabarni aytdi va ayol ancha xursand bo‘ldi. Ular oilalari va tug‘ilib o‘sgan shaharlari haqida suhbatlasha boshlashdi. Ayol qizi yaqinda ish sababli yangi shaharga ko‘chib o‘tganini aytdi.",

      "Poyezd ayolning bekatiga yetib kelganida, Daniel unga chamadonini eshikkacha olib borishda yordam berdi. Ayol unga rahmat aytib, yaxshi safar tiladi. Daniel joyiga qaytib, derazadan tashqariga qaradi. Uzoqda shahar chiroqlari porlab turardi. U charchagan edi, ammo o‘zini baxtli his qildi. Bu uzoq tun edi, lekin bir yaxshilik uni o‘zgacha qildi."
    ],

    vocab: [
      ["midnight", "yarim tun"],
      ["train station", "vokzal"],
      ["ticket", "chipta"],
      ["platform", "platforma"],
      ["empty", "bo‘sh"],
      ["seat", "o‘rindiq, joy"],
      ["suitcase", "chamadon"],
      ["across from", "ro‘parasida"],
      ["station", "bekat"],
      ["reach", "yetib bormoq"],
      ["distance", "masofa, uzoqlik"],
      ["kind act", "yaxshilik"]
    ],

    mcq: [
      {
        question: "Why was Daniel at the train station?",
        options: [
          "He wanted to visit a friend",
          "He wanted to go home",
          "He was looking for a job"
        ],
        answer: 1
      },
      {
        question: "Why did the old woman look worried?",
        options: [
          "She did not know which station to leave at",
          "She had lost her suitcase",
          "She had no train ticket"
        ],
        answer: 0
      },
      {
        question: "How did Daniel help the woman?",
        options: [
          "He bought her a new ticket",
          "He called her daughter",
          "He checked her ticket and helped with her suitcase"
        ],
        answer: 2
      },
      {
        question: "How did Daniel feel at the end of the journey?",
        options: [
          "Angry and tired",
          "Tired but happy",
          "Afraid and worried"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Daniel arrived at the train station near {{midnight}}.",
        "He had visited his {{aunt}} during the weekend.",
        "The last train was leaving in {{ten}} minutes.",
        "The old woman was carrying a small {{suitcase}}.",
        "She wanted to visit her {{daughter}}.",
        "Daniel helped her carry the suitcase to the {{door}}."
      ]
    }
  },

  {
    id: "a2-28",
    level: "A2",
    title: "Why Learning Languages Matters",

    text: [
      "When Maria was young, she thought learning a new language was only about studying grammar and remembering words. At school, she learned English, but she did not understand why it was so important. One day, her teacher showed the class a video about people from different countries. They were speaking English and sharing stories about their lives. Maria became interested in learning more.",

      "She started practising English every day. She read short stories, watched simple videos, and learned a few new words each morning. At first, speaking was difficult for her. She was afraid of making mistakes, but her teacher told her that mistakes were a normal part of learning. Slowly, Maria became more confident.",

      "A year later, Maria joined an online group with students from other countries. They talked about their schools, families, food, and traditions. Maria learned about different cultures and made new friends. She also discovered that English helped her find useful information on the internet and understand lessons from teachers around the world.",

      "Maria now believes that learning languages can open many doors. It can help people travel, study, work, and communicate with others. She also wants to learn another language in the future. For Maria, every new word is a small step towards a bigger world. She hopes more young people will have the chance to learn languages, no matter where they live."
    ],

    translation: [
      "Maria yoshligida yangi til o‘rganish faqat grammatika o‘rganish va so‘zlarni eslab qolishdan iborat deb o‘ylardi. Maktabda u ingliz tilini o‘rgandi, ammo uning nima uchun bunchalik muhimligini tushunmasdi. Bir kuni o‘qituvchisi sinfga turli mamlakatlardan bo‘lgan insonlar haqidagi videoni ko‘rsatdi. Ular ingliz tilida gaplashib, hayotlari haqida hikoyalar bo‘lishishardi. Maria ko‘proq narsalarni o‘rganishga qiziqib qoldi.",

      "U har kuni ingliz tilini mashq qilishni boshladi. U qisqa hikoyalar o‘qidi, sodda videolar tomosha qildi va har tong bir nechta yangi so‘z o‘rgandi. Avvaliga gapirish unga qiyin edi. U xato qilishdan qo‘rqardi, ammo o‘qituvchisi xatolar o‘rganishning tabiiy bir qismi ekanini aytdi. Asta-sekin Maria o‘ziga ishonchliroq bo‘ldi.",

      "Bir yil o‘tgach, Maria boshqa mamlakatlardan kelgan o‘quvchilar bilan onlayn guruhga qo‘shildi. Ular maktablari, oilalari, taomlari va an’analari haqida suhbatlashishdi. Maria turli madaniyatlar haqida bilib oldi va yangi do‘stlar orttirdi. Shuningdek, ingliz tili unga internetdan foydali ma’lumotlar topish va dunyoning turli joylaridagi o‘qituvchilarning darslarini tushunishga yordam berishini kashf etdi.",

      "Maria endi tillarni o‘rganish ko‘plab imkoniyatlar eshigini ochishi mumkinligiga ishonadi. Bu insonlarga sayohat qilish, o‘qish, ishlash va boshqalar bilan muloqot qilishda yordam beradi. U kelajakda yana bir til o‘rganishni ham xohlaydi. Maria uchun har bir yangi so‘z katta dunyo sari tashlangan kichik qadamdir. U qayerda yashashidan qat’i nazar, ko‘proq yoshlar til o‘rganish imkoniyatiga ega bo‘lishiga umid qiladi."
    ],

    vocab: [
      ["language", "til"],
      ["grammar", "grammatika"],
      ["remember", "eslab qolmoq"],
      ["share", "bo‘lishmoq"],
      ["practise", "mashq qilmoq"],
      ["mistake", "xato"],
      ["confident", "o‘ziga ishongan"],
      ["discover", "kashf qilmoq"],
      ["information", "ma’lumot"],
      ["communicate", "muloqot qilmoq"],
      ["open doors", "imkoniyatlar ochmoq"],
      ["chance", "imkoniyat"]
    ],

    mcq: [
      {
        question: "What did Maria think about learning languages when she was young?",
        options: [
          "It was only about grammar and remembering words",
          "It was only for travelling",
          "It was not important at all"
        ],
        answer: 0
      },
      {
        question: "Why was Maria afraid when she started speaking English?",
        options: [
          "She did not like her teacher",
          "She was afraid of making mistakes",
          "She did not have any books"
        ],
        answer: 1
      },
      {
        question: "What did Maria do one year later?",
        options: [
          "She moved to another country",
          "She stopped learning English",
          "She joined an online group with international students"
        ],
        answer: 2
      },
      {
        question: "What does Maria believe about learning languages?",
        options: [
          "It can open many doors and create opportunities",
          "It is only useful at school",
          "It is too difficult for young people"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Maria first thought language learning was about grammar and {{words}}.",
        "She started practising English every {{day}}.",
        "Her teacher explained that {{mistakes}} were a normal part of learning.",
        "Maria joined an online group with students from other {{countries}}.",
        "English helped her find useful {{information}} on the internet.",
        "Maria believes every new word is a small {{step}} towards a bigger world."
      ]
    }
  },

  {
    id: "a2-29",
    level: "A2",
    title: "Should Students Wear Uniforms?",
    text: [
      "Every morning, students get ready for school. Some schools ask students to wear a [[uniform]]. Other schools allow them to choose their own clothes. This question has different answers. Some people think uniforms are a good idea, while others do not.",
      "There are several [[advantages]] to wearing uniforms. First, students do not need to spend time choosing clothes every morning. Second, everyone looks similar, so students may feel more [[equal]]. They do not need to worry about wearing expensive clothes. Also, uniforms can help people know who belongs to the school.",
      "However, there are some [[disadvantages]] too. Some students think uniforms are boring. They want to show their [[personality]] through their clothes. Others say uniforms can be uncomfortable, especially on hot days. Buying special school clothes can also cost money for some families.",
      "In my opinion, school uniforms can be useful, but schools should listen to students. They can choose comfortable clothes and give students a few choices. The most important thing is not what students wear, but how they learn, behave, and [[respect]] each other."
    ],
    translation: [
      "Har kuni ertalab o‘quvchilar maktabga tayyorlanishadi. Ba’zi maktablar o‘quvchilardan maxsus forma kiyishni talab qiladi. Boshqa maktablar esa ularga o‘z kiyimlarini tanlashga ruxsat beradi. Bu savolga turli xil javoblar bor. Ba’zi odamlar formani yaxshi g‘oya deb hisoblashadi, boshqalari esa bunday fikrda emas.",
      "Maktab formasini kiyishning bir nechta afzalliklari bor. Birinchidan, o‘quvchilar har kuni ertalab kiyim tanlashga vaqt sarflashmaydi. Ikkinchidan, hamma bir-biriga o‘xshash ko‘rinadi, shuning uchun o‘quvchilar o‘zlarini teng his qilishlari mumkin. Ular qimmat kiyim kiyish haqida xavotir olishmaydi. Bundan tashqari, forma odamlarning qaysi maktabga tegishli ekanini bilishga yordam beradi.",
      "Biroq, ayrim kamchiliklari ham bor. Ba’zi o‘quvchilar formani zerikarli deb hisoblashadi. Ular kiyimlari orqali o‘z shaxsiyatlarini namoyon qilishni xohlashadi. Boshqalar esa forma noqulay bo‘lishi mumkinligini, ayniqsa issiq kunlarda, aytishadi. Maxsus maktab kiyimlarini sotib olish ham ayrim oilalar uchun qimmatga tushishi mumkin.",
      "Menimcha, maktab formasi foydali bo‘lishi mumkin, ammo maktablar o‘quvchilarni ham tinglashi kerak. Ular qulay kiyimlarni tanlashlari va o‘quvchilarga bir nechta variant berishlari mumkin. Eng muhimi, o‘quvchilar nima kiyishida emas, balki qanday o‘qishi, o‘zini tutishi va bir-birini hurmat qilishidadir."
    ],
    vocab: [
      ["uniform", "maktab formasi"],
      ["advantages", "afzalliklar"],
      ["equal", "teng"],
      ["disadvantages", "kamchiliklar"],
      ["personality", "shaxsiyat"],
      ["comfortable", "qulay"],
      ["special", "maxsus"],
      ["respect", "hurmat qilmoq"]
    ],
    mcq: [
      {
        question: "Why do some people like school uniforms?",
        options: [
          "They help students save time choosing clothes.",
          "They make every student rich.",
          "They allow students to stay at home."
        ],
        answer: 0
      },
      {
        question: "How can uniforms make students feel?",
        options: [
          "More famous",
          "More equal",
          "More tired"
        ],
        answer: 1
      },
      {
        question: "Why do some students dislike uniforms?",
        options: [
          "They are always expensive.",
          "They cannot go to school.",
          "They want to express their personality."
        ],
        answer: 2
      },
      {
        question: "What is the writer's opinion?",
        options: [
          "Uniforms can be useful, but students should have choices.",
          "All schools must have the same uniform.",
          "Students should never wear uniforms."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the Notes",
      items: [
        "Some schools ask students to wear a {{uniform}}.",
        "Uniforms can help students feel more {{equal}}.",
        "Some students want to show their {{personality}} through clothes.",
        "The writer thinks schools should listen to {{students}}."
      ]
    }
  },

  {
    id: "a2-30",
    level: "A2",
    title: "The Future of Our Cities",
    text: [
      "Cities are changing every year. More people move to cities because they want to study, work, and find better lives. However, big cities have some problems. There is often too much traffic, dirty air, and not enough green space. What will our cities look like in the future?",
      "In the future, cities may become more [[modern]] and cleaner. People may use electric buses and cars instead of petrol cars. This can help reduce air pollution. Some cities may also have more bicycle roads and walking areas. People will be able to travel without using a car every day.",
      "Technology will also play an important role. Smart buildings may use less energy, and special lights may turn on only when people need them. Some people are even planning [[vertical]] gardens on tall buildings. These gardens can bring more plants and fresh air into busy city areas.",
      "However, technology is not the only answer. Cities also need parks, clean streets, and safe places for children. People must work together to make their cities better. I believe the best cities of the future will be places where people can live happily, stay healthy, and enjoy nature."
    ],
    translation: [
      "Shaharlar har yili o‘zgarib bormoqda. Ko‘proq odamlar o‘qish, ishlash va yaxshiroq hayot topish uchun shaharlarga ko‘chib kelishadi. Biroq, katta shaharlarda ayrim muammolar bor. Ko‘pincha tirbandlik, iflos havo va yashil hududlarning yetishmasligi kuzatiladi. Kelajakda shaharlarimiz qanday ko‘rinishda bo‘ladi?",
      "Kelajakda shaharlar yanada zamonaviy va tozaroq bo‘lishi mumkin. Odamlar benzinli mashinalar o‘rniga elektr avtobuslar va avtomobillardan foydalanishlari mumkin. Bu havo ifloslanishini kamaytirishga yordam beradi. Ayrim shaharlarda velosiped yo‘laklari va piyodalar hududlari ham ko‘payishi mumkin. Odamlar har kuni mashinadan foydalanmasdan ham sayohat qila olishadi.",
      "Texnologiya ham muhim rol o‘ynaydi. Aqlli binolar kamroq energiya sarflashi mumkin, maxsus chiroqlar esa faqat odamlarga kerak bo‘lganda yonadi. Ba’zi odamlar hatto baland binolarda vertikal bog‘lar yaratishni rejalashtirishmoqda. Bu bog‘lar gavjum shahar hududlariga ko‘proq o‘simlik va toza havo olib kelishi mumkin.",
      "Biroq, texnologiya yagona yechim emas. Shaharlarga bog‘lar, toza ko‘chalar va bolalar uchun xavfsiz joylar ham kerak. Odamlar o‘z shaharlarini yaxshilash uchun birgalikda harakat qilishlari kerak. Menimcha, kelajakning eng yaxshi shaharlari odamlar baxtli yashaydigan, sog‘lom bo‘ladigan va tabiatdan zavqlanadigan joylar bo‘ladi."
    ],
    vocab: [
      ["modern", "zamonaviy"],
      ["traffic", "transport harakati; tirbandlik"],
      ["green space", "yashil hudud"],
      ["electric", "elektr bilan ishlaydigan"],
      ["reduce", "kamaytirmoq"],
      ["pollution", "ifloslanish"],
      ["vertical", "vertikal; tik"],
      ["energy", "energiya"],
      ["fresh air", "toza havo"],
      ["together", "birgalikda"]
    ],
    mcq: [
      {
        question: "Why do more people move to cities?",
        options: [
          "To find better opportunities.",
          "To live near the sea.",
          "To avoid technology."
        ],
        answer: 0
      },
      {
        question: "How can electric vehicles help cities?",
        options: [
          "They make roads longer.",
          "They can help reduce air pollution.",
          "They use more petrol."
        ],
        answer: 1
      },
      {
        question: "What are vertical gardens?",
        options: [
          "Gardens inside buses.",
          "Small parks under the ground.",
          "Gardens on tall buildings."
        ],
        answer: 2
      },
      {
        question: "According to the writer, what do future cities need?",
        options: [
          "Only modern technology.",
          "Parks, clean streets, and safe places.",
          "More cars and bigger roads."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the Notes",
      items: [
        "Big cities often have too much {{traffic}}.",
        "Electric vehicles can help reduce air {{pollution}}.",
        "Smart buildings may use less {{energy}}.",
        "People must work {{together}} to improve their cities."
      ]
    }
  },
  /*------------------------------a2-end------------------------------------*/
  /*------------------------------b1-start------------------------------------*/

  {
    id: "b1-1",
    level: "B1",
    title: "The Power of Small Habits",

    text: [
      "Many people believe that achieving something important requires a big change. They make ambitious plans, set difficult goals, and expect quick results. However, they often forget that success does not usually happen in a single day. In fact, small actions repeated regularly can make a much bigger difference than one great effort. These actions are called habits.",

      "Consider someone who wants to improve their English. Instead of studying for five hours once a week, they could spend twenty minutes learning new words every day. At first, the progress may seem slow. After all, learning ten new words does not feel like a major achievement. However, after several months, that person may know hundreds of new words and feel much more confident when speaking.",

      "The same idea works in other areas of life. A person who walks for fifteen minutes every day can gradually become healthier. Someone who saves a small amount of money each week may have enough to buy something important later. These examples show that habits help people move towards their goals without making their daily lives too difficult.",

      "Of course, building a new habit is not always easy. People sometimes lose motivation, become busy, or forget their plans. One useful solution is to start with a very small action. For example, someone who wants to read more can begin with just two pages a day. It is also helpful to connect a new habit with an activity that is already part of the daily routine. This makes the new action easier to remember.",

      "Another important point is consistency. Missing one day does not mean that a person has failed. What matters is returning to the habit instead of giving up completely. Over time, small actions can become a natural part of life. We may not notice the results immediately, but they continue to grow. Sometimes, the best way to achieve a big goal is simply to take one small step every day."
    ],

    translation: [
      "Ko‘pchilik muhim bir narsaga erishish katta o‘zgarishni talab qiladi deb hisoblaydi. Ular katta rejalar tuzishadi, qiyin maqsadlar qo‘yishadi va tez natija kutishadi. Biroq, ular muvaffaqiyat odatda bir kunda yuz bermasligini unutishadi. Aslida, muntazam takrorlanadigan kichik harakatlar bir martalik katta urinishdan ko‘ra ancha ko‘proq o‘zgarish keltirishi mumkin. Bunday harakatlar odatlar deb ataladi.",

      "Ingliz tilini yaxshilamoqchi bo‘lgan insonni tasavvur qiling. Haftada bir marta besh soat o‘qish o‘rniga, u har kuni yigirma daqiqa yangi so‘zlarni o‘rganishi mumkin. Dastlab, rivojlanish sekin ko‘rinishi mumkin. Axir, o‘nta yangi so‘zni o‘rganish katta yutuqdek tuyulmaydi. Biroq, bir necha oydan so‘ng bu inson yuzlab yangi so‘zlarni bilishi va gapirishda o‘zini ancha ishonchli his qilishi mumkin.",

      "Xuddi shu fikr hayotning boshqa sohalarida ham ishlaydi. Har kuni o‘n besh daqiqa piyoda yuradigan inson asta-sekin sog‘lomroq bo‘lishi mumkin. Har hafta ozgina pul jamg‘aradigan kishi esa keyinchalik muhim bir narsani sotib olish uchun yetarli mablag‘ to‘plashi mumkin. Bu misollar odatlar insonlarga kundalik hayotini haddan tashqari qiyinlashtirmasdan maqsadlari sari harakat qilishga yordam berishini ko‘rsatadi.",

      "Albatta, yangi odat shakllantirish har doim ham oson emas. Ba'zan insonlar motivatsiyasini yo‘qotishadi, band bo‘lib qolishadi yoki rejalarini unutishadi. Foydali yechimlardan biri juda kichik harakatdan boshlashdir. Masalan, ko‘proq kitob o‘qimoqchi bo‘lgan kishi kuniga atigi ikki sahifadan boshlashi mumkin. Yangi odatni allaqachon kundalik tartibning bir qismi bo‘lgan faoliyat bilan bog‘lash ham foydali. Bu yangi harakatni eslab qolishni osonlashtiradi.",

      "Yana bir muhim jihat — izchillik. Bir kunni o‘tkazib yuborish inson muvaffaqiyatsizlikka uchradi degani emas. Muhimi, butunlay taslim bo‘lish o‘rniga odatga qaytishdir. Vaqt o‘tishi bilan kichik harakatlar hayotning tabiiy bir qismiga aylanishi mumkin. Natijalarni darhol sezmasligimiz mumkin, ammo ular o‘sishda davom etadi. Ba'zan katta maqsadga erishishning eng yaxshi yo‘li — har kuni shunchaki bitta kichik qadam tashlashdir."
    ],

    vocab: [
      ["achieve", "erishmoq"],
      ["ambitious", "katta maqsadli; shuhratparast"],
      ["regularly", "muntazam ravishda"],
      ["make a difference", "sezilarli o‘zgarish yaratmoq"],
      ["progress", "rivojlanish; taraqqiyot"],
      ["gradually", "asta-sekin"],
      ["save money", "pul jamg‘armoq"],
      ["lose motivation", "motivatsiyani yo‘qotmoq"],
      ["daily routine", "kundalik tartib"],
      ["consistency", "izchillik"],
      ["give up", "taslim bo‘lmoq"],
      ["take a step", "qadam tashlamoq"]
    ],

    mcq: [
      {
        question: "What is the main idea of the text?",
        options: [
          "People should make big changes to become successful.",
          "Small actions repeated regularly can lead to important results.",
          "Success depends mainly on natural talent."
        ],
        answer: 1
      },
      {
        question: "Why does the writer mention learning ten new words every day?",
        options: [
          "To show how small daily actions can create progress over time.",
          "To explain why learning vocabulary is difficult.",
          "To suggest that everyone should study for five hours."
        ],
        answer: 0
      },
      {
        question: "According to the text, what can make a new habit easier to remember?",
        options: [
          "Changing the daily routine completely.",
          "Waiting until motivation becomes stronger.",
          "Connecting it with an activity that is already familiar."
        ],
        answer: 2
      },
      {
        question: "What does the writer suggest if someone misses a day?",
        options: [
          "They should stop trying and choose another goal.",
          "They should return to the habit instead of giving up.",
          "They should do twice as much work the next day."
        ],
        answer: 1
      },
      {
        question: "Which statement best describes the writer's attitude?",
        options: [
          "The writer believes that patience and regular effort are important.",
          "The writer thinks habits are impossible to change.",
          "The writer believes that quick results are the only motivation."
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Small actions repeated {{regularly}} can lead to big results.",
        "A person can improve their English by learning new words every {{day}}.",
        "Connecting a new habit with an existing activity makes it easier to {{remember}}.",
        "If someone misses one day, they should not {{give up}}."
      ]
    }
  },

  {
    id: "b1-2",
    level: "B1",
    title: "Learning from Failure",

    text: [
      "Most people enjoy success, but very few enjoy making mistakes. When something goes wrong, they may feel disappointed or even think they are not good enough. However, failure is a normal part of learning and personal growth. Many successful people have faced difficulties before reaching their goals. The important thing is not to avoid every mistake, but to understand what it can teach us.",

      "Consider a young student named Daniel. He wanted to join his school's science competition because he had always been interested in building things. He spent several weeks preparing a small robot. Unfortunately, when he presented his project, the robot did not work properly. Daniel felt embarrassed because many students were watching. For a moment, he wanted to give up and never enter another competition.",

      "Later that day, his science teacher spoke to him. Instead of saying that the project was terrible, she asked Daniel what he thought had gone wrong. At first, he could not find a clear answer. After checking his work, however, he discovered that one of the main connections was too weak. He also realised that he had not tested the robot enough before the competition. These mistakes helped him understand what he needed to improve.",

      "Daniel decided to try again. This time, he tested every part of his robot several times and asked his classmates for advice. He also made a list of possible problems and prepared solutions in advance. A few months later, he entered another competition. His robot worked successfully, and he received a special prize. Although winning made him happy, he was even more pleased with how much he had learned.",

      "Daniel's experience shows why failure should not always be seen as something negative. Mistakes can help us recognise our weaknesses, develop new skills, and become more prepared for future challenges. Of course, simply making mistakes is not enough. We must think about what happened and make changes. Instead of asking, 'Why am I not successful?', we can ask, 'What can I do differently next time?' This small change in attitude can make a big difference."
    ],

    translation: [
      "Ko‘pchilik muvaffaqiyatdan zavqlanadi, ammo juda kam inson xato qilishni yoqtiradi. Biror narsa noto‘g‘ri ketganda, ular hafsalasi pir bo‘lishi yoki hatto o‘zini yetarlicha yaxshi emas deb o‘ylashi mumkin. Biroq, muvaffaqiyatsizlik o‘rganish va shaxsiy rivojlanishning tabiiy bir qismidir. Ko‘plab muvaffaqiyatli insonlar maqsadlariga erishishdan oldin qiyinchiliklarga duch kelishgan. Muhimi, har bir xatodan qochish emas, balki undan nimani o‘rganish mumkinligini tushunishdir.",

      "Daniel ismli yosh o‘quvchini tasavvur qiling. U maktabidagi ilmiy tanlovda qatnashmoqchi edi, chunki u doimo turli narsalarni yasashga qiziqqan. U bir necha hafta davomida kichik robot tayyorlashga sarfladi. Afsuski, loyihasini namoyish qilganida, robot to‘g‘ri ishlamadi. Ko‘plab o‘quvchilar kuzatib turgani uchun Daniel o‘zini noqulay his qildi. Bir muddat u taslim bo‘lishni va boshqa hech qachon tanlovda qatnashmaslikni xohladi.",

      "O‘sha kuni keyinroq uning tabiiy fanlar o‘qituvchisi u bilan gaplashdi. Loyiha yomon bo‘lganini aytish o‘rniga, u Danieldan nima noto‘g‘ri ketgan deb o‘ylashini so‘radi. Dastlab u aniq javob topa olmadi. Biroq, ishini tekshirgach, asosiy ulanishlardan biri juda bo‘sh ekanini aniqladi. Shuningdek, tanlovdan oldin robotni yetarlicha sinovdan o‘tkazmaganini ham tushundi. Bu xatolar unga nimani yaxshilashi kerakligini anglashga yordam berdi.",

      "Daniel yana urinib ko‘rishga qaror qildi. Bu safar u robotining har bir qismini bir necha marta sinovdan o‘tkazdi va sinfdoshlaridan maslahat so‘radi. Shuningdek, yuz berishi mumkin bo‘lgan muammolar ro‘yxatini tuzib, ularning yechimlarini oldindan tayyorladi. Bir necha oydan keyin u yana bir tanlovda qatnashdi. Uning roboti muvaffaqiyatli ishladi va u maxsus sovringa ega bo‘ldi. G‘alaba uni xursand qilgan bo‘lsa-da, u eng ko‘p o‘rgangan narsalaridan mamnun edi.",

      "Danielning tajribasi nima uchun muvaffaqiyatsizlikni har doim ham salbiy narsa sifatida ko‘rmaslik kerakligini ko‘rsatadi. Xatolar zaif tomonlarimizni aniqlashga, yangi ko‘nikmalarni rivojlantirishga va kelajakdagi qiyinchiliklarga yaxshiroq tayyorlanishga yordam beradi. Albatta, shunchaki xato qilishning o‘zi yetarli emas. Biz nima bo‘lganini o‘ylab ko‘rishimiz va o‘zgarishlar qilishimiz kerak. 'Nega men muvaffaqiyatga erisha olmayapman?' deb so‘rash o‘rniga, 'Keyingi safar nimani boshqacha qila olaman?' deb so‘rashimiz mumkin. Fikrimizdagi bu kichik o‘zgarish katta farq yaratishi mumkin."
    ],

    vocab: [
      ["disappointed", "hafsalasi pir bo‘lgan"],
      ["personal growth", "shaxsiy rivojlanish"],
      ["face difficulties", "qiyinchiliklarga duch kelmoq"],
      ["competition", "musobaqa; tanlov"],
      ["embarrassed", "o‘zini noqulay his qilgan"],
      ["give up", "taslim bo‘lmoq"],
      ["go wrong", "noto‘g‘ri ketmoq"],
      ["realise", "anglamoq; tushunib yetmoq"],
      ["test something", "biror narsani sinovdan o‘tkazmoq"],
      ["in advance", "oldindan"],
      ["weakness", "zaif tomon"],
      ["attitude", "munosabat; qarash"]
    ],

    mcq: [
      {
        question: "Why did Daniel enter the science competition?",
        options: [
          "He wanted to win money.",
          "He was interested in building things.",
          "His parents asked him to participate."
        ],
        answer: 1
      },
      {
        question: "What was one reason Daniel's robot did not work properly?",
        options: [
          "One of its main connections was too weak.",
          "He had forgotten to bring it to school.",
          "His classmates had damaged it."
        ],
        answer: 0
      },
      {
        question: "How did Daniel prepare differently for the second competition?",
        options: [
          "He bought a completely different robot.",
          "He stopped asking other people for advice.",
          "He tested the robot and prepared for possible problems."
        ],
        answer: 2
      },
      {
        question: "What made Daniel especially pleased after the second competition?",
        options: [
          "He did not have to study anymore.",
          "He had learned a lot from the experience.",
          "His teacher entered the competition for him."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the text?",
        options: [
          "People should never take part in competitions.",
          "Only talented people can learn from mistakes.",
          "Thinking about mistakes can help people improve."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Daniel wanted to enter his school's science {{competition}}.",
        "His robot had a weak {{connection}}.",
        "Before the second competition, he prepared possible {{solutions}}.",
        "Mistakes can help people recognise their {{weaknesses}}."
      ]
    }
  },

  {
    id: "b1-3",
    level: "B1",
    title: "How Travel Changes People",

    text: [
      "For many people, travelling is simply a way to relax and enjoy a holiday. They visit famous places, take photographs, and try different kinds of food. However, travelling can offer much more than entertainment. When people leave their familiar surroundings and explore new places, they often begin to see the world from a different point of view. Sometimes, even a short journey can change the way a person thinks.",

      "One of the biggest benefits of travelling is meeting people from different backgrounds. Every country has its own traditions, habits, and ways of life. For example, a visitor may discover that people in another culture have different ideas about family, time, or communication. At first, these differences may seem unusual. However, by talking to local people and learning about their lives, travellers can become more open-minded and understanding.",

      "Travelling can also teach people to become independent. Imagine a student visiting a foreign city for the first time. They may need to use public transport, find their hotel, or ask strangers for directions. These situations can be difficult, especially when they do not speak the local language. Nevertheless, solving these problems helps them develop confidence and practical skills. They begin to understand that they can deal with unexpected situations on their own.",

      "Another important lesson comes from facing challenges. A delayed flight, a lost bag, or a change in plans can make a journey stressful. Although such experiences are not enjoyable, they teach travellers to stay calm and find solutions. Instead of expecting everything to go perfectly, they learn to be flexible. This ability can also be useful in everyday life, especially when plans do not work out as expected.",

      "Of course, travelling does not automatically make everyone wiser or more confident. People need to pay attention to what they experience and think about what they have learned. The most valuable journeys are not always the longest or most expensive ones. What matters is being curious, respecting other cultures, and being willing to try something new. In the end, travelling may change not only the places we know, but also the way we understand ourselves and others."
    ],

    translation: [
      "Ko‘pchilik uchun sayohat qilish shunchaki dam olish va ta'tildan zavqlanish usulidir. Ular mashhur joylarga borishadi, suratga tushishadi va turli xil taomlarni tatib ko‘rishadi. Biroq, sayohat ko‘ngilochar mashg‘ulotlardan ko‘ra ko‘proq narsani taklif qilishi mumkin. Insonlar o‘zlariga tanish muhitni tark etib, yangi joylarni kashf qilishganda, ko‘pincha dunyoga boshqa nuqtayi nazardan qarashni boshlashadi. Ba'zan hatto qisqa sayohat ham insonning fikrlash tarzini o‘zgartirishi mumkin.",

      "Sayohatning eng katta foydalaridan biri turli muhitdagi insonlar bilan tanishishdir. Har bir mamlakatning o‘z an'analari, odatlari va turmush tarzi bor. Masalan, sayohatchi boshqa madaniyatdagi insonlarning oila, vaqt yoki muloqot haqida turlicha fikrlarga ega ekanini bilib olishi mumkin. Dastlab bu farqlar g‘ayrioddiy tuyulishi mumkin. Biroq, mahalliy aholi bilan suhbatlashish va ularning hayoti haqida o‘rganish orqali sayohatchilar boshqalarning fikrlariga ochiqroq va tushunuvchanroq bo‘lishlari mumkin.",

      "Sayohat insonlarga mustaqil bo‘lishni ham o‘rgatishi mumkin. Birinchi marta chet el shahriga borayotgan talabani tasavvur qiling. U jamoat transportidan foydalanishi, mehmonxonasini topishi yoki notanish odamlardan yo‘l so‘rashi kerak bo‘lishi mumkin. Ayniqsa, mahalliy tilni bilmasa, bunday vaziyatlar qiyin kechishi mumkin. Shunga qaramay, bu muammolarni hal qilish unga o‘ziga bo‘lgan ishonch va amaliy ko‘nikmalarni rivojlantirishga yordam beradi. U kutilmagan vaziyatlarni mustaqil hal qila olishini tushuna boshlaydi.",

      "Yana bir muhim saboq qiyinchiliklarga duch kelish orqali olinadi. Reysning kechikishi, yukning yo‘qolishi yoki rejalarning o‘zgarishi sayohatni stressli qilishi mumkin. Bunday tajribalar yoqimli bo‘lmasa-da, sayohatchilarga xotirjam bo‘lishni va yechim topishni o‘rgatadi. Hamma narsa mukammal bo‘lishini kutish o‘rniga, ular vaziyatga moslashishni o‘rganishadi. Bu qobiliyat kundalik hayotda ham, ayniqsa rejalar kutilganidek amalga oshmaganda, foydali bo‘lishi mumkin.",

      "Albatta, sayohat qilish avtomatik ravishda hammani dono yoki o‘ziga ishongan insonga aylantirmaydi. Insonlar boshdan kechirgan voqealariga e'tibor berishlari va nimalarni o‘rganganlari haqida o‘ylashlari kerak. Eng qadrli sayohatlar har doim ham eng uzoq yoki eng qimmat sayohatlar bo‘lavermaydi. Muhimi — qiziquvchan bo‘lish, boshqa madaniyatlarni hurmat qilish va yangi narsalarni sinab ko‘rishga tayyor turishdir. Oxir-oqibat, sayohat nafaqat biz biladigan joylarni, balki o‘zimizni va boshqalarni qanday tushunishimizni ham o‘zgartirishi mumkin."
    ],

    vocab: [
      ["familiar surroundings", "tanish muhit"],
      ["point of view", "nuqtayi nazar"],
      ["background", "kelib chiqish; muhit"],
      ["open-minded", "boshqa fikrlarga ochiq"],
      ["independent", "mustaqil"],
      ["public transport", "jamoat transporti"],
      ["deal with", "hal qilmoq; uddalamoq"],
      ["unexpected", "kutilmagan"],
      ["face challenges", "qiyinchiliklarga duch kelmoq"],
      ["flexible", "moslashuvchan"],
      ["pay attention to", "e'tibor qaratmoq"],
      ["be willing to", "tayyor bo‘lmoq"]
    ],

    mcq: [
      {
        question: "What is the main idea of the first paragraph?",
        options: [
          "Travelling is only useful for taking photographs.",
          "Travelling can change the way people see the world.",
          "People should always visit famous tourist attractions."
        ],
        answer: 1
      },
      {
        question: "How can meeting people from different cultures help travellers?",
        options: [
          "It can make them more open-minded and understanding.",
          "It helps them avoid learning about other countries.",
          "It allows them to change other people's traditions."
        ],
        answer: 0
      },
      {
        question: "Why does the writer mention a student visiting a foreign city?",
        options: [
          "To explain why students should travel alone.",
          "To show that travelling is always difficult.",
          "To demonstrate how travel can develop independence and confidence."
        ],
        answer: 2
      },
      {
        question: "What can travellers learn from unexpected problems?",
        options: [
          "They should cancel their plans immediately.",
          "They can learn to stay calm and find solutions.",
          "They should never use public transport."
        ],
        answer: 1
      },
      {
        question: "According to the writer, what makes a journey valuable?",
        options: [
          "Its cost and distance.",
          "The number of photographs taken.",
          "Being curious, respectful, and willing to learn."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "Meeting people from different backgrounds can make travellers more {{open-minded}}.",
        "Finding places and using transport can develop {{independence}}.",
        "Unexpected problems teach travellers to stay {{calm}} and find solutions.",
        "People should think about what they have {{learned}} during a journey."
      ]
    }
  },

  {
    id: "b1-4",
    level: "B1",
    title: "The Art of Making Decisions",

    text: [
      "Every day, people make decisions. Some are simple, such as choosing what to eat for breakfast or which bus to take. Others can have a much bigger effect on the future. Choosing a school, accepting a job, or moving to another city may change the direction of a person's life. Although making decisions is a normal part of life, many people find it difficult because they are afraid of choosing the wrong option.",

      "One common mistake is making a decision too quickly without thinking about the possible results. For example, a student might choose a university simply because their friends are going there. At first, this may seem like a comfortable choice. However, the student may later discover that the subject does not match their interests. This shows why it is important to understand our own goals instead of following other people's decisions.",

      "A useful way to make better choices is to compare the available options. People can write down the advantages and disadvantages of each one. They should also think about the possible consequences, both positive and negative. Asking someone with more experience for advice can be helpful too. However, advice should not replace personal thinking. In the end, each person must decide what is most suitable for their own situation.",

      "Another important part of decision-making is accepting that no choice is perfect. Sometimes, people spend so much time comparing options that they never take action. This can create unnecessary stress and cause them to miss good opportunities. Instead of waiting until they feel completely certain, they should collect enough information and make a reasonable choice. If new information appears later, they can adjust their plans.",

      "Finally, people need to take responsibility for their decisions. Even a carefully planned choice may not lead to the expected result. Rather than blaming others or feeling sorry for themselves, they can examine what happened and learn from the experience. Good decision-makers are not people who are always right. They are people who think carefully, act with confidence, and are ready to learn when things do not go as planned."
    ],

    translation: [
      "Insonlar har kuni qarorlar qabul qilishadi. Ba'zilari oddiy bo‘ladi, masalan, nonushtaga nima yeyishni yoki qaysi avtobusga chiqishni tanlash. Boshqa qarorlar esa kelajakka ancha katta ta'sir ko‘rsatishi mumkin. Maktab tanlash, ish taklifini qabul qilish yoki boshqa shaharga ko‘chish inson hayotining yo‘nalishini o‘zgartirishi mumkin. Qaror qabul qilish hayotning odatiy bir qismi bo‘lsa-da, ko‘pchilik noto‘g‘ri variantni tanlashdan qo‘rqqani uchun buni qiyin deb hisoblaydi.",

      "Ko‘p uchraydigan xatolardan biri — mumkin bo‘lgan natijalarni o‘ylamasdan juda tez qaror qabul qilishdir. Masalan, talaba universitetni shunchaki do‘stlari o‘sha yerga borayotgani uchun tanlashi mumkin. Dastlab bu qulay tanlovdek tuyuladi. Biroq, keyinchalik talaba o‘qiyotgan yo‘nalishi qiziqishlariga mos kelmasligini bilib qolishi mumkin. Bu boshqalarning qarorlariga ergashish o‘rniga o‘z maqsadlarimizni tushunish qanchalik muhimligini ko‘rsatadi.",

      "Yaxshiroq tanlov qilishning foydali usullaridan biri mavjud variantlarni taqqoslashdir. Insonlar har bir variantning afzalliklari va kamchiliklarini yozib chiqishlari mumkin. Shuningdek, ijobiy va salbiy bo‘lishi mumkin bo‘lgan oqibatlar haqida ham o‘ylashlari kerak. Ko‘proq tajribaga ega insondan maslahat so‘rash ham foydali bo‘lishi mumkin. Biroq, maslahat shaxsiy fikrlashning o‘rnini bosmasligi kerak. Oxir-oqibat, har bir inson o‘z vaziyatiga eng mos keladigan qarorni qabul qilishi lozim.",

      "Qaror qabul qilishning yana bir muhim jihati — hech bir tanlov mukammal emasligini qabul qilishdir. Ba'zan insonlar variantlarni shunchalik uzoq taqqoslashadiki, umuman harakat qilishmaydi. Bu keraksiz stressni keltirib chiqarishi va yaxshi imkoniyatlarni boy berishga sabab bo‘lishi mumkin. O‘zini to‘liq ishonchli his qilishni kutish o‘rniga, ular yetarli ma'lumot to‘plab, oqilona qaror qabul qilishlari kerak. Keyinchalik yangi ma'lumot paydo bo‘lsa, rejalarini o‘zgartirishlari mumkin.",

      "Nihoyat, insonlar o‘z qarorlari uchun mas'uliyatni o‘z zimmalariga olishlari kerak. Hatto puxta rejalashtirilgan tanlov ham kutilgan natijani bermasligi mumkin. Boshqalarni ayblash yoki o‘zlariga achinish o‘rniga, ular nima bo‘lganini tahlil qilib, bu tajribadan saboq olishlari mumkin. Yaxshi qaror qabul qiluvchilar doimo haq bo‘ladigan insonlar emas. Ular yaxshilab o‘ylaydigan, ishonch bilan harakat qiladigan va ishlar rejalashtirilganidek ketmaganda ham o‘rganishga tayyor bo‘lgan insonlardir."
    ],

    vocab: [
      ["make a decision", "qaror qabul qilmoq"],
      ["have an effect on", "ta'sir ko‘rsatmoq"],
      ["option", "variant; tanlov"],
      ["match someone's interests", "kimningdir qiziqishlariga mos kelmoq"],
      ["available", "mavjud; foydalanish mumkin bo‘lgan"],
      ["advantage", "afzallik"],
      ["disadvantage", "kamchilik"],
      ["consequence", "oqibat"],
      ["replace", "o‘rnini bosmoq"],
      ["take action", "harakatga kirishmoq"],
      ["take responsibility", "mas'uliyatni o‘z zimmasiga olmoq"],
      ["blame", "ayblamoq"]
    ],

    mcq: [
      {
        question: "Why do some people find decision-making difficult?",
        options: [
          "They are afraid of choosing the wrong option.",
          "They never have more than one choice.",
          "They do not want to make plans for the future."
        ],
        answer: 0
      },
      {
        question: "What problem might a student face if they choose a university because of their friends?",
        options: [
          "They may have to move to another country.",
          "Their subject may not match their interests.",
          "Their friends may refuse to study with them."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest about receiving advice?",
        options: [
          "People should always follow advice from others.",
          "Advice is unnecessary when making decisions.",
          "Advice can help, but people must still think for themselves."
        ],
        answer: 2
      },
      {
        question: "What can happen when people spend too much time comparing options?",
        options: [
          "They may miss useful opportunities.",
          "They always make better decisions.",
          "They become completely certain about everything."
        ],
        answer: 0
      },
      {
        question: "According to the final paragraph, what makes someone a good decision-maker?",
        options: [
          "Never making mistakes.",
          "Always choosing the easiest option.",
          "Thinking carefully and learning from results."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "People should understand their own {{goals}} instead of simply following others.",
        "Comparing the advantages and {{disadvantages}} can help people choose.",
        "Waiting too long may cause people to miss good {{opportunities}}.",
        "Good decision-makers take {{responsibility}} for their choices."
      ]
    }
  },

  {
    id: "b1-5",
    level: "B1",
    title: "Why First Impressions Matter",

    text: [
      "When we meet someone for the first time, we often form an opinion about them within a few moments. We notice their appearance, voice, body language, and the way they speak. Sometimes, we make these judgements without even realising it. Although first impressions can influence our relationships, they do not always show who a person really is.",

      "Imagine a new student joining a class. During the first lesson, he says very little and avoids looking directly at other students. Some classmates may think he is unfriendly or not interested in making friends. However, they do not know that he is simply nervous because he has moved to a new city and does not know anyone. After a few weeks, he becomes more comfortable and starts talking to everyone. His classmates then discover that he is actually kind and has a good sense of humour.",

      "First impressions can also be important in professional situations. For example, during a job interview, an applicant's behaviour may influence the employer's opinion. Arriving on time, listening carefully, and speaking clearly can show that someone is responsible and prepared. However, employers should not make their final decisions based only on appearance or confidence. A person may feel nervous during an interview but still have excellent skills and experience.",

      "There are several ways to create a positive first impression. Being polite, showing interest in others, and paying attention when someone is speaking are useful habits. It is also important to be natural rather than trying to act like someone else. People often feel more comfortable when they are speaking to someone who is honest and respectful. Small actions, such as remembering a person's name or offering help, can also make a difference.",

      "Even so, we should be careful about judging others too quickly. Someone who seems quiet may be a wonderful friend, while a person who speaks confidently may not always be trustworthy. Getting to know someone takes time, and people's real qualities become clearer through their actions. A first impression may open the door to a relationship, but understanding someone requires much more than a few minutes."
    ],

    translation: [
      "Biror inson bilan birinchi marta uchrashganimizda, ko‘pincha bir necha lahza ichida u haqida fikr shakllantiramiz. Biz uning tashqi ko‘rinishi, ovozi, tana harakatlari va gapirish uslubiga e'tibor beramiz. Ba'zan bunday baholarni o‘zimiz ham sezmagan holda beramiz. Birinchi taassurotlar munosabatlarimizga ta'sir qilishi mumkin bo‘lsa-da, ular har doim ham insonning aslida qanday ekanini ko‘rsatmaydi.",

      "Yangi sinfga kelgan o‘quvchini tasavvur qiling. Birinchi dars davomida u juda kam gapiradi va boshqa o‘quvchilarning ko‘ziga to‘g‘ridan-to‘g‘ri qarashdan qochadi. Ba'zi sinfdoshlari uni do‘stona munosabatda bo‘lmagan yoki do‘st orttirishga qiziqmaydigan inson deb o‘ylashlari mumkin. Biroq, ular uning shunchaki yangi shaharga ko‘chib kelgani va hech kimni tanimagani uchun hayajonlanayotganini bilishmaydi. Bir necha haftadan so‘ng u o‘zini erkinroq his qila boshlaydi va hamma bilan gaplashadi. Shunda sinfdoshlari uning aslida mehribon va yaxshi hazil tuyg‘usiga ega ekanini bilib olishadi.",

      "Birinchi taassurotlar kasbiy vaziyatlarda ham muhim bo‘lishi mumkin. Masalan, ish suhbatida nomzodning xatti-harakati ish beruvchining fikriga ta'sir qilishi mumkin. O‘z vaqtida kelish, diqqat bilan tinglash va aniq gapirish insonning mas'uliyatli hamda tayyor ekanini ko‘rsatadi. Biroq, ish beruvchilar yakuniy qarorlarini faqat tashqi ko‘rinish yoki o‘ziga ishonchga asoslanib qabul qilmasliklari kerak. Inson suhbat davomida hayajonlanishi mumkin, lekin baribir ajoyib ko‘nikma va tajribaga ega bo‘lishi mumkin.",

      "Ijobiy birinchi taassurot qoldirishning bir nechta usuli bor. Xushmuomala bo‘lish, boshqalarga qiziqish bildirish va kimdir gapirayotganida diqqat bilan tinglash foydali odatlardir. Boshqa birovga o‘xshab ko‘rinishga urinish o‘rniga tabiiy bo‘lish ham muhim. Insonlar ko‘pincha halol va hurmat bilan munosabatda bo‘ladigan odam bilan suhbatlashganda o‘zlarini qulayroq his qilishadi. Birovning ismini eslab qolish yoki yordam taklif qilish kabi kichik harakatlar ham katta farq yaratishi mumkin.",

      "Shunga qaramay, boshqalarni juda tez baholashdan ehtiyot bo‘lishimiz kerak. Jim ko‘rinadigan inson ajoyib do‘st bo‘lishi mumkin, o‘ziga ishonch bilan gapiradigan kishi esa har doim ham ishonchli bo‘lavermaydi. Biror insonni tanib olish vaqt talab qiladi va uning haqiqiy fazilatlari harakatlari orqali yanada aniqroq namoyon bo‘ladi. Birinchi taassurot munosabatlarga eshik ochishi mumkin, ammo insonni tushunish bir necha daqiqadan ko‘proq narsani talab qiladi."
    ],

    vocab: [
      ["first impression", "birinchi taassurot"],
      ["form an opinion", "fikr shakllantirmoq"],
      ["appearance", "tashqi ko‘rinish"],
      ["body language", "tana tili; tana harakatlari"],
      ["influence", "ta'sir qilmoq"],
      ["avoid", "qochmoq; chetlab o‘tmoq"],
      ["sense of humour", "hazil tuyg‘usi"],
      ["applicant", "nomzod; ariza beruvchi"],
      ["responsible", "mas'uliyatli"],
      ["pay attention", "diqqat qaratmoq"],
      ["trustworthy", "ishonchli"],
      ["get to know", "tanishib olmoq"]
    ],

    mcq: [
      {
        question: "What do people often notice when they first meet someone?",
        options: [
          "Their appearance, voice, and body language.",
          "Their education and work history.",
          "Their personal goals and future plans."
        ],
        answer: 0
      },
      {
        question: "Why did the new student avoid talking to his classmates?",
        options: [
          "He did not like anyone in the class.",
          "He was nervous because he was new to the city.",
          "He wanted to become the most popular student."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest employers should consider?",
        options: [
          "Only how confidently an applicant speaks.",
          "Only the applicant's physical appearance.",
          "The person's skills and experience, not just their first impression."
        ],
        answer: 2
      },
      {
        question: "Which action can help create a positive first impression?",
        options: [
          "Trying to behave like someone else.",
          "Listening carefully when another person speaks.",
          "Speaking more than everyone else."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the final paragraph?",
        options: [
          "We should take time to understand people before judging them.",
          "Quiet people are always better friends.",
          "A confident person is always trustworthy."
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the Notes",
      items: [
        "People often form an {{opinion}} about someone within a few moments.",
        "The new student was nervous because he had moved to a new {{city}}.",
        "Arriving on time can show that an applicant is {{responsible}}.",
        "A person's real qualities become clearer through their {{actions}}."
      ]
    }
  },

  {
    id: "b1-6",
    level: "B1",
    title: "Finding Your Own Path",

    text: [
      "Many young people feel that they must make important decisions before they are ready. Parents, teachers, and friends may have different ideas about what a successful future should look like. These [[expectations]] can sometimes create [[pressure]], especially when everyone seems to know what they want except you. However, choosing a future should not simply mean doing what other people expect.",

      "Maya was seventeen when she started thinking seriously about her future. Her parents wanted her to become a doctor because they believed it was a safe and respected profession. Although Maya understood their reasons, she was more interested in technology and design. At first, she was afraid to talk about this difference. She did not want to disappoint her family, but she also knew that she needed to consider her [[own interests]].",

      "Instead of making a quick decision, Maya decided to [[explore options]]. She watched online lessons, read about different careers, and spoke to people who worked in technology. This helped her understand what each career involved. She also realised that she should not [[compare yourself with others]]. Some of her friends already had clear plans, while others were still uncertain. Everyone was moving at a different speed.",

      "After several months, Maya decided to [[take a risk]] and join a beginner's programming course. It was not an easy choice. She sometimes made mistakes and wondered whether she was good enough. However, her teacher encouraged her to [[set realistic goals]] instead of expecting immediate success. As she completed small projects, her [[confidence]] grew. She began to [[make progress]] and discovered that learning could be both challenging and enjoyable.",

      "Maya's parents did not change their opinions immediately, but they started to understand her decision. They saw how seriously she was working and offered their [[support]]. Maya also learned that choosing a career meant accepting [[responsibility]] for her decisions. She understood that there was no single perfect route to success. What mattered was being willing to learn, make thoughtful choices, and [[follow your own path]]."
    ],

    translation: [
      "Ko‘plab yoshlar muhim qarorlarni hali tayyor bo‘lmaslaridan oldin qabul qilishlari kerakdek his qilishadi. Ota-onalar, o‘qituvchilar va do‘stlar muvaffaqiyatli kelajak qanday bo‘lishi kerakligi haqida turlicha fikrlarga ega bo‘lishi mumkin. Bunday kutishlar ba’zan bosimni yuzaga keltiradi, ayniqsa, atrofdagilarning barchasi nima istashini bilgandek, faqat siz hali bunga amin bo‘lmasangiz. Biroq kelajakni tanlash shunchaki boshqalarning kutganlariga mos yashash degani emas.",

      "Maya kelajagi haqida jiddiy o‘ylay boshlaganida o‘n yetti yoshda edi. Ota-onasi uning shifokor bo‘lishini xohlashardi, chunki ular bu kasbni xavfsiz va hurmatga sazovor deb hisoblashardi. Maya ularning sabablarini tushunsa-da, texnologiya va dizaynga ko‘proq qiziqardi. Avvaliga bu farq haqida gapirishdan qo‘rqdi. U oilasining ko‘nglini qoldirishni istamasdi, ammo o‘z qiziqishlarini ham hisobga olishi kerakligini bilardi.",

      "Shoshilinch qaror qabul qilish o‘rniga, Maya turli imkoniyatlarni o‘rganishga qaror qildi. U internetdagi darslarni tomosha qildi, turli kasblar haqida o‘qidi va texnologiya sohasida ishlaydigan insonlar bilan suhbatlashdi. Bu unga har bir kasb nimalarni o‘z ichiga olishini tushunishga yordam berdi. Shuningdek, u o‘zini boshqalar bilan solishtirmaslik kerakligini angladi. Do‘stlarining ayrimlari allaqachon aniq rejaga ega edi, boshqalari esa hali ikkilanayotgan edi. Har kim o‘z tezligida harakat qilardi.",

      "Bir necha oydan so‘ng Maya tavakkal qilishga va boshlang‘ich dasturlash kursiga yozilishga qaror qildi. Bu oson tanlov emasdi. U ba’zan xatolarga yo‘l qo‘yardi va o‘z qobiliyatiga shubha qilardi. Biroq o‘qituvchisi darhol muvaffaqiyat kutish o‘rniga, real maqsadlar qo‘yishni maslahat berdi. Kichik loyihalarni tugatgani sari uning o‘ziga bo‘lgan ishonchi ortdi. U rivojlanayotganini ko‘ra boshladi va o‘rganish ham qiyin, ham zavqli bo‘lishi mumkinligini angladi.",

      "Mayyaning ota-onasi fikrlarini darhol o‘zgartirishmadi, ammo uning qarorini tushuna boshlashdi. Ular Mayyaning qanchalik jiddiy harakat qilayotganini ko‘rib, uni qo‘llab-quvvatlashdi. Maya kasb tanlash o‘z qarorlari uchun mas’uliyatni ham qabul qilish demakligini tushundi. U muvaffaqiyatga eltuvchi yagona mukammal yo‘l yo‘qligini angladi. Eng muhimi, o‘rganishga tayyor bo‘lish, puxta o‘ylangan qarorlar qabul qilish va o‘z yo‘lidan borish edi."
    ],

    vocab: [
      ["expectations", "kutishlar, umidlar"],
      ["pressure", "bosim"],
      ["explore options", "imkoniyatlarni o‘rganmoq"],
      ["own interests", "shaxsiy qiziqishlar"],
      ["compare yourself with others", "o‘zingni boshqalar bilan solishtirmoq"],
      ["take a risk", "tavakkal qilmoq"],
      ["set realistic goals", "real maqsadlar qo‘ymoq"],
      ["confidence", "o‘ziga bo‘lgan ishonch"],
      ["make progress", "rivojlanmoq, olg‘a siljimoq"],
      ["support", "qo‘llab-quvvatlash"],
      ["responsibility", "mas’uliyat"],
      ["follow your own path", "o‘z yo‘lingdan bormoq"]
    ],

    mcq: [
      {
        question: "Why did Maya's parents want her to become a doctor?",
        options: [
          "They believed it was a safe and respected profession.",
          "Maya had always dreamed of becoming a doctor.",
          "Her friends were planning to study medicine."
        ],
        answer: 0
      },
      {
        question: "What did Maya do before choosing a programming course?",
        options: [
          "She immediately left school.",
          "She explored different careers and spoke to professionals.",
          "She asked her friends to choose a career for her."
        ],
        answer: 1
      },
      {
        question: "True or False: All of Maya's friends had already decided what they wanted to do.",
        options: [
          "True",
          "False",
          "Not Given"
        ],
        answer: 1
      },
      {
        question: "What does the word 'confidence' mean in the reading?",
        options: [
          "Fear of making mistakes",
          "Belief in your own abilities",
          "Pressure from other people"
        ],
        answer: 1
      },
      {
        question: "What is the main message of the reading?",
        options: [
          "Young people should always follow their parents' career choices.",
          "Success comes from choosing the most popular profession.",
          "People should make thoughtful decisions based on their interests and take responsibility for them."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Maya's parents wanted her to become a {{doctor}}.",
        "Before choosing a career, Maya decided to explore different {{careers}}.",
        "Her teacher advised her to set realistic {{goals}}.",
        "As she completed projects, Maya's {{confidence}} grew."
      ]
    }
  },

  {
    id: "b1-7",
    level: "B1",
    title: "The Value of Volunteering",

    text: [
      "Many people believe that helping others requires money or special skills. However, this is not always true. [[Volunteering]] means giving your time and energy to help people, animals, or the environment without expecting payment. It can be as simple as helping an older neighbour carry shopping bags or spending an afternoon cleaning a local park.",

      "When Emma finished school, she wanted to do something useful during her summer holiday. She found a local organisation that supported children from low-income families. At first, she was nervous because she had never worked with young children before. However, the other volunteers welcomed her and explained what she needed to do. Soon, Emma began helping children with their homework and reading activities.",

      "The experience was more valuable than Emma had expected. She learned how to communicate with people of different ages and how to work as part of a [[team]]. Sometimes the children found their lessons difficult, so Emma had to be [[patient]] and explain things in different ways. She also became more [[confident]] because she was able to solve small problems independently.",

      "Volunteering can also help people discover their interests and develop useful skills. For example, someone who helps at an animal shelter may become interested in animal care. A person who works at a community centre might discover a talent for teaching or organising events. These experiences can even be useful when applying for a future job, because employers often value practical experience and a sense of [[responsibility]].",

      "Of course, volunteering is not always easy. It may require time, effort, and the ability to work with people who have different opinions. Some volunteers feel tired or disappointed when they cannot solve every problem. Nevertheless, even small actions can [[make a difference]]. You do not need to change the whole world in one day. By choosing a cause you care about and making a regular [[contribution]], you can become part of something meaningful. Emma understood that helping others had also changed her own life."
    ],

    translation: [
      "Ko‘pchilik boshqalarga yordam berish uchun pul yoki maxsus ko‘nikmalar kerak deb hisoblaydi. Biroq, bu har doim ham to‘g‘ri emas. Ko‘ngillilik — bu haq evaziga pul kutmasdan, odamlarga, hayvonlarga yoki atrof-muhitga yordam berish uchun o‘z vaqtingiz va kuchingizni sarflashdir. Bu yoshi katta qo‘shningizga xarid sumkalarini ko‘tarishda yordam berish yoki mahalliy bog‘ni tozalashga bir kunning ikkinchi yarmini ajratish kabi oddiy ish bo‘lishi mumkin.",

      "Emma maktabni tugatganida, yozgi ta’til davomida foydali biror ish qilishni xohladi. U kam ta’minlangan oilalarning farzandlarini qo‘llab-quvvatlaydigan mahalliy tashkilotni topdi. Avvaliga u biroz xavotirlandi, chunki ilgari yosh bolalar bilan ishlamagan edi. Biroq, boshqa ko‘ngillilar uni iliq kutib olishdi va nima qilishi kerakligini tushuntirishdi. Tez orada Emma bolalarga uy vazifalarini bajarishda va kitob o‘qish mashg‘ulotlarida yordam bera boshladi.",

      "Bu tajriba Emma kutganidan ham qadrliroq bo‘ldi. U turli yoshdagi insonlar bilan muloqot qilishni va jamoaning bir qismi sifatida ishlashni o‘rgandi. Ba’zan bolalar darslarini tushunishda qiynalishardi, shuning uchun Emma sabrli bo‘lishi va narsalarni turli usullar bilan tushuntirishi kerak edi. U kichik muammolarni mustaqil hal qila olgani sababli o‘ziga bo‘lgan ishonchini ham oshirdi.",

      "Ko‘ngillilik insonlarga o‘z qiziqishlarini aniqlash va foydali ko‘nikmalarni rivojlantirishda ham yordam beradi. Masalan, hayvonlar boshpanasida yordam beradigan kishi hayvonlarga g‘amxo‘rlik qilishga qiziqib qolishi mumkin. Jamoat markazida ishlaydigan inson esa o‘qitish yoki tadbirlarni tashkil qilish qobiliyatini kashf etishi mumkin. Bunday tajribalar kelajakdagi ishga ariza topshirishda ham foydali bo‘lishi mumkin, chunki ish beruvchilar ko‘pincha amaliy tajriba va mas’uliyat hissini qadrlashadi.",

      "Albatta, ko‘ngillilik har doim ham oson emas. U vaqt, kuch va turli fikrlarga ega insonlar bilan ishlash qobiliyatini talab qilishi mumkin. Ba’zi ko‘ngillilar barcha muammolarni hal qila olmaganda charchashadi yoki hafsalasi pir bo‘ladi. Shunga qaramay, hatto kichik harakatlar ham katta o‘zgarishlarga sabab bo‘lishi mumkin. Bir kunda butun dunyoni o‘zgartirishingiz shart emas. O‘zingiz uchun muhim bo‘lgan yo‘nalishni tanlab, muntazam hissa qo‘shish orqali mazmunli ishning bir qismiga aylana olasiz. Emma boshqalarga yordam berish uning o‘z hayotini ham o‘zgartirganini tushundi."
    ],

    vocab: [
      ["volunteering", "ko‘ngillilik"],
      ["low-income families", "kam ta’minlangan oilalar"],
      ["team", "jamoa"],
      ["patient", "sabrli"],
      ["confident", "o‘ziga ishongan"],
      ["independently", "mustaqil ravishda"],
      ["responsibility", "mas’uliyat"],
      ["develop useful skills", "foydali ko‘nikmalarni rivojlantirmoq"],
      ["apply for a job", "ishga ariza topshirmoq"],
      ["make a difference", "sezilarli ijobiy o‘zgarish qilmoq"],
      ["contribution", "hissa"],
      ["meaningful", "mazmunli"]
    ],

    mcq: [
      {
        question: "What does volunteering mean?",
        options: [
          "Working only to earn money",
          "Giving time and energy to help without expecting payment",
          "Helping people only when they are friends"
        ],
        answer: 1
      },
      {
        question: "Why was Emma nervous at the beginning?",
        options: [
          "She had never worked with young children before",
          "She did not want to help the organisation",
          "The children refused to study with her"
        ],
        answer: 0
      },
      {
        question: "Which skill did Emma develop through volunteering?",
        options: [
          "Driving a vehicle",
          "Repairing computers",
          "Communicating and working in a team"
        ],
        answer: 2
      },
      {
        question: "According to the text, why can volunteering be useful when applying for a job?",
        options: [
          "It guarantees a high salary",
          "It provides practical experience and develops responsibility",
          "It means applicants do not need an education"
        ],
        answer: 1
      },
      {
        question: "What is the main message of the text?",
        options: [
          "Only people with special skills can help others",
          "Volunteering is useful only for young people",
          "Small acts of help can benefit others and change our own lives"
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Volunteering means giving time and energy without expecting {{payment}}.",
        "Emma helped children from {{low-income families}}.",
        "Through the experience, Emma became more {{confident}}.",
        "Employers often value practical experience and a sense of {{responsibility}}."
      ]
    }
  },

  {
    id: "b1-8",
    level: "B1",
    title: "How Social Media Changes Communication",

    text: [
      "Over the past few years, social media has become an important part of everyday life. People use platforms such as Instagram, Facebook, and other online services to share photos, exchange ideas, and stay in touch. In the past, sending a message to someone in another country could take several days. Today, a person can receive a reply within seconds. This has made communication faster and more convenient than ever before.",

      "One major advantage of social media is that it helps people maintain relationships over long distances. Friends who move to different cities can still share news about their lives, while family members living abroad can communicate through video calls. Social media also allows people to meet others who have similar interests. For example, a student who enjoys learning languages can join an online group and practise with learners from different countries.",

      "However, online communication also has some disadvantages. Messages do not always show a person's real feelings because people cannot easily hear the speaker's voice or see their facial expressions. As a result, a simple comment may sometimes be misunderstood. In addition, some users spend so much time checking notifications that they pay less attention to the people sitting next to them. Being connected online does not always mean having a strong relationship.",

      "Another concern is the amount of information people share. Some users post personal details without thinking about who might see them. Others compare their everyday lives with carefully selected photos and videos online. This can create unrealistic expectations and make people feel unhappy with their own lives. It is important to remember that social media usually shows only a small part of someone's experience, not the complete picture.",

      "Social media itself is neither completely good nor completely bad. Its influence depends on how people use it. Users can benefit from these platforms by choosing reliable information, protecting their privacy, and setting limits on screen time. They should also make time for face-to-face conversations. Technology can bring people closer together, but meaningful communication still requires attention, honesty, and understanding."
    ],

    translation: [
      "So‘nggi bir necha yil ichida ijtimoiy tarmoqlar kundalik hayotning muhim qismiga aylandi. Odamlar suratlar ulashish, fikr almashish va aloqada bo‘lib turish uchun Instagram, Facebook va boshqa onlayn xizmatlardan foydalanadilar. Ilgari boshqa mamlakatdagi insonga xabar yuborish bir necha kun vaqt olishi mumkin edi. Bugun esa inson bir necha soniya ichida javob olishi mumkin. Bu muloqotni har qachongidan ham tezroq va qulayroq qildi.",

      "Ijtimoiy tarmoqlarning asosiy afzalliklaridan biri shundaki, ular uzoq masofalarda ham munosabatlarni saqlashga yordam beradi. Turli shaharlarga ko‘chib ketgan do‘stlar hayotidagi yangiliklarni ulashishda davom etishlari mumkin, chet elda yashayotgan oila a’zolari esa videoqo‘ng‘iroqlar orqali muloqot qilishlari mumkin. Ijtimoiy tarmoqlar odamlarga o‘xshash qiziqishlarga ega insonlar bilan tanishish imkonini ham beradi. Masalan, tillarni o‘rganishni yoqtiradigan o‘quvchi onlayn guruhga qo‘shilib, turli mamlakatlardan kelgan o‘rganuvchilar bilan mashq qilishi mumkin.",

      "Biroq, onlayn muloqotning ayrim kamchiliklari ham bor. Xabarlar insonning haqiqiy his-tuyg‘ularini har doim ham aks ettirmaydi, chunki odamlar suhbatdoshning ovozini eshita yoki yuz ifodalarini ko‘ra olmaydilar. Natijada, oddiy izoh ham ba’zan noto‘g‘ri tushunilishi mumkin. Bundan tashqari, ayrim foydalanuvchilar bildirishnomalarni tekshirishga shunchalik ko‘p vaqt sarflaydilarki, yonlarida o‘tirgan insonlarga kamroq e’tibor beradilar. Internetda aloqada bo‘lish har doim ham mustahkam munosabatga ega bo‘lish degani emas.",

      "Yana bir tashvishli jihat — odamlar ulashadigan ma’lumotlar miqdori. Ba’zi foydalanuvchilar shaxsiy ma’lumotlarini kim ko‘rishi mumkinligi haqida o‘ylamasdan e’lon qilishadi. Boshqalar esa kundalik hayotlarini internetdagi puxta tanlangan surat va videolar bilan solishtirishadi. Bu haqiqatga mos kelmaydigan kutishlarni yuzaga keltirishi va insonlarni o‘z hayotidan norozi qilishi mumkin. Ijtimoiy tarmoqlar odatda inson tajribasining faqat kichik bir qismini ko‘rsatishini, butun manzarani emasligini unutmaslik muhim.",

      "Ijtimoiy tarmoqlarning o‘zi na butunlay yaxshi, na butunlay yomon. Ularning ta’siri insonlar ulardan qanday foydalanishiga bog‘liq. Foydalanuvchilar ishonchli ma’lumotlarni tanlash, shaxsiy hayot daxlsizligini himoya qilish va ekran qarshisidagi vaqtni cheklash orqali bu platformalardan foyda olishlari mumkin. Shuningdek, ular yuzma-yuz suhbatlar uchun ham vaqt ajratishlari kerak. Texnologiya insonlarni bir-biriga yaqinlashtirishi mumkin, ammo mazmunli muloqot baribir e’tibor, samimiylik va tushunishni talab qiladi."
    ],

    vocab: [
      ["stay in touch", "aloqada bo‘lib turmoq"],
      ["convenient", "qulay"],
      ["maintain relationships", "munosabatlarni saqlab qolmoq"],
      ["similar interests", "o‘xshash qiziqishlar"],
      ["disadvantage", "kamchilik"],
      ["facial expressions", "yuz ifodalari"],
      ["misunderstood", "noto‘g‘ri tushunilgan"],
      ["pay attention to", "e’tibor qaratmoq"],
      ["personal details", "shaxsiy ma’lumotlar"],
      ["unrealistic expectations", "haqiqatga mos kelmaydigan kutishlar"],
      ["protect your privacy", "shaxsiy hayotingiz daxlsizligini himoya qilmoq"],
      ["face-to-face conversations", "yuzma-yuz suhbatlar"]
    ],

    mcq: [
      {
        question: "How has communication changed in recent years?",
        options: [
          "People now communicate only through letters",
          "Messages can reach people much faster",
          "People have stopped communicating internationally"
        ],
        answer: 1
      },
      {
        question: "How can social media help students?",
        options: [
          "It allows them to practise with learners from other countries",
          "It guarantees that they will learn a language quickly",
          "It replaces the need for teachers completely"
        ],
        answer: 0
      },
      {
        question: "Why can online messages sometimes be misunderstood?",
        options: [
          "They are always written in a foreign language",
          "People usually send them too late",
          "They may not show the speaker's voice or facial expressions"
        ],
        answer: 2
      },
      {
        question: "What can happen when people compare their lives with online content?",
        options: [
          "They may develop unrealistic expectations",
          "They always become more confident",
          "They stop using technology completely"
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about social media?",
        options: [
          "It should be avoided by everyone",
          "It is useful when people use it carefully and responsibly",
          "It is more important than face-to-face communication"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Social media allows people to {{stay in touch}} across long distances.",
        "Online messages may be misunderstood because they do not show {{facial expressions}}.",
        "Sharing too many {{personal details}} can create privacy concerns.",
        "Users should make time for {{face-to-face conversations}}."
      ]
    }
  },

  {
    id: "b1-9",
    level: "B1",
    title: "Can Robots Replace Human Workers?",

    text: [
      "Technology has changed the way people work. In factories, machines can produce thousands of products in a short time. In supermarkets, automatic machines allow customers to pay without speaking to a cashier. Some companies are also using robots to move goods, clean buildings, and complete simple tasks. As a result, many people are asking an important question: will robots eventually replace human workers?",

      "There are clear advantages to using robots. They can work for long hours without getting tired, and they can perform dangerous tasks that might put human lives at risk. For example, robots are sometimes used in places where there is a risk of fire or exposure to harmful materials. They can also complete repeated tasks with great accuracy. This allows companies to save time and reduce certain costs.",

      "However, automation can also create problems. When a company replaces workers with machines, some employees may lose their jobs. This can be especially difficult for people who have worked in the same field for many years and do not have experience with modern technology. Although new jobs may appear, workers sometimes need additional training to qualify for them. Therefore, learning new skills is becoming increasingly important.",

      "Still, robots cannot easily replace every human ability. Many jobs require creativity, emotional understanding, and personal communication. A teacher, for instance, does more than explain information. Teachers also encourage students, understand their difficulties, and help them develop confidence. Similarly, doctors need to listen carefully to patients and make decisions based on more than information from a computer. These human qualities are difficult to reproduce with machines.",

      "In the future, people and robots may work together rather than compete against each other. Machines could manage routine tasks while humans focus on planning, problem-solving, and creative work. However, this future will require people to adapt. Schools, companies, and governments will need to support workers who want to learn new skills. Robots may change the world of work, but human decisions will still play an important role in shaping it."
    ],

    translation: [
      "Texnologiya odamlarning ishlash usulini o‘zgartirdi. Zavodlarda mashinalar qisqa vaqt ichida minglab mahsulotlarni ishlab chiqarishi mumkin. Supermarketlarda avtomatik qurilmalar xaridorlarga kassir bilan gaplashmasdan to‘lov qilish imkonini beradi. Ayrim kompaniyalar yuklarni tashish, binolarni tozalash va oddiy vazifalarni bajarish uchun ham robotlardan foydalanmoqda. Natijada, ko‘pchilik muhim bir savolni bermoqda: robotlar oxir-oqibat inson ishchilarining o‘rnini egallaydimi?",

      "Robotlardan foydalanishning aniq afzalliklari bor. Ular charchamasdan uzoq vaqt ishlay oladi va inson hayotiga xavf tug‘dirishi mumkin bo‘lgan xavfli vazifalarni bajaradi. Masalan, robotlardan ba’zan yong‘in xavfi yoki zararli moddalar ta’siri mavjud bo‘lgan joylarda foydalaniladi. Ular takroriy vazifalarni ham yuqori aniqlik bilan bajara oladi. Bu kompaniyalarga vaqtni tejash va ayrim xarajatlarni kamaytirish imkonini beradi.",

      "Biroq, avtomatlashtirish muammolarni ham keltirib chiqarishi mumkin. Kompaniya ishchilarni mashinalar bilan almashtirganida, ayrim xodimlar ishini yo‘qotishi mumkin. Bu, ayniqsa, ko‘p yillar davomida bir sohada ishlagan va zamonaviy texnologiyalar bilan tajribaga ega bo‘lmagan insonlar uchun qiyin bo‘lishi mumkin. Yangi ish o‘rinlari paydo bo‘lishi mumkin bo‘lsa-da, ishchilar ularga munosib bo‘lish uchun ba’zan qo‘shimcha ta’lim olishlari kerak. Shuning uchun yangi ko‘nikmalarni o‘rganish tobora muhimlashmoqda.",

      "Shunga qaramay, robotlar insonning har qanday qobiliyatini ham osonlik bilan almashtira olmaydi. Ko‘plab kasblar ijodkorlik, his-tuyg‘ularni tushunish va shaxsiy muloqotni talab qiladi. Masalan, o‘qituvchi faqat ma’lumot tushuntirish bilan cheklanmaydi. O‘qituvchilar o‘quvchilarni ruhlantiradi, ularning qiyinchiliklarini tushunadi va o‘ziga bo‘lgan ishonchini rivojlantirishga yordam beradi. Xuddi shuningdek, shifokorlar bemorlarni diqqat bilan tinglashi va faqat kompyuterdagi ma’lumotlarga emas, balki boshqa omillarga ham asoslanib qaror qabul qilishi kerak. Bunday insoniy fazilatlarni mashinalarda takrorlash qiyin.",

      "Kelajakda odamlar va robotlar bir-biri bilan raqobatlashish o‘rniga hamkorlikda ishlashi mumkin. Mashinalar kundalik takroriy vazifalarni boshqarishi, insonlar esa rejalashtirish, muammolarni hal qilish va ijodiy ishlarga e’tibor qaratishi mumkin. Biroq, bunday kelajak insonlardan moslashishni talab qiladi. Maktablar, kompaniyalar va hukumatlar yangi ko‘nikmalarni o‘rganmoqchi bo‘lgan ishchilarni qo‘llab-quvvatlashi kerak bo‘ladi. Robotlar mehnat dunyosini o‘zgartirishi mumkin, ammo uni qanday shakllantirishda insonlarning qarorlari hamon muhim rol o‘ynaydi."
    ],

    vocab: [
      ["eventually", "oxir-oqibat"],
      ["replace", "almashtirmoq"],
      ["perform", "bajarmoq"],
      ["dangerous tasks", "xavfli vazifalar"],
      ["accuracy", "aniqlik"],
      ["reduce costs", "xarajatlarni kamaytirmoq"],
      ["automation", "avtomatlashtirish"],
      ["additional training", "qo‘shimcha ta’lim"],
      ["qualify for", "munosib bo‘lmoq / talablariga javob bermoq"],
      ["emotional understanding", "his-tuyg‘ularni tushunish"],
      ["problem-solving", "muammolarni hal qilish"],
      ["adapt", "moslashmoq"]
    ],

    mcq: [
      {
        question: "Why do some companies use robots?",
        options: [
          "To complete certain tasks faster and more accurately",
          "To make all employees work longer hours",
          "To prevent people from learning new skills"
        ],
        answer: 0
      },
      {
        question: "Why can automation be difficult for some workers?",
        options: [
          "Robots always make products incorrectly",
          "They may lose their jobs and need new training",
          "They are not allowed to work in factories"
        ],
        answer: 1
      },
      {
        question: "According to the text, what makes some human jobs difficult to replace?",
        options: [
          "Their use of expensive machines",
          "Their need for long working hours",
          "Their need for creativity and emotional understanding"
        ],
        answer: 2
      },
      {
        question: "What does the writer suggest about the future of work?",
        options: [
          "Humans and robots may work together",
          "All human jobs will disappear",
          "Robots will stop being used in companies"
        ],
        answer: 0
      },
      {
        question: "Which statement best describes the writer's opinion?",
        options: [
          "Robots are dangerous and should not be used",
          "Technology will change jobs, so people must learn to adapt",
          "Only young people can work with modern technology"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Robots can perform dangerous tasks and repeated tasks with great {{accuracy}}.",
        "Workers may need {{additional training}} to qualify for new jobs.",
        "Some human jobs require creativity and {{emotional understanding}}.",
        "People will need to {{adapt}} to changes in the future workplace."
      ]
    }
  },

  {
    id: "b1-10",
    level: "B1",
    title: "The Rise of Online Education",

    text: [
      "Education has changed significantly over the last twenty years. In the past, most students had to attend schools, colleges, or universities to receive lessons. Today, however, people can study many subjects through the internet. Online courses, educational websites, and video lessons have made learning more accessible. A person living in a small village can now study a subject taught by an expert from another country without travelling thousands of kilometres.",

      "One of the biggest advantages of online education is flexibility. Students can often choose when and where they want to study. This is especially helpful for people who have jobs, family responsibilities, or other activities. For example, someone who works during the day can watch a lesson in the evening. Online platforms also provide different learning materials, including videos, reading exercises, quizzes, and interactive activities. As a result, learners can choose methods that match their needs.",

      "Another important benefit is that online education can reduce the cost of learning. Students may not need to pay for transport, accommodation, or expensive textbooks. Some educational platforms even offer free courses. This creates opportunities for people who cannot afford traditional education. However, having access to free lessons does not automatically mean that everyone will learn successfully. Students still need motivation, regular practice, and a clear plan.",

      "Despite these advantages, online learning has some challenges. Not everyone has a reliable internet connection or a suitable device. In some areas, students may have to share one computer with other family members. Another problem is the lack of direct communication with teachers and classmates. When learners study alone, they may feel less motivated or find it difficult to ask questions. Therefore, good online platforms should include ways for students to receive feedback and communicate with others.",

      "Online education is unlikely to replace traditional schools and universities completely. Instead, the two forms of education may work together. Students could attend classroom lessons while using online resources to practise and explore additional topics. In the future, technology may make education even more personal by helping learners find suitable materials and study at their own pace. The most important goal, however, should remain the same: making quality education available to more people, regardless of where they live or how much money they have."
    ],

    translation: [
      "So‘nggi yigirma yil ichida ta’lim sezilarli darajada o‘zgardi. Ilgari ko‘pchilik o‘quvchilar dars olish uchun maktab, kollej yoki universitetga borishlari kerak edi. Bugungi kunda esa odamlar internet orqali ko‘plab fanlarni o‘rganishlari mumkin. Onlayn kurslar, ta’lim veb-saytlari va videodarslar o‘rganishni yanada ommabop qildi. Kichik qishloqda yashaydigan inson ham minglab kilometr yo‘l bosmasdan, boshqa mamlakatdagi mutaxassis o‘qitadigan fanni o‘rganishi mumkin.",

      "Onlayn ta’limning eng katta afzalliklaridan biri — moslashuvchanlik. O‘quvchilar ko‘pincha qachon va qayerda o‘qishni o‘zlari tanlashlari mumkin. Bu, ayniqsa, ishi, oilaviy majburiyatlari yoki boshqa mashg‘ulotlari bor insonlar uchun foydali. Masalan, kunduzi ishlaydigan kishi kechqurun darsni tomosha qilishi mumkin. Onlayn platformalar videolar, o‘qish mashqlari, testlar va interaktiv faoliyatlar kabi turli o‘quv materiallarini ham taqdim etadi. Natijada, o‘rganuvchilar o‘z ehtiyojlariga mos usullarni tanlay oladilar.",

      "Yana bir muhim afzallik shundaki, onlayn ta’lim o‘qish xarajatlarini kamaytirishi mumkin. O‘quvchilar transport, turar joy yoki qimmat darsliklar uchun pul to‘lashlariga hojat qolmasligi mumkin. Ayrim ta’lim platformalari hatto bepul kurslarni ham taklif qiladi. Bu an’anaviy ta’lim olishga qurbi yetmaydigan insonlar uchun imkoniyatlar yaratadi. Biroq, bepul darslardan foydalanish har bir inson muvaffaqiyatli o‘rganadi degani emas. O‘quvchilarga baribir motivatsiya, muntazam mashq va aniq reja kerak bo‘ladi.",

      "Bu afzalliklarga qaramay, onlayn ta’limning ayrim qiyinchiliklari bor. Hamma ham ishonchli internet aloqasi yoki mos qurilmaga ega emas. Ayrim hududlarda o‘quvchilar bitta kompyuterni boshqa oila a’zolari bilan bo‘lishib ishlatishga majbur bo‘lishlari mumkin. Yana bir muammo — o‘qituvchilar va sinfdoshlar bilan bevosita muloqotning yetishmasligi. O‘quvchilar yolg‘iz o‘qiganlarida, ularning motivatsiyasi pasayishi yoki savol berishlari qiyinlashishi mumkin. Shuning uchun yaxshi onlayn platformalar o‘quvchilarga fikr-mulohaza olish va boshqalar bilan muloqot qilish imkoniyatlarini taqdim etishi kerak.",

      "Onlayn ta’lim an’anaviy maktab va universitetlarni butunlay almashtirishi ehtimoldan yiroq. Buning o‘rniga, ta’limning ikki shakli birgalikda ishlashi mumkin. O‘quvchilar sinfda darslarda qatnashish bilan birga, mashq qilish va qo‘shimcha mavzularni o‘rganish uchun onlayn manbalardan foydalanishlari mumkin. Kelajakda texnologiya o‘quvchilarga mos materiallarni topish va o‘z tezligida o‘qish orqali ta’limni yanada shaxsiylashtirishi mumkin. Biroq, eng muhim maqsad o‘zgarmasligi kerak: inson qayerda yashashi yoki qancha pulga ega bo‘lishidan qat’i nazar, sifatli ta’limni ko‘proq odamlarga yetkazish."
    ],

    vocab: [
      ["significantly", "sezilarli darajada"],
      ["accessible", "foydalanish imkoniyati mavjud"],
      ["flexibility", "moslashuvchanlik"],
      ["responsibilities", "majburiyatlar"],
      ["interactive activities", "interaktiv mashg‘ulotlar"],
      ["reduce the cost", "xarajatni kamaytirmoq"],
      ["afford", "qurbi yetmoq"],
      ["motivation", "motivatsiya"],
      ["reliable", "ishonchli"],
      ["direct communication", "bevosita muloqot"],
      ["feedback", "fikr-mulohaza"],
      ["at their own pace", "o‘z tezligida"]
    ],

    mcq: [
      {
        question: "What has made education more accessible in recent years?",
        options: [
          "The disappearance of schools",
          "Online courses and educational websites",
          "The reduction of all university requirements"
        ],
        answer: 1
      },
      {
        question: "Why is flexibility an important advantage of online education?",
        options: [
          "Students can often choose when and where to study",
          "Students never need to complete assignments",
          "Teachers are not required to prepare lessons"
        ],
        answer: 0
      },
      {
        question: "What does the text say about free online courses?",
        options: [
          "They guarantee successful learning",
          "They are available only to university students",
          "They create opportunities, but learners still need motivation and practice"
        ],
        answer: 2
      },
      {
        question: "Which problem may online learners experience?",
        options: [
          "Too many face-to-face lessons",
          "Limited access to devices or direct communication",
          "A complete lack of educational materials"
        ],
        answer: 1
      },
      {
        question: "What is the writer's view of the future of education?",
        options: [
          "Online and traditional education may support each other",
          "Traditional education will disappear completely",
          "Only online education can provide quality learning"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Online education allows students to study with greater {{flexibility}}.",
        "Some platforms provide free courses for people who cannot {{afford}} traditional education.",
        "Students need a {{reliable}} internet connection to access online lessons.",
        "Good platforms should help learners receive {{feedback}}."
      ]
    }
  },

  {
    id: "b1-11",
    level: "B1",
    title: "Living in a Digital World",

    text: [
      "Digital technology has become a normal part of everyday life. People use smartphones to communicate, computers to work, and online services to manage many daily activities. We can order food, pay bills, book tickets, and study without leaving home. These changes have made life more convenient, but they have also changed the way people spend their time and interact with the world around them.",

      "One important advantage of living in a digital world is easy access to information. In the past, finding information about a new subject often required visiting a library or asking an expert. Today, people can search online and find explanations, videos, and courses within minutes. Digital tools also help people stay connected. Families living in different countries can communicate regularly, while businesses can work with customers and partners from almost anywhere.",

      "However, depending too much on digital devices can create problems. Some people check their phones every few minutes, even when they are having a conversation or spending time with family. This habit can reduce the quality of personal relationships. In addition, spending long hours in front of screens may affect sleep and physical activity. People sometimes become so focused on online content that they forget to take breaks or enjoy activities outside.",

      "Another important issue is digital security. When people use online services, they may share personal information such as their names, addresses, or payment details. If this information is not protected properly, it can be misused. Online scams and false information are also common problems. For this reason, users should create strong passwords, check information before sharing it, and avoid opening suspicious links.",

      "Living in a digital world does not mean that people should stop using technology. Instead, they need to develop healthy digital habits. For example, setting limits on screen time and spending more time outdoors can create a better balance. Technology should help people achieve their goals rather than control their daily routines. The real challenge is not learning how to use digital devices, but learning how to use them wisely."
    ],

    translation: [
      "Raqamli texnologiya kundalik hayotning odatiy qismiga aylandi. Odamlar muloqot qilish uchun smartfonlardan, ishlash uchun kompyuterlardan va ko‘plab kundalik faoliyatlarni boshqarish uchun onlayn xizmatlardan foydalanadilar. Biz uydan chiqmasdan ovqat buyurtma qilishimiz, to‘lovlarni amalga oshirishimiz, chiptalar band qilishimiz va ta’lim olishimiz mumkin. Bu o‘zgarishlar hayotni qulaylashtirdi, biroq odamlarning vaqtini qanday o‘tkazishi va atrofdagi dunyo bilan qanday munosabatda bo‘lishini ham o‘zgartirdi.",

      "Raqamli dunyoda yashashning muhim afzalliklaridan biri — ma’lumotlardan oson foydalanish imkoniyatidir. Ilgari yangi mavzu haqida ma’lumot topish ko‘pincha kutubxonaga borish yoki mutaxassisdan so‘rashni talab qilardi. Bugungi kunda esa odamlar internetdan qidirib, bir necha daqiqa ichida tushuntirishlar, videolar va kurslarni topishlari mumkin. Raqamli vositalar odamlarga aloqada bo‘lib turishda ham yordam beradi. Turli mamlakatlarda yashaydigan oilalar muntazam muloqot qilishlari, korxonalar esa deyarli istalgan joydagi mijozlar va hamkorlar bilan ishlashlari mumkin.",

      "Biroq, raqamli qurilmalarga haddan tashqari bog‘lanib qolish muammolarni keltirib chiqarishi mumkin. Ayrim insonlar suhbatlashayotgan yoki oila a’zolari bilan vaqt o‘tkazayotgan paytlarida ham telefonlarini har bir necha daqiqada tekshiradilar. Bu odat shaxsiy munosabatlar sifatini pasaytirishi mumkin. Bundan tashqari, ekran qarshisida uzoq vaqt o‘tirish uyqu va jismoniy faollikka ta’sir qilishi mumkin. Ba’zan insonlar onlayn kontentga shu qadar berilib ketadilarki, tanaffus qilishni yoki tashqaridagi faoliyatlardan zavqlanishni unutadilar.",

      "Yana bir muhim masala — raqamli xavfsizlik. Odamlar onlayn xizmatlardan foydalanganlarida ism, manzil yoki to‘lov ma’lumotlari kabi shaxsiy axborotlarini ulashishlari mumkin. Agar bu ma’lumotlar to‘g‘ri himoyalanmasa, ulardan noto‘g‘ri foydalanilishi mumkin. Onlayn firibgarlik va yolg‘on ma’lumotlar ham keng tarqalgan muammolardir. Shu sababli, foydalanuvchilar kuchli parollar yaratishlari, ma’lumotlarni ulashishdan oldin tekshirishlari va shubhali havolalarni ochmasliklari kerak.",

      "Raqamli dunyoda yashash insonlar texnologiyadan foydalanishni to‘xtatishi kerak degani emas. Buning o‘rniga, ular sog‘lom raqamli odatlarni shakllantirishlari kerak. Masalan, ekran qarshisidagi vaqtni cheklash va ko‘proq vaqtni ochiq havoda o‘tkazish yaxshiroq muvozanat yaratishi mumkin. Texnologiya odamlarning kundalik tartibini boshqarish o‘rniga, maqsadlariga erishishda yordam berishi kerak. Haqiqiy qiyinchilik raqamli qurilmalardan foydalanishni o‘rganishda emas, balki ulardan oqilona foydalanishni o‘rganishdadir."
    ],

    vocab: [
      ["convenient", "qulay"],
      ["access to information", "ma’lumotlardan foydalanish imkoniyati"],
      ["stay connected", "aloqada bo‘lib turmoq"],
      ["depend on", "bog‘liq bo‘lmoq"],
      ["personal relationships", "shaxsiy munosabatlar"],
      ["physical activity", "jismoniy faollik"],
      ["digital security", "raqamli xavfsizlik"],
      ["personal information", "shaxsiy ma’lumot"],
      ["misused", "noto‘g‘ri foydalanilgan"],
      ["online scams", "internetdagi firibgarliklar"],
      ["set limits", "cheklovlar belgilamoq"],
      ["wisely", "oqilona ravishda"]
    ],

    mcq: [
      {
        question: "What is one advantage of digital technology?",
        options: [
          "It removes the need for personal relationships",
          "It makes information easier to access",
          "It prevents people from working together"
        ],
        answer: 1
      },
      {
        question: "How can checking phones too often affect people?",
        options: [
          "It can reduce the quality of personal relationships",
          "It always improves communication",
          "It increases physical activity"
        ],
        answer: 0
      },
      {
        question: "Why should users be careful with personal information?",
        options: [
          "All online services are expensive",
          "Personal information is never useful",
          "It may be misused if it is not properly protected"
        ],
        answer: 2
      },
      {
        question: "Which action does the writer recommend?",
        options: [
          "Opening every link received online",
          "Creating strong passwords and checking information",
          "Avoiding all digital services"
        ],
        answer: 1
      },
      {
        question: "What is the main idea of the final paragraph?",
        options: [
          "People should use technology wisely and maintain a healthy balance",
          "Digital devices should control daily routines",
          "Technology is unnecessary in modern life"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Digital tools provide easy {{access to information}}.",
        "Too much screen time may affect sleep and {{physical activity}}.",
        "Users should protect their {{personal information}} online.",
        "People should learn to use technology {{wisely}}."
      ]
    }
  },

  {
    id: "b1-12",
    level: "B1",
    title: "The Benefits and Risks of Artificial Intelligence",

    text: [
      "Artificial intelligence, often called AI, is becoming an important part of modern life. It is used in smartphones, online services, hospitals, schools, and many workplaces. Some AI systems can answer questions, translate languages, recognise images, and help people find information. A few years ago, these abilities seemed like something from science fiction. Today, however, millions of people use AI tools as part of their daily routines.",

      "One major benefit of AI is that it can save time. For example, a doctor may use an AI system to examine medical images and identify possible problems more quickly. Students can use AI tools to understand difficult subjects, practise a foreign language, or receive explanations of unfamiliar ideas. Businesses can also use AI to organise information and complete repeated tasks. As a result, people may have more time to focus on activities that require human judgement and creativity.",

      "Despite these advantages, AI also creates certain risks. One concern is that some systems can provide incorrect information while sounding confident. If users accept every answer without checking it, they may make poor decisions. Another problem is privacy. Some digital services collect personal information, and users may not always understand how their data is stored or used. Therefore, people should be careful about sharing private details with online tools.",

      "There are also questions about employment. As companies introduce AI systems, some tasks that were previously completed by people may become automatic. This could reduce the need for certain jobs. However, new opportunities may appear in areas such as technology, research, and digital services. Workers will need to develop new skills and learn how to use modern tools. Education will play an important role in preparing people for these changes.",

      "AI should not simply be seen as either a perfect solution or a dangerous invention. Its effects depend largely on how people develop and use it. Governments and companies should create clear rules to protect users, while individuals should learn to think critically and check important information. AI can support human abilities, but it should not replace personal responsibility. In the end, the future of artificial intelligence will depend not only on what machines can do, but also on the choices people make."
    ],

    translation: [
      "Ko‘pincha AI deb ataladigan sun’iy intellekt zamonaviy hayotning muhim qismiga aylanmoqda. U smartfonlar, onlayn xizmatlar, shifoxonalar, maktablar va ko‘plab ish joylarida qo‘llaniladi. Ayrim AI tizimlari savollarga javob bera oladi, tillarni tarjima qiladi, rasmlarni taniydi va insonlarga ma’lumot topishda yordam beradi. Bir necha yil oldin bunday imkoniyatlar ilmiy fantastikadagi narsalardek tuyulardi. Bugungi kunda esa millionlab insonlar kundalik hayotida AI vositalaridan foydalanadi.",

      "AI'ning asosiy afzalliklaridan biri — vaqtni tejashidir. Masalan, shifokor tibbiy tasvirlarni tekshirish va ehtimoliy muammolarni tezroq aniqlash uchun AI tizimidan foydalanishi mumkin. O‘quvchilar qiyin mavzularni tushunish, chet tilini mashq qilish yoki notanish g‘oyalar haqida izoh olish uchun AI vositalaridan foydalanishlari mumkin. Korxonalar ham ma’lumotlarni tartibga solish va takroriy vazifalarni bajarish uchun AI'dan foydalanishi mumkin. Natijada, insonlarda insoniy fikrlash va ijodkorlikni talab qiladigan faoliyatlarga ko‘proq vaqt qolishi mumkin.",

      "Bu afzalliklarga qaramay, AI muayyan xavflarni ham keltirib chiqaradi. Xavotirli jihatlardan biri shundaki, ayrim tizimlar noto‘g‘ri ma’lumotni ham ishonchli ohangda taqdim etishi mumkin. Agar foydalanuvchilar har bir javobni tekshirmasdan qabul qilsalar, noto‘g‘ri qarorlar qabul qilishlari mumkin. Yana bir muammo — shaxsiy hayot daxlsizligi. Ayrim raqamli xizmatlar shaxsiy ma’lumotlarni yig‘adi va foydalanuvchilar ularning ma’lumotlari qanday saqlanishi yoki ishlatilishini har doim ham tushunmaydilar. Shuning uchun odamlar onlayn vositalar bilan shaxsiy ma’lumotlarini ulashishda ehtiyotkor bo‘lishlari kerak.",

      "Ish bilan ta’minlanish masalasi bo‘yicha ham savollar mavjud. Kompaniyalar AI tizimlarini joriy qilgan sari, ilgari insonlar bajargan ayrim vazifalar avtomatlashtirilishi mumkin. Bu muayyan kasblarga bo‘lgan ehtiyojni kamaytirishi mumkin. Biroq, texnologiya, tadqiqot va raqamli xizmatlar kabi sohalarda yangi imkoniyatlar paydo bo‘lishi mumkin. Ishchilar yangi ko‘nikmalarni rivojlantirishlari va zamonaviy vositalardan foydalanishni o‘rganishlari kerak bo‘ladi. Ta’lim insonlarni bu o‘zgarishlarga tayyorlashda muhim rol o‘ynaydi.",

      "AI'ni shunchaki mukammal yechim yoki xavfli ixtiro sifatida ko‘rmaslik kerak. Uning ta’siri ko‘p jihatdan insonlar undan qanday foydalanishiga bog‘liq. Hukumatlar va kompaniyalar foydalanuvchilarni himoya qilish uchun aniq qoidalar yaratishlari kerak, insonlar esa tanqidiy fikrlashni va muhim ma’lumotlarni tekshirishni o‘rganishlari lozim. AI inson qobiliyatlarini qo‘llab-quvvatlashi mumkin, ammo shaxsiy mas’uliyatning o‘rnini egallamasligi kerak. Oxir-oqibat, sun’iy intellektning kelajagi nafaqat mashinalar nimalar qila olishiga, balki insonlar qanday qarorlar qabul qilishiga ham bog‘liq bo‘ladi."
    ],

    vocab: [
      ["artificial intelligence", "sun’iy intellekt"],
      ["recognise", "tanimoq, aniqlamoq"],
      ["benefit", "afzallik, foyda"],
      ["human judgement", "insoniy mulohaza"],
      ["incorrect information", "noto‘g‘ri ma’lumot"],
      ["privacy", "shaxsiy hayot daxlsizligi"],
      ["collect personal information", "shaxsiy ma’lumotlarni yig‘moq"],
      ["employment", "ish bilan ta’minlanish"],
      ["automatic", "avtomatik"],
      ["develop new skills", "yangi ko‘nikmalarni rivojlantirmoq"],
      ["think critically", "tanqidiy fikrlamoq"],
      ["personal responsibility", "shaxsiy mas’uliyat"]
    ],

    mcq: [
      {
        question: "Where is artificial intelligence used today?",
        options: [
          "Only in scientific laboratories",
          "In areas such as hospitals, schools, and workplaces",
          "Only in smartphones"
        ],
        answer: 1
      },
      {
        question: "How can AI help doctors?",
        options: [
          "By examining medical images and identifying possible problems",
          "By replacing every doctor in hospitals",
          "By making all medical decisions without human involvement"
        ],
        answer: 0
      },
      {
        question: "Why can AI-generated information be risky?",
        options: [
          "It is always too difficult to understand",
          "It is never available to students",
          "It can be incorrect even when it sounds confident"
        ],
        answer: 2
      },
      {
        question: "What may happen to employment as AI develops?",
        options: [
          "Every existing job will disappear",
          "Some tasks may become automatic while new opportunities appear",
          "People will no longer need to learn new skills"
        ],
        answer: 1
      },
      {
        question: "What is the main message of the final paragraph?",
        options: [
          "People should use AI carefully and remain responsible for their decisions",
          "AI should make every decision for humans",
          "Governments should stop all technological development"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "AI systems can help people find {{information}} and translate languages.",
        "Users should be careful when sharing private details because of {{privacy}} concerns.",
        "Workers may need to {{develop new skills}} as technology changes.",
        "People should {{think critically}} instead of accepting every AI answer."
      ]
    }
  },

  {
    id: "b1-13",
    level: "B1",
    title: "How Technology Helps People with Disabilities",

    text: [
      "Technology has created new opportunities for people with disabilities. In the past, many everyday activities were difficult because public buildings, transport systems, and educational materials were not designed for everyone. Today, different technological tools are helping people overcome some of these barriers. Although technology cannot solve every problem, it can make daily life more comfortable and independent.",

      "One important example is assistive technology. People who have difficulty seeing can use screen readers, which turn written information into spoken words. Some applications can also recognise objects, read signs, and describe images. For people with hearing difficulties, special devices can make sounds easier to understand, while automatic subtitles allow them to follow videos and online lessons. These tools provide access to information that might otherwise be difficult to receive.",

      "Technology can also improve mobility. Wheelchairs have become more advanced, and some modern models can be controlled with very little physical effort. In addition, special applications help users find accessible routes and buildings. A person who uses a wheelchair, for example, can check whether a restaurant has a suitable entrance before visiting it. This makes planning a journey easier and can increase confidence when travelling independently.",

      "Education and employment have also become more accessible through technology. Students with different needs can use digital books, speech recognition software, and online learning platforms. These tools allow them to study in ways that suit their abilities. At work, special computer programmes can help employees complete tasks that might otherwise be difficult. As a result, more people can develop their skills and take part in professional life.",

      "However, there are still challenges. Assistive devices can be expensive, and not everyone has access to reliable internet or suitable equipment. Some websites and public services are also difficult to use because they were not designed with different users in mind. For this reason, technology companies and governments should work together to make digital services more inclusive. The goal should not simply be to create new inventions, but to ensure that everyone has a fair opportunity to use them."
    ],

    translation: [
      "Texnologiya nogironligi bo‘lgan insonlar uchun yangi imkoniyatlar yaratdi. Ilgari ko‘plab kundalik faoliyatlar qiyin edi, chunki jamoat binolari, transport tizimlari va ta’lim materiallari hamma uchun moslab yaratilmagan edi. Bugungi kunda turli texnologik vositalar insonlarga bu to‘siqlarning ayrimlarini yengib o‘tishda yordam bermoqda. Texnologiya har bir muammoni hal qila olmasa-da, kundalik hayotni qulayroq va mustaqilroq qilishi mumkin.",

      "Buning muhim misollaridan biri — yordamchi texnologiyalardir. Ko‘rish bilan bog‘liq qiyinchiliklarga ega insonlar yozma ma’lumotlarni ovozli so‘zlarga aylantiradigan ekran o‘qish dasturlaridan foydalanishlari mumkin. Ayrim ilovalar obyektlarni taniy oladi, yozuvlarni o‘qiydi va tasvirlarni tasvirlab beradi. Eshitish bilan bog‘liq qiyinchiliklarga ega insonlar uchun maxsus qurilmalar tovushlarni tushunishni osonlashtirishi mumkin, avtomatik subtitrlar esa ularga videolar va onlayn darslarni kuzatish imkonini beradi. Bu vositalar aks holda olish qiyin bo‘lishi mumkin bo‘lgan ma’lumotlardan foydalanish imkonini yaratadi.",

      "Texnologiya harakatlanish imkoniyatlarini ham yaxshilashi mumkin. Nogironlik aravachalari yanada rivojlangan, ayrim zamonaviy modellarni juda kam jismoniy kuch bilan boshqarish mumkin. Bundan tashqari, maxsus ilovalar foydalanuvchilarga qulay yo‘nalishlar va binolarni topishda yordam beradi. Masalan, nogironlik aravachasidan foydalanadigan inson restoranga borishdan oldin unda mos kirish joyi bor-yo‘qligini tekshirishi mumkin. Bu sayohatni rejalashtirishni osonlashtiradi va mustaqil harakatlanishda o‘ziga bo‘lgan ishonchni oshirishi mumkin.",

      "Ta’lim va ish bilan ta’minlanish ham texnologiya orqali yanada qulaylashdi. Turli ehtiyojlarga ega o‘quvchilar raqamli kitoblar, nutqni tanish dasturlari va onlayn ta’lim platformalaridan foydalanishlari mumkin. Bu vositalar ularga o‘z qobiliyatlariga mos usullarda o‘qish imkonini beradi. Ish joyida maxsus kompyuter dasturlari xodimlarga aks holda bajarish qiyin bo‘lishi mumkin bo‘lgan vazifalarni amalga oshirishda yordam beradi. Natijada, ko‘proq insonlar o‘z ko‘nikmalarini rivojlantirib, kasbiy hayotda ishtirok eta oladilar.",

      "Biroq, hali ham muammolar mavjud. Yordamchi qurilmalar qimmat bo‘lishi mumkin va hamma ham ishonchli internet yoki mos uskunalardan foydalana olmaydi. Ayrim veb-saytlar va jamoat xizmatlaridan foydalanish ham qiyin, chunki ular turli foydalanuvchilarning ehtiyojlarini hisobga olgan holda yaratilmagan. Shu sababli, texnologiya kompaniyalari va hukumatlar raqamli xizmatlarni hamma uchun qulay qilish maqsadida hamkorlik qilishlari kerak. Maqsad shunchaki yangi ixtirolar yaratish emas, balki har bir inson ulardan foydalanish uchun teng imkoniyatga ega bo‘lishini ta’minlashdir."
    ],

    vocab: [
      ["disability", "nogironlik"],
      ["overcome barriers", "to‘siqlarni yengib o‘tmoq"],
      ["assistive technology", "yordamchi texnologiya"],
      ["screen reader", "ekran o‘qish dasturi"],
      ["recognise objects", "obyektlarni tanimoq"],
      ["automatic subtitles", "avtomatik subtitrlar"],
      ["mobility", "harakatlanish qobiliyati"],
      ["accessible routes", "qulay va foydalanish mumkin bo‘lgan yo‘nalishlar"],
      ["speech recognition", "nutqni tanish"],
      ["professional life", "kasbiy hayot"],
      ["inclusive", "barchani qamrab oluvchi"],
      ["fair opportunity", "teng imkoniyat"]
    ],

    mcq: [
      {
        question: "What is the main purpose of assistive technology?",
        options: [
          "To make technology more expensive",
          "To help people overcome difficulties in everyday life",
          "To replace all public services"
        ],
        answer: 1
      },
      {
        question: "How can screen readers help people with visual difficulties?",
        options: [
          "They turn written information into spoken words",
          "They make computer screens physically larger",
          "They translate every language automatically"
        ],
        answer: 0
      },
      {
        question: "Why might someone check a restaurant before visiting it?",
        options: [
          "To find out whether it offers free meals",
          "To learn how many employees work there",
          "To see whether it has a suitable entrance"
        ],
        answer: 2
      },
      {
        question: "What is one challenge mentioned in the text?",
        options: [
          "There are no technological tools for education",
          "Assistive devices can be expensive",
          "Online learning is unavailable everywhere"
        ],
        answer: 1
      },
      {
        question: "What does the writer believe technology companies and governments should do?",
        options: [
          "Work together to make digital services more inclusive",
          "Focus only on creating expensive inventions",
          "Stop developing assistive technology"
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Assistive technology helps people overcome everyday {{barriers}}.",
        "Screen readers turn written information into {{spoken words}}.",
        "Special applications can help users find accessible {{routes}}.",
        "Technology should provide everyone with a {{fair opportunity}}."
      ]
    }
  },

  {
    id: "b1-14",
    level: "B1",
    title: "Will We Live on Other Planets?",

    text: [
      "For thousands of years, people have looked at the night sky and wondered whether humans could live beyond Earth. Today, this question is no longer just an idea from science fiction. Scientists and space organisations are studying planets such as Mars to understand whether they could support human life. Although travelling to another planet is extremely difficult, advances in space technology are making some future missions possible.",

      "Mars is one of the most interesting places for scientists. It is relatively close to Earth compared with many other planets, and researchers have found evidence that liquid water existed there in the past. However, living on Mars would be very different from living on Earth. The planet has a thin atmosphere, very low temperatures, and conditions that make it difficult for humans to survive without special equipment. People would need protected buildings, reliable sources of energy, and systems that provide clean water and oxygen.",

      "Another major challenge is distance. A journey to Mars can take several months, which means astronauts would need enough food, water, and medical supplies. They would also have to deal with limited contact with their families because messages cannot travel instantly between planets. In addition, living in a small space for a long time could affect both physical and mental health. Scientists must find ways to protect astronauts during these long missions.",

      "Despite these difficulties, research into space travel can bring benefits to people on Earth. Scientists often develop new materials, communication systems, and medical technologies while preparing for space missions. Some of these inventions can later be used in everyday life. Space research also encourages international cooperation because countries can share knowledge and work together on complex projects.",

      "Will ordinary people live on other planets one day? It is difficult to know exactly when this might happen. Building safe communities in space will require time, money, and major scientific discoveries. For now, Earth remains the only planet where humans can live naturally. Therefore, exploring space should not make us forget our responsibility to protect our own planet. The future of space exploration is exciting, but taking care of Earth is still one of our most important tasks."
    ],

    translation: [
      "Minglab yillar davomida odamlar tungi osmonga qarab, insonlar Yerdan tashqarida yashay olarmikan, deb o‘ylab kelishgan. Bugungi kunda bu savol endi shunchaki ilmiy fantastika g‘oyasi emas. Olimlar va kosmik tashkilotlar Mars kabi sayyoralarni o‘rganib, ular inson hayotini ta’minlay olishi mumkinligini aniqlashga harakat qilmoqda. Boshqa sayyoraga sayohat qilish nihoyatda qiyin bo‘lsa-da, kosmik texnologiyalardagi yutuqlar kelajakdagi ayrim missiyalarni amalga oshirish imkonini bermoqda.",

      "Mars olimlar uchun eng qiziqarli joylardan biridir. U boshqa ko‘plab sayyoralarga qaraganda Yerga nisbatan yaqinroq va tadqiqotchilar u yerda ilgari suyuq suv mavjud bo‘lganiga dalillar topishgan. Biroq, Marsda yashash Yerdagi hayotdan juda farq qiladi. Bu sayyoraning atmosferasi yupqa, harorati juda past va sharoitlari maxsus jihozlarsiz insonlarning yashashini qiyinlashtiradi. Odamlarga himoyalangan binolar, ishonchli energiya manbalari hamda toza suv va kislorod bilan ta’minlaydigan tizimlar kerak bo‘ladi.",

      "Yana bir katta qiyinchilik — masofa. Marsga sayohat bir necha oy davom etishi mumkin, bu esa astronavtlarga yetarli oziq-ovqat, suv va tibbiy vositalar kerak bo‘lishini anglatadi. Ular oilalari bilan cheklangan muloqotga ham moslashishlari kerak bo‘ladi, chunki xabarlar sayyoralar orasida bir zumda yetib bormaydi. Bundan tashqari, uzoq vaqt kichik joyda yashash jismoniy va ruhiy salomatlikka ta’sir qilishi mumkin. Olimlar bunday uzoq missiyalar davomida astronavtlarni himoya qilish yo‘llarini topishlari kerak.",

      "Bu qiyinchiliklarga qaramay, kosmik sayohatlar bo‘yicha tadqiqotlar Yerdagi insonlarga ham foyda keltirishi mumkin. Olimlar kosmik missiyalarga tayyorgarlik ko‘rish jarayonida ko‘pincha yangi materiallar, aloqa tizimlari va tibbiy texnologiyalarni ishlab chiqadilar. Bu ixtirolarning ayrimlari keyinchalik kundalik hayotda qo‘llanilishi mumkin. Kosmik tadqiqotlar xalqaro hamkorlikni ham rag‘batlantiradi, chunki mamlakatlar bilim almashishi va murakkab loyihalarda birgalikda ishlashi mumkin.",

      "Bir kun kelib oddiy insonlar boshqa sayyoralarda yashaydimi? Bu qachon sodir bo‘lishini aniq bilish qiyin. Kosmosda xavfsiz yashash joylarini qurish vaqt, mablag‘ va yirik ilmiy kashfiyotlarni talab qiladi. Hozircha Yer insonlar tabiiy ravishda yashay oladigan yagona sayyora bo‘lib qolmoqda. Shuning uchun kosmosni o‘rganish o‘z sayyoramizni himoya qilish mas’uliyatimizni unutishga sabab bo‘lmasligi kerak. Kosmik tadqiqotlarning kelajagi hayajonli, ammo Yerni asrash hamon eng muhim vazifalarimizdan biridir."
    ],

    vocab: [
      ["beyond Earth", "Yerdan tashqarida"],
      ["space organisations", "kosmik tashkilotlar"],
      ["support human life", "inson hayotini ta’minlamoq"],
      ["evidence", "dalil"],
      ["atmosphere", "atmosfera"],
      ["reliable sources", "ishonchli manbalar"],
      ["astronauts", "astronavtlar"],
      ["medical supplies", "tibbiy vositalar"],
      ["mental health", "ruhiy salomatlik"],
      ["international cooperation", "xalqaro hamkorlik"],
      ["scientific discoveries", "ilmiy kashfiyotlar"],
      ["space exploration", "koinotni o‘rganish"]
    ],

    mcq: [
      {
        question: "Why are scientists studying Mars?",
        options: [
          "To understand whether it could support human life",
          "To prove that people already live there",
          "To find a faster way to travel around Earth"
        ],
        answer: 0
      },
      {
        question: "What makes living on Mars difficult?",
        options: [
          "It has too many cities",
          "Its atmosphere is thin and temperatures are very low",
          "It receives too much oxygen"
        ],
        answer: 1
      },
      {
        question: "Why would astronauts need to prepare carefully for a journey to Mars?",
        options: [
          "They would have to return every day",
          "They would be able to buy supplies along the way",
          "The journey may take months and require many supplies"
        ],
        answer: 2
      },
      {
        question: "How can space research benefit people on Earth?",
        options: [
          "It can lead to new technologies used in everyday life",
          "It can remove all environmental problems",
          "It can make international cooperation unnecessary"
        ],
        answer: 0
      },
      {
        question: "What is the writer's main message?",
        options: [
          "Humans should move to Mars as soon as possible",
          "Space exploration is interesting, but protecting Earth remains essential",
          "Space research has no benefits for ordinary people"
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Scientists are studying whether Mars could {{support human life}}.",
        "People on Mars would need systems that provide clean water and {{oxygen}}.",
        "A journey to Mars could take several {{months}}.",
        "Space research can encourage international {{cooperation}}."
      ]
    }
  },

  {
    id: "b1-15",
    level: "B1",
    title: "The Hidden World of the Human Brain",
    text: [
      "The human [[brain]] is one of the most complex parts of the body. It controls many activities, including movement, speech, emotions, and memory. Even when we are sleeping, the brain continues working. It receives information from our senses and helps us understand what is happening around us. Although scientists have studied it for many years, there is still much to discover about how it works.",
      "Inside the brain, there are billions of tiny cells called [[neurons]]. These cells communicate with each other by sending signals. When we learn something new, certain connections between neurons become stronger. This process helps us remember information and develop new abilities. For example, when someone practises playing the piano regularly, their brain gradually becomes better at controlling the movements needed to play music.",
      "The brain also plays an important role in [[memory]]. It helps us remember people's names, understand new ideas, and recall experiences from the past. However, remembering everything is not always easy. Sometimes we forget information because we are tired, distracted, or trying to remember too many things at once. Good [[concentration]] can make learning more effective, especially when we study difficult subjects.",
      "One interesting feature of the brain is its ability to [[adapt]]. Scientists call this ability brain plasticity. It means that the brain can change as we gain experience and practise new skills. For instance, learning a foreign language or solving mathematical problems can create and strengthen connections in the brain. This is why making mistakes and trying again can be useful parts of the learning process.",
      "Although the brain is powerful, it also needs proper care. Regular exercise, healthy food, enough water, and sufficient rest support its normal functions. Taking short breaks while studying can also help us stay focused. Scientists continue to [[investigate]] how the brain works, and new discoveries may help people learn more effectively in the future. The more we understand our brains, the better we can use our abilities."
    ],
    translation: [
      "Inson miyasi tananing eng murakkab qismlaridan biridir. U harakat, nutq, hissiyotlar va xotira kabi ko‘plab faoliyatlarni boshqaradi. Hatto uxlayotganimizda ham miya ishlashda davom etadi. U sezgi organlarimizdan ma’lumotlarni qabul qiladi va atrofimizda nimalar sodir bo‘layotganini tushunishimizga yordam beradi. Olimlar uni ko‘p yillar davomida o‘rganishgan bo‘lsa-da, uning qanday ishlashi haqida hali ko‘p narsalarni kashf qilish kerak.",
      "Miyaning ichida neyronlar deb ataladigan milliardlab mayda hujayralar mavjud. Bu hujayralar signallar yuborish orqali bir-biri bilan aloqa qiladi. Biz yangi narsani o‘rganganimizda, neyronlar orasidagi ayrim bog‘lanishlar kuchayadi. Bu jarayon ma’lumotlarni eslab qolishimiz va yangi qobiliyatlarni rivojlantirishimizga yordam beradi. Masalan, kimdir pianino chalishni muntazam mashq qilsa, uning miyasi musiqa chalish uchun kerak bo‘ladigan harakatlarni boshqarishda asta-sekin yaxshilanadi.",
      "Miya xotirada ham muhim rol o‘ynaydi. U odamlarning ismlarini eslab qolishimiz, yangi g‘oyalarni tushunishimiz va o‘tmishdagi voqealarni yodga olishimizga yordam beradi. Biroq hamma narsani eslab qolish doim ham oson emas. Ba’zan charchaganimiz, diqqatimiz chalg‘igani yoki bir vaqtning o‘zida juda ko‘p narsani eslashga uringanimiz sababli ma’lumotlarni unutamiz. Yaxshi diqqat, ayniqsa, murakkab fanlarni o‘rganishda, ta’lim jarayonini samaraliroq qilishi mumkin.",
      "Miyaning qiziqarli xususiyatlaridan biri — uning moslasha olish qobiliyatidir. Olimlar bu xususiyatni miya plastiklik xususiyati deb atashadi. Bu miya tajriba orttirishimiz va yangi ko‘nikmalarni mashq qilishimiz davomida o‘zgarishi mumkinligini anglatadi. Masalan, chet tilini o‘rganish yoki matematik masalalarni yechish miyadagi bog‘lanishlarni yaratishi va mustahkamlashi mumkin. Shuning uchun xato qilish va qayta urinib ko‘rish o‘rganish jarayonining foydali qismlari hisoblanadi.",
      "Miya kuchli bo‘lsa-da, unga ham to‘g‘ri parvarish kerak. Muntazam jismoniy mashqlar, sog‘lom ovqatlanish, yetarli suv ichish va dam olish uning normal faoliyatini qo‘llab-quvvatlaydi. O‘qish paytida qisqa tanaffuslar qilish ham diqqatimizni saqlashga yordam beradi. Olimlar miya qanday ishlashini o‘rganishda davom etmoqda va yangi kashfiyotlar kelajakda odamlarga yanada samarali o‘rganishga yordam berishi mumkin. Miyamizni qanchalik yaxshi tushunsak, qobiliyatlarimizdan shunchalik yaxshi foydalana olamiz."
    ],
    vocab: [
      ["brain", "miya"],
      ["neurons", "neyronlar, nerv hujayralari"],
      ["memory", "xotira"],
      ["concentration", "diqqat, diqqatni jamlash"],
      ["adapt", "moslashmoq"],
      ["brain plasticity", "miyaning o‘zgarish va moslashish qobiliyati"],
      ["connection", "bog‘lanish, aloqa"],
      ["experience", "tajriba"],
      ["develop new abilities", "yangi qobiliyatlarni rivojlantirmoq"],
      ["distracted", "diqqati chalg‘igan"],
      ["effectively", "samarali ravishda"],
      ["investigate", "tadqiq qilmoq, o‘rganmoq"]
    ],
    mcq: [
      {
        question: "What is one of the main functions of the human brain?",
        options: [
          "It controls many activities in the body.",
          "It produces all the body's energy.",
          "It prevents people from making mistakes."
        ],
        answer: 0
      },
      {
        question: "What happens when we learn something new?",
        options: [
          "All neurons stop sending signals.",
          "Some connections between neurons become stronger.",
          "The brain immediately forgets old information."
        ],
        answer: 1
      },
      {
        question: "According to the text, why might people forget information?",
        options: [
          "Because the brain stops working during the day.",
          "Because learning always requires physical movement.",
          "Because they are tired or distracted."
        ],
        answer: 2
      },
      {
        question: "What does brain plasticity mean?",
        options: [
          "The brain can change through experience and practice.",
          "The brain cannot learn new skills after childhood.",
          "The brain becomes stronger only when we sleep."
        ],
        answer: 0
      },
      {
        question: "What is the main message of the reading?",
        options: [
          "Scientists already understand everything about the brain.",
          "Understanding and caring for the brain can help us use our abilities better.",
          "Practising one skill is enough to improve every brain function."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The brain contains billions of tiny cells called {{answer}}.",
        "Good {{answer}} can make learning more effective.",
        "The brain can {{answer}} as we gain experience and practise new skills.",
        "Scientists continue to {{answer}} how the brain works."
      ]
    }
  },

  {
    id: "b1-16",
    level: "B1",
    title: "Why Sleep Is Important for Learning",
    text: [
      "Many students believe that studying for longer hours always leads to better results. Before an important exam, some even stay awake most of the night to review their notes. However, sleep is not a waste of time. It is an essential part of learning because the brain needs rest to process information and prepare for the next day. Without enough sleep, even simple tasks can become more difficult.",
      "During the day, our brains receive a large amount of new information. We listen to teachers, read books, solve problems, and communicate with other people. While we sleep, the brain continues working in a different way. It helps organise information and strengthen important memories. This process makes it easier to remember what we have learned. In other words, sleep helps turn new information into knowledge that we can use later.",
      "A lack of sleep can affect more than just memory. It can also reduce [[concentration]] and make it harder to solve problems. For example, a student who sleeps only a few hours may read the same paragraph several times without understanding it properly. They might also make simple mistakes because their brain is not fully prepared to work. As a result, studying for many hours without enough rest does not always improve performance.",
      "So, how can students develop better sleeping habits? First, they should try to follow a regular [[schedule]] and go to bed at a similar time each night. Second, avoiding bright screens before bedtime may help the body prepare for sleep. It is also useful to create a quiet and comfortable environment. Instead of studying until the last minute, students can plan their work earlier and leave enough time for rest.",
      "Good sleep does not replace hard work, but it makes learning more effective. Students need both regular practice and sufficient rest to make progress. When people understand the connection between sleep and learning, they can make better decisions about how to use their time. Sometimes, the smartest thing to do before an exam is not to study another hour, but to get a good night's sleep."
    ],
    translation: [
      "Ko‘plab o‘quvchilar uzoqroq vaqt o‘qish doimo yaxshiroq natijalarga olib keladi, deb hisoblashadi. Muhim imtihondan oldin ba'zilari hatto konspektlarini takrorlash uchun tun bo‘yi uxlamay chiqishadi. Biroq uyqu vaqtni behuda sarflash emas. U o‘rganish jarayonining muhim qismidir, chunki miya ma'lumotlarni qayta ishlash va keyingi kunga tayyorlanish uchun dam olishga muhtoj. Yetarlicha uxlamasak, hatto oddiy vazifalar ham qiyinlashishi mumkin.",
      "Kun davomida miyamiz juda ko‘p yangi ma'lumotlarni qabul qiladi. Biz o‘qituvchilarni tinglaymiz, kitoblar o‘qiymiz, masalalar yechamiz va boshqa odamlar bilan muloqot qilamiz. Biz uxlayotganimizda miya boshqacha tarzda ishlashda davom etadi. U ma'lumotlarni tartibga solishga va muhim xotiralarni mustahkamlashga yordam beradi. Bu jarayon o‘rgangan narsalarimizni eslab qolishni osonlashtiradi. Boshqacha aytganda, uyqu yangi ma'lumotlarni keyinchalik foydalana oladigan bilimga aylantirishga yordam beradi.",
      "Uyqusizlik faqat xotiraga ta'sir qilmaydi. U diqqatni jamlash qobiliyatini ham pasaytirishi va muammolarni hal qilishni qiyinlashtirishi mumkin. Masalan, atigi bir necha soat uxlagan o‘quvchi bir xil matnni bir necha marta o‘qib ham uni to‘g‘ri tushunmasligi mumkin. Miyasi to‘liq ishlashga tayyor bo‘lmagani sababli oddiy xatolarga ham yo‘l qo‘yishi ehtimoli bor. Natijada, yetarlicha dam olmasdan ko‘p soat o‘qish har doim ham natijani yaxshilamaydi.",
      "Xo‘sh, o‘quvchilar qanday qilib yaxshiroq uyqu odatlarini shakllantirishlari mumkin? Birinchidan, ular muntazam jadvalga rioya qilishga va har kecha taxminan bir xil vaqtda uxlashga harakat qilishlari kerak. Ikkinchidan, uxlashdan oldin yorqin ekranlardan uzoqlashish tanani uyquga tayyorlashga yordam berishi mumkin. Tinch va qulay muhit yaratish ham foydali. Oxirgi daqiqagacha o‘qish o‘rniga, o‘quvchilar ishlarini oldindan rejalashtirib, dam olish uchun yetarli vaqt qoldirishlari mumkin.",
      "Yaxshi uyqu mehnatning o‘rnini bosmaydi, ammo o‘rganishni samaraliroq qiladi. Rivojlanish uchun o‘quvchilarga muntazam mashq ham, yetarli dam olish ham kerak. Odamlar uyqu va o‘rganish o‘rtasidagi bog‘liqlikni tushunganlarida, vaqtlaridan qanday foydalanish haqida yaxshiroq qaror qabul qilishlari mumkin. Ba'zan imtihondan oldin qilish mumkin bo‘lgan eng aqlli ish yana bir soat o‘qish emas, balki yaxshilab uxlashdir."
    ],
    vocab: [
      ["essential", "juda muhim, zarur"],
      ["process information", "ma'lumotlarni qayta ishlamoq"],
      ["concentration", "diqqatni jamlash"],
      ["performance", "natija, faoliyat samaradorligi"],
      ["lack of sleep", "uyqu yetishmasligi"],
      ["strengthen memories", "xotiralarni mustahkamlamoq"],
      ["regular schedule", "muntazam jadval"],
      ["bedtime", "uxlash vaqti"],
      ["environment", "atrof-muhit, sharoit"],
      ["sufficient rest", "yetarli dam olish"],
      ["make progress", "rivojlanmoq, yutuqqa erishmoq"],
      ["replace", "o‘rnini bosmoq"]
    ],
    mcq: [
      {
        question: "Why is sleep an important part of learning?",
        options: [
          "It gives students more hours to study.",
          "It helps the brain process information and prepare for the next day.",
          "It prevents students from receiving new information."
        ],
        answer: 1
      },
      {
        question: "What does the brain do while we sleep?",
        options: [
          "It organises information and strengthens important memories.",
          "It completely stops working.",
          "It forgets everything learned during the day."
        ],
        answer: 0
      },
      {
        question: "What may happen to a student who does not sleep enough?",
        options: [
          "They will always finish tasks faster.",
          "They will remember every detail perfectly.",
          "They may have difficulty concentrating and solving problems."
        ],
        answer: 2
      },
      {
        question: "Which habit does the text recommend?",
        options: [
          "Studying until the last minute every night.",
          "Following a regular sleeping schedule.",
          "Using bright screens immediately before bedtime."
        ],
        answer: 1
      },
      {
        question: "What is the main idea of the reading?",
        options: [
          "Students should stop studying and focus only on sleeping.",
          "Long study hours are always more important than rest.",
          "Good sleep and regular practice work together to support learning."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Sleep helps the brain {{answer}} and prepare for the next day.",
        "A lack of sleep can reduce {{answer}}.",
        "Students should follow a regular {{answer}} to develop better sleeping habits.",
        "Good sleep does not {{answer}} hard work, but it makes learning more effective."
      ]
    }
  },

  {
    id: "b1-17",
    level: "B1",
    title: "The Problem of Plastic Pollution",
    text: [
      "Plastic has become a common part of modern life. We use it in food packaging, shopping bags, bottles, toys, and many other products. It is cheap, light, and convenient, which makes it useful in everyday situations. However, there is a serious problem: people often use plastic items for only a few minutes before throwing them away. As a result, huge amounts of plastic waste are produced every day.",
      "One of the biggest concerns is that most plastic does not disappear quickly. Some plastic products can remain in the environment for hundreds of years. When waste is not collected or recycled properly, it may end up in rivers, forests, and oceans. Animals sometimes mistake plastic for food or become trapped in it. This can cause serious injuries and make it difficult for them to survive.",
      "Plastic pollution also affects people. Over time, larger plastic objects can break into tiny pieces called [[microplastics]]. These small particles have been found in water, soil, and even some foods. Scientists are still studying their possible effects on human health and the environment. Although more research is needed, their presence has increased concerns about how much plastic enters our daily lives.",
      "Fortunately, there are several ways to reduce this problem. People can use reusable shopping bags, carry their own water bottles, and avoid products with unnecessary packaging. Recycling is also helpful, but it cannot solve the entire problem on its own. Businesses can choose more sustainable materials, while governments can introduce rules that encourage responsible production and waste management.",
      "Solving plastic pollution requires cooperation between individuals, companies, and governments. Small actions may seem unimportant, but when millions of people make better choices, the results can be significant. We do not need to stop using every plastic product immediately. Instead, we should reduce unnecessary use, reuse items whenever possible, and improve recycling systems. Protecting the environment is a shared responsibility, and our everyday decisions can help create a cleaner future."
    ],
    translation: [
      "Plastik zamonaviy hayotning odatiy bir qismiga aylangan. Biz undan oziq-ovqat qadoqlari, xarid paketlari, butilkalar, o‘yinchoqlar va boshqa ko‘plab mahsulotlarda foydalanamiz. U arzon, yengil va qulay bo‘lgani uchun kundalik hayotda juda foydali. Biroq jiddiy muammo bor: odamlar ko‘pincha plastik buyumlardan bir necha daqiqagina foydalanib, keyin ularni tashlab yuborishadi. Natijada har kuni juda katta miqdorda plastik chiqindi hosil bo‘ladi.",
      "Eng katta tashvishlardan biri shundaki, plastmassaning aksariyati tezda yo‘qolib ketmaydi. Ayrim plastik mahsulotlar tabiatda yuzlab yillar davomida saqlanib qolishi mumkin. Chiqindilar to‘g‘ri yig‘ilmasa yoki qayta ishlanmasa, ular daryolar, o‘rmonlar va okeanlarga borib tushishi mumkin. Hayvonlar ba'zan plastikni oziq-ovqat deb o‘ylashadi yoki unga ilinib qolishadi. Bu ularga jiddiy zarar yetkazishi va yashab qolishlarini qiyinlashtirishi mumkin.",
      "Plastik ifloslanish odamlarga ham ta'sir qiladi. Vaqt o‘tishi bilan yirik plastik buyumlar mikroplastiklar deb ataladigan juda mayda bo‘laklarga parchalanishi mumkin. Bu kichik zarrachalar suv, tuproq va hatto ayrim oziq-ovqat mahsulotlarida ham aniqlangan. Olimlar ularning inson salomatligi va atrof-muhitga ehtimoliy ta'sirini hali ham o‘rganishmoqda. Ko‘proq tadqiqot zarur bo‘lsa-da, ularning mavjudligi kundalik hayotimizga qancha plastik kirib kelayotgani haqidagi xavotirlarni oshirdi.",
      "Yaxshiyamki, bu muammoni kamaytirishning bir nechta yo‘li bor. Odamlar qayta foydalanish mumkin bo‘lgan xarid sumkalaridan foydalanishlari, o‘zlari bilan suv idishlarini olib yurishlari va keraksiz qadoqlangan mahsulotlardan voz kechishlari mumkin. Qayta ishlash ham foydali, ammo uning o‘zi butun muammoni hal qila olmaydi. Korxonalar barqarorroq materiallarni tanlashlari, hukumatlar esa mas'uliyatli ishlab chiqarish va chiqindilarni boshqarishni rag‘batlantiruvchi qoidalarni joriy etishlari mumkin.",
      "Plastik ifloslanish muammosini hal qilish uchun odamlar, kompaniyalar va hukumatlar hamkorlik qilishi kerak. Kichik harakatlar ahamiyatsizdek tuyulishi mumkin, ammo millionlab odamlar yaxshiroq tanlov qilganida, natijalar sezilarli bo‘ladi. Biz darhol barcha plastik mahsulotlardan foydalanishni to‘xtatishimiz shart emas. Buning o‘rniga keraksiz foydalanishni kamaytirishimiz, imkon qadar buyumlardan qayta foydalanishimiz va qayta ishlash tizimlarini yaxshilashimiz kerak. Atrof-muhitni himoya qilish umumiy mas'uliyatdir va kundalik qarorlarimiz yanada toza kelajakni yaratishga yordam berishi mumkin."
    ],
    vocab: [
      ["packaging", "qadoq, qadoqlash materiali"],
      ["convenient", "qulay"],
      ["plastic waste", "plastik chiqindilar"],
      ["environment", "atrof-muhit"],
      ["recycled", "qayta ishlangan"],
      ["microplastics", "mikroplastiklar"],
      ["particles", "zarrachalar"],
      ["possible effects", "ehtimoliy ta'sirlar"],
      ["reusable", "qayta foydalanish mumkin bo‘lgan"],
      ["sustainable materials", "barqaror materiallar"],
      ["waste management", "chiqindilarni boshqarish"],
      ["shared responsibility", "umumiy mas'uliyat"]
    ],
    mcq: [
      {
        question: "Why do people use plastic in everyday life?",
        options: [
          "Because it is always environmentally friendly.",
          "Because it is cheap, light, and convenient.",
          "Because it disappears quickly after use."
        ],
        answer: 1
      },
      {
        question: "What can happen when plastic waste enters the natural environment?",
        options: [
          "Animals may eat it or become trapped in it.",
          "It immediately turns into natural soil.",
          "It makes rivers and forests cleaner."
        ],
        answer: 0
      },
      {
        question: "What are microplastics?",
        options: [
          "Special materials used to build houses.",
          "Plastic products that can be reused many times.",
          "Very small pieces of plastic."
        ],
        answer: 2
      },
      {
        question: "Why is recycling not enough to solve plastic pollution?",
        options: [
          "Because plastic cannot be collected.",
          "Because reducing unnecessary plastic use and improving other systems are also needed.",
          "Because businesses cannot use different materials."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the reading?",
        options: [
          "Only governments are responsible for plastic pollution.",
          "All plastic products must disappear immediately.",
          "Everyone can help reduce plastic pollution through responsible choices."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Plastic is widely used in food {{answer}} and shopping bags.",
        "Tiny pieces of plastic are called {{answer}}.",
        "People can use {{answer}} shopping bags to reduce plastic waste.",
        "Protecting the environment is a {{answer}}."
      ]
    }
  },

  {
    id: "b1-18",
    level: "B1",
    title: "How Climate Change Affects Our Lives",
    text: [
      "The Earth's climate has always changed naturally over long periods of time. However, today the planet is warming much faster than it did in the past. Scientists say that human activities, especially burning coal, oil, and gas, are the main reason for recent global warming. These activities release [[greenhouse gases]] into the atmosphere. The gases trap heat and cause the average temperature of the planet to rise.",
      "One of the most visible effects of climate change is the increase in extreme weather events. Some regions experience longer heatwaves, while others face heavier rainfall and stronger storms. In certain areas, long periods without rain can lead to [[droughts]], making it difficult for farmers to grow crops. These changes do not affect every country in the same way, but they create serious challenges for communities around the world.",
      "Climate change also affects natural environments. Higher temperatures cause glaciers and ice sheets to melt, contributing to rising sea levels. This creates a risk for coastal communities, especially those located close to the ocean. Many animals and plants also struggle when their natural habitats change too quickly. Some species may move to cooler areas, while others may find it difficult to survive.",
      "People can already feel the effects of a changing climate in their daily lives. Farmers may lose crops because of unusual weather, and families in some regions may have less access to clean water. Hotter days can also make outdoor work more difficult. Scientists use [[data]] and modern technology to study these changes and make predictions. Their research helps governments and communities prepare for possible risks.",
      "Although climate change is a global challenge, people can take action to reduce its effects. Governments can invest in [[renewable energy]] such as solar and wind power. Cities can improve public transport and create more green spaces. Individuals can save electricity, waste less food, and make responsible choices. These actions cannot solve everything immediately, but cooperation and long-term planning can help protect the planet for future generations."
    ],
    translation: [
      "Yerning iqlimi uzoq vaqt davomida tabiiy ravishda o‘zgarib kelgan. Biroq bugungi kunda sayyoramiz o‘tmishdagiga qaraganda ancha tez isimoqda. Olimlarning ta'kidlashicha, inson faoliyati, ayniqsa ko‘mir, neft va gazni yoqish, so‘nggi global isishning asosiy sababidir. Bu faoliyatlar atmosferaga issiqxona gazlarini chiqaradi. Ushbu gazlar issiqlikni ushlab qoladi va sayyoramizning o‘rtacha haroratini oshiradi.",
      "Iqlim o‘zgarishining eng ko‘zga ko‘rinadigan ta'sirlaridan biri — ekstremal ob-havo hodisalarining ko‘payishidir. Ayrim hududlarda jazirama issiq davrlar uzayadi, boshqalarida esa kuchliroq yomg‘irlar va bo‘ronlar kuzatiladi. Ba'zi joylarda uzoq vaqt yomg‘ir yog‘masligi qurg‘oqchilikka olib kelib, fermerlarning ekin yetishtirishini qiyinlashtiradi. Bu o‘zgarishlar barcha mamlakatlarga bir xil ta'sir qilmaydi, ammo butun dunyo bo‘ylab jamoalar uchun jiddiy muammolarni keltirib chiqaradi.",
      "Iqlim o‘zgarishi tabiiy muhitga ham ta'sir ko‘rsatadi. Haroratning ko‘tarilishi muzliklar va muz qatlamlarining erishiga sabab bo‘lib, dengiz sathining ko‘tarilishiga hissa qo‘shadi. Bu, ayniqsa okeanga yaqin joylashgan qirg‘oqbo‘yi hududlari uchun xavf tug‘diradi. Harorat juda tez o‘zgarganda ko‘plab hayvonlar va o‘simliklar ham tabiiy yashash muhitida qiynaladi. Ayrim turlar salqinroq hududlarga ko‘chishi mumkin, boshqalari esa yashab qolishda qiyinchilikka duch keladi.",
      "Odamlar o‘zgarayotgan iqlim ta'sirini kundalik hayotlarida allaqachon his qilishmoqda. G‘ayrioddiy ob-havo tufayli fermerlar hosilidan ayrilishi, ayrim hududlardagi oilalar esa toza suvga kamroq ega bo‘lishi mumkin. Issiqroq kunlar ochiq havodagi ishlarni ham qiyinlashtiradi. Olimlar bu o‘zgarishlarni o‘rganish va bashorat qilish uchun ma'lumotlar hamda zamonaviy texnologiyalardan foydalanadilar. Ularning tadqiqotlari hukumatlar va jamoalarga ehtimoliy xavflarga tayyorlanishda yordam beradi.",
      "Iqlim o‘zgarishi global muammo bo‘lsa-da, odamlar uning ta'sirini kamaytirish uchun harakat qilishlari mumkin. Hukumatlar quyosh va shamol energiyasi kabi qayta tiklanuvchi energiya manbalariga sarmoya kiritishlari mumkin. Shaharlar jamoat transportini yaxshilashi va ko‘proq yashil hududlar yaratishi mumkin. Alohida insonlar elektr energiyasini tejashlari, oziq-ovqatni kamroq isrof qilishlari va mas'uliyatli tanlovlar qilishlari mumkin. Bu harakatlar barcha muammolarni darhol hal qilmaydi, ammo hamkorlik va uzoq muddatli rejalashtirish kelajak avlodlar uchun sayyoramizni himoya qilishga yordam beradi."
    ],
    vocab: [
      ["climate", "iqlim"],
      ["global warming", "global isish"],
      ["greenhouse gases", "issiqxona gazlari"],
      ["atmosphere", "atmosfera"],
      ["extreme weather events", "ekstremal ob-havo hodisalari"],
      ["heatwaves", "jazirama issiq davrlar"],
      ["droughts", "qurg‘oqchiliklar"],
      ["glaciers", "muzliklar"],
      ["sea levels", "dengiz sathlari"],
      ["habitats", "yashash muhitlari"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["future generations", "kelajak avlodlar"]
    ],
    mcq: [
      {
        question: "What is the main reason for recent global warming according to scientists?",
        options: [
          "Human activities such as burning fossil fuels.",
          "The movement of animals between countries.",
          "The natural growth of forests."
        ],
        answer: 0
      },
      {
        question: "What can happen during a long period without rain?",
        options: [
          "Sea levels immediately fall.",
          "Droughts can make farming difficult.",
          "Glaciers begin to grow faster."
        ],
        answer: 1
      },
      {
        question: "Why are rising sea levels a risk for coastal communities?",
        options: [
          "They make all coastal areas colder.",
          "They prevent people from using electricity.",
          "They can threaten places located close to the ocean."
        ],
        answer: 2
      },
      {
        question: "How does scientific research help communities?",
        options: [
          "It helps them prepare for possible climate risks.",
          "It stops all extreme weather events.",
          "It makes every country experience the same climate."
        ],
        answer: 0
      },
      {
        question: "Which action is suggested as a way to address climate change?",
        options: [
          "Using more fossil fuels.",
          "Investing in renewable energy.",
          "Removing all public transport."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Human activities release {{answer}} into the atmosphere.",
        "Long periods without rain can cause {{answer}}.",
        "Higher temperatures can cause {{answer}} to melt.",
        "Solar and wind power are examples of {{answer}}."
      ]
    }
  },

  {
    id: "b1-19",
    level: "B1",
    title: "The Science Behind Happiness",
    text: [
      "People have different ideas about what makes life happy. Some believe that money and success bring happiness, while others find it in friendship, family, or helping people. Scientists have studied this feeling for many years to understand why some experiences make us feel good. Although happiness is difficult to define, researchers agree that it is influenced by both our life situations and the way we think.",
      "The human brain plays an important role in how we experience happiness. It uses chemical messengers called [[neurotransmitters]] to send signals between brain cells. One well-known example is dopamine, which is involved in motivation and the feeling of reward. When we achieve a goal or complete a difficult task, the brain's reward system becomes active. This can encourage us to continue working towards other goals.",
      "However, happiness does not come only from reaching big goals. Small everyday experiences can also improve our mood. Spending time with friends, enjoying a walk, or learning something interesting can make a difference. Researchers have also found that [[gratitude]], or noticing the good things in our lives, can help people develop a more positive attitude. It does not mean ignoring problems, but learning to appreciate what we already have.",
      "Another important factor is human connection. People who have supportive relationships often feel less alone when they face difficulties. Talking openly with someone we trust can reduce stress and help us see problems from a different point of view. Physical activity and enough sleep may also support emotional well-being. These habits do not guarantee happiness every day, but they can create a healthier foundation for our lives.",
      "Scientists continue to study happiness because it is connected to many parts of human life. There is no single formula that makes everyone happy, as people have different needs, experiences, and values. Instead of comparing our lives with others, we can focus on meaningful activities and healthy relationships. Happiness is not always a permanent feeling; it often grows through small experiences, personal choices, and the way we treat ourselves and other people."
    ],
    translation: [
      "Odamlar hayotni baxtli qiladigan narsalar haqida turlicha fikrlarga ega. Ba'zilar pul va muvaffaqiyat baxt olib keladi deb hisoblashsa, boshqalar uni do‘stlik, oila yoki odamlarga yordam berishdan topishadi. Olimlar bu hissiyot nega ayrim tajribalar orqali paydo bo‘lishini tushunish uchun ko‘p yillardan beri o‘rganishmoqda. Baxtga aniq ta'rif berish qiyin bo‘lsa-da, tadqiqotchilar unga hayotiy sharoitlarimiz hamda fikrlash tarzimiz ta'sir qilishiga qo‘shiladilar.",
      "Inson miyasi baxtni qanday his qilishimizda muhim rol o‘ynaydi. U miya hujayralari orasida signallar uzatish uchun neyrotransmitterlar deb ataladigan kimyoviy xabarchilardan foydalanadi. Taniqli misollardan biri dopamin bo‘lib, u motivatsiya va mukofot hissi bilan bog‘liq. Maqsadimizga erishganimizda yoki qiyin vazifani bajarganimizda, miyaning mukofot tizimi faollashadi. Bu bizni boshqa maqsadlar sari harakat qilishni davom ettirishga undashi mumkin.",
      "Biroq baxt faqat katta maqsadlarga erishishdan kelib chiqmaydi. Kundalik hayotdagi kichik tajribalar ham kayfiyatimizni yaxshilashi mumkin. Do‘stlar bilan vaqt o‘tkazish, sayr qilish yoki qiziqarli narsani o‘rganish ham ijobiy ta'sir ko‘rsatishi mumkin. Tadqiqotchilar, shuningdek, minnatdorlik, ya'ni hayotimizdagi yaxshi narsalarni payqash, odamlarga ijobiyroq munosabatni shakllantirishga yordam berishini aniqlashgan. Bu muammolarni e'tiborsiz qoldirish emas, balki bor narsalarimizni qadrlashni o‘rganishdir.",
      "Yana bir muhim omil — insoniy aloqalardir. Qo‘llab-quvvatlovchi munosabatlarga ega insonlar qiyinchiliklarga duch kelganlarida o‘zlarini kamroq yolg‘iz his qilishadi. Ishonadigan insonimiz bilan ochiq suhbatlashish stressni kamaytirishi va muammolarga boshqa nuqtayi nazardan qarashga yordam berishi mumkin. Jismoniy faollik va yetarli uyqu ham hissiy farovonlikni qo‘llab-quvvatlashi mumkin. Bu odatlar har kuni baxtli bo‘lishni kafolatlamaydi, ammo hayotimiz uchun sog‘lom asos yaratishi mumkin.",
      "Olimlar baxtni o‘rganishda davom etishmoqda, chunki u inson hayotining ko‘plab qismlari bilan bog‘liq. Barchani baxtli qiladigan yagona formula yo‘q, chunki odamlarning ehtiyojlari, tajribalari va qadriyatlari turlicha. Buning o‘rniga hayotimizni boshqalar bilan solishtirishdan ko‘ra, mazmunli faoliyatlar va sog‘lom munosabatlarga e'tibor qaratishimiz mumkin. Baxt doimiy hissiyot emas; u ko‘pincha kichik tajribalar, shaxsiy tanlovlar va o‘zimizga hamda boshqalarga qanday munosabatda bo‘lishimiz orqali shakllanadi."
    ],
    vocab: [
      ["influence", "ta'sir qilmoq"],
      ["life situations", "hayotiy vaziyatlar"],
      ["neurotransmitters", "neyrotransmitterlar, nerv signallarini uzatuvchi moddalar"],
      ["motivation", "motivatsiya, ichki rag‘bat"],
      ["reward system", "miyaning mukofot tizimi"],
      ["achieve a goal", "maqsadga erishmoq"],
      ["gratitude", "minnatdorlik"],
      ["positive attitude", "ijobiy munosabat"],
      ["supportive relationships", "qo‘llab-quvvatlovchi munosabatlar"],
      ["reduce stress", "stressni kamaytirmoq"],
      ["emotional well-being", "hissiy farovonlik"],
      ["meaningful activities", "mazmunli faoliyatlar"]
    ],
    mcq: [
      {
        question: "What do scientists say about happiness?",
        options: [
          "It depends only on how much money a person has.",
          "It is influenced by life situations and the way people think.",
          "It is exactly the same for everyone."
        ],
        answer: 1
      },
      {
        question: "What is dopamine involved in?",
        options: [
          "Motivation and the feeling of reward.",
          "Making people forget every experience.",
          "Controlling the weather."
        ],
        answer: 0
      },
      {
        question: "What does gratitude mean in the reading?",
        options: [
          "Avoiding all difficult situations.",
          "Comparing our achievements with others.",
          "Noticing and appreciating the good things in our lives."
        ],
        answer: 2
      },
      {
        question: "How can supportive relationships help people?",
        options: [
          "They remove every problem from life.",
          "They can reduce loneliness and help people deal with difficulties.",
          "They guarantee that people will always feel happy."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the text?",
        options: [
          "Happiness can grow through everyday experiences, relationships, and personal choices.",
          "Only successful people can experience happiness.",
          "There is one scientific formula that makes everyone happy."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The brain uses chemical messengers called {{answer}}.",
        "Dopamine is involved in motivation and the feeling of {{answer}}.",
        "Noticing the good things in our lives is called {{answer}}.",
        "Talking with someone we trust can help {{answer}}."
      ]
    }
  },

  {
    id: "b1-20",
    level: "B1",
    title: "Amazing Discoveries in Space",
    text: [
      "For thousands of years, people have looked at the night sky and wondered what exists beyond Earth. Today, thanks to modern science and technology, we know much more about the universe. Scientists use powerful telescopes to observe distant stars, planets, and galaxies. These discoveries have changed our understanding of space and shown us how enormous the universe really is. However, many questions about what lies beyond our planet are still unanswered.",
      "One of the most important tools in modern astronomy is the [[James Webb Space Telescope]]. Launched in 2021, it was designed to study some of the oldest and most distant objects in the universe. It can detect infrared light, which allows scientists to observe objects that are difficult to see with ordinary telescopes. Its images have helped researchers study distant galaxies, young stars, and the conditions of planets outside our solar system.",
      "Another fascinating subject is the search for [[exoplanets]]. These are planets that orbit stars outside our solar system. Scientists have discovered thousands of them, and some are located in areas where temperatures might allow liquid water to exist. This does not mean that life has been found there. However, studying these planets helps researchers understand how common planets are and whether some distant worlds could have suitable conditions for life.",
      "Space exploration has also taught us more about our own solar system. Robots and spacecraft have visited planets, moons, and other objects to collect information. For example, missions to Mars have studied its surface and searched for signs of ancient water. Scientists believe that Mars once had conditions that may have supported microbial life. These missions are important because they help us understand how planets develop and whether Earth is unique.",
      "Despite these achievements, space still contains many mysteries. One of them is the nature of [[dark matter]], which scientists believe makes up a large part of the universe but cannot be observed directly through ordinary light. Researchers are also studying black holes and distant galaxies. Every new discovery creates more questions and encourages future exploration. Perhaps one day, scientists will find answers to mysteries that we cannot even explain today. Until then, the universe remains one of the greatest subjects of human curiosity."
    ],
    translation: [
      "Minglab yillar davomida insonlar tungi osmonga qarab, Yerdan tashqarida nimalar mavjudligi haqida o‘ylashgan. Bugungi kunda zamonaviy fan va texnologiyalar tufayli koinot haqida ancha ko‘proq ma'lumotga egamiz. Olimlar uzoqdagi yulduzlar, sayyoralar va galaktikalarni kuzatish uchun kuchli teleskoplardan foydalanadilar. Bu kashfiyotlar koinot haqidagi tushunchamizni o‘zgartirdi va uning naqadar ulkan ekanini ko‘rsatdi. Biroq sayyoramizdan tashqarida nimalar borligi haqidagi ko‘plab savollar hanuz javobsiz.",
      "Zamonaviy astronomiyadagi eng muhim vositalardan biri — James Webb kosmik teleskopidir. U 2021-yilda uchirilgan bo‘lib, koinotdagi eng qadimiy va eng uzoq obyektlarni o‘rganish uchun yaratilgan. U infraqizil nurlarni aniqlay oladi, bu esa olimlarga oddiy teleskoplar bilan ko‘rish qiyin bo‘lgan obyektlarni kuzatish imkonini beradi. Uning tasvirlari tadqiqotchilarga uzoq galaktikalar, yosh yulduzlar va Quyosh tizimimizdan tashqaridagi sayyoralarning sharoitlarini o‘rganishda yordam berdi.",
      "Yana bir hayratlanarli mavzu — ekzosayyoralarni izlashdir. Bular Quyosh tizimimizdan tashqaridagi yulduzlar atrofida aylanuvchi sayyoralardir. Olimlar ularning minglabini kashf qilishgan va ayrimlari suyuq suv mavjud bo‘lishi mumkin bo‘lgan harorat sharoitlariga ega hududlarda joylashgan. Bu u yerda hayot topilganini anglatmaydi. Biroq bunday sayyoralarni o‘rganish olimlarga sayyoralar qanchalik keng tarqalganini va uzoq olamlarda hayot uchun mos sharoitlar bo‘lishi mumkinligini tushunishga yordam beradi.",
      "Kosmik tadqiqotlar o‘z Quyosh tizimimiz haqida ham ko‘proq ma'lumot berdi. Robotlar va kosmik apparatlar ma'lumot to‘plash uchun sayyoralar, yo‘ldoshlar va boshqa obyektlarga yuborilgan. Masalan, Marsga yuborilgan missiyalar uning yuzasini o‘rgandi va qadimiy suv izlarini qidirdi. Olimlar Marsda ilgari mikrob hayotini qo‘llab-quvvatlashi mumkin bo‘lgan sharoitlar mavjud bo‘lgan deb hisoblashadi. Bu missiyalar muhim, chunki ular sayyoralar qanday rivojlanishini va Yer yagona ekanligini tushunishimizga yordam beradi.",
      "Bu yutuqlarga qaramay, koinot hali ham ko‘plab sirlarga ega. Ulardan biri — qorong‘u materiyaning tabiati. Olimlarning fikricha, u koinotning katta qismini tashkil qiladi, ammo uni oddiy yorug‘lik orqali bevosita kuzatib bo‘lmaydi. Tadqiqotchilar qora tuynuklar va uzoq galaktikalarni ham o‘rganishmoqda. Har bir yangi kashfiyot yana ko‘proq savollarni yuzaga keltiradi va kelajakdagi tadqiqotlarga undaydi. Balki bir kun kelib olimlar bugun hatto tushuntirib bera olmaydigan sirlarning javoblarini topishar. Ungacha koinot insoniyatning eng katta qiziqish manbalaridan biri bo‘lib qoladi."
    ],
    vocab: [
      ["universe", "koinot"],
      ["telescope", "teleskop"],
      ["galaxies", "galaktikalar"],
      ["astronomy", "astronomiya"],
      ["infrared light", "infraqizil nur"],
      ["exoplanets", "ekzosayyoralar"],
      ["solar system", "Quyosh tizimi"],
      ["spacecraft", "kosmik apparat"],
      ["surface", "yuza, sirt"],
      ["microbial life", "mikrob hayoti"],
      ["dark matter", "qorong‘u materiya"],
      ["exploration", "tadqiq qilish, izlanish"]
    ],
    mcq: [
      {
        question: "What has modern technology helped scientists do?",
        options: [
          "Observe distant objects in the universe.",
          "Visit every planet in the universe.",
          "Answer every question about space."
        ],
        answer: 0
      },
      {
        question: "What makes the James Webb Space Telescope special?",
        options: [
          "It can travel to other solar systems.",
          "It can detect infrared light and study distant objects.",
          "It was designed to land on Mars."
        ],
        answer: 1
      },
      {
        question: "What are exoplanets?",
        options: [
          "Stars that are outside the Milky Way.",
          "Moons that orbit the Earth.",
          "Planets that orbit stars outside our solar system."
        ],
        answer: 2
      },
      {
        question: "Why are missions to Mars important?",
        options: [
          "They help scientists study the planet and search for signs of ancient water.",
          "They have already confirmed the existence of intelligent life.",
          "They have made it possible for humans to live there permanently."
        ],
        answer: 0
      },
      {
        question: "What does the reading suggest about space exploration?",
        options: [
          "Scientists have already discovered everything important.",
          "New discoveries often create more questions and encourage further research.",
          "There is no reason to study distant galaxies."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Scientists use powerful {{answer}} to observe distant objects.",
        "The James Webb Space Telescope can detect {{answer}} light.",
        "Planets outside our solar system are called {{answer}}.",
        "Scientists believe that {{answer}} makes up a large part of the universe."
      ]
    }
  },

  {
    id: "b1-21",
    level: "B1",
    title: "Can We Protect Endangered Animals?",
    text: [
      "Our planet is home to millions of different animal species. From tiny insects to enormous whales, each species plays a role in the natural world. However, some animals are now in danger of disappearing forever. These animals are called [[endangered species]]. Scientists warn that their numbers are decreasing because of several human activities. Protecting them is important not only for the animals themselves but also for the balance of nature.",
      "One major reason animals become endangered is the loss of their natural [[habitat]]. Forests are cut down to create farms, roads, and buildings. As a result, animals lose the places where they find food, water, and shelter. Pollution is another serious problem. Plastic waste can harm marine animals, while chemicals from factories and farms can damage rivers and soil. In some regions, illegal hunting also reduces animal populations.",
      "Scientists and conservation organisations are working to protect wildlife in different ways. One important method is creating [[protected areas]], where animals can live with less human disturbance. Researchers also study animal populations to understand which species need urgent help. Modern technology, such as camera traps and satellite tracking, allows scientists to observe animals without following them closely. This information helps experts make better decisions about conservation.",
      "Some conservation projects have already achieved positive results. For example, giant pandas in China have benefited from habitat protection and other conservation efforts. Their situation has improved, although they still need protection. Similar programmes help sea turtles and other threatened animals. These examples show that careful planning and cooperation can make a real difference. However, protecting one species often requires improving the condition of its entire natural environment.",
      "Ordinary people can also support wildlife protection. They can reduce plastic use, avoid products made from endangered animals, and support responsible environmental organisations. Learning about local wildlife is another useful step. Governments, scientists, businesses, and communities must work together because this challenge is too large for one group to solve alone. Every species has a place in nature, and protecting biodiversity means protecting the future of our planet."
    ],
    translation: [
      "Sayyoramiz millionlab turli hayvon turlari uchun uy hisoblanadi. Kichik hasharotlardan tortib ulkan kitlargacha, har bir tur tabiatda o‘z vazifasini bajaradi. Biroq ayrim hayvonlar bugungi kunda butunlay yo‘qolib ketish xavfi ostida. Bunday hayvonlar yo‘qolib ketish xavfi ostidagi turlar deb ataladi. Olimlar ularning soni inson faoliyatining bir nechta turi sababli kamayib borayotganidan ogohlantirishmoqda. Ularni himoya qilish nafaqat hayvonlarning o‘zi, balki tabiat muvozanati uchun ham muhimdir.",
      "Hayvonlarning yo‘qolib ketish xavfi ostida qolishining asosiy sabablaridan biri tabiiy yashash muhitining yo‘qolishidir. O‘rmonlar fermalar, yo‘llar va binolar qurish uchun kesiladi. Natijada hayvonlar oziq-ovqat, suv va boshpana topadigan joylarini yo‘qotadi. Ifloslanish ham jiddiy muammodir. Plastik chiqindilar dengiz hayvonlariga zarar yetkazishi mumkin, zavodlar va fermalardan chiqadigan kimyoviy moddalar esa daryolar va tuproqni zararlashi mumkin. Ayrim hududlarda noqonuniy ovchilik ham hayvonlar sonini kamaytiradi.",
      "Olimlar va tabiatni muhofaza qilish tashkilotlari yovvoyi tabiatni turli yo‘llar bilan himoya qilish ustida ishlamoqda. Muhim usullardan biri hayvonlar insonlar tomonidan kamroq bezovta qilinadigan muhofaza etiladigan hududlarni yaratishdir. Tadqiqotchilar qaysi turlarga shoshilinch yordam kerakligini tushunish uchun hayvonlar populyatsiyasini ham o‘rganishadi. Kamera tuzoqlari va sun'iy yo‘ldosh kuzatuvi kabi zamonaviy texnologiyalar olimlarga hayvonlarni ularga yaqinlashmasdan kuzatish imkonini beradi. Bu ma'lumotlar mutaxassislarga tabiatni muhofaza qilish bo‘yicha yaxshiroq qarorlar qabul qilishga yordam beradi.",
      "Ayrim tabiatni muhofaza qilish loyihalari allaqachon ijobiy natijalarga erishgan. Masalan, Xitoydagi katta pandalar yashash muhitini himoya qilish va boshqa tabiatni asrash ishlari natijasida foyda ko‘rishdi. Ularning holati yaxshilangan bo‘lsa-da, ular hali ham himoyaga muhtoj. Shunga o‘xshash dasturlar dengiz toshbaqalari va boshqa xavf ostidagi hayvonlarga ham yordam beradi. Bu misollar puxta rejalashtirish va hamkorlik haqiqiy o‘zgarishlarga olib kelishi mumkinligini ko‘rsatadi. Biroq bir turni himoya qilish ko‘pincha uning butun tabiiy yashash muhitini yaxshilashni talab qiladi.",
      "Oddiy odamlar ham yovvoyi tabiatni himoya qilishga hissa qo‘sha oladi. Ular plastikdan foydalanishni kamaytirishlari, yo‘qolib ketish xavfi ostidagi hayvonlardan tayyorlangan mahsulotlardan voz kechishlari va mas'uliyatli ekologik tashkilotlarni qo‘llab-quvvatlashlari mumkin. Mahalliy yovvoyi tabiat haqida bilim olish ham foydali qadamdir. Hukumatlar, olimlar, korxonalar va jamoalar birgalikda ishlashlari kerak, chunki bu muammo bitta guruhning o‘zi hal qilishi uchun juda katta. Har bir turning tabiatda o‘z o‘rni bor va biologik xilma-xillikni himoya qilish sayyoramiz kelajagini himoya qilish demakdir."
    ],
    vocab: [
      ["endangered species", "yo‘qolib ketish xavfi ostidagi turlar"],
      ["habitat", "tabiiy yashash muhiti"],
      ["natural world", "tabiiy dunyo"],
      ["loss of habitat", "yashash muhitining yo‘qolishi"],
      ["shelter", "boshpana"],
      ["illegal hunting", "noqonuniy ovchilik"],
      ["protected areas", "muhofaza etiladigan hududlar"],
      ["conservation", "tabiatni muhofaza qilish"],
      ["population", "populyatsiya, tur vakillari soni"],
      ["satellite tracking", "sun'iy yo‘ldosh orqali kuzatish"],
      ["biodiversity", "biologik xilma-xillik"],
      ["make a difference", "sezilarli o‘zgarish yaratmoq"]
    ],
    mcq: [
      {
        question: "Why is protecting endangered animals important?",
        options: [
          "Because every animal must live in a zoo.",
          "Because animals are important for the balance of nature.",
          "Because all animal species have the same needs."
        ],
        answer: 1
      },
      {
        question: "What is one major cause of habitat loss?",
        options: [
          "Building farms, roads, and buildings.",
          "Creating protected areas.",
          "Studying animal populations."
        ],
        answer: 0
      },
      {
        question: "How does satellite tracking help scientists?",
        options: [
          "It provides food for endangered animals.",
          "It prevents all illegal hunting automatically.",
          "It helps researchers observe and study animals."
        ],
        answer: 2
      },
      {
        question: "What does the example of giant pandas show?",
        options: [
          "Conservation efforts can improve the situation of endangered animals.",
          "Animals can survive without their natural habitats.",
          "Only large animals need protection."
        ],
        answer: 0
      },
      {
        question: "What is the main message of the reading?",
        options: [
          "Wildlife protection is only the responsibility of scientists.",
          "Cooperation and responsible actions can help protect biodiversity.",
          "The best way to protect animals is to move them all to cities."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Animals in danger of disappearing forever are called {{answer}}.",
        "Animals need their natural {{answer}} to find food, water, and shelter.",
        "Scientists use camera traps and {{answer}} to observe wildlife.",
        "Protecting {{answer}} means protecting the variety of life on Earth."
      ]
    }
  },

  {
    id: "b1-22",
    level: "B1",
    title: "Why Some People Learn Faster Than Others?",
    text: [
      "Have you ever noticed that some students understand a new topic very quickly, while others need more time? This does not necessarily mean that one person is more intelligent than another. People learn in different ways because their experiences, interests, and study habits are not the same. Understanding these differences can help students find methods that work better for them.",
      "One important factor is [[prior knowledge]]. When people already know something about a subject, it is often easier for them to understand new information. For example, a student who knows basic English grammar may find it easier to learn more advanced sentence structures. In contrast, someone who is completely new to the subject may need extra explanations and practice before moving forward.",
      "Another important factor is attention. When students are interested in a topic, they often find it easier to stay focused and remember information. However, distractions such as mobile phones, noise, and social media can make learning more difficult. The learning environment also matters. A quiet place, clear instructions, and enough time can help students understand difficult ideas more effectively.",
      "Practice is also essential for developing new skills. Some students may understand a lesson quickly but forget it later because they do not review what they have learned. Others make slower progress at first but practise regularly and gradually become more confident. Repeating information, asking questions, and learning from mistakes can help strengthen knowledge. This shows that learning is not simply about speed; consistency is important too.",
      "Finally, students should avoid comparing their progress with everyone else's. Each person has different strengths and challenges, and improvement may take different amounts of time. Instead of asking why someone else learns faster, it is more useful to discover which methods help us learn best. With patience, regular practice, and the right support, almost everyone can develop new abilities and make meaningful progress."
    ],
    translation: [
      "Ba'zi o‘quvchilar yangi mavzuni juda tez tushunishsa, boshqalarga ko‘proq vaqt kerak bo‘lishini hech payqaganmisiz? Bu bir inson boshqasidan aqlliroq degani emas. Odamlar turlicha o‘rganishadi, chunki ularning tajribalari, qiziqishlari va o‘qish odatlari bir xil emas. Bu farqlarni tushunish o‘quvchilarga o‘zlari uchun samaraliroq usullarni topishga yordam beradi.",
      "Muhim omillardan biri — avvalgi bilimlardir. Odamlar biror mavzu haqida oldindan ma'lumotga ega bo‘lsalar, yangi ma'lumotni tushunishlari ko‘pincha osonroq bo‘ladi. Masalan, ingliz tili grammatikasining asoslarini biladigan o‘quvchiga murakkabroq gap tuzilmalarini o‘rganish osonroq bo‘lishi mumkin. Aksincha, mavzuni endigina o‘rganishni boshlagan odam keyingi bosqichga o‘tishdan oldin qo‘shimcha tushuntirish va mashqlarga muhtoj bo‘lishi mumkin.",
      "Yana bir muhim omil — diqqat. O‘quvchilar biror mavzuga qiziqish bildirganlarida, odatda diqqatlarini jamlashlari va ma'lumotlarni eslab qolishlari osonroq bo‘ladi. Biroq telefon, shovqin va ijtimoiy tarmoqlar kabi chalg‘ituvchi omillar o‘rganishni qiyinlashtirishi mumkin. O‘quv muhiti ham ahamiyatga ega. Tinch joy, aniq ko‘rsatmalar va yetarli vaqt o‘quvchilarga murakkab g‘oyalarni samaraliroq tushunishga yordam beradi.",
      "Mashq qilish ham yangi ko‘nikmalarni rivojlantirish uchun juda muhim. Ayrim o‘quvchilar darsni tez tushunishlari mumkin, ammo o‘rganganlarini takrorlamaganlari sababli keyinchalik unutishadi. Boshqalar esa dastlab sekinroq rivojlanishadi, lekin muntazam mashq qilib, asta-sekin o‘zlariga ishonch hosil qilishadi. Ma'lumotni takrorlash, savollar berish va xatolardan o‘rganish bilimlarni mustahkamlashga yordam beradi. Bu o‘rganish faqat tezlik bilan bog‘liq emasligini, izchillik ham muhimligini ko‘rsatadi.",
      "Nihoyat, o‘quvchilar o‘z rivojlanishlarini boshqalarniki bilan solishtirishdan qochishlari kerak. Har bir insonning kuchli tomonlari va qiyinchiliklari turlicha, rivojlanish uchun ketadigan vaqt ham bir xil bo‘lmasligi mumkin. Boshqalar nega tezroq o‘rganishini so‘rash o‘rniga, o‘zimiz uchun qaysi usullar eng yaxshi natija berishini aniqlash foydaliroq. Sabr, muntazam mashq va to‘g‘ri yordam bilan deyarli har bir inson yangi qobiliyatlarni rivojlantirishi va sezilarli yutuqlarga erishishi mumkin."
    ],
    vocab: [
      ["necessarily", "albatta, shart emas"],
      ["intelligent", "aqlli, ziyrak"],
      ["prior knowledge", "avvalgi bilimlar"],
      ["advanced", "yuqori darajadagi, murakkabroq"],
      ["attention", "diqqat"],
      ["stay focused", "diqqatni jamlab turmoq"],
      ["distractions", "chalg‘ituvchi omillar"],
      ["learning environment", "o‘quv muhiti"],
      ["review", "takrorlamoq, qayta ko‘rib chiqmoq"],
      ["consistency", "izchillik, muntazamlik"],
      ["strengths and challenges", "kuchli tomonlar va qiyinchiliklar"],
      ["meaningful progress", "sezilarli va mazmunli rivojlanish"]
    ],
    mcq: [
      {
        question: "Does learning faster always mean someone is more intelligent?",
        options: [
          "Yes, faster learners are always more intelligent.",
          "No, people have different experiences, interests, and study habits.",
          "Yes, because everyone learns in exactly the same way."
        ],
        answer: 1
      },
      {
        question: "How can prior knowledge help students?",
        options: [
          "It makes every subject completely easy.",
          "It removes the need for practice.",
          "It helps them understand new information more easily."
        ],
        answer: 2
      },
      {
        question: "Which factor can make learning more difficult?",
        options: [
          "Distractions such as mobile phones and noise.",
          "A quiet learning environment.",
          "Clear instructions from a teacher."
        ],
        answer: 0
      },
      {
        question: "Why is regular practice important?",
        options: [
          "It guarantees that students never make mistakes.",
          "It helps strengthen knowledge and develop confidence.",
          "It allows students to avoid reviewing information."
        ],
        answer: 1
      },
      {
        question: "What does the writer recommend?",
        options: [
          "Comparing our progress with faster learners.",
          "Choosing the most difficult study method.",
          "Finding methods that work best for our own learning."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Knowing something about a subject before studying it is called {{answer}}.",
        "Mobile phones and noise can become {{answer}}.",
        "Students should regularly {{answer}} what they have learned.",
        "Learning is not only about speed; {{answer}} is important too."
      ]
    }
  },

  {
    id: "b1-23",
    level: "B1",
    title: "The Importance of Equal Education",
    text: [
      "Education can change people's lives by giving them knowledge, skills, and new opportunities. However, not every child has the same chance to receive a good education. Some students attend well-equipped schools with modern computers, experienced teachers, and large libraries. Others live in areas where schools have limited resources or where travelling to class is difficult. This difference creates an important question: should a person's future depend on where they are born?",
      "One major barrier to education is poverty. Some families cannot afford school materials, internet access, or transportation. In certain communities, children may also need to help their parents or work instead of attending school regularly. As a result, they can fall behind their classmates. Without enough support, talented students may lose opportunities simply because their families have limited financial resources.",
      "Geography can create another challenge. Children living in remote villages may have to travel long distances to reach the nearest school. In some places, there are not enough trained teachers or suitable classrooms. Technology can help solve part of this problem. Online lessons and digital books allow students to access information from different locations. However, this solution works only when learners have reliable internet connections and suitable devices.",
      "Providing equal education does not mean giving every student exactly the same things. Different learners may need different types of support. For example, some children need additional language lessons, while others require accessible classrooms or extra learning materials. Governments, schools, and communities can work together to identify these needs. Scholarships, free school meals, teacher training, and better educational technology can also create more opportunities.",
      "Equal access to education benefits society as a whole. When more people receive quality education, they can develop useful skills, find better jobs, and contribute to their communities. Education also helps people understand important social issues and make informed decisions. A fair society should give every child a real opportunity to learn and develop their abilities. A person's future should be shaped by their effort and potential, not limited by their background."
    ],
    translation: [
      "Ta'lim insonlarga bilim, ko‘nikmalar va yangi imkoniyatlar berish orqali ularning hayotini o‘zgartirishi mumkin. Biroq har bir bolaning yaxshi ta'lim olish imkoniyati bir xil emas. Ayrim o‘quvchilar zamonaviy kompyuterlar, tajribali o‘qituvchilar va katta kutubxonalarga ega yaxshi jihozlangan maktablarda o‘qishadi. Boshqalar esa maktablarda imkoniyatlar cheklangan yoki darsga borish qiyin bo‘lgan hududlarda yashashadi. Bu farq muhim bir savolni yuzaga keltiradi: insonning kelajagi uning qayerda tug‘ilganiga bog‘liq bo‘lishi kerakmi?",
      "Ta'lim yo‘lidagi asosiy to‘siqlardan biri — kambag‘allik. Ayrim oilalar o‘quv qurollari, internet yoki transport xarajatlarini qoplay olmaydi. Ba'zi jamoalarda bolalar maktabga muntazam borish o‘rniga ota-onalariga yordam berishlari yoki ishlashlariga to‘g‘ri kelishi mumkin. Natijada ular sinfdoshlaridan ortda qolishadi. Yetarli yordam bo‘lmasa, iqtidorli o‘quvchilar oilalarining moliyaviy imkoniyatlari cheklanganligi sababli imkoniyatlarini yo‘qotishlari mumkin.",
      "Geografik joylashuv ham boshqa bir qiyinchilikni keltirib chiqarishi mumkin. Olis qishloqlarda yashaydigan bolalar eng yaqin maktabga yetib borish uchun uzoq masofani bosib o‘tishlariga to‘g‘ri keladi. Ayrim joylarda malakali o‘qituvchilar yoki mos sinfxonalar yetarli emas. Texnologiya bu muammoning bir qismini hal qilishga yordam berishi mumkin. Onlayn darslar va raqamli kitoblar o‘quvchilarga turli joylardan turib ma'lumot olish imkonini beradi. Biroq bu yechim faqat o‘quvchilarda ishonchli internet va mos qurilmalar bo‘lgandagina ishlaydi.",
      "Ta'limda tenglikni ta'minlash har bir o‘quvchiga aynan bir xil narsalarni berish degani emas. Turli o‘quvchilarga turlicha yordam kerak bo‘lishi mumkin. Masalan, ayrim bolalarga qo‘shimcha til darslari, boshqalarga esa qulay sinfxonalar yoki qo‘shimcha o‘quv materiallari kerak bo‘ladi. Hukumatlar, maktablar va jamoalar bu ehtiyojlarni aniqlash uchun birgalikda ishlashlari mumkin. Stipendiyalar, bepul maktab ovqatlari, o‘qituvchilar malakasini oshirish va yaxshiroq ta'lim texnologiyalari ham ko‘proq imkoniyatlar yaratishi mumkin.",
      "Ta'limdan teng foydalanish butun jamiyatga foyda keltiradi. Ko‘proq inson sifatli ta'lim olganida, ular foydali ko‘nikmalarni rivojlantirishi, yaxshiroq ish topishi va o‘z jamoalariga hissa qo‘shishi mumkin. Ta'lim odamlarga muhim ijtimoiy masalalarni tushunish va ongli qarorlar qabul qilishda ham yordam beradi. Adolatli jamiyat har bir bolaga o‘rganish va o‘z qobiliyatlarini rivojlantirish uchun haqiqiy imkoniyat berishi kerak. Insonning kelajagi uning kelib chiqishi bilan cheklanmasdan, mehnati va salohiyati bilan belgilanishi lozim."
    ],
    vocab: [
      ["opportunity", "imkoniyat"],
      ["well-equipped", "yaxshi jihozlangan"],
      ["limited resources", "cheklangan resurslar"],
      ["barrier", "to‘siq"],
      ["poverty", "kambag‘allik"],
      ["afford", "qurbi yetmoq, xarajatini ko‘tara olmoq"],
      ["remote villages", "olis qishloqlar"],
      ["reliable", "ishonchli"],
      ["additional support", "qo‘shimcha yordam"],
      ["scholarship", "stipendiya, ta'lim granti"],
      ["informed decisions", "ongli va xabardor qarorlar"],
      ["potential", "salohiyat, imkoniyat"]
    ],
    mcq: [
      {
        question: "What is the main question raised in the first paragraph?",
        options: [
          "Should every school use the same computers?",
          "Should a person's future depend on where they are born?",
          "Should all students study in large cities?"
        ],
        answer: 1
      },
      {
        question: "How can poverty affect a child's education?",
        options: [
          "It can prevent families from paying for materials and transportation.",
          "It always makes children more successful.",
          "It gives every child access to better technology."
        ],
        answer: 0
      },
      {
        question: "What is one limitation of online education mentioned in the text?",
        options: [
          "It cannot provide any useful information.",
          "It is only available to experienced teachers.",
          "Students need reliable internet and suitable devices."
        ],
        answer: 2
      },
      {
        question: "What does equal education mean according to the reading?",
        options: [
          "Every student must receive exactly the same support.",
          "Students should receive the support they need to learn.",
          "Only talented students should receive additional help."
        ],
        answer: 1
      },
      {
        question: "How does equal education benefit society?",
        options: [
          "It helps people develop skills and contribute to their communities.",
          "It removes the need for teachers.",
          "It guarantees that everyone will have the same job."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "One major barrier to education is {{answer}}.",
        "Children living in {{answer}} may need to travel long distances to school.",
        "Students need a {{answer}} internet connection to benefit from online lessons.",
        "A person's future should be shaped by their effort and {{answer}}."
      ]
    }
  },

  {
    id: "b1-24",
    level: "B1",
    title: "Growing Up in Different Cultures",
    text: [
      "Imagine two children growing up in different parts of the world. One lives in a small village where neighbours know each other well and families often spend time together. The other grows up in a busy city where people have different lifestyles and meet people from many backgrounds. Although their daily experiences may be different, both children are learning how to understand the world around them. Culture plays an important role in this process.",
      "Culture includes the traditions, beliefs, language, food, and everyday habits shared by a group of people. Children often learn these things from their parents, grandparents, teachers, and friends. For example, in some cultures, young people are encouraged to express their opinions openly. In others, showing respect by listening carefully to older family members is especially important. These differences influence how people communicate and build relationships.",
      "Growing up in a multicultural environment can offer valuable experiences. Children who meet people from different backgrounds may become more open-minded and curious about the world. They can learn new languages, discover unfamiliar traditions, and understand that there are many ways to solve the same problem. However, adapting to a different culture is not always easy. Some people may experience culture shock when they first encounter unfamiliar social rules or customs.",
      "Moving to another country can make these experiences even more challenging. A student who studies abroad, for instance, may find that classroom behaviour, communication styles, and even meal times are different from what they are used to. At first, they might feel lonely or confused. Over time, however, they can adjust by asking questions, making friends, and respecting local traditions. Learning about a new culture does not mean forgetting your own identity.",
      "In today's connected world, understanding cultural differences is becoming increasingly important. People study, work, and communicate with others across national borders. Respect and curiosity can help prevent misunderstandings and create stronger relationships. We do not need to agree with every tradition we encounter, but we should try to understand its meaning. Growing up in one culture gives us our roots, while learning about others helps us see the world from a wider perspective."
    ],
    translation: [
      "Dunyoning turli hududlarida ulg‘ayayotgan ikki bolani tasavvur qiling. Ulardan biri qo‘shnilar bir-birini yaxshi taniydigan va oilalar ko‘pincha birga vaqt o‘tkazadigan kichik qishloqda yashaydi. Ikkinchisi esa odamlarning turli turmush tarziga ega bo‘lgan va turli kelib chiqishdagi insonlar bilan uchrashadigan gavjum shaharda ulg‘ayadi. Ularning kundalik tajribalari har xil bo‘lishi mumkin, ammo ikkala bola ham atrofidagi dunyoni tushunishni o‘rganmoqda. Bu jarayonda madaniyat muhim rol o‘ynaydi.",
      "Madaniyat bir guruh insonlar tomonidan baham ko‘riladigan an'analar, e'tiqodlar, til, taomlar va kundalik odatlarni o‘z ichiga oladi. Bolalar ko‘pincha bularni ota-onalari, buvilari, bobolari, o‘qituvchilari va do‘stlaridan o‘rganadilar. Masalan, ayrim madaniyatlarda yoshlarga o‘z fikrlarini ochiq bildirish tavsiya etiladi. Boshqalarida esa katta yoshdagi oila a'zolarini diqqat bilan tinglash orqali hurmat ko‘rsatish ayniqsa muhim hisoblanadi. Bu farqlar insonlarning muloqot qilishiga va munosabatlar o‘rnatishiga ta'sir qiladi.",
      "Ko‘p madaniyatli muhitda ulg‘ayish qimmatli tajribalarni taqdim etishi mumkin. Turli kelib chiqishdagi insonlar bilan uchrashadigan bolalar dunyoga nisbatan ochiq fikrli va qiziquvchan bo‘lib ulg‘ayishlari mumkin. Ular yangi tillarni o‘rganishlari, notanish an'analarni kashf etishlari va bir muammoni hal qilishning turli yo‘llari borligini tushunishlari mumkin. Biroq boshqa madaniyatga moslashish har doim ham oson emas. Ayrim insonlar notanish ijtimoiy qoidalar yoki urf-odatlarga ilk bor duch kelganlarida madaniy shokni boshdan kechirishlari mumkin.",
      "Boshqa mamlakatga ko‘chib o‘tish bu tajribalarni yanada murakkablashtirishi mumkin. Masalan, chet elda tahsil olayotgan talaba sinfdagi xulq-atvor, muloqot uslublari va hatto ovqatlanish vaqtlari ham o‘zi o‘rgangan narsalardan farq qilishini sezishi mumkin. Dastlab u o‘zini yolg‘iz yoki tushunarsiz vaziyatda his qilishi mumkin. Biroq vaqt o‘tishi bilan savollar berish, do‘stlar orttirish va mahalliy an'analarni hurmat qilish orqali moslashishi mumkin. Yangi madaniyatni o‘rganish o‘z shaxsiyligini unutish degani emas.",
      "Bugungi o‘zaro bog‘langan dunyoda madaniy farqlarni tushunish tobora muhim ahamiyat kasb etmoqda. Odamlar milliy chegaralardan tashqarida ham o‘qishadi, ishlashadi va muloqot qilishadi. Hurmat va qiziquvchanlik tushunmovchiliklarning oldini olishga hamda mustahkam munosabatlar yaratishga yordam beradi. Biz duch kelgan har bir an'anaga qo‘shilishimiz shart emas, ammo uning ma'nosini tushunishga harakat qilishimiz kerak. Bir madaniyatda ulg‘ayish bizga ildizlarimizni beradi, boshqalarni o‘rganish esa dunyoga kengroq nuqtayi nazardan qarashimizga yordam beradi."
    ],
    vocab: [
      ["background", "kelib chiqish, muhit"],
      ["culture", "madaniyat"],
      ["tradition", "an'ana"],
      ["belief", "e'tiqod, ishonch"],
      ["express opinions", "fikr bildirmoq"],
      ["multicultural environment", "ko‘p madaniyatli muhit"],
      ["open-minded", "ochiq fikrli"],
      ["unfamiliar", "notanish"],
      ["culture shock", "madaniy shok"],
      ["adapt", "moslashmoq"],
      ["identity", "shaxsiyat, o‘zlik"],
      ["perspective", "nuqtayi nazar"]
    ],
    mcq: [
      {
        question: "What is the main role of culture in children's lives?",
        options: [
          "It influences how they understand the world around them.",
          "It determines which jobs they can choose.",
          "It makes all children behave in the same way."
        ],
        answer: 0
      },
      {
        question: "What can children learn in a multicultural environment?",
        options: [
          "That their own traditions are always better.",
          "New languages and different ways of solving problems.",
          "That cultural differences should be avoided."
        ],
        answer: 1
      },
      {
        question: "What does culture shock refer to in the text?",
        options: [
          "Forgetting your first language.",
          "Refusing to meet people from other countries.",
          "Feeling uncomfortable when encountering unfamiliar customs."
        ],
        answer: 2
      },
      {
        question: "How can students adjust to a new culture?",
        options: [
          "By avoiding local people and traditions.",
          "By asking questions, making friends, and showing respect.",
          "By changing everything about their identity."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the final paragraph?",
        options: [
          "Understanding different cultures helps people build better relationships.",
          "People should agree with every tradition in the world.",
          "Modern technology will eventually remove cultural differences."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Culture includes traditions, language, food, and everyday {{answer}}.",
        "Children in multicultural environments may become more {{answer}}.",
        "Experiencing unfamiliar customs can sometimes cause {{answer}}.",
        "Learning about other cultures helps us see the world from a wider {{answer}}."
      ]
    }
  },

  {
    id: "b1-25",
    level: "B1",
    title: "Should School Start Later?",
    text: [
      "For many students, waking up early is one of the most difficult parts of going to school. Some teenagers have to leave home before the sun rises, and they often arrive in class feeling tired. This has started an interesting debate: should schools begin their lessons later in the morning? Some people believe that a later start would improve students' health and academic performance, while others worry about the practical problems it might create.",
      "One important reason for changing school hours is teenagers' natural sleep patterns. During adolescence, many young people begin to feel sleepy later at night and find it harder to wake up early. As a result, they may not get enough sleep on school nights. A lack of sleep can affect concentration, memory, and mood. If lessons started later, students might have more time to rest and feel more prepared to learn.",
      "Supporters of later school hours also argue that well-rested students may perform better in class. They could pay more attention to teachers, participate in discussions, and complete tasks more effectively. In addition, getting enough sleep may improve emotional well-being. Students who are constantly tired can become stressed or impatient, which may affect their relationships with classmates and family members.",
      "However, changing the school timetable is not always simple. Some parents start work early and may not be able to look after their children in the morning. School buses, after-school activities, and sports programmes would also need to change. If lessons finished later, students might have less free time for homework, hobbies, or family responsibilities. These difficulties should be considered before making a decision.",
      "Perhaps the best solution is not the same for every school. Each community has different needs, and school leaders should consider students, parents, and teachers before changing the timetable. Schools could also teach teenagers about healthy sleep habits, such as following a regular bedtime and avoiding screens before sleeping. Starting later may help many students, but a successful change requires careful planning and cooperation."
    ],
    translation: [
      "Ko‘plab o‘quvchilar uchun erta uyg‘onish maktabga borishning eng qiyin qismlaridan biridir. Ayrim o‘smirlar quyosh chiqishidan oldin uydan chiqishlariga to‘g‘ri keladi va ko‘pincha darsga charchagan holda yetib kelishadi. Bu qiziqarli bir bahsni yuzaga keltirdi: maktablar ertalabki darslarni kechroq boshlashlari kerakmi? Ayrimlar kechroq boshlanish o‘quvchilarning sog‘lig‘i va o‘qishdagi natijalarini yaxshilashiga ishonishadi, boshqalar esa bu keltirib chiqarishi mumkin bo‘lgan amaliy muammolardan xavotirda.",
      "Maktab vaqtini o‘zgartirishning muhim sabablaridan biri o‘smirlarning tabiiy uyqu tartibidir. O‘smirlik davrida ko‘plab yoshlar kechroq uyqusi kelishini his qila boshlaydilar va erta uyg‘onishga qiynaladilar. Natijada ular maktab kunlari yetarlicha uxlamasliklari mumkin. Uyqu yetishmasligi diqqatni jamlash, xotira va kayfiyatga ta'sir qilishi mumkin. Agar darslar kechroq boshlansa, o‘quvchilar ko‘proq dam olish va o‘qishga tayyorroq bo‘lish imkoniga ega bo‘lishlari mumkin.",
      "Maktabning kechroq boshlanishini qo‘llab-quvvatlovchilar yaxshi dam olgan o‘quvchilar darslarda yaxshiroq natija ko‘rsatishlari mumkinligini ham ta'kidlashadi. Ular o‘qituvchilarga ko‘proq e'tibor berishlari, muhokamalarda qatnashishlari va topshiriqlarni samaraliroq bajarishlari mumkin. Bundan tashqari, yetarlicha uxlash hissiy farovonlikni yaxshilashi mumkin. Doimiy charchoqni his qiladigan o‘quvchilar stressga tushishlari yoki sabrsiz bo‘lib qolishlari mumkin, bu esa ularning sinfdoshlari va oila a'zolari bilan munosabatlariga ta'sir qilishi mumkin.",
      "Biroq maktab jadvalini o‘zgartirish har doim ham oddiy emas. Ayrim ota-onalar ishga erta ketishadi va ertalab farzandlariga qarash imkoniga ega bo‘lmasliklari mumkin. Maktab avtobuslari, darsdan keyingi mashg‘ulotlar va sport dasturlarini ham o‘zgartirishga to‘g‘ri keladi. Agar darslar kechroq tugasa, o‘quvchilarda uy vazifalari, sevimli mashg‘ulotlari yoki oilaviy majburiyatlari uchun bo‘sh vaqt kamroq qolishi mumkin. Qaror qabul qilishdan oldin bu qiyinchiliklarni hisobga olish kerak.",
      "Ehtimol, eng yaxshi yechim barcha maktablar uchun bir xil emasdir. Har bir jamoaning ehtiyojlari turlicha va maktab rahbarlari jadvalni o‘zgartirishdan oldin o‘quvchilar, ota-onalar hamda o‘qituvchilarning fikrlarini hisobga olishlari kerak. Maktablar o‘smirlarga muntazam uyqu vaqtiga rioya qilish va uxlashdan oldin ekranlardan foydalanmaslik kabi sog‘lom uyqu odatlarini ham o‘rgatishlari mumkin. Kechroq boshlash ko‘plab o‘quvchilarga yordam berishi mumkin, ammo muvaffaqiyatli o‘zgarish puxta rejalashtirish va hamkorlikni talab qiladi."
    ],
    vocab: [
      ["debate", "bahs, munozara"],
      ["academic performance", "o‘qishdagi natijalar"],
      ["sleep patterns", "uyqu tartibi"],
      ["adolescence", "o‘smirlik davri"],
      ["concentration", "diqqatni jamlash"],
      ["well-rested", "yaxshi dam olgan"],
      ["participate", "ishtirok etmoq"],
      ["emotional well-being", "hissiy farovonlik"],
      ["timetable", "jadval, dars jadvali"],
      ["responsibilities", "majburiyatlar"],
      ["regular bedtime", "muntazam uyqu vaqti"],
      ["careful planning", "puxta rejalashtirish"]
    ],
    mcq: [
      {
        question: "What is the main debate discussed in the reading?",
        options: [
          "Whether students should have fewer school subjects.",
          "Whether schools should start lessons later in the morning.",
          "Whether teenagers should study at home."
        ],
        answer: 1
      },
      {
        question: "Why can teenagers find it difficult to wake up early?",
        options: [
          "Their natural sleep patterns may make them feel sleepy later at night.",
          "They always have too much homework.",
          "They do not enjoy learning new subjects."
        ],
        answer: 0
      },
      {
        question: "How might later school hours help students?",
        options: [
          "They would never feel stressed again.",
          "They could avoid doing homework.",
          "They might concentrate better and participate more in class."
        ],
        answer: 2
      },
      {
        question: "What is one possible problem with starting school later?",
        options: [
          "Students would have no teachers.",
          "Parents and school transport schedules might need to change.",
          "Teenagers would stop participating in sports."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest in the final paragraph?",
        options: [
          "Every school should follow exactly the same timetable.",
          "Schools should ignore parents' opinions.",
          "Changes should consider local needs and involve cooperation."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "A lack of sleep can affect concentration, memory, and {{answer}}.",
        "Well-rested students may participate more in classroom {{answer}}.",
        "Changing school hours may affect school buses and after-school {{answer}}.",
        "A successful change requires careful planning and {{answer}}."
      ]
    }
  },

  {
    id: "b1-26",
    level: "B1",
    title: "The Story of a Successful Community",
    text: [
      "A few years ago, a small town called Greenfield faced several problems. Its public park was full of rubbish, young people had few activities to enjoy, and many residents rarely spoke to one another. Although people cared about their town, they often believed that improving it was someone else's responsibility. Everything began to change when a young teacher named Daniel decided to bring people together and discuss what they could do.",
      "At first, only eight people attended the first meeting. They shared their ideas and identified the problems that needed attention. Some wanted to clean the park, while others suggested opening a small community library. Instead of trying to solve everything at once, they decided to start with one simple project. Every Saturday, volunteers collected rubbish, planted flowers, and repaired old benches. Their first achievement was small, but it encouraged more residents to get involved.",
      "As the project became more successful, other people started offering their support. Local shop owners provided tools and materials, while experienced workers helped with repairs. A group of university students organised free activities for children. The volunteers also created a social media page to share updates and attract new members. Gradually, the park became a place where families could relax and neighbours could meet.",
      "However, the journey was not always easy. Some residents disagreed about how money should be spent, and others lost motivation when results were slow. Daniel understood that a successful community needed more than good ideas. People had to communicate openly, listen to different opinions, and share responsibilities. They organised regular meetings and made decisions together. This helped build trust and made everyone feel that their contribution mattered.",
      "Three years later, Greenfield had changed significantly. The park was clean, the library was open, and young people had more opportunities to learn and participate in community activities. More importantly, residents had developed a stronger sense of belonging. Their experience showed that real progress does not always require large amounts of money or powerful leaders. When people share a goal, support one another, and take responsibility, even a small group can make a lasting difference."
    ],
    translation: [
      "Bir necha yil oldin Greenfield nomli kichik shaharcha bir nechta muammolarga duch kelgan edi. Uning jamoat bog‘i chiqindilarga to‘la, yoshlarning shug‘ullanishi uchun mashg‘ulotlar kam, ko‘plab aholi esa bir-biri bilan deyarli suhbatlashmas edi. Odamlar o‘z shaharchalariga befarq bo‘lmasalar-da, uni yaxshilash boshqa birovning mas'uliyati deb o‘ylashardi. Daniel ismli yosh o‘qituvchi odamlarni birlashtirib, nimalar qilish mumkinligini muhokama qilishga qaror qilganida hammasi o‘zgara boshladi.",
      "Dastlabki uchrashuvda bor-yo‘g‘i sakkiz kishi qatnashdi. Ular o‘z g‘oyalarini o‘rtoqlashib, e'tibor qaratish kerak bo‘lgan muammolarni aniqlashdi. Ayrimlar bog‘ni tozalashni xohlashdi, boshqalar esa kichik jamoat kutubxonasini ochishni taklif qilishdi. Hamma narsani birdaniga hal qilishga urinmasdan, ular bitta oddiy loyihadan boshlashga qaror qilishdi. Har shanba ko‘ngillilar chiqindilarni yig‘ishdi, gullar ekishdi va eski o‘rindiqlarni ta'mirlashdi. Ularning dastlabki yutug‘i kichik edi, ammo bu ko‘proq aholini ham ishtirok etishga undadi.",
      "Loyiha muvaffaqiyatli bo‘lib borgani sari boshqa odamlar ham yordam taklif qila boshlashdi. Mahalliy do‘kon egalari asbob-uskunalar va materiallar bilan ta'minlashdi, tajribali ishchilar esa ta'mirlash ishlarida yordam berishdi. Universitet talabalari guruhi bolalar uchun bepul mashg‘ulotlar tashkil qildi. Ko‘ngillilar yangiliklarni ulashish va yangi a'zolarni jalb qilish uchun ijtimoiy tarmoq sahifasini ham yaratishdi. Asta-sekin bog‘ oilalar dam olishi va qo‘shnilar uchrashishi mumkin bo‘lgan joyga aylandi.",
      "Biroq bu yo‘l har doim ham oson kechmadi. Ayrim aholi pul qanday sarflanishi kerakligi borasida kelisha olmadi, boshqalar esa natijalar sekin bo‘lganida ishtiyoqini yo‘qotdi. Daniel muvaffaqiyatli jamoa uchun yaxshi g‘oyalarning o‘zi yetarli emasligini tushundi. Odamlar ochiq muloqot qilishlari, turli fikrlarni tinglashlari va mas'uliyatni bo‘lishishlari kerak edi. Ular muntazam uchrashuvlar tashkil qilib, qarorlarni birgalikda qabul qilishdi. Bu ishonchni mustahkamlashga va har bir inson o‘z hissasi muhim ekanini his qilishiga yordam berdi.",
      "Uch yil o‘tgach, Greenfield sezilarli darajada o‘zgargan edi. Bog‘ toza, kutubxona ochiq, yoshlar esa o‘rganish va jamoat faoliyatlarida qatnashish uchun ko‘proq imkoniyatlarga ega bo‘lishdi. Eng muhimi, aholida jamoaga mansublik hissi kuchaydi. Ularning tajribasi haqiqiy taraqqiyot har doim ham katta mablag‘ yoki kuchli yetakchilarni talab qilmasligini ko‘rsatdi. Odamlar umumiy maqsadga ega bo‘lib, bir-birini qo‘llab-quvvatlab va mas'uliyatni o‘z zimmasiga olib harakat qilsa, hatto kichik guruh ham uzoq davom etadigan o‘zgarishlarni amalga oshirishi mumkin."
    ],
    vocab: [
      ["resident", "mahalliy aholi vakili"],
      ["responsibility", "mas'uliyat"],
      ["bring people together", "odamlarni birlashtirmoq"],
      ["identify", "aniqlamoq"],
      ["volunteer", "ko‘ngilli"],
      ["get involved", "ishtirok etmoq, jalb bo‘lmoq"],
      ["provide", "ta'minlamoq, taqdim etmoq"],
      ["gradually", "asta-sekin"],
      ["lose motivation", "ishtiyoqni yo‘qotmoq"],
      ["build trust", "ishonchni shakllantirmoq"],
      ["sense of belonging", "jamoaga mansublik hissi"],
      ["lasting difference", "uzoq davom etadigan ijobiy o‘zgarish"]
    ],
    mcq: [
      {
        question: "What was one of Greenfield's problems at the beginning?",
        options: [
          "There were no shops in the town.",
          "The public park was full of rubbish.",
          "All young people had moved away."
        ],
        answer: 1
      },
      {
        question: "Why did the volunteers start with one simple project?",
        options: [
          "They wanted to solve every problem immediately.",
          "They did not want other residents to help.",
          "They chose to focus on one achievable task first."
        ],
        answer: 2
      },
      {
        question: "How did local businesses support the project?",
        options: [
          "They provided tools and materials.",
          "They paid every volunteer a salary.",
          "They built a new university."
        ],
        answer: 0
      },
      {
        question: "What helped the community overcome disagreements?",
        options: [
          "Allowing Daniel to make every decision alone.",
          "Avoiding discussions about difficult problems.",
          "Communicating openly and sharing responsibilities."
        ],
        answer: 2
      },
      {
        question: "What is the main lesson of the story?",
        options: [
          "Only wealthy communities can create change.",
          "People working together can create meaningful progress.",
          "Successful projects never face difficulties."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Daniel decided to {{answer}} and discuss how to improve the town.",
        "Every Saturday, volunteers collected rubbish and planted {{answer}}.",
        "Open communication and shared responsibilities helped the residents {{answer}}.",
        "The community developed a stronger sense of {{answer}}."
      ]
    }
  },

  {
    id: "b1-27",
    level: "B1",
    title: "Why Languages Bring People Together",
    text: [
      "Imagine travelling to a country where you do not understand the local language. You may find it difficult to order food, ask for directions, or have a simple conversation. Even a small misunderstanding can make you feel uncomfortable. Now imagine meeting someone who speaks your language. Suddenly, communication becomes easier, and you may feel more confident. This example shows how language can connect people who come from different parts of the world.",
      "Learning another language allows us to communicate with people from different cultures and backgrounds. We can make international friends, exchange ideas, and learn about different ways of life. Language also helps us understand traditions, humour, and values that may be unfamiliar to us. Instead of depending only on information from books or the internet, we can hear people's experiences directly and develop a deeper understanding of their cultures.",
      "Languages can also create opportunities in education and professional life. Students who know another language may be able to study abroad, attend international programmes, or access educational materials that are not available in their first language. In the workplace, language skills can help employees communicate with international clients and work with colleagues from other countries. These abilities can make people more confident and improve their future career opportunities.",
      "However, communication is not always perfect, even when people speak the same language. Different accents, expressions, and cultural habits can sometimes cause confusion. Language learners may also feel embarrassed when they make mistakes. The important thing is not to speak perfectly but to keep practising and remain patient. Most people appreciate the effort to communicate, even if a speaker uses simple words or makes grammatical errors.",
      "In a world where people are increasingly connected, learning languages has become more valuable than ever. It helps us build relationships, understand different perspectives, and cooperate across borders. We do not need to speak ten languages to make a difference. Even learning one additional language can open new doors and help us meet people we might never have known otherwise. Every new language gives us another way to connect with the world."
    ],
    translation: [
      "Mahalliy tilni tushunmaydigan mamlakatga sayohat qilayotganingizni tasavvur qiling. Ovqat buyurtma qilish, yo‘l so‘rash yoki oddiy suhbat qurish siz uchun qiyin bo‘lishi mumkin. Hatto kichik tushunmovchilik ham o‘zingizni noqulay his qilishingizga sabab bo‘ladi. Endi sizning tilingizda gaplashadigan inson bilan uchrashganingizni tasavvur qiling. Birdaniga muloqot osonlashadi va o‘zingizni ishonchliroq his qilishingiz mumkin. Bu misol til dunyoning turli qismlaridan kelgan insonlarni qanday bog‘lashini ko‘rsatadi.",
      "Boshqa tilni o‘rganish bizga turli madaniyat va kelib chiqishga ega insonlar bilan muloqot qilish imkonini beradi. Biz xalqaro do‘stlar orttirishimiz, fikr almashishimiz va turli hayot tarzlari haqida bilib olishimiz mumkin. Til bizga o‘zimiz uchun notanish bo‘lishi mumkin bo‘lgan an'analar, hazil-mutoyiba va qadriyatlarni tushunishga ham yordam beradi. Faqat kitoblar yoki internetdagi ma'lumotlarga tayanish o‘rniga, insonlarning tajribalarini bevosita eshitishimiz va ularning madaniyatini chuqurroq tushunishimiz mumkin.",
      "Tillar ta'lim va kasbiy hayotda ham yangi imkoniyatlar yaratishi mumkin. Boshqa tilni biladigan talabalar chet elda o‘qishlari, xalqaro dasturlarda qatnashishlari yoki ona tilida mavjud bo‘lmagan o‘quv materiallaridan foydalanishlari mumkin. Ish joyida til ko‘nikmalari xodimlarga xalqaro mijozlar bilan muloqot qilish va boshqa mamlakatlardan kelgan hamkasblari bilan ishlashda yordam beradi. Bu qobiliyatlar insonlarning o‘ziga bo‘lgan ishonchini oshirishi va kelajakdagi kasbiy imkoniyatlarini yaxshilashi mumkin.",
      "Biroq insonlar bir xil tilda gaplashganlarida ham muloqot har doim mukammal bo‘lavermaydi. Turli aksentlar, iboralar va madaniy odatlar ba'zan chalkashliklarga sabab bo‘lishi mumkin. Til o‘rganuvchilar xato qilganlarida o‘zlarini noqulay his qilishlari ham mumkin. Muhimi, mukammal gapirish emas, balki mashq qilishda davom etish va sabrli bo‘lishdir. Ko‘pchilik, hatto suhbatdosh sodda so‘zlardan foydalansa yoki grammatik xatolarga yo‘l qo‘ysa ham, uning muloqot qilishga qilgan harakatini qadrlaydi.",
      "Insonlar tobora ko‘proq bog‘lanib borayotgan dunyoda tillarni o‘rganish har qachongidan ham qadrliroq bo‘lib bormoqda. Bu bizga munosabatlar o‘rnatish, turli nuqtayi nazarlarni tushunish va chegaralar osha hamkorlik qilishda yordam beradi. O‘zgarish qilish uchun o‘nta tilni bilishimiz shart emas. Hatto bitta qo‘shimcha tilni o‘rganish ham yangi eshiklarni ochishi va bizni aks holda hech qachon tanishmasligimiz mumkin bo‘lgan insonlar bilan uchrashtirishi mumkin. Har bir yangi til dunyo bilan bog‘lanishning yana bir yo‘lini beradi."
    ],
    vocab: [
      ["communicate", "muloqot qilmoq"],
      ["misunderstanding", "tushunmovchilik"],
      ["confident", "o‘ziga ishongan"],
      ["background", "kelib chiqish, muhit"],
      ["exchange ideas", "fikr almashmoq"],
      ["directly", "bevosita"],
      ["professional life", "kasbiy hayot"],
      ["educational materials", "o‘quv materiallari"],
      ["opportunity", "imkoniyat"],
      ["cause confusion", "chalkashlik keltirib chiqarmoq"],
      ["remain patient", "sabrli bo‘lib qolmoq"],
      ["connect with", "bilan aloqa o‘rnatmoq"]
    ],
    mcq: [
      {
        question: "What does the opening example show?",
        options: [
          "Travelling is always difficult.",
          "Speaking a shared language can make communication easier.",
          "Everyone should learn the same language."
        ],
        answer: 1
      },
      {
        question: "How can learning another language help us understand cultures?",
        options: [
          "It allows us to hear people's experiences directly.",
          "It removes all cultural differences.",
          "It means we no longer need books."
        ],
        answer: 0
      },
      {
        question: "Which is a professional benefit of language skills?",
        options: [
          "They guarantee a high salary.",
          "They remove the need for teamwork.",
          "They help people communicate with international clients."
        ],
        answer: 2
      },
      {
        question: "What should language learners do when they make mistakes?",
        options: [
          "Stop speaking until they become perfect.",
          "Continue practising and remain patient.",
          "Avoid conversations with native speakers."
        ],
        answer: 1
      },
      {
        question: "What is the main message of the reading?",
        options: [
          "Learning languages helps people connect and discover opportunities.",
          "Only international travellers need other languages.",
          "People must learn many languages to succeed."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "A small {{answer}} can make a conversation uncomfortable.",
        "Learning languages helps people exchange {{answer}}.",
        "Language skills can create opportunities in education and {{answer}}.",
        "Successful language learning requires practice and {{answer}}."
      ]
    }
  },

  {
    id: "b1-28",
    level: "B1",
    title: "How Cities Can Become More Friendly",
    text: [
      "Cities offer many opportunities. People move to them for education, work, healthcare, and entertainment. However, living in a large city can also be stressful. Heavy traffic, crowded streets, air pollution, and a lack of green spaces can make everyday life difficult. As cities continue to grow, planners face an important challenge: how can they make urban areas more comfortable and welcoming for everyone?",
      "One way to improve city life is to create better public spaces. Parks, gardens, playgrounds, and walking areas give people places to relax and spend time outdoors. They can also bring neighbours together and encourage children to play safely. Even a small green area between apartment buildings can make a neighbourhood more attractive. Trees and plants may also improve air quality and provide shade during hot weather.",
      "Transportation is another important part of a friendly city. When public transport is reliable and affordable, fewer people need to use private cars. This can help reduce traffic and air pollution. Cities can also build safe bicycle lanes and wider pavements so that people have more ways to travel. Good transport systems should be accessible to older people, parents with small children, and people with disabilities.",
      "A friendly city should also make daily services easy to reach. Schools, hospitals, shops, and libraries should be located where residents can access them without spending too much time travelling. Technology can help as well. For example, mobile applications can provide information about bus schedules, traffic conditions, and public services. However, digital solutions should not replace traditional services completely because not everyone has access to modern devices or the internet.",
      "Most importantly, city development should include the people who live there. Local residents often understand their neighbourhood's problems better than anyone else. They can suggest improvements, report unsafe areas, and take part in community projects. City leaders should listen to these ideas before making important decisions. A truly friendly city is not simply a place with modern buildings. It is a place where people feel safe, respected, and connected to their community."
    ],
    translation: [
      "Shaharlar ko‘plab imkoniyatlarni taklif qiladi. Odamlar ta'lim, ish, tibbiy xizmat va ko‘ngilochar mashg‘ulotlar uchun shaharlarga ko‘chib kelishadi. Biroq katta shaharda yashash stressli ham bo‘lishi mumkin. Kuchli transport harakati, gavjum ko‘chalar, havoning ifloslanishi va yashil hududlarning yetishmasligi kundalik hayotni qiyinlashtirishi mumkin. Shaharlar kengayishda davom etar ekan, shaharsozlik mutaxassislari muhim bir muammoga duch kelishadi: shahar hududlarini qanday qilib hamma uchun qulayroq va yoqimliroq qilish mumkin?",
      "Shahar hayotini yaxshilash yo‘llaridan biri — yaxshiroq jamoat joylarini yaratish. Bog‘lar, xiyobonlar, bolalar maydonchalari va piyodalar uchun hududlar odamlarga dam olish va ochiq havoda vaqt o‘tkazish imkonini beradi. Ular qo‘shnilarni birlashtirishi va bolalarni xavfsiz o‘ynashga undashi ham mumkin. Hatto turar joy binolari orasidagi kichik yashil hudud ham mahallani yanada jozibador qilishi mumkin. Daraxtlar va o‘simliklar havo sifatini yaxshilashi hamda issiq havoda soya berishi mumkin.",
      "Transport ham qulay shaharning muhim qismidir. Jamoat transporti ishonchli va hamyonbop bo‘lsa, kamroq odam shaxsiy avtomobillardan foydalanishga ehtiyoj sezadi. Bu tirbandlik va havoning ifloslanishini kamaytirishga yordam beradi. Shaharlar odamlarning harakatlanish imkoniyatlarini ko‘paytirish uchun xavfsiz velosiped yo‘laklari va kengroq piyodalar yo‘laklarini ham qurishlari mumkin. Yaxshi transport tizimlari keksalar, kichik farzandli ota-onalar va nogironligi bo‘lgan insonlar uchun ham qulay bo‘lishi kerak.",
      "Qulay shahar kundalik xizmatlarga yetib borishni ham osonlashtirishi kerak. Maktablar, shifoxonalar, do‘konlar va kutubxonalar aholi ortiqcha vaqt sarflamasdan ulardan foydalana oladigan joylarda joylashishi lozim. Texnologiya ham yordam berishi mumkin. Masalan, mobil ilovalar avtobus jadvallari, transport holati va davlat xizmatlari haqida ma'lumot berishi mumkin. Biroq raqamli yechimlar an'anaviy xizmatlarni butunlay almashtirmasligi kerak, chunki hammaning ham zamonaviy qurilmalar yoki internetdan foydalanish imkoniyati yo‘q.",
      "Eng muhimi, shaharlarni rivojlantirish jarayonida u yerda yashaydigan insonlar ham ishtirok etishlari kerak. Mahalliy aholi ko‘pincha o‘z mahallasidagi muammolarni boshqalardan yaxshiroq tushunadi. Ular yaxshilanish bo‘yicha takliflar berishlari, xavfli hududlar haqida xabar qilishlari va jamoaviy loyihalarda qatnashishlari mumkin. Shahar rahbarlari muhim qarorlar qabul qilishdan oldin bu fikrlarni tinglashlari kerak. Haqiqatan ham qulay shahar shunchaki zamonaviy binolardan iborat joy emas. Bu odamlar o‘zlarini xavfsiz, hurmat qilingan va jamiyat bilan bog‘langan holda his qiladigan joydir."
    ],
    vocab: [
      ["opportunity", "imkoniyat"],
      ["crowded", "gavjum"],
      ["green spaces", "yashil hududlar"],
      ["public spaces", "jamoat joylari"],
      ["neighbourhood", "mahalla, yashash hududi"],
      ["air quality", "havo sifati"],
      ["reliable", "ishonchli"],
      ["affordable", "hamyonbop"],
      ["accessible", "foydalanish uchun qulay, hammabop"],
      ["daily services", "kundalik xizmatlar"],
      ["take part in", "ishtirok etmoq"],
      ["community", "jamoa, mahalliy hamjamiyat"]
    ],
    mcq: [
      {
        question: "What is one challenge of living in a large city?",
        options: [
          "There are no educational opportunities.",
          "Traffic and air pollution can make life difficult.",
          "People cannot use public transport."
        ],
        answer: 1
      },
      {
        question: "How can green spaces improve city life?",
        options: [
          "They provide places to relax and bring neighbours together.",
          "They completely remove traffic.",
          "They make public transport unnecessary."
        ],
        answer: 0
      },
      {
        question: "Why is reliable and affordable public transport important?",
        options: [
          "It encourages everyone to buy private cars.",
          "It makes cities more crowded.",
          "It can reduce the need for private cars and lower pollution."
        ],
        answer: 2
      },
      {
        question: "Why should digital services not replace traditional services completely?",
        options: [
          "Mobile applications are never useful.",
          "Not everyone has modern devices or internet access.",
          "Traditional services are always faster."
        ],
        answer: 1
      },
      {
        question: "What does the writer believe makes a city truly friendly?",
        options: [
          "Modern buildings and expensive shopping centres.",
          "A large population and busy streets.",
          "A place where people feel safe, respected, and connected."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Heavy traffic and air pollution can make urban life {{answer}}.",
        "Trees and plants can improve {{answer}}.",
        "Reliable and {{answer}} public transport can reduce the need for private cars.",
        "Local residents should {{answer}} in community projects."
      ]
    }
  },

  {
    id: "b1-29",
    level: "B1",
    title: "Choosing the Right Career",
    text: [
      "Choosing a career is one of the most important decisions people make in life. For many young people, it can also be confusing. They may hear different opinions from parents, teachers, and friends about which jobs are successful or respected. Some are encouraged to choose a profession that offers a high salary, while others are told to follow their personal interests. Finding the right balance between these ideas takes time and careful thought.",
      "A useful first step is to understand your own strengths and interests. For example, someone who enjoys solving problems may be interested in engineering or technology. A person who likes helping others might consider teaching, healthcare, or social work. However, enjoying an activity does not always mean that you will enjoy doing it as a full-time job. It is important to learn what a profession actually involves before making a final decision.",
      "Another factor to consider is the future of the job market. Technology is changing many industries, and some traditional jobs are becoming less common. At the same time, new careers are appearing in areas such as artificial intelligence, renewable energy, and digital services. This does not mean that everyone must work in technology. It simply means that young people should be willing to learn new skills and adapt to changes throughout their working lives.",
      "Practical experience can also make career decisions easier. Students can speak to professionals, attend career events, or take part in short internships. These experiences help them understand the daily responsibilities of different jobs. They may discover that a career they once admired is not suitable for them, or they may find an unexpected interest in a new field. Learning from real experiences can be more useful than making decisions based only on assumptions.",
      "Finally, choosing a career does not mean choosing one path for the rest of your life. People can change professions, continue their education, or develop new interests as they grow older. A meaningful career is not only about money or social status. It should also give people a sense of purpose and allow them to use their abilities. The best decision is one that considers personal values, realistic opportunities, and a willingness to keep learning."
    ],
    translation: [
      "Kasb tanlash inson hayotidagi eng muhim qarorlardan biridir. Ko‘plab yoshlar uchun bu jarayon chalkash ham bo‘lishi mumkin. Ular ota-onalari, o‘qituvchilari va do‘stlaridan qaysi kasblar muvaffaqiyatli yoki hurmatga sazovor ekanligi haqida turli fikrlarni eshitishlari mumkin. Ayrimlarga yuqori maosh taklif qiladigan kasbni tanlash tavsiya etiladi, boshqalarga esa shaxsiy qiziqishlariga ergashish aytiladi. Bu fikrlar o‘rtasida to‘g‘ri muvozanatni topish vaqt va puxta o‘ylashni talab qiladi.",
      "Foydali birinchi qadam — o‘z kuchli tomonlaringiz va qiziqishlaringizni tushunishdir. Masalan, muammolarni hal qilishni yoqtiradigan inson muhandislik yoki texnologiyaga qiziqishi mumkin. Boshqalarga yordam berishni yoqtiradigan kishi esa o‘qituvchilik, tibbiyot yoki ijtimoiy xizmat sohalarini ko‘rib chiqishi mumkin. Biroq biror mashg‘ulotni yoqtirish uni to‘liq ish kuni davomida bajarishni ham yoqtirishingizni anglatmaydi. Yakuniy qaror qabul qilishdan oldin kasb aslida nimalarni o‘z ichiga olishini bilish muhim.",
      "Yana bir e'tibor berish kerak bo‘lgan omil — mehnat bozorining kelajagi. Texnologiya ko‘plab sohalarni o‘zgartirmoqda va ayrim an'anaviy kasblar tobora kamayib bormoqda. Shu bilan birga, sun'iy intellekt, qayta tiklanuvchi energiya va raqamli xizmatlar kabi sohalarda yangi kasblar paydo bo‘lmoqda. Bu hamma texnologiya sohasida ishlashi kerak degani emas. Bu shunchaki yoshlar yangi ko‘nikmalarni o‘rganishga va mehnat faoliyati davomida o‘zgarishlarga moslashishga tayyor bo‘lishlari kerakligini anglatadi.",
      "Amaliy tajriba ham kasb tanlashni osonlashtirishi mumkin. O‘quvchilar mutaxassislar bilan suhbatlashishlari, kasbga oid tadbirlarda qatnashishlari yoki qisqa muddatli amaliyotlarda ishtirok etishlari mumkin. Bu tajribalar ularga turli kasblarning kundalik vazifalarini tushunishga yordam beradi. Ular ilgari havas qilgan kasb o‘zlariga mos emasligini aniqlashlari yoki yangi sohaga kutilmagan qiziqish topishlari mumkin. Haqiqiy tajribadan o‘rganish faqat taxminlarga asoslangan qarorlardan ko‘ra foydaliroq bo‘lishi mumkin.",
      "Nihoyat, kasb tanlash butun umr davomida faqat bitta yo‘ldan borishni anglatmaydi. Insonlar kasbini o‘zgartirishi, ta'limini davom ettirishi yoki ulg‘aygan sari yangi qiziqishlarni rivojlantirishi mumkin. Mazmunli kasbiy hayot faqat pul yoki ijtimoiy mavqe bilan bog‘liq emas. U insonga maqsad hissini berishi va o‘z qobiliyatlaridan foydalanish imkonini yaratishi ham kerak. Eng yaxshi qaror shaxsiy qadriyatlar, real imkoniyatlar va doimiy o‘rganishga tayyorlikni hisobga oladi."
    ],
    vocab: [
      ["career", "kasbiy yo‘l, karyera"],
      ["confusing", "chalkash, tushunish qiyin"],
      ["salary", "maosh"],
      ["personal interests", "shaxsiy qiziqishlar"],
      ["strengths", "kuchli tomonlar"],
      ["involve", "o‘z ichiga olmoq"],
      ["job market", "mehnat bozori"],
      ["adapt to", "moslashmoq"],
      ["practical experience", "amaliy tajriba"],
      ["internship", "amaliyot"],
      ["sense of purpose", "maqsad hissi"],
      ["personal values", "shaxsiy qadriyatlar"]
    ],
    mcq: [
      {
        question: "Why can choosing a career be confusing for young people?",
        options: [
          "They receive different opinions about which career to choose.",
          "There are no jobs available for young people.",
          "All professions require the same skills."
        ],
        answer: 0
      },
      {
        question: "What should people do before choosing a profession?",
        options: [
          "Choose the job with the highest salary.",
          "Understand their interests and learn what the profession involves.",
          "Follow their friends' career choices."
        ],
        answer: 1
      },
      {
        question: "What does the text say about technology and future careers?",
        options: [
          "Technology will remove every traditional profession.",
          "Everyone must work in artificial intelligence.",
          "Technology creates new careers and makes adaptability important."
        ],
        answer: 2
      },
      {
        question: "How can practical experience help students?",
        options: [
          "It guarantees a successful career.",
          "It helps them understand the real responsibilities of different jobs.",
          "It removes the need for further education."
        ],
        answer: 1
      },
      {
        question: "What is the writer's view of choosing a career?",
        options: [
          "People should consider their values and remain open to learning and change.",
          "People should never change their profession.",
          "Money is the only important factor."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Some people choose a profession because it offers a high {{answer}}.",
        "Understanding personal {{answer}} and interests is a useful first step.",
        "Students can gain practical experience through short {{answer}}.",
        "A meaningful career can give people a sense of {{answer}}."
      ]
    }
  },

  {
    id: "b1-30",
    level: "B1",
    title: "How Small Businesses Begin",
    text: [
      "Many successful businesses begin with a simple idea. Someone notices a problem in their community and thinks of a way to solve it. For example, a young woman may realise that people in her neighbourhood need healthier food, or a student may notice that local children need affordable language lessons. These ideas may seem small, but they can become the starting point of a business. The first step is usually to understand what people actually need.",
      "Before starting a business, it is important to do some research. Business owners need to identify their potential customers and understand what other companies already offer. They should also think about how much their product or service will cost and whether people are willing to pay for it. A good idea alone is not enough. A business needs a clear plan that explains its goals, expenses, and possible challenges.",
      "Many new businesses begin with limited money. Instead of renting a large office or hiring many employees, people often start from home or work with a small team. They may use social media to introduce their products, communicate with customers, and receive feedback. Some business owners also save money by doing different tasks themselves. Starting small can reduce financial risks and allow people to improve their services gradually.",
      "However, running a business is not always easy. Owners may face unexpected expenses, strong competition, or a lack of customers. Sometimes a product does not sell as well as they expected. Successful business owners try to learn from these problems instead of giving up immediately. They listen to customer feedback, make changes, and look for better ways to work. Patience and the ability to solve problems are important during this process.",
      "As a business becomes more stable, its owners may decide to expand. They could introduce new products, reach customers in other areas, or employ additional workers. However, growth should happen carefully. Expanding too quickly can create financial problems and make it harder to maintain quality. In the end, a successful small business is not simply about making money. It is about providing real value, building trust, and meeting people's needs over time."
    ],
    translation: [
      "Ko‘plab muvaffaqiyatli bizneslar oddiy bir g‘oyadan boshlanadi. Kimdir o‘z jamoasidagi muammoni sezadi va uni hal qilish yo‘lini o‘ylab topadi. Masalan, bir yosh ayol o‘z mahallasidagi odamlarga sog‘lomroq oziq-ovqat kerakligini anglashi yoki bir talaba mahalliy bolalarga hamyonbop til darslari zarurligini payqashi mumkin. Bu g‘oyalar kichik ko‘rinishi mumkin, ammo ular biznesning boshlanishiga aylanishi mumkin. Birinchi qadam odatda odamlarga aslida nima kerakligini tushunishdan iborat.",
      "Biznes boshlashdan oldin biroz tadqiqot olib borish muhim. Biznes egalari o‘zlarining potensial mijozlarini aniqlashlari va boshqa kompaniyalar allaqachon nimalarni taklif qilayotganini tushunishlari kerak. Shuningdek, mahsulot yoki xizmat qancha turishini va odamlar buning uchun pul to‘lashga tayyormi-yo‘qmi, o‘ylab ko‘rishlari lozim. Yaxshi g‘oyaning o‘zi yetarli emas. Biznesga uning maqsadlari, xarajatlari va yuzaga kelishi mumkin bo‘lgan qiyinchiliklarini tushuntiradigan aniq reja kerak.",
      "Ko‘plab yangi bizneslar cheklangan mablag‘ bilan boshlanadi. Katta ofis ijaraga olish yoki ko‘plab xodimlarni yollash o‘rniga, odamlar ko‘pincha uyidan turib ish boshlashadi yoki kichik jamoa bilan ishlashadi. Ular mahsulotlarini tanishtirish, mijozlar bilan muloqot qilish va fikr-mulohazalar olish uchun ijtimoiy tarmoqlardan foydalanishlari mumkin. Ayrim biznes egalari turli vazifalarni o‘zlari bajarib, pulni tejashadi. Kichik boshlash moliyaviy xavflarni kamaytirishi va odamlarga xizmatlarini asta-sekin yaxshilash imkonini berishi mumkin.",
      "Biroq biznes yuritish har doim ham oson emas. Egalari kutilmagan xarajatlar, kuchli raqobat yoki mijozlar yetishmasligiga duch kelishlari mumkin. Ba'zan mahsulot ular kutganidek yaxshi sotilmaydi. Muvaffaqiyatli biznes egalari darhol taslim bo‘lish o‘rniga bu muammolardan saboq olishga harakat qilishadi. Ular mijozlarning fikrlarini tinglashadi, o‘zgarishlar kiritishadi va ishlashning yaxshiroq yo‘llarini izlashadi. Bu jarayonda sabr va muammolarni hal qilish qobiliyati muhimdir.",
      "Biznes barqarorroq bo‘lgach, uning egalari faoliyatni kengaytirishga qaror qilishlari mumkin. Ular yangi mahsulotlarni taqdim etishlari, boshqa hududlardagi mijozlarga yetib borishlari yoki qo‘shimcha xodimlarni ishga olishlari mumkin. Biroq o‘sish ehtiyotkorlik bilan amalga oshirilishi kerak. Juda tez kengayish moliyaviy muammolarni keltirib chiqarishi va sifatni saqlashni qiyinlashtirishi mumkin. Oxir-oqibat, muvaffaqiyatli kichik biznes shunchaki pul topishdan iborat emas. U haqiqiy qiymat yaratish, ishonchni mustahkamlash va vaqt davomida insonlar ehtiyojlarini qondirish bilan bog‘liq."
    ],
    vocab: [
      ["notice a problem", "muammoni payqamoq"],
      ["starting point", "boshlang‘ich nuqta"],
      ["research", "tadqiqot"],
      ["potential customers", "potensial mijozlar"],
      ["product or service", "mahsulot yoki xizmat"],
      ["limited money", "cheklangan mablag‘"],
      ["feedback", "fikr-mulohaza"],
      ["financial risks", "moliyaviy xavflar"],
      ["competition", "raqobat"],
      ["stable", "barqaror"],
      ["expand", "kengaymoq"],
      ["provide value", "qiymat yaratmoq, foyda bermoq"]
    ],
    mcq: [
      {
        question: "What is often the starting point of a small business?",
        options: [
          "Renting a large office.",
          "Noticing a problem and finding a possible solution.",
          "Hiring many employees."
        ],
        answer: 1
      },
      {
        question: "Why should business owners do research before starting?",
        options: [
          "To understand customers, costs, and existing competition.",
          "To avoid creating a business plan.",
          "To guarantee that they will become rich."
        ],
        answer: 0
      },
      {
        question: "How can starting small help a new business?",
        options: [
          "It removes every possible challenge.",
          "It guarantees more customers.",
          "It can reduce financial risks and allow gradual improvement."
        ],
        answer: 2
      },
      {
        question: "What should owners do when their products do not sell well?",
        options: [
          "Ignore customer opinions.",
          "Listen to feedback and look for ways to improve.",
          "Expand immediately into other countries."
        ],
        answer: 1
      },
      {
        question: "What is the writer's main message about business growth?",
        options: [
          "Businesses should expand as quickly as possible.",
          "Making money is the only purpose of a business.",
          "Growth should be careful and focused on providing real value."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "A business idea can begin when someone notices a {{answer}} in their community.",
        "Business owners should identify their potential {{answer}} before starting.",
        "Starting small can reduce financial {{answer}}.",
        "A successful business should provide real {{answer}} and build trust."
      ]
    }
  },

  {
    id: "b1-31",
    level: "B1",
    title: "Why Saving Money Matters",
    text: [
      "Many people believe that saving money is only possible when someone earns a high salary. However, this is not always true. Saving is mainly about managing money wisely and making thoughtful decisions. Even a small amount saved regularly can become useful over time. For example, a student who puts aside a little money every week may eventually have enough to buy a laptop or pay for an educational course. The important thing is to develop a habit rather than wait for the perfect moment.",
      "One of the best ways to start saving is to create a simple budget. A budget helps people understand how much money they receive and where it goes. Some people spend a large part of their income on things they do not really need, such as expensive snacks or unnecessary online purchases. By recording their expenses, they can identify areas where they could spend less. This does not mean avoiding everything enjoyable. It simply means choosing carefully between needs and wants.",
      "Another important reason to save money is to prepare for unexpected situations. A person may suddenly need medical treatment, repair a broken phone, or deal with a problem at work. Without savings, these situations can create serious stress. An emergency fund provides some financial protection and gives people more time to find a solution. Even if someone cannot save much at first, building this fund gradually can make a difference.",
      "Saving money also helps people achieve their long-term goals. Someone might want to study abroad, start a small business, buy a house, or travel to another country. These goals often require planning and patience. Instead of spending all their income immediately, people can decide how much to save each month. Setting a clear target makes the process easier because they can measure their progress and stay motivated.",
      "Of course, saving money does not mean that people should never enjoy their lives. It is important to find a balance between present needs and future plans. People can spend money on activities they enjoy while still protecting part of their income. The earlier someone develops healthy financial habits, the more opportunities they may have later. In the end, saving is not simply about having more money. It is about having more choices, feeling prepared, and gaining greater control over the future."
    ],
    translation: [
      "Ko‘pchilik pul tejash faqat yuqori maosh oladigan insonlargagina mumkin deb hisoblaydi. Biroq bu har doim ham to‘g‘ri emas. Pul tejash, asosan, mablag‘ni oqilona boshqarish va o‘ylab qarorlar qabul qilish bilan bog‘liq. Hatto muntazam ravishda yig‘ilgan kichik miqdordagi pul ham vaqt o‘tishi bilan foydali bo‘lishi mumkin. Masalan, har hafta ozgina pulni chetga olib qo‘yadigan talaba oxir-oqibat noutbuk sotib olish yoki ta'lim kursi uchun to‘lashga yetarli mablag‘ yig‘ishi mumkin. Eng muhimi, mukammal vaqtni kutish emas, balki odatni shakllantirishdir.",
      "Pul tejashni boshlashning eng yaxshi usullaridan biri oddiy budjet tuzishdir. Budjet insonlarga qancha pul topishini va uni qayerga sarflashini tushunishga yordam beradi. Ayrim odamlar daromadlarining katta qismini qimmat yeguliklar yoki keraksiz onlayn xaridlar kabi aslida unchalik zarur bo‘lmagan narsalarga sarflashadi. Xarajatlarini yozib borish orqali ular qaysi sohalarda kamroq pul ishlatish mumkinligini aniqlashadi. Bu zavqli narsalarning barchasidan voz kechish degani emas. Bu shunchaki ehtiyojlar va istaklar o‘rtasida puxta tanlov qilishni anglatadi.",
      "Pul tejashning yana bir muhim sababi — kutilmagan vaziyatlarga tayyor turishdir. Inson to‘satdan tibbiy yordamga muhtoj bo‘lishi, buzilgan telefonini ta'mirlashi yoki ish joyidagi muammoga duch kelishi mumkin. Jamg‘armasi bo‘lmasa, bunday vaziyatlar jiddiy stressga sabab bo‘lishi mumkin. Favqulodda vaziyatlar uchun jamg‘arma ma'lum moliyaviy himoyani ta'minlaydi va insonga yechim topish uchun ko‘proq vaqt beradi. Hatto kimdir dastlab ko‘p pul yig‘a olmasa ham, ushbu jamg‘armani asta-sekin shakllantirish katta farq qilishi mumkin.",
      "Pul tejash insonlarga uzoq muddatli maqsadlariga erishishda ham yordam beradi. Kimdir chet elda o‘qishni, kichik biznes boshlashni, uy sotib olishni yoki boshqa mamlakatga sayohat qilishni xohlashi mumkin. Bunday maqsadlar ko‘pincha rejalashtirish va sabr-toqatni talab qiladi. Barcha daromadini darhol sarflash o‘rniga, insonlar har oy qancha pul tejashni belgilashlari mumkin. Aniq maqsad qo‘yish jarayonni osonlashtiradi, chunki ular o‘z yutuqlarini kuzatib borishlari va motivatsiyani saqlashlari mumkin.",
      "Albatta, pul tejash insonlar hayotidan zavqlanmasligi kerak degani emas. Bugungi ehtiyojlar va kelajak rejalari o‘rtasida muvozanat topish muhim. Insonlar o‘zlari yoqtirgan mashg‘ulotlarga pul sarflashlari bilan birga daromadlarining bir qismini saqlab qolishlari mumkin. Kimdir sog‘lom moliyaviy odatlarni qanchalik erta shakllantirsa, kelajakda shunchalik ko‘p imkoniyatlarga ega bo‘lishi mumkin. Oxir-oqibat, pul tejash shunchaki ko‘proq pulga ega bo‘lish haqida emas. Bu ko‘proq tanlov imkoniyatiga ega bo‘lish, o‘zini tayyor his qilish va kelajakni yaxshiroq boshqarish demakdir."
    ],
    vocab: [
      ["save money", "pul tejamoq"],
      ["earn a high salary", "yuqori maosh olmoq"],
      ["manage money wisely", "pulni oqilona boshqarmoq"],
      ["put aside", "chetga olib qo‘ymoq"],
      ["budget", "budjet"],
      ["expenses", "xarajatlar"],
      ["needs and wants", "ehtiyojlar va istaklar"],
      ["unexpected situations", "kutilmagan vaziyatlar"],
      ["emergency fund", "favqulodda vaziyatlar jamg‘armasi"],
      ["long-term goals", "uzoq muddatli maqsadlar"],
      ["set a clear target", "aniq maqsad belgilamoq"],
      ["financial habits", "moliyaviy odatlar"]
    ],
    mcq: [
      {
        question: "According to the text, what is saving money mainly about?",
        options: [
          "Earning a very high salary.",
          "Managing money wisely and making thoughtful decisions.",
          "Avoiding all enjoyable activities."
        ],
        answer: 1
      },
      {
        question: "How can a budget help people?",
        options: [
          "It helps them understand their income and expenses.",
          "It guarantees that they will earn more money.",
          "It allows them to buy everything they want."
        ],
        answer: 0
      },
      {
        question: "What is the purpose of an emergency fund?",
        options: [
          "To pay for expensive holidays.",
          "To avoid having long-term goals.",
          "To provide financial protection during unexpected situations."
        ],
        answer: 2
      },
      {
        question: "Why is setting a clear financial target useful?",
        options: [
          "It makes saving unnecessary.",
          "It helps people measure progress and stay motivated.",
          "It means people must stop spending money."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest about saving money?",
        options: [
          "People should balance enjoying life with preparing for the future.",
          "People should save every part of their income.",
          "Only adults with high salaries need to save."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Saving regularly can become a useful {{answer}} over time.",
        "A {{answer}} helps people understand their income and spending.",
        "An {{answer}} provides protection during unexpected situations.",
        "People can achieve their {{answer}} through planning and patience."
      ]
    }
  },

  {
    id: "b1-32",
    level: "B1",
    title: "The Changing World of Work",
    text: [
      "The world of work has changed significantly over the last few decades. In the past, many people worked in offices or factories and followed a fixed daily schedule. Today, technology has created new ways to work. Some employees work from home, while others communicate with international teams without leaving their own countries. These changes have given people more choices, but they have also created new challenges.",
      "One important development is remote work. With a computer and a reliable internet connection, employees can complete many tasks from almost anywhere. This can save time because people do not need to travel to an office every day. It may also help them balance their professional and personal lives. However, working from home is not always easy. Some people find it difficult to stay focused, communicate with colleagues, or separate work from their free time.",
      "Technology is also changing the types of jobs available. Artificial intelligence and automated systems can now perform certain tasks that were previously done by people. For example, some companies use software to organise information, answer simple questions, or analyse data. Although this may reduce the need for workers in certain roles, it can also create new opportunities in technology, education, and other industries. As a result, employees may need to learn new skills throughout their careers.",
      "Another important change is the growing value of practical skills. In many industries, employers look for people who can solve problems, communicate clearly, and work well with others. A university degree can be useful, but it is not always enough by itself. Practical experience, personal projects, and continuous learning can help people prepare for real workplace situations. Workers who are willing to improve their abilities may have more opportunities in the future.",
      "The future of work will probably be different from what we know today. Some jobs may disappear, while completely new professions may appear. People will need to adapt to changing conditions and remain open to learning. Instead of preparing for only one job for their entire lives, many workers may change careers several times. The most important skill may not be knowing everything, but being ready to learn something new."
    ],
    translation: [
      "So‘nggi bir necha o‘n yilliklarda mehnat dunyosi sezilarli darajada o‘zgardi. Ilgari ko‘plab insonlar ofis yoki zavodlarda ishlashar va qat'iy kunlik jadvalga amal qilishardi. Bugungi kunda texnologiyalar ishlashning yangi usullarini yaratdi. Ayrim xodimlar uydan ishlashadi, boshqalari esa o‘z mamlakatidan chiqmasdan xalqaro jamoalar bilan muloqot qilishadi. Bu o‘zgarishlar odamlarga ko‘proq tanlov imkoniyatini berdi, biroq yangi qiyinchiliklarni ham yuzaga keltirdi.",
      "Muhim o‘zgarishlardan biri — masofaviy ishdir. Kompyuter va ishonchli internet aloqasi yordamida xodimlar ko‘plab vazifalarni deyarli istalgan joydan bajarishlari mumkin. Bu vaqtni tejaydi, chunki odamlar har kuni ofisga borishlari shart emas. Shuningdek, bu ularga kasbiy va shaxsiy hayot o‘rtasida muvozanat saqlashga yordam berishi mumkin. Biroq uydan ishlash har doim ham oson emas. Ayrim insonlar diqqatni jamlash, hamkasblari bilan muloqot qilish yoki ish vaqtini bo‘sh vaqtlaridan ajratishda qiynalishadi.",
      "Texnologiyalar mavjud ish turlarini ham o‘zgartirmoqda. Sun'iy intellekt va avtomatlashtirilgan tizimlar endi ilgari insonlar bajargan ayrim vazifalarni amalga oshira oladi. Masalan, ba'zi kompaniyalar ma'lumotlarni tartibga solish, oddiy savollarga javob berish yoki ma'lumotlarni tahlil qilish uchun dasturlardan foydalanishadi. Bu ayrim lavozimlarda ishchilarga bo‘lgan ehtiyojni kamaytirishi mumkin, ammo texnologiya, ta'lim va boshqa sohalarda yangi imkoniyatlarni ham yaratishi mumkin. Natijada xodimlar faoliyati davomida yangi ko‘nikmalarni o‘rganishlariga to‘g‘ri kelishi mumkin.",
      "Yana bir muhim o‘zgarish — amaliy ko‘nikmalarning tobora qadrlanishidir. Ko‘plab sohalarda ish beruvchilar muammolarni hal qila oladigan, aniq muloqot qiladigan va boshqalar bilan yaxshi ishlay oladigan insonlarni izlashadi. Universitet diplomi foydali bo‘lishi mumkin, ammo uning o‘zi har doim ham yetarli emas. Amaliy tajriba, shaxsiy loyihalar va uzluksiz o‘rganish insonlarga haqiqiy ish sharoitlariga tayyorlanishda yordam beradi. O‘z qobiliyatlarini rivojlantirishga tayyor xodimlar kelajakda ko‘proq imkoniyatlarga ega bo‘lishlari mumkin.",
      "Mehnat kelajagi, ehtimol, bugun biz biladigan dunyodan farq qiladi. Ayrim kasblar yo‘qolishi, butunlay yangi kasblar esa paydo bo‘lishi mumkin. Odamlar o‘zgaruvchan sharoitlarga moslashishlari va o‘rganishga ochiq bo‘lishlari kerak bo‘ladi. Butun hayoti davomida faqat bitta kasbga tayyorlanish o‘rniga, ko‘plab xodimlar bir necha marta kasbini o‘zgartirishi mumkin. Eng muhim ko‘nikma hamma narsani bilish emas, balki yangi narsalarni o‘rganishga tayyor bo‘lishdir."
    ],
    vocab: [
      ["significantly", "sezilarli darajada"],
      ["fixed daily schedule", "qat'iy kunlik jadval"],
      ["remote work", "masofaviy ish"],
      ["reliable internet connection", "ishonchli internet aloqasi"],
      ["stay focused", "diqqatni jamlamoq"],
      ["artificial intelligence", "sun'iy intellekt"],
      ["automated systems", "avtomatlashtirilgan tizimlar"],
      ["reduce the need for", "...ga bo‘lgan ehtiyojni kamaytirmoq"],
      ["practical skills", "amaliy ko‘nikmalar"],
      ["practical experience", "amaliy tajriba"],
      ["continuous learning", "uzluksiz o‘rganish"],
      ["adapt to", "...ga moslashmoq"]
    ],
    mcq: [
      {
        question: "How has technology changed the world of work?",
        options: [
          "It has made all jobs office-based.",
          "It has created new ways to work and communicate.",
          "It has removed the need for international communication."
        ],
        answer: 1
      },
      {
        question: "What is one possible disadvantage of remote work?",
        options: [
          "People may find it difficult to stay focused.",
          "Employees must travel longer distances.",
          "People cannot use computers at home."
        ],
        answer: 0
      },
      {
        question: "What does the text say about artificial intelligence?",
        options: [
          "It can only be used in schools.",
          "It has no effect on employment.",
          "It can perform some tasks and create new opportunities."
        ],
        answer: 2
      },
      {
        question: "According to the text, what can help people prepare for real workplace situations?",
        options: [
          "Avoiding new experiences.",
          "Practical experience and continuous learning.",
          "Depending only on a university degree."
        ],
        answer: 1
      },
      {
        question: "What is the writer's main message about the future of work?",
        options: [
          "People should be ready to adapt and learn new skills.",
          "Everyone will have the same profession forever.",
          "Technology will remove every human job."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Technology has created new ways for people to {{answer}}.",
        "Remote workers need a reliable internet {{answer}}.",
        "Employers increasingly value practical {{answer}}.",
        "Workers need to {{answer}} to changing conditions."
      ]
    }
  },

  {
    id: "b1-33",
    level: "B1",
    title: "Can One Person Make a Difference?",
    text: [
      "When people think about changing the world, they often imagine famous leaders, powerful organisations, or people with large amounts of money. They may believe that an ordinary person cannot have a meaningful influence on society. However, history and everyday life show that even one individual can make a difference. Change does not always begin with a big project. Sometimes, it starts with a simple decision to help someone or solve a problem.",
      "Consider a young man who notices that children in his neighbourhood have few opportunities to learn English. He decides to organise free lessons twice a week in a small room. At first, only three students attend. Some people may consider this a very small achievement, but those students begin to improve their language skills and become more confident. After a few months, they invite their friends, and the group becomes larger. One person's idea has created an opportunity for many others.",
      "There are many ways to contribute to society. People can volunteer at local organisations, help elderly neighbours, protect the environment, or share useful knowledge with others. Some may use their professional skills to create educational websites or develop affordable services. These actions may not receive public attention, but they can have a positive effect on people's lives. What matters is not always the size of an action, but the value it creates.",
      "Of course, making a difference is not always easy. People may face criticism, limited resources, or a lack of support. Sometimes, they work hard without seeing immediate results. During these moments, it is important to remember the original purpose and continue improving the idea. Finding people who share the same values can also make the journey easier. A group of motivated individuals can achieve more by working together.",
      "In the end, one person may not be able to solve every problem in the world, but that does not mean their actions are unimportant. A helpful idea can inspire others, and one small project can develop into something much bigger. We do not need to wait until we become rich, famous, or powerful to contribute. We can begin with what we know, what we have, and the people around us. Real change often starts when someone decides to take the first step."
    ],
    translation: [
      "Odamlar dunyoni o‘zgartirish haqida o‘ylashganda, ko‘pincha mashhur yetakchilarni, kuchli tashkilotlarni yoki katta miqdordagi pulga ega insonlarni tasavvur qilishadi. Ular oddiy inson jamiyatga sezilarli ta'sir ko‘rsata olmaydi deb o‘ylashlari mumkin. Biroq tarix va kundalik hayot hatto bitta inson ham o‘zgarish yarata olishini ko‘rsatadi. O‘zgarish har doim ham katta loyihadan boshlanmaydi. Ba'zan u kimgadir yordam berish yoki muammoni hal qilish haqidagi oddiy qarordan boshlanadi.",
      "Mahallasidagi bolalarning ingliz tilini o‘rganish imkoniyatlari kamligini payqagan yosh yigitni tasavvur qiling. U haftasiga ikki marta kichik xonada bepul darslar tashkil etishga qaror qiladi. Dastlab faqat uch nafar o‘quvchi qatnashadi. Ayrimlar buni juda kichik yutuq deb hisoblashi mumkin, ammo o‘sha o‘quvchilar til ko‘nikmalarini yaxshilashni va o‘zlariga ishonchni oshirishni boshlashadi. Bir necha oydan so‘ng ular do‘stlarini ham taklif qilishadi va guruh kattalashadi. Bir insonning g‘oyasi ko‘plab boshqalar uchun imkoniyat yaratdi.",
      "Jamiyatga hissa qo‘shishning ko‘plab usullari mavjud. Odamlar mahalliy tashkilotlarda ko‘ngilli bo‘lib ishlashlari, yoshi katta qo‘shnilarga yordam berishlari, atrof-muhitni himoya qilishlari yoki boshqalar bilan foydali bilimlarini bo‘lishishlari mumkin. Ayrimlar o‘z kasbiy ko‘nikmalaridan foydalanib, ta'limiy veb-saytlar yaratishlari yoki hamyonbop xizmatlarni ishlab chiqishlari mumkin. Bu harakatlar jamoatchilik e'tiborini tortmasligi mumkin, ammo ular insonlar hayotiga ijobiy ta'sir ko‘rsatishi mumkin. Muhimi harakatning kattaligi emas, balki u yaratadigan qiymatdir.",
      "Albatta, o‘zgarish yaratish har doim ham oson emas. Odamlar tanqid, cheklangan resurslar yoki qo‘llab-quvvatlash yetishmasligiga duch kelishlari mumkin. Ba'zan ular darhol natija ko‘rmasdan turib ko‘p mehnat qilishadi. Bunday paytlarda dastlabki maqsadni eslash va g‘oyani rivojlantirishda davom etish muhimdir. Bir xil qadriyatlarga ega insonlarni topish ham bu yo‘lni osonlashtirishi mumkin. Maqsadga intiluvchi insonlar birgalikda ishlash orqali ko‘proq natijaga erishishlari mumkin.",
      "Oxir-oqibat, bitta inson dunyodagi barcha muammolarni hal qila olmasligi mumkin, ammo bu uning harakatlari ahamiyatsiz degani emas. Foydali g‘oya boshqalarni ilhomlantirishi, kichik loyiha esa ancha katta ishga aylanishi mumkin. Jamiyatga hissa qo‘shish uchun boy, mashhur yoki qudratli bo‘lgunimizcha kutishimiz shart emas. Biz o‘z bilimimiz, mavjud imkoniyatlarimiz va atrofimizdagi insonlardan boshlashimiz mumkin. Haqiqiy o‘zgarish ko‘pincha kimdir birinchi qadamni tashlashga qaror qilganida boshlanadi."
    ],
    vocab: [
      ["make a difference", "sezilarli o‘zgarish yaratmoq"],
      ["meaningful influence", "mazmunli ta'sir"],
      ["ordinary person", "oddiy inson"],
      ["individual", "alohida shaxs"],
      ["opportunity", "imkoniyat"],
      ["contribute to society", "jamiyatga hissa qo‘shmoq"],
      ["professional skills", "kasbiy ko‘nikmalar"],
      ["positive effect", "ijobiy ta'sir"],
      ["limited resources", "cheklangan resurslar"],
      ["original purpose", "dastlabki maqsad"],
      ["share the same values", "bir xil qadriyatlarga ega bo‘lmoq"],
      ["take the first step", "birinchi qadamni tashlamoq"]
    ],
    mcq: [
      {
        question: "What is the main idea of the first paragraph?",
        options: [
          "Only famous people can change society.",
          "One ordinary person can also create meaningful change.",
          "Money is the most important part of every project."
        ],
        answer: 1
      },
      {
        question: "What happened after the young man started free English lessons?",
        options: [
          "The students stopped attending.",
          "He immediately opened a large school.",
          "More students joined after the original group improved."
        ],
        answer: 2
      },
      {
        question: "According to the text, how can people contribute to society?",
        options: [
          "By sharing knowledge and helping their communities.",
          "By waiting for famous organisations to contact them.",
          "By avoiding projects that do not receive attention."
        ],
        answer: 0
      },
      {
        question: "What can help people continue when they face difficulties?",
        options: [
          "Ignoring their original goals.",
          "Remembering their purpose and finding supportive people.",
          "Expecting immediate results."
        ],
        answer: 1
      },
      {
        question: "What does the writer want readers to understand?",
        options: [
          "People should wait until they become successful before helping others.",
          "Only large projects can improve people's lives.",
          "Small actions can inspire others and lead to bigger changes."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Change can begin with a simple decision to help someone or solve a {{answer}}.",
        "The young man organised free English lessons for children in his {{answer}}.",
        "People can use their professional {{answer}} to help others.",
        "Real change often begins when someone decides to take the {{answer}}."
      ]
    }
  },

  {
    id: "b1-34",
    level: "B1",
    title: "The Future of Renewable Energy",
    text: [
      "Energy is an important part of modern life. We use it to light our homes, cook food, travel, and operate electronic devices. For many years, countries have depended on fossil fuels such as coal, oil, and natural gas. However, burning these fuels releases greenhouse gases into the atmosphere and contributes to climate change. As a result, scientists and governments are looking for cleaner ways to produce energy.",
      "One possible solution is renewable energy. Unlike fossil fuels, renewable sources can be naturally replaced over time. Solar panels collect energy from sunlight and turn it into electricity. Wind turbines use moving air to produce power, while hydropower stations generate electricity from flowing water. These technologies can reduce pollution and help countries depend less on traditional energy sources.",
      "Renewable energy also offers economic opportunities. Building solar farms and wind power stations creates jobs for engineers, construction workers, and technicians. In addition, some households can install solar panels on their roofs and reduce their electricity bills. However, these systems can be expensive to install at first. Not every family or community can afford the initial cost without financial support.",
      "There are also challenges related to energy production. Solar panels produce less electricity on cloudy days, and wind turbines cannot generate power when there is no wind. For this reason, countries need effective energy storage systems that can save electricity for later use. Scientists are also improving batteries and developing better ways to connect renewable energy sources to national electricity networks.",
      "In the future, renewable energy may become a larger part of the world's energy supply. Governments, businesses, and ordinary citizens all have a role to play. They can support cleaner technologies, improve energy efficiency, and avoid wasting electricity. Although changing the global energy system will take time and investment, the benefits could be significant. Moving towards cleaner energy is not only about protecting the environment; it is also about creating a healthier and more sustainable future for the next generations."
    ],
    translation: [
      "Energiya zamonaviy hayotning muhim qismidir. Biz undan uylarimizni yoritish, ovqat tayyorlash, sayohat qilish va elektron qurilmalardan foydalanish uchun foydalanamiz. Ko‘p yillar davomida mamlakatlar ko‘mir, neft va tabiiy gaz kabi qazilma yoqilg‘ilarga tayanib kelgan. Biroq bu yoqilg‘ilarni yoqish atmosferaga issiqxona gazlarini chiqaradi va iqlim o‘zgarishiga hissa qo‘shadi. Natijada olimlar va hukumatlar energiya ishlab chiqarishning tozaroq usullarini izlashmoqda.",
      "Mumkin bo‘lgan yechimlardan biri qayta tiklanuvchi energiyadir. Qazilma yoqilg‘ilardan farqli ravishda, qayta tiklanuvchi manbalar vaqt o‘tishi bilan tabiiy ravishda qayta hosil bo‘ladi. Quyosh panellari quyosh nuridan energiya yig‘ib, uni elektr energiyasiga aylantiradi. Shamol turbinalari harakatlanayotgan havodan energiya ishlab chiqaradi, gidroelektr stansiyalar esa oqayotgan suv yordamida elektr energiyasi hosil qiladi. Bu texnologiyalar ifloslanishni kamaytirishi va mamlakatlarning an'anaviy energiya manbalariga qaramligini pasaytirishi mumkin.",
      "Qayta tiklanuvchi energiya iqtisodiy imkoniyatlarni ham taqdim etadi. Quyosh elektr stansiyalari va shamol energiyasi inshootlarini qurish muhandislar, qurilish ishchilari va texniklar uchun ish o‘rinlarini yaratadi. Bundan tashqari, ayrim xonadonlar tomlariga quyosh panellarini o‘rnatib, elektr to‘lovlarini kamaytirishlari mumkin. Biroq bu tizimlarni o‘rnatish dastlab qimmatga tushishi mumkin. Har bir oila yoki jamoa moliyaviy yordamsiz boshlang‘ich xarajatni qoplay olmaydi.",
      "Energiya ishlab chiqarish bilan bog‘liq qiyinchiliklar ham mavjud. Bulutli kunlarda quyosh panellari kamroq elektr energiyasi ishlab chiqaradi, shamol bo‘lmaganida esa shamol turbinalari energiya hosil qila olmaydi. Shu sababli mamlakatlarga elektr energiyasini keyinchalik ishlatish uchun saqlay oladigan samarali energiya saqlash tizimlari kerak. Olimlar batareyalarni ham takomillashtirishmoqda va qayta tiklanuvchi energiya manbalarini milliy elektr tarmoqlariga ulashning yaxshiroq usullarini ishlab chiqishmoqda.",
      "Kelajakda qayta tiklanuvchi energiya dunyo energiya ta'minotining kattaroq qismini tashkil qilishi mumkin. Hukumatlar, bizneslar va oddiy fuqarolarning barchasi bu jarayonda muhim rol o‘ynaydi. Ular toza texnologiyalarni qo‘llab-quvvatlashlari, energiya samaradorligini oshirishlari va elektr energiyasini isrof qilmasliklari mumkin. Global energiya tizimini o‘zgartirish vaqt va sarmoya talab qilsa-da, uning foydasi juda katta bo‘lishi mumkin. Toza energiyaga o‘tish nafaqat atrof-muhitni himoya qilish, balki kelajak avlodlar uchun sog‘lomroq va barqarorroq kelajak yaratish bilan ham bog‘liq."
    ],
    vocab: [
      ["energy", "energiya"],
      ["fossil fuels", "qazilma yoqilg‘ilar"],
      ["greenhouse gases", "issiqxona gazlari"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["solar panels", "quyosh panellari"],
      ["wind turbines", "shamol turbinalari"],
      ["generate electricity", "elektr energiyasi ishlab chiqarmoq"],
      ["economic opportunities", "iqtisodiy imkoniyatlar"],
      ["initial cost", "boshlang‘ich xarajat"],
      ["energy storage systems", "energiya saqlash tizimlari"],
      ["energy efficiency", "energiya samaradorligi"],
      ["sustainable future", "barqaror kelajak"]
    ],
    mcq: [
      {
        question: "Why are countries looking for cleaner energy sources?",
        options: [
          "Because fossil fuels release greenhouse gases.",
          "Because electricity is no longer necessary.",
          "Because traditional energy sources are always free."
        ],
        answer: 0
      },
      {
        question: "How do wind turbines produce electricity?",
        options: [
          "By collecting sunlight.",
          "By using moving air.",
          "By burning natural gas."
        ],
        answer: 1
      },
      {
        question: "What is one economic benefit of renewable energy?",
        options: [
          "It removes the need for all workers.",
          "It makes every energy system free.",
          "It creates jobs in different industries."
        ],
        answer: 2
      },
      {
        question: "Why are energy storage systems important?",
        options: [
          "They help save electricity for times when renewable sources produce less power.",
          "They prevent the sun from setting.",
          "They make wind turbines work without wind."
        ],
        answer: 0
      },
      {
        question: "What is the main message of the final paragraph?",
        options: [
          "Only governments can protect the environment.",
          "Renewable energy requires time and investment but can support a better future.",
          "Renewable energy has no challenges."
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Burning fossil fuels releases {{answer}} into the atmosphere.",
        "Solar panels collect energy from {{answer}}.",
        "Countries need energy storage systems to save {{answer}} for later use.",
        "Improving {{answer}} can help people avoid wasting electricity."
      ]
    }
  },

  {
    id: "b1-35",
    level: "B1",
    title: "What Will the World Look Like in 2050?",
    text: [
      "Imagine waking up in the year 2050. Your home automatically adjusts the temperature, prepares your morning schedule, and reminds you about important tasks. Outside, electric vehicles move quietly through the streets, and many buildings produce their own energy. Although nobody knows exactly what the future will look like, technology and social changes are likely to influence almost every part of our lives. The world may become very different, but the decisions people make today will help shape it.",
      "Education could change significantly over the next few decades. Students may use artificial intelligence to receive personal learning support and practise difficult subjects at their own pace. Some lessons might take place in virtual classrooms where students from different countries study together. However, technology will not replace every teacher. Human guidance, encouragement, and communication will remain important. In the future, learning may become more flexible, but curiosity and hard work will still be necessary.",
      "Cities may also look different in 2050. More people could live in large urban areas, so city planners will need to create better public transport and additional green spaces. Smart systems might help control traffic, reduce energy use, and improve public services. Renewable energy could become more common, helping cities reduce pollution. However, these improvements will require careful planning and cooperation between governments, businesses, and local communities.",
      "Another important question concerns employment. Some traditional jobs may disappear because machines and computer systems can perform certain tasks more quickly. At the same time, new professions may develop in areas such as artificial intelligence, renewable energy, and healthcare. People will need to develop new skills and remain open to change. The ability to solve problems, communicate effectively, and learn throughout life may become even more valuable than it is today.",
      "Despite these exciting possibilities, the future will also bring serious challenges. Climate change, unequal access to education, and differences in living conditions may continue to affect millions of people. Technology alone cannot solve every problem. Governments and individuals will need to make responsible decisions and work together. Perhaps the most important lesson is that 2050 is not simply a future date waiting for us. It is a world we are creating through our actions today."
    ],
    translation: [
      "2050-yilda uyg‘onganingizni tasavvur qiling. Uyingiz haroratni avtomatik ravishda moslashtiradi, ertalabki jadvalingizni tayyorlaydi va muhim vazifalarni eslatadi. Tashqarida elektromobillar ko‘chalarda shovqinsiz harakatlanadi, ko‘plab binolar esa o‘z energiyasini ishlab chiqaradi. Kelajak aynan qanday bo‘lishini hech kim bilmasa-da, texnologiya va ijtimoiy o‘zgarishlar hayotimizning deyarli barcha qismlariga ta'sir ko‘rsatishi mumkin. Dunyo juda boshqacha bo‘lishi mumkin, ammo bugun insonlar qabul qiladigan qarorlar uning shakllanishiga yordam beradi.",
      "Ta'lim kelgusi bir necha o‘n yillikda sezilarli darajada o‘zgarishi mumkin. O‘quvchilar sun'iy intellekt yordamida shaxsiy ta'lim ko‘magini olishlari va qiyin fanlarni o‘z tezligida mashq qilishlari mumkin. Ayrim darslar turli mamlakatlardan kelgan o‘quvchilar birgalikda ta'lim oladigan virtual sinfxonalarda o‘tishi mumkin. Biroq texnologiya barcha o‘qituvchilarning o‘rnini egallamaydi. Insoniy yo‘l-yo‘riq, rag‘batlantirish va muloqot muhim bo‘lib qoladi. Kelajakda ta'lim yanada moslashuvchan bo‘lishi mumkin, ammo qiziquvchanlik va mehnatsevarlik baribir zarur bo‘ladi.",
      "2050-yilda shaharlar ham boshqacha ko‘rinishga ega bo‘lishi mumkin. Ko‘proq insonlar yirik shaharlarda yashashi mumkinligi sababli, shaharsozlar yaxshiroq jamoat transporti va qo‘shimcha yashil hududlar yaratishlari kerak bo‘ladi. Aqlli tizimlar transport harakatini boshqarish, energiya sarfini kamaytirish va davlat xizmatlarini yaxshilashga yordam berishi mumkin. Qayta tiklanuvchi energiya kengroq tarqalib, shaharlarga ifloslanishni kamaytirishda yordam berishi mumkin. Biroq bu yaxshilanishlar puxta rejalashtirish va hukumatlar, bizneslar hamda mahalliy jamoalar o‘rtasidagi hamkorlikni talab qiladi.",
      "Yana bir muhim savol ish bilan ta'minlanish masalasiga tegishli. Mashinalar va kompyuter tizimlari ayrim vazifalarni tezroq bajara olishi sababli ba'zi an'anaviy kasblar yo‘qolishi mumkin. Shu bilan birga, sun'iy intellekt, qayta tiklanuvchi energiya va sog‘liqni saqlash kabi sohalarda yangi kasblar paydo bo‘lishi mumkin. Odamlar yangi ko‘nikmalarni rivojlantirishlari va o‘zgarishlarga ochiq bo‘lishlari kerak. Muammolarni hal qilish, samarali muloqot qilish va butun hayot davomida o‘rganish qobiliyati bugungidan ham qadrliroq bo‘lishi mumkin.",
      "Bu hayajonli imkoniyatlarga qaramay, kelajak jiddiy muammolarni ham olib keladi. Iqlim o‘zgarishi, ta'lim olish imkoniyatlaridagi tengsizlik va yashash sharoitlaridagi farqlar millionlab insonlarga ta'sir qilishda davom etishi mumkin. Texnologiyaning o‘zi barcha muammolarni hal qila olmaydi. Hukumatlar va alohida insonlar mas'uliyatli qarorlar qabul qilishlari va birgalikda ishlashlari kerak bo‘ladi. Ehtimol, eng muhim saboq shuki, 2050-yil shunchaki bizni kutib turgan kelajak sanasi emas. Bu biz bugungi harakatlarimiz orqali yaratayotgan dunyodir."
    ],
    vocab: [
      ["automatically", "avtomatik ravishda"],
      ["social changes", "ijtimoiy o‘zgarishlar"],
      ["influence", "ta'sir ko‘rsatmoq"],
      ["artificial intelligence", "sun'iy intellekt"],
      ["at their own pace", "o‘z tezligida"],
      ["virtual classrooms", "virtual sinfxonalar"],
      ["public transport", "jamoat transporti"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["employment", "ish bilan ta'minlanish"],
      ["develop new skills", "yangi ko‘nikmalarni rivojlantirmoq"],
      ["responsible decisions", "mas'uliyatli qarorlar"],
      ["shape the future", "kelajakni shakllantirmoq"]
    ],
    mcq: [
      {
        question: "What is the main idea of the first paragraph?",
        options: [
          "Nobody will need to work in 2050.",
          "Technology and today's decisions will influence the future.",
          "All homes will look exactly the same."
        ],
        answer: 1
      },
      {
        question: "According to the text, what will remain important in future education?",
        options: [
          "Human guidance and communication.",
          "Using technology without teachers.",
          "Studying only through virtual classrooms."
        ],
        answer: 0
      },
      {
        question: "Why will cities need better public transport and more green spaces?",
        options: [
          "Because fewer people will live in cities.",
          "Because technology will disappear.",
          "Because more people may live in large urban areas."
        ],
        answer: 2
      },
      {
        question: "What does the writer suggest about future employment?",
        options: [
          "All traditional jobs will disappear.",
          "Some jobs may change, while new professions develop.",
          "People will no longer need to learn new skills."
        ],
        answer: 1
      },
      {
        question: "What is the central message of the final paragraph?",
        options: [
          "The future depends partly on the responsible actions we take today.",
          "Technology will solve every global problem.",
          "People cannot influence what happens in 2050."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Technology and social changes will {{answer}} almost every part of our lives.",
        "Students may use virtual classrooms to study with people from different {{answer}}.",
        "New professions may develop in areas such as artificial intelligence and renewable {{answer}}.",
        "The world of 2050 is being created through our {{answer}} today."
      ]
    }
  },
  /*------------------------------b1-end------------------------------------*/
  /*------------------------------b2-start------------------------------------*/
  {
    id: "b2-1",
    level: "B2",
    title: "The Psychology of Success",

    text: [
      "Success is often presented as the result of intelligence, talent, or good fortune. People frequently admire individuals who achieve remarkable things without considering the years of preparation behind their accomplishments. However, psychologists have increasingly explored a different question: what happens inside a person's mind that makes long-term achievement possible? Research suggests that success is not simply a matter of possessing natural abilities. It is also strongly influenced by how people interpret difficulties, manage their emotions, and respond to uncertainty.",

      "One important concept in this discussion is the growth mindset. People with this mindset believe that abilities can be developed through effort, effective strategies, and learning from experience. They do not necessarily enjoy failure, but they are less likely to interpret it as proof that they lack talent. Instead, they treat mistakes as information that can guide future decisions. By contrast, individuals with a fixed mindset may avoid challenging situations because making an error could threaten their confidence or public image. This difference can gradually influence how much progress people make over time.",

      "Nevertheless, believing in improvement is not enough. Motivation also plays a significant role, particularly when progress becomes difficult to notice. Psychologists often distinguish between intrinsic and extrinsic motivation. Intrinsic motivation comes from personal interest, curiosity, or satisfaction, whereas extrinsic motivation depends on external rewards such as money, recognition, or approval. External rewards can encourage people to begin a task, but they may not always sustain commitment. When individuals genuinely value what they are doing, they are often more willing to continue even when immediate results are disappointing.",

      "Another essential factor is the ability to tolerate discomfort. Meaningful goals rarely develop without periods of uncertainty, repetition, and frustration. People sometimes abandon their plans not because their goals are unrealistic, but because they expect progress to feel rewarding every day. In reality, improvement is frequently invisible at first. A student may study for weeks before noticing a significant change in reading ability, while an entrepreneur may spend months developing an idea before attracting customers. Learning to remain consistent during these uncertain periods requires emotional resilience rather than temporary enthusiasm.",

      "However, consistency should not be confused with stubbornness. Successful people are not necessarily those who follow the same strategy regardless of the circumstances. They regularly evaluate their progress, recognise when an approach is ineffective, and make adjustments when necessary. This ability to combine determination with flexibility is particularly valuable in environments where conditions change rapidly. Feedback also becomes important: instead of viewing criticism as a personal attack, individuals can examine whether it reveals a weakness that deserves attention. In this way, setbacks become opportunities for strategic improvement.",

      "Ultimately, success is difficult to define because different people value different outcomes. For one person, it may mean building a successful company; for another, it may involve supporting a family, contributing to society, or developing expertise in a meaningful field. Comparing achievements without considering personal circumstances can create unnecessary pressure and dissatisfaction. A healthier approach is to establish clear personal values, set realistic long-term objectives, and measure progress against one's previous performance. Success, therefore, may be less about reaching a particular destination and more about becoming capable of pursuing worthwhile goals with purpose, adaptability, and persistence."
    ],

    translation: [
      "Muvaffaqiyat ko‘pincha aql-zakovat, iste'dod yoki omad natijasi sifatida taqdim etiladi. Odamlar ajoyib yutuqlarga erishgan insonlarga qoyil qolishadi, biroq ularning muvaffaqiyati ortida turgan yillar davomida olib borilgan tayyorgarlikni har doim ham hisobga olishmaydi. Ammo psixologlar tobora boshqa bir savolni o‘rganishmoqda: insonning ongida uzoq muddatli yutuqlarga erishish imkonini beradigan qanday jarayonlar sodir bo‘ladi? Tadqiqotlar shuni ko‘rsatadiki, muvaffaqiyat faqat tabiiy qobiliyatlarga ega bo‘lish bilan belgilanmaydi. U, shuningdek, insonlarning qiyinchiliklarni qanday talqin qilishi, his-tuyg‘ularini boshqarishi va noaniqliklarga qanday munosabatda bo‘lishiga ham kuchli bog‘liq.",

      "Bu mavzudagi muhim tushunchalardan biri — rivojlanishga yo‘naltirilgan fikrlash tarzidir. Bunday fikrlashga ega insonlar qobiliyatlarni mehnat, samarali strategiyalar va tajribadan saboq olish orqali rivojlantirish mumkinligiga ishonishadi. Ular muvaffaqiyatsizlikdan albatta zavqlanishmaydi, biroq uni iste'dod yetishmasligining isboti sifatida qabul qilish ehtimoli kamroq. Aksincha, ular xatolarni kelajakdagi qarorlariga yo‘l ko‘rsata oladigan ma'lumot sifatida ko‘rishadi. Bunga qarama-qarshi ravishda, qat'iy fikrlash tarziga ega insonlar xato qilish ularning o‘ziga bo‘lgan ishonchiga yoki boshqalar oldidagi obro‘siga zarar yetkazishi mumkinligi sababli qiyin vaziyatlardan qochishlari mumkin. Bu farq vaqt o‘tishi bilan insonlarning qanchalik rivojlanishiga ta'sir ko‘rsatadi.",

      "Shunga qaramay, rivojlanishga ishonishning o‘zi yetarli emas. Ayniqsa, natijalarni sezish qiyinlashgan paytlarda motivatsiya ham muhim rol o‘ynaydi. Psixologlar ko‘pincha ichki va tashqi motivatsiyani bir-biridan ajratishadi. Ichki motivatsiya shaxsiy qiziqish, qiziquvchanlik yoki qoniqish hissidan kelib chiqadi. Tashqi motivatsiya esa pul, e'tirof yoki boshqalarning ma'qullashi kabi tashqi mukofotlarga bog‘liq bo‘ladi. Tashqi mukofotlar insonlarni biror ishni boshlashga undashi mumkin, biroq ular har doim ham davomiy harakatni ta'minlamaydi. Insonlar qilayotgan ishini chin dildan qadrlashsa, darhol yaxshi natija ko‘rinmaganida ham davom etishga ko‘proq tayyor bo‘lishadi.",

      "Yana bir muhim omil — noqulaylikka bardosh bera olish qobiliyatidir. Mazmunli maqsadlar kamdan-kam hollarda noaniqlik, takrorlash va tushkunlik davrlarisiz amalga oshadi. Ba'zan insonlar maqsadlari haqiqatga to‘g‘ri kelmagani uchun emas, balki har kuni rivojlanish yoqimli bo‘lishini kutishgani uchun rejalaridan voz kechishadi. Aslida esa rivojlanish dastlab ko‘zga tashlanmasligi mumkin. Talaba o‘qish qobiliyatida sezilarli o‘zgarishni ko‘rishidan oldin bir necha hafta shug‘ullanishi mumkin. Tadbirkor esa mijozlarni jalb qilishdan oldin bir necha oy g‘oyasi ustida ishlashi mumkin. Ana shunday noaniq davrlarda izchil qolishni o‘rganish vaqtinchalik ishtiyoqdan ko‘ra ruhiy bardoshlilikni talab qiladi.",

      "Biroq izchillikni qaysarlik bilan adashtirmaslik kerak. Muvaffaqiyatli insonlar sharoit qanday bo‘lishidan qat'i nazar, bir xil strategiyaga amal qiladigan kishilar bo‘lishi shart emas. Ular muntazam ravishda natijalarini baholashadi, samarasiz yondashuvlarni tan olishadi va zarur bo‘lganda o‘zgarishlar kiritishadi. Qat'iyatni moslashuvchanlik bilan uyg‘unlashtirish qobiliyati, ayniqsa, sharoitlar tez o‘zgaradigan muhitda juda qadrlidir. Bu jarayonda fikr-mulohazalar ham muhim: tanqidni shaxsiy hujum sifatida qabul qilish o‘rniga, insonlar undan e'tibor talab qiladigan zaif tomonlarini aniqlash uchun foydalanishlari mumkin. Shu tariqa, muvaffaqiyatsizliklar strategiyani yaxshilash imkoniyatiga aylanadi.",

      "Oxir-oqibat, muvaffaqiyatni ta'riflash qiyin, chunki turli insonlar turli natijalarni qadrlashadi. Bir inson uchun bu muvaffaqiyatli kompaniya qurish bo‘lishi mumkin; boshqasi uchun esa oilasini qo‘llab-quvvatlash, jamiyatga hissa qo‘shish yoki mazmunli sohada yuqori mahoratga erishish bo‘lishi mumkin. Shaxsiy sharoitlarni hisobga olmasdan yutuqlarni taqqoslash keraksiz bosim va norozilikni keltirib chiqarishi mumkin. Sog‘lomroq yondashuv — shaxsiy qadriyatlarni aniqlash, uzoq muddatli real maqsadlar belgilash va rivojlanishni avvalgi natijalar bilan taqqoslashdir. Demak, muvaffaqiyat muayyan manzilga yetib borishdan ko‘ra, mazmunli maqsadlar sari ongli ravishda, moslashuvchanlik va qat'iyat bilan harakat qila oladigan insonga aylanish bilan ko‘proq bog‘liq bo‘lishi mumkin."
    ],

    vocab: [
      ["remarkable", "ajoyib, e'tiborga molik"],
      ["accomplishment", "yutuq, erishilgan natija"],
      ["interpret", "talqin qilmoq"],
      ["growth mindset", "rivojlanishga yo‘naltirilgan fikrlash tarzi"],
      ["fixed mindset", "qat'iy, o‘zgarmas fikrlash tarzi"],
      ["threaten", "xavf ostiga qo‘ymoq"],
      ["intrinsic motivation", "ichki motivatsiya"],
      ["extrinsic motivation", "tashqi motivatsiya"],
      ["sustain commitment", "qat'iyatni davom ettirmoq"],
      ["tolerate discomfort", "noqulaylikka bardosh bermoq"],
      ["emotional resilience", "ruhiy bardoshlilik"],
      ["stubbornness", "qaysarlik"],
      ["evaluate", "baholamoq, tahlil qilmoq"],
      ["adaptability", "moslashuvchanlik"],
      ["persistence", "qat'iyat, davomiy harakat"]
    ],

    mcq: [
      {
        question: "What is the central argument of the passage?",
        options: [
          "Success depends mainly on natural intelligence and talent.",
          "Long-term success is influenced by mindset, motivation, resilience, and adaptability.",
          "People become successful only when they receive external rewards."
        ],
        answer: 1
      },
      {
        question: "Why might people with a fixed mindset avoid challenging situations?",
        options: [
          "They believe challenges always require too much time.",
          "They prefer working without any external feedback.",
          "They may interpret mistakes as evidence that they lack ability."
        ],
        answer: 2
      },
      {
        question: "What does the passage suggest about extrinsic motivation?",
        options: [
          "It can encourage people to start, but may not maintain their commitment.",
          "It is always more effective than personal interest.",
          "It prevents people from experiencing disappointment."
        ],
        answer: 0
      },
      {
        question: "What can be inferred about people who abandon their goals too early?",
        options: [
          "Their goals are usually unrealistic.",
          "They may expect progress to feel rewarding more consistently than it actually does.",
          "They are generally less intelligent than successful people."
        ],
        answer: 1
      },
      {
        question: "Why does the author distinguish consistency from stubbornness?",
        options: [
          "Because successful people should avoid making long-term plans.",
          "Because determination is less important than natural talent.",
          "Because effective progress sometimes requires changing an unsuccessful strategy."
        ],
        answer: 2
      },
      {
        question: "What is the author's attitude towards comparing personal achievements?",
        options: [
          "It is useful in every situation because everyone has similar opportunities.",
          "It can create unnecessary pressure when individual circumstances are ignored.",
          "It should be the main method of measuring personal development."
        ],
        answer: 1
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "People's interpretation of difficulties and ability to manage their {{emotions}} can influence long-term achievement.",
        "Mistakes can provide useful {{information}} for making future decisions.",
        "Remaining consistent during uncertain periods requires emotional {{resilience}}.",
        "A healthy definition of success involves personal values, realistic objectives, and {{adaptability}}."
      ]
    }
  },

  {
    id: "b2-2",
    level: "B2",
    title: "Why We Procrastinate and How to Overcome It",

    text: [
      "Almost everyone has experienced the uncomfortable feeling of knowing that something important needs to be done while choosing to do something less urgent instead. A student may spend an hour watching videos rather than preparing for an examination, or an employee may repeatedly postpone a difficult assignment. This behaviour is known as procrastination. Although it is often described as laziness or poor time management, psychologists suggest that its causes are considerably more complicated. In many cases, procrastination is not a problem of managing time but an attempt to manage unpleasant emotions.",

      "One explanation involves the way the human brain responds to immediate rewards. Activities such as checking social media, watching entertainment, or playing games can provide instant satisfaction. By comparison, studying for an examination or developing a professional skill may require considerable effort before any reward becomes visible. The brain naturally tends to favour immediate pleasure over benefits that will only appear in the distant future. Psychologists sometimes describe this tendency as temporal discounting: people often place less value on rewards that are far away, even when those rewards are objectively more important.",

      "Emotional factors can make the situation even more complicated. People may postpone a task because they are afraid of making mistakes, receiving criticism, or discovering that their abilities are not as strong as they expected. Perfectionism is another common reason. Someone who believes that every piece of work must be excellent may struggle to begin because the possibility of producing something imperfect feels uncomfortable. As a result, delaying the task temporarily reduces anxiety. Unfortunately, this relief does not solve the original problem. As the deadline approaches, pressure increases, and the person may experience guilt, frustration, and even greater anxiety.",

      "A particularly interesting aspect of procrastination is the conflict between our present and future selves. The present self usually wants comfort and immediate satisfaction, whereas the future self is expected to deal with the consequences of today's decisions. For example, a person may decide to start exercising next Monday, believing that their future motivation will be stronger. However, when Monday arrives, the same emotional obstacles may appear. This repeated pattern demonstrates why relying entirely on motivation is unreliable. Motivation changes according to circumstances, but carefully designed routines can reduce the need to make difficult decisions every day.",

      "One practical solution is to reduce the psychological difficulty of getting started. Instead of promising to study for three hours, a student could commit to working for just ten minutes. This technique, sometimes called the two-minute rule when applied to very small actions, helps transform an overwhelming task into a manageable first step. Breaking large projects into smaller stages also makes progress easier to recognise. In addition, removing distractions, preparing materials in advance, and establishing a consistent study environment can reduce the number of decisions required before beginning. These strategies do not eliminate discomfort, but they make it easier to act despite it.",

      "Ultimately, overcoming procrastination requires more than creating a detailed timetable or criticising oneself for being unproductive. It involves recognising emotional triggers, understanding personal habits, and developing systems that support consistent action. People should also learn to distinguish between genuine rest and avoidance: taking a break can improve concentration, while escaping from an uncomfortable responsibility may increase stress later. Progress does not require perfect discipline every day. What matters is developing the ability to return to important tasks after becoming distracted or discouraged. In the long term, small acts of deliberate action can become more powerful than occasional periods of intense motivation."
    ],

    translation: [
      "Deyarli har bir inson muhim bir ishni bajarish kerakligini bilib turib, uning o‘rniga shoshilinch bo‘lmagan boshqa mashg‘ulot bilan shug‘ullanish hissini boshdan kechirgan. Talaba imtihonga tayyorlanish o‘rniga bir soat video tomosha qilishi yoki xodim qiyin topshiriqni qayta-qayta ortga surishi mumkin. Bunday xatti-harakat prokrastinatsiya deb ataladi. Garchi u ko‘pincha dangasalik yoki vaqtni noto‘g‘ri boshqarish sifatida ta'riflansa-da, psixologlar uning sabablari ancha murakkab ekanini ta'kidlashadi. Ko‘p hollarda prokrastinatsiya vaqtni boshqarish muammosi emas, balki yoqimsiz hissiyotlarni boshqarishga urinishdir.",

      "Buning izohlaridan biri inson miyasining darhol mukofot beradigan mashg‘ulotlarga qanday munosabatda bo‘lishi bilan bog‘liq. Ijtimoiy tarmoqlarni tekshirish, ko‘ngilochar videolar tomosha qilish yoki o‘yin o‘ynash tezda qoniqish hissini beradi. Bunga qarama-qarshi ravishda, imtihonga tayyorlanish yoki kasbiy ko‘nikmani rivojlantirish natijasi ko‘rinishidan oldin anchagina mehnat talab qilishi mumkin. Miya tabiiy ravishda uzoq kelajakda paydo bo‘ladigan foydadan ko‘ra darhol olinadigan zavqni afzal ko‘rishga moyil. Psixologlar bu moyillikni ba'zan vaqtga bog‘liq qadrsizlanish deb atashadi: insonlar uzoq kelajakdagi mukofotlarni, hatto ular aslida muhimroq bo‘lsa ham, ko‘pincha kamroq qadrlashadi.",

      "Hissiy omillar vaziyatni yanada murakkablashtirishi mumkin. Insonlar xato qilishdan, tanqid eshitishdan yoki o‘z qobiliyatlari kutganlaridek kuchli emasligini bilib qolishdan qo‘rqqanlari sababli ishni ortga surishlari mumkin. Mukammallikka intilish ham keng tarqalgan sabablardan biridir. Har bir ish a'lo darajada bo‘lishi kerak deb hisoblaydigan inson, nomukammal natija yaratish ehtimoli unga noqulay tuyulgani uchun ishni boshlashga qiynalishi mumkin. Natijada, vazifani kechiktirish vaqtincha xavotirni kamaytiradi. Afsuski, bu yengillik asl muammoni hal qilmaydi. Muddat yaqinlashgan sari bosim ortadi va inson aybdorlik, tushkunlik hamda yanada kuchli xavotirni his qilishi mumkin.",

      "Prokrastinatsiyaning ayniqsa qiziqarli jihatlaridan biri hozirgi va kelajakdagi o‘zligimiz o‘rtasidagi ziddiyatdir. Hozirgi o‘zligimiz odatda qulaylik va darhol qoniqish istaydi, kelajakdagi o‘zligimiz esa bugungi qarorlarning oqibatlari bilan shug‘ullanishi kerak bo‘ladi. Masalan, inson kelasi dushanbadan sport bilan shug‘ullanishni boshlashga qaror qilishi va o‘sha paytga kelib motivatsiyasi kuchliroq bo‘lishiga ishonishi mumkin. Biroq dushanba kelganida ham xuddi shu hissiy to‘siqlar paydo bo‘lishi mumkin. Bu takrorlanuvchi holat faqat motivatsiyaga tayanish nega ishonchsiz ekanini ko‘rsatadi. Motivatsiya sharoitga qarab o‘zgaradi, ammo puxta ishlab chiqilgan kundalik tartiblar har kuni qiyin qarorlar qabul qilish zaruratini kamaytirishi mumkin.",

      "Amaliy yechimlardan biri ishni boshlashning psixologik qiyinligini kamaytirishdir. Uch soat o‘qishga va'da berish o‘rniga, talaba atigi o‘n daqiqa ishlashga qaror qilishi mumkin. Juda kichik harakatlarga nisbatan qo‘llanilganda ba'zan ikki daqiqalik qoida deb ataladigan bu usul, haddan tashqari katta tuyulgan vazifani boshqarish mumkin bo‘lgan dastlabki qadamga aylantirishga yordam beradi. Katta loyihalarni kichik bosqichlarga ajratish ham rivojlanishni sezishni osonlashtiradi. Bundan tashqari, chalg‘ituvchi omillarni yo‘qotish, kerakli materiallarni oldindan tayyorlash va doimiy o‘qish muhitini yaratish ishni boshlashdan oldin qabul qilinadigan qarorlar sonini kamaytiradi. Bu strategiyalar noqulaylikni butunlay yo‘q qilmaydi, ammo unga qaramay harakat qilishni osonlashtiradi.",

      "Oxir-oqibat, prokrastinatsiyani yengish batafsil jadval tuzish yoki unumli ishlamagani uchun o‘zini tanqid qilishdan ko‘proq narsani talab qiladi. Bu hissiy qo‘zg‘atuvchi omillarni aniqlash, shaxsiy odatlarni tushunish va izchil harakatni qo‘llab-quvvatlaydigan tizimlarni rivojlantirishni o‘z ichiga oladi. Insonlar haqiqiy dam olish bilan muammodan qochishni ham farqlashni o‘rganishlari kerak: tanaffus diqqatni yaxshilashi mumkin, noqulay mas'uliyatdan qochish esa keyinchalik stressni kuchaytirishi mumkin. Rivojlanish har kuni mukammal intizomni talab qilmaydi. Muhimi, chalg‘igandan yoki tushkunlikka tushgandan keyin muhim vazifalarga qayta kirishish qobiliyatini rivojlantirishdir. Uzoq muddatda ongli ravishda bajarilgan kichik harakatlar vaqti-vaqti bilan paydo bo‘ladigan kuchli motivatsiyadan ham samaraliroq bo‘lishi mumkin."
    ],

    vocab: [
      ["procrastination", "ishni ortga surish, prokrastinatsiya"],
      ["considerably", "sezilarli darajada"],
      ["immediate rewards", "darhol olinadigan mukofotlar"],
      ["temporal discounting", "vaqtga bog‘liq qadrsizlanish"],
      ["perfectionism", "mukammallikka intilish"],
      ["postpone", "kechiktirmoq, ortga surmoq"],
      ["overwhelming", "haddan tashqari og‘ir yoki katta tuyuladigan"],
      ["deadline", "yakuniy muddat"],
      ["emotional obstacles", "hissiy to‘siqlar"],
      ["rely on", "tayanmoq"],
      ["manageable", "boshqarish mumkin bo‘lgan"],
      ["deliberate action", "ongli ravishda bajarilgan harakat"],
      ["emotional triggers", "hissiy qo‘zg‘atuvchi omillar"],
      ["avoidance", "qochish, chetlab o‘tish"],
      ["consistent action", "izchil harakat"]
    ],

    mcq: [
      {
        question: "What is the main argument presented in the passage?",
        options: [
          "Procrastination is mainly caused by a lack of intelligence.",
          "Procrastination is often connected to emotional regulation rather than simply poor time management.",
          "People who procrastinate are unable to establish long-term goals."
        ],
        answer: 1
      },
      {
        question: "What does temporal discounting describe?",
        options: [
          "The tendency to prefer immediate rewards over more distant benefits.",
          "The ability to estimate how long a task will take.",
          "The habit of completing difficult tasks before easy ones."
        ],
        answer: 0
      },
      {
        question: "Why can perfectionism contribute to procrastination?",
        options: [
          "It makes people lose interest in all their personal goals.",
          "It encourages people to complete tasks too quickly.",
          "The fear of producing imperfect work can make starting a task uncomfortable."
        ],
        answer: 2
      },
      {
        question: "What can be inferred from the example of starting exercise next Monday?",
        options: [
          "Future motivation is generally stronger than present motivation.",
          "Expecting future motivation to solve a problem may lead to repeated delays.",
          "Physical exercise is less important than academic activities."
        ],
        answer: 1
      },
      {
        question: "Why does breaking a large project into smaller stages help?",
        options: [
          "It removes the need for long-term planning.",
          "It guarantees that the entire project will be completed immediately.",
          "It makes the task feel more manageable and progress easier to recognise."
        ],
        answer: 2
      },
      {
        question: "What does the author suggest is more valuable than occasional intense motivation?",
        options: [
          "Small, deliberate actions repeated consistently over time.",
          "Waiting until a person feels completely confident.",
          "Creating increasingly detailed schedules without changing habits."
        ],
        answer: 0
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Procrastination can be an attempt to manage unpleasant {{emotions}} rather than a simple failure to manage time.",
        "The brain often prefers immediate pleasure because of a tendency known as {{temporal discounting}}.",
        "Perfectionism may prevent people from beginning because they fear producing {{imperfect}} work.",
        "Breaking large projects into smaller stages makes progress easier to {{recognise}}."
      ]
    }
  },

  {
    id: "b2-3",
    level: "B2",
    title: "The Science of Making Better Decisions",

    text: [
      "Every day, people make hundreds of decisions, ranging from insignificant choices about what to eat to life-changing decisions about education, careers, and relationships. Although we often assume that our choices are based on careful reasoning, psychological research suggests that the decision-making process is far more complicated. The human brain constantly processes information, evaluates possibilities, and attempts to predict outcomes. However, because analysing every available detail would require an enormous amount of time and energy, the mind frequently relies on mental shortcuts. These shortcuts can be useful, but they may also lead us towards inaccurate conclusions.",

      "One important concept in decision-making is cognitive bias. A cognitive bias is a systematic pattern of thinking that can influence how people interpret information and reach conclusions. For instance, confirmation bias occurs when individuals pay more attention to information that supports their existing beliefs while overlooking evidence that challenges them. Imagine someone who strongly believes that a particular career guarantees financial success. They may remember stories about wealthy professionals but ignore examples of people in the same field who struggle financially. Consequently, their judgement becomes influenced by selective information rather than a balanced examination of reality.",

      "Emotions also have a considerable influence on the choices people make. Fear may encourage someone to avoid a valuable opportunity because the possibility of failure seems overwhelming. Excitement, on the other hand, can lead individuals to underestimate risks and make impulsive commitments. This does not mean that emotions should be completely excluded from decision-making. They can provide important signals about personal values, concerns, and priorities. The challenge is to recognise emotional reactions without allowing them to dominate the entire process. Taking a short break before making a significant decision can sometimes create enough distance to evaluate a situation more objectively.",

      "Another difficulty is that people often struggle to assess probabilities accurately. When an event receives extensive media coverage, it may appear more common than it actually is. This is related to the availability heuristic, a mental shortcut in which people estimate how likely something is based on how easily examples come to mind. For example, after hearing several reports about a plane accident, a person might become unusually afraid of flying, even though the number of memorable news stories does not necessarily reflect the actual level of risk. Understanding the difference between memorable information and reliable statistical evidence can therefore improve judgement.",

      "Fortunately, better decision-making is a skill that can be developed. One effective approach is to identify the real problem before searching for solutions. People sometimes rush into action without questioning whether they have correctly understood the situation. Another useful method is to consider several possible outcomes rather than focusing exclusively on the most attractive one. Seeking advice from individuals with different experiences can also reveal weaknesses in our assumptions. However, advice should not automatically be accepted as fact. It is important to examine the reasoning behind it and consider whether the information is relevant to the decision being made.",

      "Ultimately, making better decisions does not mean eliminating uncertainty or predicting the future perfectly. Many important choices must be made with incomplete information, and even carefully considered decisions can produce unexpected results. What matters is developing a reliable process: gathering relevant evidence, recognising personal biases, considering alternative perspectives, and being willing to revise an opinion when new information becomes available. A good decision is not necessarily one that produces the best possible outcome every time. It is one that is reasonable given the information available at the moment it is made."
    ],

    translation: [
      "Har kuni insonlar yuzlab qarorlar qabul qilishadi. Bu qarorlar nima yeyish haqidagi ahamiyatsiz tanlovlardan tortib, ta'lim, kasb va munosabatlarga oid hayotni o‘zgartiruvchi qarorlargacha bo‘lishi mumkin. Tanlovlarimiz puxta mantiqiy fikrlashga asoslangan deb hisoblashga moyil bo‘lsak-da, psixologik tadqiqotlar qaror qabul qilish jarayoni ancha murakkab ekanini ko‘rsatadi. Inson miyasi doimiy ravishda ma'lumotlarni qayta ishlaydi, imkoniyatlarni baholaydi va natijalarni oldindan taxmin qilishga harakat qiladi. Biroq mavjud barcha tafsilotlarni tahlil qilish juda ko‘p vaqt va energiya talab qilgani sababli, ongimiz ko‘pincha fikrlashdagi qisqa yo‘llarga tayanadi. Bu usullar foydali bo‘lishi mumkin, ammo ular bizni noto‘g‘ri xulosalarga ham olib kelishi mumkin.",

      "Qaror qabul qilishdagi muhim tushunchalardan biri — kognitiv xatolikdir. Kognitiv xatolik insonlarning ma'lumotlarni qanday talqin qilishi va xulosaga kelishiga ta'sir qiladigan tizimli fikrlash moyilligidir. Masalan, tasdiqlashga moyillik insonlar mavjud e'tiqodlarini qo‘llab-quvvatlaydigan ma'lumotlarga ko‘proq e'tibor berib, ularga qarshi dalillarni e'tiborsiz qoldirganida yuz beradi. Muayyan kasb moliyaviy muvaffaqiyatni kafolatlaydi deb qat'iy ishonadigan insonni tasavvur qiling. U boy mutaxassislar haqidagi hikoyalarni eslab qolishi, ammo ayni sohada moliyaviy qiyinchiliklarga duch kelayotgan insonlar misollarini e'tiborsiz qoldirishi mumkin. Natijada, uning qarori vaziyatni xolis baholashdan ko‘ra tanlab olingan ma'lumotlar ta'sirida shakllanadi.",

      "Hissiyotlar ham insonlar qabul qiladigan qarorlarga sezilarli ta'sir ko‘rsatadi. Qo‘rquv insonni muvaffaqiyatsizlik ehtimoli haddan tashqari qo‘rqinchli tuyulgani sababli qimmatli imkoniyatdan voz kechishga undashi mumkin. Hayajon esa aksincha, insonlarni xavflarni yetarlicha baholamaslikka va shoshqaloq majburiyatlarni olishga olib kelishi mumkin. Bu qaror qabul qilishda hissiyotlarni butunlay chetga chiqarish kerak degani emas. Ular shaxsiy qadriyatlar, xavotirlar va ustuvorliklar haqida muhim signallar berishi mumkin. Muammo — hissiy reaksiyalarni tan olish, lekin ularning butun jarayonni boshqarishiga yo‘l qo‘ymaslikdir. Muhim qarordan oldin qisqa tanaffus qilish ba'zan vaziyatni xolisroq baholash uchun yetarli masofa yaratadi.",

      "Yana bir qiyinchilik shundaki, insonlar ehtimolliklarni ko‘pincha aniq baholashga qiynalishadi. Biror voqea ommaviy axborot vositalarida keng yoritilsa, u aslida mavjud bo‘lganidan ko‘ra ko‘proq uchraydigandek tuyulishi mumkin. Bu mavjudlik evristikasi bilan bog‘liq: bunda insonlar biror hodisaning ehtimolini xayoliga qanchalik oson misollar kelishiga qarab baholashadi. Masalan, samolyot halokati haqida bir nechta xabar eshitgan inson uchishdan odatdagidan ko‘proq qo‘rqishi mumkin. Holbuki, yodda qoladigan yangiliklar soni xavfning haqiqiy darajasini aks ettirishi shart emas. Shuning uchun esda qolarli ma'lumotlar bilan ishonchli statistik dalillar o‘rtasidagi farqni tushunish to‘g‘ri xulosa chiqarishga yordam beradi.",

      "Yaxshiyamki, yaxshiroq qaror qabul qilish rivojlantirish mumkin bo‘lgan ko‘nikmadir. Samarali yondashuvlardan biri yechim izlashdan oldin asl muammoni aniqlashdir. Ba'zan insonlar vaziyatni to‘g‘ri tushungan-tushunmaganini tekshirmasdan harakatga kirishishadi. Yana bir foydali usul — faqat eng jozibali natijaga e'tibor qaratish o‘rniga, bir nechta ehtimoliy natijalarni ko‘rib chiqishdir. Turli tajribaga ega insonlardan maslahat olish ham taxminlarimizdagi zaif tomonlarni ko‘rsatishi mumkin. Biroq maslahatni avtomatik ravishda haqiqat deb qabul qilmaslik kerak. Uning ortidagi fikrlashni tekshirish va ma'lumot qabul qilinayotgan qarorga qanchalik mos ekanini hisobga olish muhim.",

      "Oxir-oqibat, yaxshiroq qaror qabul qilish noaniqlikni yo‘q qilish yoki kelajakni mukammal bashorat qilish degani emas. Ko‘plab muhim tanlovlar to‘liq bo‘lmagan ma'lumotlar asosida amalga oshiriladi va hatto puxta o‘ylangan qarorlar ham kutilmagan natijalarga olib kelishi mumkin. Muhimi, ishonchli jarayonni shakllantirishdir: tegishli dalillarni yig‘ish, shaxsiy fikrlash xatolarini tan olish, muqobil qarashlarni hisobga olish va yangi ma'lumot paydo bo‘lganda fikrni qayta ko‘rib chiqishga tayyor bo‘lish. Yaxshi qaror har safar eng yaxshi natijani beradigan qaror bo‘lishi shart emas. U qabul qilingan paytdagi mavjud ma'lumotlarga asoslangan oqilona qarordir."
    ],

    vocab: [
      ["insignificant", "ahamiyatsiz, arzimas"],
      ["reasoning", "mantiqiy fikrlash"],
      ["mental shortcuts", "fikrlashdagi qisqa yo‘llar"],
      ["cognitive bias", "kognitiv xatolik, fikrlash moyilligi"],
      ["confirmation bias", "tasdiqlashga moyillik"],
      ["overlook", "e'tiborsiz qoldirmoq"],
      ["impulsive", "shoshqaloq, o‘ylamasdan qilingan"],
      ["objectively", "xolis ravishda"],
      ["availability heuristic", "mavjudlik evristikasi"],
      ["probability", "ehtimollik"],
      ["statistical evidence", "statistik dalil"],
      ["assumption", "taxmin, faraz"],
      ["alternative perspective", "muqobil nuqtayi nazar"],
      ["incomplete information", "to‘liq bo‘lmagan ma'lumot"],
      ["revise an opinion", "fikrni qayta ko‘rib chiqmoq"]
    ],

    mcq: [
      {
        question: "Why does the human brain rely on mental shortcuts?",
        options: [
          "Because analysing every detail would require considerable time and energy.",
          "Because people are naturally unable to understand complex information.",
          "Because mental shortcuts always produce accurate conclusions."
        ],
        answer: 0
      },
      {
        question: "What is the main characteristic of confirmation bias?",
        options: [
          "Rejecting all information from unfamiliar sources.",
          "Giving greater attention to information that supports existing beliefs.",
          "Changing opinions whenever someone disagrees."
        ],
        answer: 1
      },
      {
        question: "What does the author suggest about emotions in decision-making?",
        options: [
          "They should always be ignored when making important choices.",
          "They are more reliable than statistical evidence.",
          "They provide useful signals but should not completely control decisions."
        ],
        answer: 2
      },
      {
        question: "Why might extensive media coverage distort someone's perception of risk?",
        options: [
          "It can make memorable events seem more common than they actually are.",
          "It always provides inaccurate information about dangerous events.",
          "It prevents people from remembering their previous experiences."
        ],
        answer: 0
      },
      {
        question: "What can be inferred about seeking advice from others?",
        options: [
          "Advice is most valuable when it confirms what someone already believes.",
          "Different perspectives can expose weaknesses, but advice still needs evaluation.",
          "People should allow experienced individuals to make all important decisions."
        ],
        answer: 1
      },
      {
        question: "According to the passage, what makes a decision reasonable?",
        options: [
          "It guarantees the most successful possible outcome.",
          "It eliminates uncertainty before any action is taken.",
          "It is based on the information available when the decision is made."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "The brain uses mental shortcuts because analysing every detail requires significant time and {{energy}}.",
        "Confirmation bias encourages people to overlook evidence that challenges their existing {{beliefs}}.",
        "The availability heuristic influences how people estimate the {{probability}} of an event.",
        "A reliable decision-making process includes gathering evidence and considering alternative {{perspectives}}."
      ]
    }
  },

  {
    id: "b2-4",
    level: "B2",
    title: "How Our Childhood Shapes Our Future",

    text: [
      "Long after people leave their childhood homes, memories of their early experiences can continue to influence the way they understand the world. A person's first relationships, family environment, and everyday experiences contribute to the development of their personality. Some adults find it easy to trust others, while others struggle with insecurity or fear of rejection. These differences may partly be connected to experiences from childhood. However, understanding this relationship requires more than assuming that everything a person becomes was determined during their early years. Childhood provides an important foundation, but it does not write the entire story of someone's life.",

      "One of the most influential aspects of early development is the relationship between children and their caregivers. Psychologists have studied attachment, which describes the emotional bond that develops between a child and the people responsible for their care. When children regularly experience attention, protection, and emotional support, they may develop a stronger sense of security. This can help them build healthy relationships later in life. In contrast, unpredictable or emotionally distant caregiving may make it more difficult for some individuals to trust others. Nevertheless, attachment patterns are not permanent labels. Relationships and experiences throughout life can gradually influence how people connect with others.",

      "The family environment also plays a significant role in shaping a child's beliefs and behaviour. Children often learn not only from what adults tell them but also from what they observe. For example, a child who regularly sees family members discussing disagreements respectfully may learn to handle conflict constructively. Similarly, growing up in an environment where mistakes are treated as opportunities to learn can encourage curiosity and independence. However, constant criticism or unrealistic expectations may cause some children to become excessively concerned about disappointing others. These early patterns can influence how individuals approach challenges, although their effects differ from person to person.",

      "Education and social experiences outside the home are equally important. Schools, friendships, neighbourhoods, and cultural expectations expose children to different perspectives and opportunities. A supportive teacher, for instance, may recognise an ability that a child has not yet discovered in themselves. On the other hand, repeated experiences of exclusion or unfair treatment can affect a young person's confidence and sense of belonging. Access to books, technology, safe public spaces, and quality education can also influence the opportunities available to children. Therefore, childhood development is not simply a private family matter; it is connected to wider social and economic conditions.",

      "Although early experiences can have lasting consequences, people are not powerless to change their behaviour. As individuals mature, they gain opportunities to reflect on their habits, question inherited beliefs, and develop healthier ways of responding to difficulties. Education, meaningful friendships, professional support, and new responsibilities can all contribute to personal transformation. Someone who grew up believing that failure is shameful, for example, may eventually discover that mistakes are a necessary part of learning. Recognising the origins of a particular behaviour can be useful, but understanding its causes should not become an excuse for refusing to change.",

      "Ultimately, childhood should be understood as an important influence rather than an unchangeable prediction of the future. Early experiences may shape our expectations, emotional responses, and opportunities, but personal development continues throughout adulthood. This perspective also highlights the responsibility societies have towards younger generations. Providing children with safety, encouragement, education, and opportunities to explore their abilities can influence the kind of adults they become. At the same time, adults should remember that their past does not have to define every future decision. People can acknowledge where they come from while still taking responsibility for the direction in which they choose to go."
    ],

    translation: [
      "Insonlar bolalik uylarini tark etganlaridan ancha vaqt o‘tgach ham, ilk tajribalari haqidagi xotiralar ularning dunyoni qanday tushunishiga ta'sir qilishda davom etishi mumkin. Insonning dastlabki munosabatlari, oilaviy muhiti va kundalik tajribalari uning shaxsiyati shakllanishiga hissa qo‘shadi. Ayrim katta yoshli insonlar boshqalarga oson ishonishadi, boshqalari esa o‘ziga ishonchsizlik yoki rad etilish qo‘rquvi bilan kurashishadi. Bu farqlar qisman bolalikdagi tajribalar bilan bog‘liq bo‘lishi mumkin. Biroq bu munosabatni tushunish uchun insonning kelajakdagi barcha xususiyatlari bolalik davridayoq belgilangan deb taxmin qilish yetarli emas. Bolalik muhim poydevor yaratadi, ammo inson hayotining butun hikoyasini yozib bermaydi.",

      "Ilk rivojlanishning eng ta'sirli jihatlaridan biri bola va unga g‘amxo‘rlik qiluvchi insonlar o‘rtasidagi munosabatdir. Psixologlar bog‘lanish hodisasini o‘rganishgan. Bu bola bilan uning parvarishi uchun mas'ul insonlar o‘rtasida shakllanadigan hissiy aloqani anglatadi. Bolalar muntazam ravishda e'tibor, himoya va hissiy qo‘llab-quvvatlashni his qilishsa, ularda kuchliroq xavfsizlik tuyg‘usi shakllanishi mumkin. Bu keyinchalik sog‘lom munosabatlar qurishlariga yordam beradi. Aksincha, oldindan aytib bo‘lmaydigan yoki hissiy jihatdan uzoq munosabatlar ayrim insonlar uchun boshqalarga ishonishni qiyinlashtirishi mumkin. Shunga qaramay, bog‘lanish shakllari doimiy tamg‘a emas. Hayot davomida yuz beradigan munosabatlar va tajribalar insonlarning boshqalar bilan aloqa o‘rnatish usulini asta-sekin o‘zgartirishi mumkin.",

      "Oilaviy muhit ham bolaning e'tiqodlari va xulq-atvorini shakllantirishda muhim rol o‘ynaydi. Bolalar nafaqat kattalarning aytganlaridan, balki ularning xatti-harakatlarini kuzatish orqali ham o‘rganishadi. Masalan, oila a'zolarining kelishmovchiliklarni hurmat bilan muhokama qilayotganini muntazam ko‘rgan bola nizolarni konstruktiv tarzda hal qilishni o‘rganishi mumkin. Xatolar o‘rganish imkoniyati sifatida qabul qilinadigan muhitda ulg‘ayish ham qiziquvchanlik va mustaqillikni rivojlantirishi mumkin. Biroq doimiy tanqid yoki haqiqatga to‘g‘ri kelmaydigan talablar ayrim bolalarda boshqalarni hafsalasini pir qilishdan ortiqcha xavotirlanishiga sabab bo‘lishi mumkin. Bu dastlabki odatlar insonlarning qiyinchiliklarga munosabatiga ta'sir qilishi mumkin, ammo ularning ta'siri har bir insonda turlicha namoyon bo‘ladi.",

      "Uydan tashqaridagi ta'lim va ijtimoiy tajribalar ham xuddi shunday muhimdir. Maktablar, do‘stlik munosabatlari, mahallalar va madaniy talablar bolalarni turli qarashlar va imkoniyatlar bilan tanishtiradi. Masalan, qo‘llab-quvvatlovchi o‘qituvchi bolaning o‘zida hali kashf etmagan qobiliyatini payqashi mumkin. Boshqa tomondan, chetlatilish yoki adolatsiz munosabatni qayta-qayta boshdan kechirish yosh insonning o‘ziga ishonchi va jamoaga tegishlilik tuyg‘usiga ta'sir qilishi mumkin. Kitoblar, texnologiyalar, xavfsiz jamoat joylari va sifatli ta'limdan foydalanish imkoniyati ham bolalar uchun mavjud bo‘lgan imkoniyatlarga ta'sir ko‘rsatadi. Demak, bolalikdagi rivojlanish faqat oilaning shaxsiy masalasi emas; u kengroq ijtimoiy va iqtisodiy sharoitlar bilan ham bog‘liq.",

      "Ilk tajribalar uzoq davom etadigan oqibatlarga ega bo‘lishi mumkinligiga qaramay, insonlar o‘z xulq-atvorini o‘zgartirish imkoniyatidan mahrum emaslar. Inson ulg‘aygani sari o‘z odatlarini tahlil qilish, meros bo‘lib qolgan qarashlarini shubha ostiga olish va qiyinchiliklarga sog‘lomroq munosabat bildirish usullarini rivojlantirish imkoniyatiga ega bo‘ladi. Ta'lim, mazmunli do‘stlik, professional yordam va yangi mas'uliyatlar shaxsiy o‘zgarishga hissa qo‘shishi mumkin. Masalan, muvaffaqiyatsizlik uyatli deb hisoblab ulg‘aygan inson keyinchalik xatolar o‘rganishning zarur qismi ekanini tushunishi mumkin. Muayyan xatti-harakatning kelib chiqishini anglash foydali, ammo uning sabablarini tushunish o‘zgarishdan bosh tortish uchun bahonaga aylanmasligi kerak.",

      "Oxir-oqibat, bolalikni kelajakning o‘zgarmas bashorati emas, balki muhim ta'sir etuvchi omil sifatida tushunish kerak. Ilk tajribalar kutishlarimiz, hissiy reaksiyalarimiz va imkoniyatlarimizni shakllantirishi mumkin, ammo shaxsiy rivojlanish katta yoshda ham davom etadi. Bu qarash jamiyatlarning yosh avlod oldidagi mas'uliyatini ham ko‘rsatadi. Bolalarga xavfsizlik, dalda, ta'lim va o‘z qobiliyatlarini sinab ko‘rish imkoniyatini berish ularning qanday katta inson bo‘lib yetishishiga ta'sir qilishi mumkin. Shu bilan birga, kattalar o‘tmishi kelajakdagi har bir qarorini belgilab qo‘yishi shart emasligini yodda tutishlari kerak. Insonlar qayerdan kelganini tan olgan holda ham o‘zlari tanlagan yo‘nalishda harakat qilish mas'uliyatini o‘z zimmalariga olishlari mumkin."
    ],

    vocab: [
      ["foundation", "poydevor, asos"],
      ["insecurity", "o‘ziga ishonchsizlik"],
      ["caregiver", "bolaga g‘amxo‘rlik qiluvchi inson"],
      ["attachment", "hissiy bog‘lanish"],
      ["emotional support", "hissiy qo‘llab-quvvatlash"],
      ["unpredictable", "oldindan aytib bo‘lmaydigan"],
      ["constructively", "konstruktiv tarzda, foydali yo‘l bilan"],
      ["excessively", "haddan tashqari"],
      ["sense of belonging", "tegishlilik hissi"],
      ["exclusion", "chetlatish, chetda qoldirish"],
      ["inherited beliefs", "avloddan o‘tgan qarashlar"],
      ["personal transformation", "shaxsiy o‘zgarish"],
      ["lasting consequences", "uzoq davom etadigan oqibatlar"],
      ["acknowledge", "tan olmoq, e'tirof etmoq"],
      ["responsibility", "mas'uliyat"]
    ],

    mcq: [
      {
        question: "What is the main message of the passage?",
        options: [
          "Adult personality is entirely determined by family experiences.",
          "Childhood influences development, but people can continue changing throughout life.",
          "Social experiences outside the family have little influence on children."
        ],
        answer: 1
      },
      {
        question: "What may children develop when caregivers provide consistent emotional support?",
        options: [
          "A stronger sense of security.",
          "A permanent fear of unfamiliar situations.",
          "A complete independence from other people."
        ],
        answer: 0
      },
      {
        question: "Why does the author mention children observing adults?",
        options: [
          "To argue that children should copy every adult behaviour.",
          "To demonstrate that family rules are more important than education.",
          "To explain how behaviour can be learned through observation."
        ],
        answer: 2
      },
      {
        question: "What can be inferred about a supportive teacher?",
        options: [
          "Teachers can replace the influence of family relationships entirely.",
          "A teacher may help a child recognise abilities they had not previously noticed.",
          "Children only develop confidence through academic achievement."
        ],
        answer: 1
      },
      {
        question: "What does the passage suggest about understanding the causes of past behaviour?",
        options: [
          "It can support personal growth, but should not become an excuse to avoid change.",
          "It proves that people cannot be responsible for their actions.",
          "It makes professional support unnecessary."
        ],
        answer: 0
      },
      {
        question: "Which statement best reflects the author's conclusion?",
        options: [
          "People should completely forget their childhood experiences.",
          "A person's future is fixed by the environment in which they were born.",
          "People can recognise their past while taking responsibility for their future."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Childhood experiences contribute to the development of a person's {{personality}}.",
        "Consistent attention and protection may help children develop a sense of {{security}}.",
        "Repeated exclusion can affect a young person's confidence and sense of {{belonging}}.",
        "Recognising past behaviour can support personal growth, but should not become an {{excuse}} for refusing to change."
      ]
    }
  },

  {
    id: "b2-5",
    level: "B2",
    title: "The Power of Critical Thinking",

    text: [
      "We live in a world where information is available almost everywhere. A few seconds of searching can reveal thousands of articles, videos, opinions, and explanations about almost any subject. Although this access to information creates valuable opportunities, it also introduces a serious challenge: knowing what to believe. Not every confident statement is accurate, and not every widely shared idea is supported by reliable evidence. In this environment, the ability to think critically has become increasingly important. Critical thinking does not mean rejecting everything or constantly disagreeing with others. Rather, it involves examining information carefully before accepting it as true.",

      "One of the foundations of critical thinking is the ability to distinguish between facts, opinions, and assumptions. A fact can be supported by evidence, while an opinion expresses someone's personal judgement or interpretation. An assumption, however, is something accepted as true without sufficient examination. These categories can sometimes overlap, particularly when people present opinions as if they were established facts. For example, a statement claiming that a particular educational method is the best may sound convincing, but its accuracy depends on what evidence supports it and which students are being considered. Asking what a statement is based on can prevent people from accepting conclusions too quickly.",

      "Another essential skill is evaluating the quality of sources. Information from an experienced researcher, an official institution, or a recognised scientific publication may be more reliable than an anonymous social media post. Nevertheless, even respected sources should not be accepted without examination. Readers need to consider who produced the information, what evidence was used, whether the findings have been independently confirmed, and whether the source has any possible conflicts of interest. A professional title or impressive website design does not automatically guarantee accuracy. Reliable conclusions depend on the strength of the evidence rather than the appearance or popularity of the person presenting it.",

      "Critical thinking also requires recognising how arguments are constructed. A strong argument usually connects a clear claim with relevant evidence and logical reasoning. A weak argument may rely on emotional language, exaggerated examples, or personal attacks instead of addressing the actual issue. For instance, saying that a proposal must be correct simply because a famous person supports it does not provide meaningful evidence. Similarly, presenting only two possible choices when other alternatives exist can create a misleading impression. Learning to identify these weaknesses helps individuals participate in discussions without being easily influenced by persuasive but unreliable statements.",

      "However, critical thinking is not simply a tool for identifying mistakes in other people's reasoning. It also requires intellectual humility: the willingness to recognise that our own knowledge may be incomplete and that our beliefs could be wrong. People sometimes defend an opinion because they have invested time, effort, or personal identity in it. Changing their minds may therefore feel uncomfortable, even when new evidence suggests that their original position was inaccurate. A thoughtful person should be prepared to reconsider an argument, acknowledge uncertainty, and adjust a conclusion when stronger information becomes available. Being willing to change one's mind is not necessarily a sign of weakness; it can demonstrate intellectual maturity.",

      "Ultimately, critical thinking is a habit that develops through regular practice rather than something people automatically acquire with age or education. It begins with asking better questions, checking sources, examining evidence, and considering alternative explanations. In professional environments, these abilities can improve problem-solving and reduce costly mistakes. In personal life, they can help people make informed decisions and avoid manipulation. Perhaps most importantly, critical thinking allows individuals to remain curious without becoming easily convinced. The goal is not to know everything, but to develop a reliable method for deciding what deserves our trust and why."
    ],

    translation: [
      "Biz ma'lumot deyarli hamma joyda mavjud bo‘lgan dunyoda yashayapmiz. Bir necha soniyalik qidiruvning o‘zi deyarli har qanday mavzu bo‘yicha minglab maqolalar, videolar, fikrlar va izohlarni topishga yordam beradi. Ma'lumotlarga bunday kirish imkoniyati qimmatli imkoniyatlar yaratishiga qaramay, jiddiy bir muammoni ham yuzaga keltiradi: nimaga ishonish kerakligini aniqlash. Ishonch bilan aytilgan har bir gap ham to‘g‘ri emas va keng tarqalgan har bir g‘oya ham ishonchli dalillar bilan tasdiqlanmagan. Bunday sharoitda tanqidiy fikrlash qobiliyati tobora muhim ahamiyat kasb etmoqda. Tanqidiy fikrlash hamma narsani rad etish yoki boshqalar bilan doimiy ravishda bahslashish degani emas. Aksincha, u ma'lumotni haqiqat sifatida qabul qilishdan oldin sinchiklab tekshirishni anglatadi.",

      "Tanqidiy fikrlashning asoslaridan biri faktlar, fikrlar va taxminlarni bir-biridan ajrata olishdir. Fakt dalillar bilan tasdiqlanishi mumkin, fikr esa insonning shaxsiy bahosi yoki talqinini ifodalaydi. Taxmin esa yetarlicha tekshirilmasdan haqiqat sifatida qabul qilingan narsadir. Ayniqsa, insonlar fikrlarini isbotlangan faktlardek taqdim etganlarida, bu toifalar bir-biriga aralashib ketishi mumkin. Masalan, muayyan ta'lim usuli eng yaxshi ekanini da'vo qiluvchi gap ishonarli tuyulishi mumkin. Biroq uning to‘g‘riligi qanday dalillar bilan qo‘llab-quvvatlanishi va qaysi o‘quvchilar nazarda tutilayotganiga bog‘liq. Biror gap nimaga asoslanganini so‘rash xulosalarni shoshilinch qabul qilishning oldini olishi mumkin.",

      "Yana bir muhim ko‘nikma — manbalarning sifatini baholashdir. Tajribali tadqiqotchi, rasmiy muassasa yoki tan olingan ilmiy nashrdan olingan ma'lumot anonim ijtimoiy tarmoq postiga qaraganda ishonchliroq bo‘lishi mumkin. Shunga qaramay, hatto hurmatga sazovor manbalarni ham tekshirmasdan qabul qilmaslik kerak. O‘quvchilar ma'lumotni kim tayyorlagani, qanday dalillardan foydalanilgani, natijalar mustaqil ravishda tasdiqlangan-tasdiqlanmagani va manbada manfaatlar to‘qnashuvi ehtimoli bor-yo‘qligini hisobga olishlari kerak. Kasbiy unvon yoki ta'sirchan veb-sayt dizayni aniqlikni avtomatik ravishda kafolatlamaydi. Ishonchli xulosalar ma'lumotni taqdim etayotgan insonning tashqi ko‘rinishi yoki mashhurligiga emas, dalillarning kuchiga bog‘liq.",

      "Tanqidiy fikrlash, shuningdek, dalillar qanday tuzilishini anglashni talab qiladi. Kuchli dalil odatda aniq da'voni tegishli dalillar va mantiqiy fikrlash bilan bog‘laydi. Zaif dalil esa haqiqiy masalani muhokama qilish o‘rniga hissiy so‘zlar, bo‘rttirilgan misollar yoki shaxsiy hujumlarga tayanishi mumkin. Masalan, mashhur inson qo‘llab-quvvatlagani uchungina bir taklif to‘g‘ri ekanini aytish mazmunli dalil hisoblanmaydi. Xuddi shuningdek, boshqa muqobil variantlar mavjud bo‘lsa-da, faqat ikkita tanlovni ko‘rsatish noto‘g‘ri tasavvur yaratishi mumkin. Bunday zaif tomonlarni aniqlashni o‘rganish insonlarga ishonchsiz, ammo ishontiruvchi gaplar ta'siriga oson tushmasdan munozaralarda qatnashish imkonini beradi.",

      "Biroq tanqidiy fikrlash faqat boshqalarning fikrlashidagi xatolarni aniqlash vositasi emas. U intellektual kamtarlikni ham talab qiladi: o‘z bilimlarimiz to‘liq bo‘lmasligi va qarashlarimiz noto‘g‘ri bo‘lishi mumkinligini tan olishga tayyorlikni. Ba'zan insonlar biror fikrni himoya qilishadi, chunki unga vaqt, kuch yoki shaxsiy o‘zligini bog‘lab qo‘yishgan. Shu sababli yangi dalillar dastlabki qarash noto‘g‘ri ekanini ko‘rsatsa ham, fikrini o‘zgartirish ularga noqulay tuyulishi mumkin. Mulohazali inson dalilni qayta ko‘rib chiqishga, noaniqlikni tan olishga va kuchliroq ma'lumot paydo bo‘lganda xulosasini o‘zgartirishga tayyor bo‘lishi kerak. Fikrini o‘zgartirishga tayyorlik zaiflik belgisi bo‘lishi shart emas; aksincha, u intellektual yetuklikni namoyon qilishi mumkin.",

      "Oxir-oqibat, tanqidiy fikrlash yosh yoki ta'lim bilan avtomatik ravishda shakllanadigan narsa emas, balki muntazam mashq orqali rivojlanadigan odatdir. U yaxshiroq savollar berish, manbalarni tekshirish, dalillarni o‘rganish va muqobil izohlarni hisobga olishdan boshlanadi. Kasbiy muhitda bu qobiliyatlar muammolarni hal qilishni yaxshilashi va qimmatga tushadigan xatolarni kamaytirishi mumkin. Shaxsiy hayotda esa ular insonlarga ongli qarorlar qabul qilish va manipulyatsiyadan qochishda yordam beradi. Ehtimol, eng muhimi, tanqidiy fikrlash insonlarga qiziquvchan bo‘lib qolish, ammo har qanday gapga oson ishonmaslik imkonini beradi. Maqsad hamma narsani bilish emas, balki nimaga va nima sababdan ishonish kerakligini aniqlashning ishonchli usulini rivojlantirishdir."
    ],

    vocab: [
      ["critical thinking", "tanqidiy fikrlash"],
      ["reliable evidence", "ishonchli dalil"],
      ["distinguish", "farqlamoq, ajratmoq"],
      ["assumption", "taxmin, faraz"],
      ["established fact", "isbotlangan fakt"],
      ["evaluate", "baholamoq"],
      ["conflict of interest", "manfaatlar to‘qnashuvi"],
      ["logical reasoning", "mantiqiy fikrlash"],
      ["exaggerated", "bo‘rttirilgan"],
      ["misleading", "chalg‘ituvchi, noto‘g‘ri tasavvur beruvchi"],
      ["intellectual humility", "intellektual kamtarlik"],
      ["acknowledge", "tan olmoq, e'tirof etmoq"],
      ["reconsider", "qayta ko‘rib chiqmoq"],
      ["intellectual maturity", "intellektual yetuklik"],
      ["manipulation", "manipulyatsiya, boshqarishga urinish"]
    ],

    mcq: [
      {
        question: "What is the main purpose of critical thinking according to the passage?",
        options: [
          "To disagree with popular opinions whenever possible.",
          "To examine information carefully before accepting it.",
          "To collect as much information as possible without evaluating it."
        ],
        answer: 1
      },
      {
        question: "What makes an assumption different from a fact?",
        options: [
          "An assumption is accepted without sufficient examination.",
          "An assumption is always based on scientific research.",
          "A fact represents someone's personal interpretation."
        ],
        answer: 0
      },
      {
        question: "Why should even respected sources be examined?",
        options: [
          "Because official institutions never provide reliable information.",
          "Because scientific publications are usually based on personal opinions.",
          "Because credibility, evidence, and possible conflicts of interest still need consideration."
        ],
        answer: 2
      },
      {
        question: "What can be inferred about changing one's mind?",
        options: [
          "It usually demonstrates a lack of confidence.",
          "It can be a sign of intellectual maturity when stronger evidence appears.",
          "It is only necessary when other people disagree."
        ],
        answer: 1
      },
      {
        question: "Which of the following is an example of a weak argument?",
        options: [
          "A proposal is correct simply because a famous person supports it.",
          "A conclusion is supported by several independently verified studies.",
          "Different possible explanations are compared before reaching a conclusion."
        ],
        answer: 0
      },
      {
        question: "What does the author consider the ultimate goal of critical thinking?",
        options: [
          "Developing the ability to win every disagreement.",
          "Avoiding uncertainty by accepting the most popular explanation.",
          "Developing a reliable method for deciding what deserves our trust."
        ],
        answer: 2
      }
    ],

    notes: {
      title: "Complete the notes",
      items: [
        "Critical thinking involves examining information before accepting it as {{true}}.",
        "Confirmation of a claim requires relevant and reliable {{evidence}}.",
        "A strong argument connects a clear claim with evidence and logical {{reasoning}}.",
        "Being willing to reconsider an opinion can demonstrate intellectual {{maturity}}."
      ]
    }
  },

  {
    id: "b2-6",
    level: "B2",
    title: "Why People Fear Change",
    text: [
      "Change is a natural part of life, yet many people feel uncomfortable when their familiar routines are interrupted. Starting a new job, moving to another city, changing a relationship, or learning an unfamiliar skill can create anxiety. Even when people understand that change may improve their lives, they sometimes hesitate to take the first step. This reaction is not necessarily a sign of weakness. It is closely connected to the way the human mind responds to uncertainty. Familiar situations provide a sense of security because people know what to expect. By contrast, unfamiliar experiences require them to make new decisions without knowing exactly what will happen. The brain often interprets this lack of information as a possible threat, even when there is no immediate danger.",

      "One important reason people resist change is their desire for predictability. Daily routines reduce the number of decisions people have to make, allowing them to feel more in control of their environment. When something unexpected happens, that feeling of control may disappear. Psychologists sometimes describe this response as an attempt to protect psychological safety. For example, an employee may remain in an unsatisfying position because the salary and responsibilities are familiar. Although a different job could offer better opportunities, it also involves risks: a new manager, unfamiliar colleagues, and the possibility of failure. In this situation, the person may focus more on what could go wrong than on what could go right. This tendency makes the familiar option appear safer, even when it is not necessarily better.",

      "Past experiences can also influence how people react to future changes. Someone who has experienced a painful disappointment may become especially cautious when facing a similar situation. Their mind may connect new opportunities with previous negative outcomes, even if the circumstances are different. In some cases, this creates an emotional barrier that prevents them from exploring alternatives. However, people do not always recognise the influence of their past. They may believe they are making a purely logical decision when their reaction is partly shaped by fear or memory. Understanding these patterns does not mean ignoring past difficulties. Instead, it means examining whether an earlier experience is providing useful information or unfairly limiting present possibilities.",

      "Another factor is the fear of losing one's identity. People often build their self-image around familiar roles, abilities, and social groups. A person who has always been considered a successful student, for instance, may feel uncomfortable entering an environment where they are a beginner. Their confidence may depend on being good at something, so making mistakes can feel like losing an important part of themselves. Similar feelings can appear when someone changes careers, develops new interests, or questions beliefs they have held for years. The challenge is that personal growth often requires people to accept temporary discomfort. They must be willing to become inexperienced again before they can develop new abilities. This process can feel frustrating, but it is also a normal part of learning.",

      "Fortunately, people can develop a healthier relationship with change. One useful approach is to divide a large transition into smaller, manageable steps. Instead of immediately leaving a familiar job, someone might first research different career options, speak to experienced professionals, or complete a short course. These actions make an uncertain situation easier to understand. It is also helpful to distinguish between realistic risks and imagined problems. Planning cannot remove every difficulty, but it can reduce unnecessary anxiety. In addition, discussing concerns with trusted people may provide a different perspective. Their advice can help someone recognise opportunities that fear has made difficult to notice. Most importantly, people should avoid expecting themselves to feel completely confident before taking action. Confidence often develops through experience rather than appearing in advance.",

      "Ultimately, overcoming the fear of change does not mean making careless decisions or rejecting everything familiar. Some changes are unnecessary, and others require careful preparation. The goal is to remain open to possibilities while evaluating them thoughtfully. People who adapt successfully are not necessarily those who feel no fear; they are often those who learn how to act despite uncertainty. Life rarely provides complete guarantees, and waiting for perfect conditions can mean missing valuable opportunities. When people become more comfortable with learning, adjusting, and occasionally making mistakes, change becomes less like a threat and more like a chance to develop. The future may remain unpredictable, but the ability to respond thoughtfully is something people can gradually strengthen."
    ],
    translation: [
      "O'zgarish hayotning tabiiy bir qismidir, ammo ko'pchilik tanish kundalik tartibi buzilganda o'zini noqulay his qiladi. Yangi ish boshlash, boshqa shaharga ko'chish, munosabatlarni o'zgartirish yoki notanish ko'nikmani o'rganish xavotir uyg'otishi mumkin. Odamlar o'zgarish hayotini yaxshilashi mumkinligini tushunsa ham, ba'zan birinchi qadamni tashlashga ikkilanadi. Bu munosabat har doim ham zaiflik belgisi emas. U inson ongining noaniqlikka qanday munosabat bildirishiga chambarchas bog'liq. Tanish vaziyatlar xavfsizlik hissini beradi, chunki odamlar nimani kutishni biladi. Aksincha, notanish tajribalar nima sodir bo'lishini aniq bilmasdan yangi qarorlar qabul qilishni talab qiladi. Miya ba'zan bunday ma'lumot yetishmasligini, hatto bevosita xavf bo'lmasa ham, ehtimoliy tahdid sifatida qabul qiladi.",

      "Odamlarning o'zgarishga qarshilik ko'rsatishining muhim sabablaridan biri — oldindan nima bo'lishini bilish istagidir. Kundalik tartiblar qabul qilinishi kerak bo'lgan qarorlar sonini kamaytiradi va insonning atrof-muhit ustidan nazorati borligini his qilishiga yordam beradi. Kutilmagan hodisa yuz berganda esa bu nazorat hissi yo'qolishi mumkin. Psixologlar ba'zan bu munosabatni psixologik xavfsizlikni himoya qilishga urinish sifatida ta'riflaydi. Masalan, xodim maoshi va vazifalari tanish bo'lgani uchun o'ziga yoqmaydigan ishda qolishi mumkin. Boshqa ish yaxshiroq imkoniyatlar taklif qilishi mumkin, ammo u yangi rahbar, notanish hamkasblar va muvaffaqiyatsizlik ehtimoli kabi xavflarni ham o'z ichiga oladi. Bunday vaziyatda inson yaxshi natijalardan ko'ra yomon oqibatlarga ko'proq e'tibor qaratishi mumkin. Natijada tanish variant, hatto yaxshiroq bo'lmasa ham, xavfsizroq ko'rinadi.",

      "O'tmishdagi tajribalar ham insonning kelajakdagi o'zgarishlarga munosabatiga ta'sir qilishi mumkin. Og'riqli umidsizlikni boshdan kechirgan kishi shunga o'xshash vaziyatga duch kelganda ayniqsa ehtiyotkor bo'lib qolishi mumkin. Uning ongi yangi imkoniyatlarni avvalgi salbiy natijalar bilan bog'lashi mumkin, hatto vaziyatlar bir-biridan farq qilsa ham. Ba'zi hollarda bu insonning boshqa imkoniyatlarni o'rganishiga to'sqinlik qiladigan hissiy to'siqni yuzaga keltiradi. Biroq odamlar o'tmishining ta'sirini har doim ham anglayvermaydi. Ular faqat mantiqqa asoslangan qaror qabul qilyapman deb o'ylashi mumkin, aslida esa ularning munosabatiga qo'rquv yoki xotira ham ta'sir qiladi. Bu jarayonlarni tushunish o'tmishdagi qiyinchiliklarni inkor etish degani emas. Aksincha, avvalgi tajriba foydali ma'lumot beryaptimi yoki hozirgi imkoniyatlarni nohaq cheklayaptimi, shuni tahlil qilish demakdir.",

      "Yana bir omil — o'z shaxsiyligini yo'qotishdan qo'rqishdir. Odamlar ko'pincha o'zlari haqidagi tasavvurlarini tanish rollar, qobiliyatlar va ijtimoiy guruhlar asosida shakllantiradi. Masalan, doimo muvaffaqiyatli o'quvchi sifatida tanilgan inson yangi muhitda boshlovchi bo'lishdan noqulaylik sezishi mumkin. Uning o'ziga ishonchi biror ishni yaxshi bajarishiga bog'liq bo'lishi mumkin, shu sababli xato qilish o'zining muhim bir qismini yo'qotishdek tuyuladi. Shunga o'xshash hislar kasbini o'zgartirayotgan, yangi qiziqishlarni rivojlantirayotgan yoki yillar davomida ishongan qarashlarini qayta ko'rib chiqayotgan insonlarda ham paydo bo'lishi mumkin. Muammo shundaki, shaxsiy rivojlanish ko'pincha vaqtinchalik noqulaylikni qabul qilishni talab qiladi. Inson yangi qobiliyatlarni rivojlantirishdan oldin yana tajribasiz boshlovchiga aylanishga tayyor bo'lishi kerak. Bu jarayon asabiylashtirishi mumkin, ammo o'rganishning tabiiy bir qismidir.",

      "Yaxshiyamki, insonlar o'zgarishlarga nisbatan sog'lomroq munosabatni rivojlantirishi mumkin. Foydali usullardan biri katta o'zgarishni kichik, amalga oshirish mumkin bo'lgan qadamlarga bo'lishdir. Tanish ishni darhol tark etish o'rniga, inson avval turli kasblarni o'rganishi, tajribali mutaxassislar bilan suhbatlashishi yoki qisqa kursni tugatishi mumkin. Bunday harakatlar noaniq vaziyatni tushunishni osonlashtiradi. Shuningdek, haqiqiy xavflar bilan xayolda yaratilgan muammolarni farqlash ham foydali. Rejalashtirish barcha qiyinchiliklarni yo'q qilmaydi, ammo keraksiz xavotirni kamaytirishi mumkin. Bundan tashqari, ishonchli insonlar bilan tashvishlarni muhokama qilish boshqa nuqtayi nazarni berishi mumkin. Ularning maslahati qo'rquv tufayli sezilmay qolgan imkoniyatlarni ko'rishga yordam beradi. Eng muhimi, inson harakat qilishdan oldin o'zini mutlaqo ishonchli his qilishini kutmasligi kerak. Ishonch ko'pincha oldindan paydo bo'lmaydi, balki tajriba orqali shakllanadi.",

      "Oxir-oqibat, o'zgarish qo'rquvini yengish ehtiyotsiz qarorlar qabul qilish yoki barcha tanish narsalarni rad etish degani emas. Ba'zi o'zgarishlar keraksiz, boshqalari esa puxta tayyorgarlikni talab qiladi. Maqsad — imkoniyatlarga ochiq bo'lish bilan birga, ularni o'ylab baholashdir. Muvaffaqiyatli moslasha oladigan insonlar har doim qo'rquvni his qilmaydiganlar emas; ular ko'pincha noaniqlikka qaramay harakat qilishni o'rganadigan insonlardir. Hayot kamdan-kam hollarda to'liq kafolat beradi, mukammal sharoitlarni kutish esa qimmatli imkoniyatlarni boy berishga olib kelishi mumkin. Insonlar o'rganish, moslashish va ba'zan xato qilishga ko'proq ko'nikkan sari, o'zgarish tahdid emas, rivojlanish imkoniyati sifatida ko'rina boshlaydi. Kelajak oldindan aytib bo'lmaydigan bo'lib qolishi mumkin, ammo unga oqilona javob berish qobiliyatini asta-sekin kuchaytirish mumkin.",
    ],
    vocab: [
      ["uncertainty", "noaniqlik"],
      ["predictability", "oldindan aytish mumkinligi"],
      ["psychological safety", "psixologik xavfsizlik"],
      ["resist", "qarshilik ko'rsatmoq"],
      ["unsatisfying", "qoniqarsiz"],
      ["emotional barrier", "hissiy to'siq"],
      ["circumstances", "sharoitlar"],
      ["self-image", "o'zini qanday tasavvur qilish"],
      ["temporary discomfort", "vaqtinchalik noqulaylik"],
      ["manageable", "boshqarish yoki amalga oshirish mumkin bo'lgan"],
      ["distinguish", "farqlamoq"],
      ["perspective", "nuqtayi nazar"],
      ["adapt", "moslashmoq"],
      ["evaluate", "baholamoq"],
      ["unpredictable", "oldindan aytib bo'lmaydigan"]
    ],
    mcq: [
      {
        question: "What is the main reason familiar situations often feel safer?",
        options: [
          "They remove every possible risk from life.",
          "They allow people to know what to expect.",
          "They always lead to better results."
        ],
        answer: 1
      },
      {
        question: "Why might an employee stay in an unsatisfying job?",
        options: [
          "The familiar situation may feel safer than an uncertain alternative.",
          "The employee has no interest in professional development.",
          "Changing jobs is always more expensive."
        ],
        answer: 0
      },
      {
        question: "In paragraph three, what does an emotional barrier refer to?",
        options: [
          "A practical problem caused by a lack of money.",
          "A physical obstacle that prevents movement.",
          "A feeling that makes exploring new opportunities difficult."
        ],
        answer: 2
      },
      {
        question: "Why can beginners feel uncomfortable when changing careers?",
        options: [
          "They may feel that being inexperienced threatens their identity.",
          "They usually have fewer responsibilities than others.",
          "They are expected to become experts immediately."
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about confidence?",
        options: [
          "It must exist before a person makes any important change.",
          "It often grows through experience and action.",
          "It is more important than careful preparation."
        ],
        answer: 1
      },
      {
        question: "Which statement best represents the writer's overall message?",
        options: [
          "People should avoid change whenever possible.",
          "Successful people never experience fear or uncertainty.",
          "People should assess change carefully and learn to act despite uncertainty."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The human brain may interpret a lack of information as a possible {{threat}}.",
        "Past negative experiences can create an emotional {{barrier}} to new opportunities.",
        "Large transitions can become easier when divided into smaller, {{manageable}} steps.",
        "Confidence often develops through {{experience}} rather than appearing in advance."
      ]
    }
  },

  {
    id: "b2-7",
    level: "B2",
    title: "The Difference Between Confidence and Arrogance",
    text: [
      "Confidence is often considered an important quality for success. It helps people express their opinions, take responsibility, face difficult situations, and pursue ambitious goals. However, confidence is sometimes confused with arrogance, especially when a person speaks strongly or refuses to give up easily. Although these two qualities may appear similar from a distance, they are based on very different attitudes. A confident person recognises their abilities while understanding that they still have things to learn. An arrogant person, by contrast, may believe that their knowledge or achievements make them more important than others. The distinction is not simply about how people speak or behave in public. It is about how they view themselves in relation to the people around them.",

      "One of the clearest differences can be seen in the way people respond to criticism. Confident individuals are generally willing to listen when someone questions their ideas. They may disagree, ask for explanations, or defend their position, but they do not automatically treat criticism as a personal attack. They understand that feedback can reveal weaknesses they have not noticed themselves. Arrogant individuals, however, may become defensive when their opinions are challenged. Instead of considering whether the other person has a valid point, they might focus on protecting their reputation. As a result, they can miss opportunities to improve. This does not mean that confident people accept every criticism without question. Rather, they are able to examine feedback without allowing it to destroy their sense of self-worth.",

      "Another important difference involves the treatment of other people. Confidence does not require someone to make others feel inferior. In fact, genuinely confident people are often comfortable recognising the strengths and achievements of those around them. They can celebrate another person's success without feeling that their own value has decreased. Arrogance, on the other hand, may involve a constant need to demonstrate superiority. An arrogant colleague might interrupt others during meetings, dismiss different opinions, or take credit for work completed by a team. Such behaviour can create an unhealthy environment in which people feel ignored or afraid to contribute. Over time, this attitude may damage professional relationships and reduce the quality of teamwork.",

      "Interestingly, arrogance is not always the result of strong self-belief. In some cases, it may hide deep insecurity. A person who constantly needs approval or admiration may be trying to protect a fragile sense of identity. By presenting themselves as superior, they attempt to prevent others from noticing their doubts. This can create a cycle in which they depend increasingly on external recognition to feel valuable. Genuine confidence is usually more stable because it does not depend entirely on praise. Confident people can acknowledge their mistakes, accept that others may be more skilled in certain areas, and continue working towards their goals. They do not need to prove their worth in every conversation or situation.",

      "Developing confidence without becoming arrogant requires both self-awareness and humility. Self-awareness helps people recognise their abilities, limitations, emotions, and behaviour. Humility allows them to accept that personal knowledge is always incomplete and that valuable lessons can come from unexpected sources. One practical way to develop these qualities is to ask for honest feedback and listen without immediately defending yourself. Another is to give credit to others when their contributions make a difference. People should also learn to separate their performance from their identity. Making a mistake does not mean that someone is worthless, just as achieving something impressive does not make them superior to everyone else. A balanced view of personal strengths and weaknesses creates a healthier foundation for growth.",

      "Ultimately, confidence and humility are not opposites. They can exist together and strengthen one another. A person can believe in their abilities while remaining respectful, curious, and willing to learn. In leadership, education, business, and everyday relationships, this combination often creates greater trust than an attitude based on superiority. The strongest individuals are not necessarily those who speak the loudest or demand the most attention. They are often those who can express their ideas clearly, accept responsibility, recognise the value of others, and continue improving. True confidence does not need to make other people feel smaller. It gives individuals the courage to grow while allowing others the freedom to do the same."
    ],
    translation: [
      "O'ziga ishonch ko'pincha muvaffaqiyat uchun muhim fazilat hisoblanadi. U insonlarga o'z fikrlarini bildirish, mas'uliyatni zimmasiga olish, qiyin vaziyatlarga duch kelish va katta maqsadlar sari intilishda yordam beradi. Biroq, ayniqsa inson qat'iy gapirganda yoki osonlikcha taslim bo'lmaganda, o'ziga ishonch ba'zan kibr bilan adashtiriladi. Bu ikki fazilat uzoqdan o'xshash ko'rinishi mumkin, ammo ular mutlaqo boshqa qarashlarga asoslanadi. O'ziga ishongan inson o'z qobiliyatlarini tan oladi, shu bilan birga hali o'rganishi kerak bo'lgan narsalar borligini tushunadi. Kibrli inson esa bilimlari yoki yutuqlari uni boshqalardan muhimroq qilib qo'yadi deb o'ylashi mumkin. Farq faqat insonlarning qanday gapirishi yoki jamoat joylarida o'zini tutishida emas. Gap ularning o'zini atrofidagi insonlarga nisbatan qanday baholashida.",

      "Eng aniq farqlardan birini insonlarning tanqidga qanday munosabat bildirishida ko'rish mumkin. O'ziga ishongan insonlar odatda kimdir ularning fikrlarini shubha ostiga qo'yganda tinglashga tayyor bo'ladi. Ular rozi bo'lmasligi, tushuntirish so'rashi yoki o'z pozitsiyasini himoya qilishi mumkin, ammo tanqidni avtomatik ravishda shaxsiy hujum deb qabul qilmaydi. Ular fikr-mulohazalar o'zlari sezmagan zaif tomonlarni ko'rsatishi mumkinligini tushunadi. Kibrli insonlar esa fikrlari bahsga qo'yilganda o'zini himoya qilishga o'tishi mumkin. Boshqa insonning fikrida asos bor-yo'qligini ko'rib chiqish o'rniga, ular o'z obro'sini himoya qilishga e'tibor qaratadi. Natijada rivojlanish imkoniyatlarini boy berishi mumkin. Bu o'ziga ishongan insonlar har qanday tanqidni savol bermasdan qabul qiladi degani emas. Aksincha, ular fikr-mulohazalarni o'z qadr-qimmatiga putur yetkazmasdan tahlil qila oladi.",

      "Yana bir muhim farq boshqa insonlarga munosabat bilan bog'liq. O'ziga ishonch boshqalarga o'zini past his qildirishni talab qilmaydi. Aslida, chinakam o'ziga ishongan insonlar ko'pincha atrofidagilarning kuchli tomonlari va yutuqlarini tan olishdan tortinmaydi. Ular boshqa insonning muvaffaqiyatidan xursand bo'la oladi, chunki bu o'z qadrini kamaytirmaydi. Kibr esa doimiy ravishda ustunligini ko'rsatishga bo'lgan ehtiyojni o'z ichiga olishi mumkin. Kibrli hamkasb yig'ilishlarda boshqalarning gapini bo'lishi, turli fikrlarni mensimasligi yoki jamoa bajargan ish uchun o'zini maqtashi mumkin. Bunday xatti-harakatlar insonlar o'zini e'tiborsiz yoki fikr bildirishdan qo'rqadigan muhitni yaratadi. Vaqt o'tishi bilan bu munosabat kasbiy aloqalarga zarar yetkazishi va jamoaviy ish sifatini pasaytirishi mumkin.",

      "Qizig'i shundaki, kibr har doim ham kuchli o'ziga ishonch natijasi emas. Ba'zi hollarda u chuqur ishonchsizlikni yashirishi mumkin. Doimiy ravishda ma'qullash yoki hayratga sazovor bo'lishni talab qiladigan inson o'zining zaif o'zlik hissini himoya qilishga urinayotgan bo'lishi mumkin. O'zini ustun ko'rsatish orqali u boshqalarning shubhalarini sezishiga yo'l qo'ymaslikka harakat qiladi. Bu esa inson o'zini qadrli his qilish uchun tashqi e'tirofga tobora ko'proq bog'lanadigan jarayonni yuzaga keltirishi mumkin. Haqiqiy o'ziga ishonch odatda barqarorroq bo'ladi, chunki u faqat maqtovga bog'liq emas. O'ziga ishongan insonlar xatolarini tan olishi, ayrim sohalarda boshqalar ulardan mahoratliroq ekanini qabul qilishi va maqsadlari sari ishlashda davom etishi mumkin. Ular har bir suhbatda yoki vaziyatda o'z qadrini isbotlashga muhtoj emas.",

      "Kibrga aylanmasdan o'ziga ishonchni rivojlantirish o'zini anglash va kamtarlikni talab qiladi. O'zini anglash insonlarga o'z qobiliyatlari, cheklovlari, hissiyotlari va xatti-harakatlarini tanib olishga yordam beradi. Kamtarlik esa shaxsiy bilimlar doimo to'liq emasligini va qimmatli saboqlar kutilmagan manbalardan ham kelishi mumkinligini qabul qilish imkonini beradi. Bu fazilatlarni rivojlantirishning amaliy usullaridan biri — samimiy fikr-mulohazalarni so'rash va darhol o'zini oqlashga urinmasdan tinglashdir. Yana biri — boshqalarning hissasi muhim bo'lganida ularga munosib e'tirof bildirish. Shuningdek, insonlar o'z natijalarini shaxsiy kimligidan ajratishni o'rganishi kerak. Xato qilish insonning qadrsizligini anglatmaydi, xuddi ta'sirli yutuqqa erishish ham uni hammadan ustun qilmaganidek. Shaxsiy kuchli va zaif tomonlarga muvozanatli qarash rivojlanish uchun sog'lom asos yaratadi.",

      "Oxir-oqibat, o'ziga ishonch va kamtarlik bir-biriga qarama-qarshi tushunchalar emas. Ular birga mavjud bo'lishi va bir-birini kuchaytirishi mumkin. Inson o'z qobiliyatlariga ishonib, shu bilan birga hurmatli, qiziquvchan va o'rganishga tayyor bo'lib qolishi mumkin. Rahbarlik, ta'lim, biznes va kundalik munosabatlarda bu uyg'unlik ko'pincha ustunlikka asoslangan munosabatdan ko'ra ko'proq ishonch uyg'otadi. Eng kuchli insonlar har doim eng baland ovozda gapiradigan yoki eng ko'p e'tibor talab qiladiganlar emas. Ular ko'pincha o'z fikrlarini aniq ifodalay oladigan, mas'uliyatni qabul qiladigan, boshqalarning qadrini tan oladigan va rivojlanishda davom etadigan insonlardir. Haqiqiy o'ziga ishonch boshqa insonlarni kichik his qildirishga muhtoj emas. U insonga rivojlanish uchun jasorat beradi va boshqalarga ham xuddi shunday imkoniyat qoldiradi."
    ],
    vocab: [
      ["confidence", "o'ziga ishonch"],
      ["arrogance", "kibr, manmanlik"],
      ["distinction", "farq, tafovut"],
      ["criticism", "tanqid"],
      ["defensive", "o'zini himoya qilishga moyil"],
      ["feedback", "fikr-mulohaza"],
      ["self-worth", "o'z qadrini his qilish"],
      ["inferior", "past, quyi darajadagi"],
      ["superiority", "ustunlik"],
      ["insecurity", "o'ziga ishonchsizlik"],
      ["external recognition", "tashqi e'tirof"],
      ["self-awareness", "o'zini anglash"],
      ["humility", "kamtarlik"],
      ["contribution", "hissa"],
      ["balanced", "muvozanatli"]
    ],
    mcq: [
      {
        question: "What is the central difference between confidence and arrogance?",
        options: [
          "Confident people avoid ambitious goals, while arrogant people pursue them.",
          "Confidence recognises personal abilities without placing oneself above others.",
          "Arrogant people are always more successful than confident people."
        ],
        answer: 1
      },
      {
        question: "How do confident individuals generally respond to criticism?",
        options: [
          "They consider feedback without automatically treating it as a personal attack.",
          "They accept every criticism as completely correct.",
          "They avoid discussing their opinions with others."
        ],
        answer: 0
      },
      {
        question: "What does the phrase 'feel inferior' in paragraph three suggest?",
        options: [
          "To feel more experienced than everyone else.",
          "To feel uncertain about a future opportunity.",
          "To feel less important or capable than another person."
        ],
        answer: 2
      },
      {
        question: "According to paragraph four, what may arrogance sometimes hide?",
        options: [
          "A lack of professional experience.",
          "Deep insecurity and a fragile sense of identity.",
          "A strong desire to help other people."
        ],
        answer: 1
      },
      {
        question: "Why does the writer recommend separating performance from identity?",
        options: [
          "Because mistakes and achievements do not determine a person's entire worth.",
          "Because personal achievements are not important.",
          "Because people should avoid evaluating their own abilities."
        ],
        answer: 0
      },
      {
        question: "Which person best demonstrates genuine confidence?",
        options: [
          "Someone who constantly reminds others of their achievements.",
          "Someone who refuses to admit mistakes to protect their reputation.",
          "Someone who trusts their abilities, respects others, and remains willing to learn."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Confident people can examine feedback without losing their sense of {{self-worth}}.",
        "Arrogance may involve a constant need to demonstrate {{superiority}}.",
        "Developing healthy confidence requires self-awareness and {{humility}}.",
        "Recognising the value of other people's {{contribution}} helps build stronger relationships."
      ]
    }
  },

  {
    id: "b2-8",
    level: "B2",
    title: "Will Artificial Intelligence Transform Every Industry?",
    text: [
      "Artificial intelligence has moved beyond science fiction and become part of everyday life. People use AI-powered tools to translate languages, organise information, recommend products, and answer complicated questions. However, its influence is not limited to personal devices or online services. Businesses, hospitals, schools, factories, and agricultural companies are increasingly exploring how intelligent systems can improve their work. This development raises an important question: will AI eventually transform every industry? Although nobody can predict exactly how far the technology will go, its ability to process information, recognise patterns, and perform certain tasks is already changing the way organisations operate. The most important issue may not be whether industries will change, but how responsibly people will manage that transformation.",

      "Healthcare provides a clear example of AI's potential. Medical professionals can use intelligent systems to examine images, identify unusual patterns, and support the early detection of certain diseases. These tools may help doctors analyse large amounts of information more quickly than traditional methods allow. AI can also assist researchers in studying possible treatments and understanding how different patients respond to medication. Nevertheless, technology cannot simply replace medical expertise. A diagnosis often requires an understanding of a patient's personal history, emotional condition, and individual circumstances. Doctors must also explain difficult decisions and build trust with patients. Therefore, AI is more likely to become a valuable assistant than a complete replacement for healthcare professionals. Its effectiveness will depend on accurate information, careful testing, and human supervision.",

      "Education is another industry experiencing significant changes. AI-based learning platforms can analyse a student's performance and adjust exercises according to their needs. For example, a learner who struggles with grammar may receive additional practice, while someone who understands a topic quickly can move towards more challenging activities. This kind of personalised learning could make education more accessible, especially for people who cannot afford private lessons or live far from traditional educational centres. However, there are important limitations. Students still need human interaction, encouragement, discussion, and opportunities to develop independent thinking. If learners depend too heavily on automated answers, they may complete tasks without truly understanding the material. Technology should therefore support teachers and students rather than remove the human relationships that make education meaningful.",

      "The effects of AI will also be visible in manufacturing, agriculture, transportation, and finance. Factories can use intelligent machines to monitor equipment, identify possible problems, and reduce production delays. Farmers may analyse weather information and soil conditions to decide when and where to grow crops. In transportation, advanced systems can help manage traffic and improve delivery routes. Financial institutions can use AI to recognise unusual transactions and assess certain types of risk. These applications may increase productivity and reduce unnecessary costs. At the same time, they can create new challenges involving data security, system failures, and unequal access to advanced technology. Smaller businesses may struggle to afford expensive systems, while larger companies gain an additional advantage.",

      "One of the biggest concerns surrounding artificial intelligence is its effect on employment. Some tasks currently performed by humans may become automated, particularly those involving repetitive activities or predictable decisions. As a result, certain jobs could disappear or change significantly. However, technological development can also create new occupations that did not previously exist. Organisations may need specialists who understand AI systems, protect digital information, analyse complex data, and manage human-machine collaboration. Workers will increasingly benefit from developing digital literacy, communication skills, and the ability to adapt. Governments, educational institutions, and employers also have a responsibility to prepare people for these changes. Without suitable training and support, the benefits of automation may be distributed unfairly.",

      "Ultimately, artificial intelligence is likely to transform many industries, but transformation does not mean that every human role will become unnecessary. Different fields will adopt the technology at different speeds, depending on their needs, resources, and responsibilities. Some tasks will be performed more efficiently by machines, while others will continue to require human judgement, creativity, empathy, and accountability. The greatest opportunities may belong to organisations that combine technological ability with a clear understanding of human needs. Rather than viewing AI as either a perfect solution or an unavoidable threat, society should approach it with curiosity and responsibility. The future will not be shaped by technology alone. It will also depend on the decisions people make about how that technology is designed, introduced, and used."
    ],
    translation: [
      "Sun'iy intellekt ilmiy fantastika doirasidan chiqib, kundalik hayotimizning bir qismiga aylandi. Odamlar tillarni tarjima qilish, ma'lumotlarni tartibga solish, mahsulotlarni tavsiya qilish va murakkab savollarga javob olish uchun AI vositalaridan foydalanadi. Biroq uning ta'siri shaxsiy qurilmalar yoki internet xizmatlari bilan cheklanmaydi. Korxonalar, shifoxonalar, maktablar, zavodlar va qishloq xo'jaligi kompaniyalari o'z ishlarini yaxshilash uchun aqlli tizimlardan qanday foydalanish mumkinligini tobora ko'proq o'rganmoqda. Bu rivojlanish muhim savolni keltirib chiqaradi: AI oxir-oqibat barcha sohalarni o'zgartiradimi? Hech kim texnologiya qanchalik rivojlanishini aniq bashorat qila olmasa-da, uning ma'lumotlarni qayta ishlash, qonuniyatlarni aniqlash va ayrim vazifalarni bajarish qobiliyati tashkilotlarning faoliyat usulini allaqachon o'zgartirmoqda. Eng muhim masala sohalar o'zgaradimi-yo'qmi emas, balki insonlar bu o'zgarishlarni qanchalik mas'uliyat bilan boshqarishidir.",

      "Sog'liqni saqlash sohasi AIning imkoniyatlariga yaqqol misol bo'la oladi. Tibbiyot mutaxassislari tasvirlarni tekshirish, noodatiy belgilarni aniqlash va ayrim kasalliklarni erta aniqlashni qo'llab-quvvatlash uchun aqlli tizimlardan foydalanishi mumkin. Bu vositalar shifokorlarga katta hajmdagi ma'lumotlarni an'anaviy usullarga qaraganda tezroq tahlil qilishga yordam berishi mumkin. AI tadqiqotchilarga ehtimoliy davolash usullarini o'rganish va turli bemorlarning dorilarga qanday munosabat bildirishini tushunishda ham yordam beradi. Shunga qaramay, texnologiya tibbiy tajribaning o'rnini shunchaki egallay olmaydi. Tashxis qo'yish ko'pincha bemorning shaxsiy tarixi, hissiy holati va individual sharoitlarini tushunishni talab qiladi. Shifokorlar murakkab qarorlarni tushuntirishi va bemorlar bilan ishonchli munosabat o'rnatishi ham kerak. Shu sababli AI tibbiyot xodimlarining to'liq o'rnini bosishdan ko'ra, qimmatli yordamchiga aylanishi ehtimolga yaqinroq. Uning samaradorligi aniq ma'lumotlar, puxta sinov va inson nazoratiga bog'liq bo'ladi.",

      "Ta'lim ham katta o'zgarishlarni boshdan kechirayotgan yana bir sohadir. AI asosidagi ta'lim platformalari o'quvchining natijalarini tahlil qilib, mashqlarni uning ehtiyojlariga moslashtirishi mumkin. Masalan, grammatikada qiynalayotgan o'quvchi qo'shimcha mashqlar olishi mumkin, mavzuni tez tushunadigan kishi esa murakkabroq topshiriqlarga o'tadi. Bunday shaxsiylashtirilgan ta'lim, ayniqsa xususiy darslarga pul to'lay olmaydigan yoki an'anaviy ta'lim markazlaridan uzoqda yashaydigan insonlar uchun ta'limni qulayroq qilishi mumkin. Biroq muhim cheklovlar ham mavjud. O'quvchilarga baribir insoniy muloqot, rag'bat, muhokama va mustaqil fikrlashni rivojlantirish imkoniyatlari kerak. Agar o'quvchilar avtomatik javoblarga haddan tashqari bog'lanib qolsa, materialni haqiqatan tushunmasdan topshiriqlarni bajarishi mumkin. Shuning uchun texnologiya ta'limni mazmunli qiladigan insoniy munosabatlarni yo'qotish o'rniga, o'qituvchi va o'quvchilarni qo'llab-quvvatlashi kerak.",

      "AIning ta'siri ishlab chiqarish, qishloq xo'jaligi, transport va moliya sohalarida ham ko'rinadi. Zavodlar uskunalarni kuzatish, ehtimoliy muammolarni aniqlash va ishlab chiqarishdagi kechikishlarni kamaytirish uchun aqlli mashinalardan foydalanishi mumkin. Fermerlar ekinlarni qachon va qayerda yetishtirishni hal qilish uchun ob-havo ma'lumotlari va tuproq holatini tahlil qilishi mumkin. Transport sohasida ilg'or tizimlar tirbandlikni boshqarish va yetkazib berish yo'nalishlarini yaxshilashga yordam beradi. Moliyaviy tashkilotlar noodatiy operatsiyalarni aniqlash va ayrim xavf turlarini baholash uchun AIdan foydalanishi mumkin. Bu qo'llanmalar unumdorlikni oshirishi va keraksiz xarajatlarni kamaytirishi mumkin. Shu bilan birga, ular ma'lumotlar xavfsizligi, tizimdagi nosozliklar va ilg'or texnologiyalardan teng foydalanish imkoniyati bilan bog'liq yangi muammolarni keltirib chiqarishi mumkin. Kichik bizneslar qimmat tizimlarni sotib olishda qiynalishi, yirik kompaniyalar esa qo'shimcha ustunlikka ega bo'lishi mumkin.",

      "Sun'iy intellekt bilan bog'liq eng katta xavotirlardan biri uning bandlikka ta'siridir. Hozir insonlar bajaradigan ayrim vazifalar avtomatlashtirilishi mumkin, ayniqsa takrorlanadigan ishlar yoki oldindan aytish mumkin bo'lgan qarorlar. Natijada ayrim ish o'rinlari yo'qolishi yoki sezilarli darajada o'zgarishi mumkin. Biroq texnologik rivojlanish ilgari mavjud bo'lmagan yangi kasblarni ham yaratishi mumkin. Tashkilotlarga AI tizimlarini tushunadigan, raqamli ma'lumotlarni himoya qiladigan, murakkab ma'lumotlarni tahlil qiladigan va inson-mashina hamkorligini boshqaradigan mutaxassislar kerak bo'lishi mumkin. Xodimlar raqamli savodxonlik, muloqot ko'nikmalari va moslashish qobiliyatini rivojlantirishdan tobora ko'proq foyda ko'radi. Hukumatlar, ta'lim muassasalari va ish beruvchilar ham insonlarni bu o'zgarishlarga tayyorlash uchun mas'uliyatga ega. Tegishli ta'lim va yordamsiz avtomatlashtirishning foydalari adolatsiz taqsimlanishi mumkin.",

      "Oxir-oqibat, sun'iy intellekt ko'plab sohalarni o'zgartirishi ehtimol, ammo o'zgarish insonlarning barcha vazifalari keraksiz bo'lib qoladi degani emas. Turli sohalar o'z ehtiyojlari, resurslari va mas'uliyatiga qarab texnologiyani turli tezlikda joriy qiladi. Ayrim vazifalarni mashinalar samaraliroq bajaradi, boshqalari esa insoniy mulohaza, ijodkorlik, hamdardlik va mas'uliyatni talab qilishda davom etadi. Eng katta imkoniyatlar texnologik salohiyatni inson ehtiyojlarini aniq tushunish bilan birlashtira oladigan tashkilotlarga tegishli bo'lishi mumkin. AIni mukammal yechim yoki muqarrar tahdid sifatida ko'rish o'rniga, jamiyat unga qiziqish va mas'uliyat bilan yondashishi kerak. Kelajakni faqat texnologiya belgilamaydi. U insonlarning texnologiyani qanday loyihalash, joriy etish va undan foydalanish haqidagi qarorlariga ham bog'liq bo'ladi."
    ],
    vocab: [
      ["artificial intelligence", "sun'iy intellekt"],
      ["recognise patterns", "qonuniyatlarni aniqlamoq"],
      ["transformation", "o'zgarish, transformatsiya"],
      ["early detection", "erta aniqlash"],
      ["medical expertise", "tibbiy tajriba va malaka"],
      ["personalised learning", "shaxsiylashtirilgan ta'lim"],
      ["accessible", "foydalanish uchun qulay, hammabop"],
      ["automated", "avtomatlashtirilgan"],
      ["productivity", "unumdorlik"],
      ["data security", "ma'lumotlar xavfsizligi"],
      ["employment", "bandlik"],
      ["repetitive", "takrorlanadigan"],
      ["digital literacy", "raqamli savodxonlik"],
      ["human supervision", "inson nazorati"],
      ["accountability", "javobgarlik"]
    ],
    mcq: [
      {
        question: "What is the main question explored in the passage?",
        options: [
          "Whether AI will eventually influence every industry and how people should manage this change.",
          "Whether technology should be completely removed from workplaces.",
          "Whether AI is currently more intelligent than every human expert."
        ],
        answer: 0
      },
      {
        question: "Why does the writer believe AI cannot completely replace healthcare professionals?",
        options: [
          "AI systems cannot process medical information.",
          "Medical care also requires personal understanding, communication, and trust.",
          "Doctors are unwilling to use modern technology."
        ],
        answer: 1
      },
      {
        question: "What does 'personalised learning' mean in paragraph three?",
        options: [
          "Giving every student exactly the same exercises.",
          "Allowing students to avoid difficult subjects.",
          "Adjusting learning activities to match individual needs."
        ],
        answer: 2
      },
      {
        question: "What problem might smaller businesses face when adopting AI?",
        options: [
          "They may struggle to afford advanced technological systems.",
          "They are legally prevented from using digital tools.",
          "They cannot benefit from improved productivity."
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about employment?",
        options: [
          "AI will eliminate all existing jobs without creating new ones.",
          "Automation may change some jobs while creating demand for new skills and occupations.",
          "Workers will no longer need to develop their abilities."
        ],
        answer: 1
      },
      {
        question: "Which statement best reflects the writer's conclusion?",
        options: [
          "AI should make all important decisions without human involvement.",
          "Industries should reject AI until every possible risk disappears.",
          "The effects of AI will depend partly on how responsibly people develop and use it."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "AI systems can help medical professionals with the early {{detection}} of certain diseases.",
        "Education platforms can provide {{personalised learning}} by adjusting exercises to students' needs.",
        "Workers may benefit from developing digital literacy and the ability to {{adapt}}.",
        "The responsible use of AI requires human judgement and {{accountability}}."
      ]
    }
  },

  {
    id: "b2-9",
    level: "B2",
    title: "The Hidden Cost of Living Online",
    text: [
      "The internet has become so deeply connected to modern life that many people hardly notice how often they depend on it. We use digital platforms to communicate, study, work, shop, entertain ourselves, and follow world events. Information that once required hours of searching can now be found within seconds. These developments have made everyday activities more convenient and have connected people across geographical boundaries. However, the benefits of constant connectivity come with less obvious disadvantages. Spending a large part of the day online can influence our attention, relationships, privacy, and emotional well-being. The real cost of digital life is therefore not always measured in money. Sometimes, it appears in the time and mental energy that people gradually lose without realising it.",

      "One of the most noticeable effects of online life is the competition for human attention. Many digital services are designed to encourage users to remain active for as long as possible. Notifications, automatically playing videos, personalised recommendations, and endless scrolling make it easy to move from one piece of content to another. Each new message or interesting image creates a reason to check a device again. Although these features may seem harmless, constantly switching between activities can make it harder to concentrate deeply. A student who interrupts a reading session to check social media may need additional time to return to the original task. Over time, this habit can affect productivity and make ordinary activities feel less interesting than the rapidly changing content found online.",

      "Privacy is another important issue that deserves attention. Whenever people use websites, mobile applications, or online shopping services, they may share information about their interests, location, preferences, and behaviour. Companies can analyse this information to understand their customers and provide more relevant services. However, users do not always know how much information is being collected or how it may be used in the future. Personal data can sometimes be shared with other organisations, exposed through security failures, or used to influence purchasing decisions. This does not mean that every digital service is dangerous. It does mean that people should understand the information they provide and make thoughtful choices about privacy settings, permissions, and online accounts.",

      "The internet can also influence how people see themselves and others. Social media often presents carefully selected moments from people's lives rather than a complete picture of reality. Users may see photographs of successful careers, expensive holidays, attractive homes, and apparently perfect relationships. Comparing everyday experiences with these carefully edited images can create unrealistic expectations. Some individuals begin to measure their own progress through likes, comments, and the attention they receive online. This may gradually weaken self-esteem, especially when people believe that others are happier or more successful. It is important to remember that online content rarely shows the difficulties, failures, and ordinary moments behind an attractive public image. A limited digital picture should not become the standard by which someone judges their entire life.",

      "Another hidden cost is the effect of constant connectivity on personal relationships. Digital communication makes it easier to stay in touch with friends and relatives who live far away. Video calls, messages, and online communities can provide valuable support, particularly when meeting in person is difficult. Nevertheless, being connected to everyone at every moment can reduce the quality of face-to-face interaction. For example, people may sit together at a dinner table while concentrating on separate screens. They are physically present but mentally occupied elsewhere. Meaningful relationships require attention, patience, and genuine interest in another person's experiences. Technology can support these connections, but it cannot automatically provide the emotional depth that develops through shared time and direct communication.",

      "Living online does not have to be harmful. The challenge is to use digital tools intentionally rather than allowing them to control every part of the day. People can begin by turning off unnecessary notifications, setting reasonable limits on entertainment applications, and creating periods when they do not use their devices. They can also protect personal information by reviewing permissions and choosing strong passwords. Most importantly, they should make space for activities that do not depend on a screen, such as exercise, reading, conversations, and time outdoors. Digital technology is most valuable when it supports meaningful goals instead of replacing them. The internet itself is neither entirely good nor entirely bad. Its real impact depends on the choices people make, the systems companies create, and the balance society is willing to protect."
    ],
    translation: [
      "Internet zamonaviy hayot bilan shu qadar chambarchas bog'lanib ketdiki, ko'pchilik undan qanchalik tez-tez foydalanishini deyarli sezmaydi. Biz raqamli platformalardan muloqot qilish, o'qish, ishlash, xarid qilish, hordiq chiqarish va dunyo voqealarini kuzatish uchun foydalanamiz. Ilgari soatlab izlashni talab qilgan ma'lumotni hozir bir necha soniyada topish mumkin. Bu rivojlanishlar kundalik faoliyatni qulaylashtirdi va insonlarni geografik chegaralardan qat'i nazar bog'ladi. Biroq doimiy aloqada bo'lishning foydalari bilan birga unchalik ko'zga tashlanmaydigan kamchiliklari ham mavjud. Kunning katta qismini internetda o'tkazish diqqatimizga, munosabatlarimizga, shaxsiy hayotimizga va hissiy farovonligimizga ta'sir qilishi mumkin. Shuning uchun raqamli hayotning haqiqiy narxi har doim ham pul bilan o'lchanmaydi. Ba'zan u insonlar asta-sekin yo'qotayotgan, ammo buni sezmaydigan vaqt va aqliy energiyada namoyon bo'ladi.",

      "Internetdagi hayotning eng sezilarli ta'sirlaridan biri — inson diqqatiga bo'lgan raqobatdir. Ko'plab raqamli xizmatlar foydalanuvchilarni imkon qadar uzoq vaqt faol qolishga undaydigan tarzda yaratiladi. Bildirishnomalar, avtomatik ijro etiladigan videolar, shaxsiylashtirilgan tavsiyalar va cheksiz aylantirish bir kontentdan boshqasiga o'tishni osonlashtiradi. Har bir yangi xabar yoki qiziqarli rasm qurilmani yana tekshirish uchun sabab yaratadi. Bu xususiyatlar zararsizdek ko'rinishi mumkin, ammo faoliyatlar orasida doimiy almashish chuqur diqqatni jamlashni qiyinlashtiradi. Ijtimoiy tarmoqlarni tekshirish uchun o'qishni to'xtatgan o'quvchiga dastlabki vazifaga qaytish uchun qo'shimcha vaqt kerak bo'lishi mumkin. Vaqt o'tishi bilan bu odat unumdorlikka ta'sir qilishi va oddiy mashg'ulotlarni internetdagi tez o'zgaradigan kontentga qaraganda kamroq qiziqarli qilib qo'yishi mumkin.",

      "Shaxsiy hayot daxlsizligi ham e'tiborga loyiq muhim masaladir. Insonlar veb-saytlar, mobil ilovalar yoki onlayn xarid xizmatlaridan foydalanganda qiziqishlari, joylashuvi, afzalliklari va xatti-harakatlari haqida ma'lumot ulashishi mumkin. Kompaniyalar mijozlarini tushunish va ularga mosroq xizmatlar taklif qilish uchun bu ma'lumotlarni tahlil qilishi mumkin. Biroq foydalanuvchilar har doim ham qancha ma'lumot yig'ilayotganini yoki kelajakda undan qanday foydalanilishini bilmaydi. Shaxsiy ma'lumotlar ba'zan boshqa tashkilotlar bilan ulashilishi, xavfsizlikdagi xatolar tufayli oshkor bo'lishi yoki xarid qarorlariga ta'sir qilish uchun ishlatilishi mumkin. Bu har bir raqamli xizmat xavfli degani emas. Bu insonlar taqdim etayotgan ma'lumotlarini tushunishi va maxfiylik sozlamalari, ruxsatlar hamda onlayn hisoblar haqida o'ylab qaror qabul qilishi kerakligini anglatadi.",

      "Internet insonlarning o'zini va boshqalarni qanday ko'rishiga ham ta'sir qilishi mumkin. Ijtimoiy tarmoqlarda ko'pincha insonlar hayotining to'liq manzarasi emas, balki ehtiyotkorlik bilan tanlangan lahzalari namoyish etiladi. Foydalanuvchilar muvaffaqiyatli karyera, qimmat ta'tillar, chiroyli uylar va go'yoki mukammal munosabatlar haqidagi suratlarni ko'rishi mumkin. Kundalik hayotni shunday tahrirlangan tasvirlar bilan taqqoslash haqiqiy bo'lmagan kutishlarni keltirib chiqarishi mumkin. Ba'zi insonlar o'z rivojlanishini layklar, izohlar va internetda olayotgan e'tibori orqali o'lchay boshlaydi. Bu, ayniqsa, boshqalar baxtliroq yoki muvaffaqiyatliroq deb hisoblanganda, o'z qadrini his qilishga asta-sekin salbiy ta'sir qilishi mumkin. Shuni yodda tutish kerakki, internetdagi kontent chiroyli ko'rinish ortidagi qiyinchiliklar, muvaffaqiyatsizliklar va oddiy lahzalarni kamdan-kam ko'rsatadi. Cheklangan raqamli tasvir inson o'z butun hayotini baholaydigan mezonga aylanmasligi kerak.",

      "Yana bir yashirin xarajat — doimiy aloqada bo'lishning shaxsiy munosabatlarga ta'siridir. Raqamli muloqot uzoqda yashaydigan do'stlar va qarindoshlar bilan aloqada qolishni osonlashtiradi. Videoqo'ng'iroqlar, xabarlar va onlayn hamjamiyatlar, ayniqsa, yuzma-yuz uchrashish qiyin bo'lgan paytlarda, qimmatli yordam berishi mumkin. Shunga qaramay, har doim hamma bilan aloqada bo'lish yuzma-yuz muloqot sifatini pasaytirishi mumkin. Masalan, insonlar kechki ovqat dasturxonida birga o'tirgan bo'lsa-da, har biri alohida ekranga qarab o'tirishi mumkin. Ular jismonan birga, ammo fikran boshqa joyda bo'ladi. Mazmunli munosabatlar e'tibor, sabr va boshqa insonning tajribalariga samimiy qiziqishni talab qiladi. Texnologiya bunday aloqalarni qo'llab-quvvatlashi mumkin, ammo birga o'tkazilgan vaqt va bevosita muloqot orqali shakllanadigan hissiy chuqurlikni avtomatik ravishda ta'minlay olmaydi.",

      "Internetda yashash albatta zararli bo'lishi shart emas. Muammo raqamli vositalar kunning har bir qismini boshqarishiga yo'l qo'ymasdan, ulardan ongli ravishda foydalanishdir. Insonlar keraksiz bildirishnomalarni o'chirish, ko'ngilochar ilovalardan foydalanishga oqilona chegara belgilash va qurilmalardan foydalanmaydigan vaqt oralig'ini yaratishdan boshlashi mumkin. Shuningdek, ruxsatlarni tekshirish va kuchli parollar tanlash orqali shaxsiy ma'lumotlarini himoya qilishi mumkin. Eng muhimi, ular sport, kitob o'qish, suhbat va ochiq havoda vaqt o'tkazish kabi ekranga bog'liq bo'lmagan mashg'ulotlarga ham joy ajratishi kerak. Raqamli texnologiya mazmunli maqsadlarni almashtirish o'rniga ularni qo'llab-quvvatlaganda eng katta qiymatga ega bo'ladi. Internetning o'zi mutlaqo yaxshi yoki yomon emas. Uning haqiqiy ta'siri insonlarning tanlovlari, kompaniyalar yaratadigan tizimlar va jamiyat himoya qilishga tayyor bo'lgan muvozanatga bog'liq."
    ],
    vocab: [
      ["connectivity", "doimiy aloqa imkoniyati"],
      ["geographical boundaries", "geografik chegaralar"],
      ["emotional well-being", "hissiy farovonlik"],
      ["constant connectivity", "doimiy aloqada bo'lish"],
      ["concentrate deeply", "chuqur diqqatni jamlamoq"],
      ["productivity", "unumdorlik"],
      ["privacy", "shaxsiy hayot daxlsizligi"],
      ["permissions", "ruxsatlar"],
      ["unrealistic expectations", "haqiqiy bo'lmagan kutishlar"],
      ["self-esteem", "o'z qadrini his qilish"],
      ["face-to-face interaction", "yuzma-yuz muloqot"],
      ["emotional depth", "hissiy chuqurlik"],
      ["intentionally", "ongli ravishda, ataylab"],
      ["reasonable limits", "oqilona chegaralar"],
      ["meaningful goals", "mazmunli maqsadlar"]
    ],
    mcq: [
      {
        question: "What is the central idea of the passage?",
        options: [
          "The internet should be avoided because it creates more problems than benefits.",
          "Digital life offers major benefits but also has hidden costs that require responsible use.",
          "Online communication is always better than face-to-face interaction."
        ],
        answer: 1
      },
      {
        question: "How can constant digital interruptions affect students?",
        options: [
          "They may find it harder to return to a task and concentrate deeply.",
          "They automatically become better at multitasking.",
          "They no longer need to organise their study time."
        ],
        answer: 0
      },
      {
        question: "Why might companies collect users' personal information?",
        options: [
          "To prevent people from using online services.",
          "To make every user's account completely public.",
          "To understand customers and provide more relevant services."
        ],
        answer: 2
      },
      {
        question: "What is the main problem with comparing everyday life to social media content?",
        options: [
          "Social media never contains photographs of ordinary people.",
          "People may compare reality with carefully selected and edited images.",
          "Online platforms always show the complete truth about users."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest about digital communication?",
        options: [
          "It can support relationships, but it cannot fully replace meaningful human interaction.",
          "It should completely replace traditional conversations.",
          "It has no value for people who live far apart."
        ],
        answer: 0
      },
      {
        question: "Which approach best reflects the writer's recommendation?",
        options: [
          "Stop using all digital devices permanently.",
          "Spend as much time online as possible to remain informed.",
          "Use technology intentionally while protecting time for offline activities."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The real cost of digital life may include lost time and mental {{energy}}.",
        "Constantly switching between activities can make it harder to {{concentrate}}.",
        "Comparing ordinary experiences with edited online images may weaken {{self-esteem}}.",
        "Digital technology is most valuable when it supports {{meaningful goals}}."
      ]
    }
  },

  {
    id: "b2-10",
    level: "B2",
    title: "Can Technology Replace Human Creativity?",
    text: [
      "For centuries, creativity has been considered one of the most distinctive features of human intelligence. People create paintings, compose music, write stories, design buildings, and develop solutions to problems that have never been faced before. These activities are not simply about producing something attractive or useful. They often involve imagination, personal experiences, emotions, and the desire to communicate ideas. However, recent technological developments have challenged traditional ideas about creativity. Artificial intelligence can now generate images, write articles, compose music, and produce designs within seconds. As these tools become more advanced, an important question emerges: can technology eventually replace human creativity, or will it simply change the way people express it?",

      "One reason AI-generated content attracts attention is its ability to produce results quickly. A designer can describe an idea and receive several visual suggestions in a short time. A writer can use an AI assistant to organise thoughts, explore different approaches, or improve a draft. Musicians can experiment with digital tools that generate melodies and sounds. These possibilities can make creative work more accessible to people who lack professional training or expensive equipment. They can also reduce the time spent on repetitive tasks, allowing individuals to focus on more important decisions. Nevertheless, generating content and developing an original idea are not necessarily the same process. A tool may produce an impressive image, but the person using it still needs to decide what they want to communicate and why that message matters.",

      "Human creativity is closely connected to personal experience. A novelist may write about loss because of something they have experienced, while a filmmaker may explore social problems after observing the lives of people in their community. Such experiences give creative work emotional meaning and a particular point of view. AI systems can analyse enormous collections of existing material and identify patterns within them. They can then generate content based on those patterns. This ability is powerful, but it raises questions about originality and understanding. Can a machine truly understand the emotional significance of a story, or can it only produce language that appears emotionally convincing? The answer remains a subject of debate. What is clear, however, is that the meaning of creative work often depends on the human intentions and experiences behind it.",

      "Another concern involves the relationship between technology and professional creative workers. Some photographers, illustrators, translators, and designers worry that companies may use automated tools instead of paying human specialists. This could reduce opportunities in certain areas, particularly when clients prioritise low costs and fast results. At the same time, new forms of creative employment may appear. Professionals who understand how to use AI effectively could develop new services, combine different media, or produce work that was previously too expensive or time-consuming. The challenge is to ensure that technological progress does not unfairly disadvantage the people whose earlier work helped build these systems. Questions about copyright, ownership, and fair payment will therefore become increasingly important as AI-generated content becomes more common.",

      "Perhaps the most promising possibility is collaboration between humans and technology. Instead of treating AI as a complete replacement for artists, writers, and designers, people can use it as a tool that supports their imagination. A student might explore several possible project ideas before choosing one. An architect could examine different building designs, while a small business owner might experiment with advertising concepts. In these situations, technology expands the range of available options, but human judgement remains essential. People must evaluate suggestions, recognise cultural differences, consider ethical consequences, and decide which ideas are worth developing. Creativity also involves knowing what should not be created. These decisions require more than technical ability; they involve responsibility and an understanding of human needs.",

      "Ultimately, technology is likely to transform creative industries, but replacing human creativity completely is a much more complicated matter. Machines can generate impressive results, support experimentation, and make certain tasks easier. However, creativity is not measured only by the final product. It also includes intention, personal meaning, cultural understanding, and the ability to question existing ideas. The future may belong to people who combine imagination with technological knowledge rather than those who reject new tools or depend on them entirely. AI can provide suggestions, but people still decide what is meaningful, valuable, and worth sharing. The important challenge is not to compete with machines at every task, but to develop the human qualities that make creative work meaningful in the first place."
    ],
    translation: [
      "Asrlar davomida ijodkorlik inson aqlining eng o'ziga xos xususiyatlaridan biri hisoblangan. Insonlar rasmlar chizadi, musiqa yaratadi, hikoyalar yozadi, binolar loyihalaydi va ilgari hech qachon duch kelinmagan muammolarga yechimlar ishlab chiqadi. Bu faoliyatlar shunchaki chiroyli yoki foydali narsa yaratishdan iborat emas. Ular ko'pincha tasavvur, shaxsiy tajriba, hissiyotlar va fikrlarni boshqalar bilan bo'lishish istagini o'z ichiga oladi. Biroq so'nggi texnologik rivojlanishlar ijodkorlik haqidagi an'anaviy qarashlarga shubha uyg'otdi. Sun'iy intellekt hozir bir necha soniya ichida rasmlar yaratishi, maqolalar yozishi, musiqa bastalashi va dizaynlar ishlab chiqishi mumkin. Bu vositalar rivojlanishda davom etar ekan, muhim savol tug'iladi: texnologiya oxir-oqibat inson ijodkorligining o'rnini bosa oladimi yoki u faqat insonlarning o'z fikrlarini ifodalash usulini o'zgartiradimi?",

      "AI yaratgan kontentning e'tibor tortishiga sabablaridan biri — uning natijalarni tez ishlab chiqish qobiliyatidir. Dizayner o'z g'oyasini tasvirlab, qisqa vaqt ichida bir nechta vizual taklif olishi mumkin. Yozuvchi AI yordamchisidan fikrlarini tartibga solish, turli yondashuvlarni o'rganish yoki dastlabki matnini yaxshilash uchun foydalanishi mumkin. Musiqachilar kuylar va tovushlar yaratuvchi raqamli vositalar bilan tajriba o'tkazishi mumkin. Bunday imkoniyatlar professional tayyorgarligi yoki qimmat uskunalari bo'lmagan insonlar uchun ham ijodiy ishni qulaylashtiradi. Shuningdek, ular takroriy vazifalarga ketadigan vaqtni kamaytirib, insonlarga muhimroq qarorlarga e'tibor qaratish imkonini beradi. Shunga qaramay, kontent yaratish va original g'oyani rivojlantirish bir xil jarayon bo'lishi shart emas. Vosita ta'sirli rasm yaratishi mumkin, ammo undan foydalanayotgan inson hali ham nimani va nima sababdan ifodalamoqchi ekanini hal qilishi kerak.",

      "Inson ijodkorligi shaxsiy tajriba bilan chambarchas bog'liq. Yozuvchi o'zi boshdan kechirgan voqea sabab yo'qotish haqida yozishi mumkin, kinorejissyor esa o'z jamiyatidagi insonlar hayotini kuzatgach, ijtimoiy muammolarni yoritishi mumkin. Bunday tajribalar ijodiy ishga hissiy ma'no va o'ziga xos nuqtayi nazar beradi. AI tizimlari mavjud materiallarning juda katta to'plamlarini tahlil qilib, ular orasidagi qonuniyatlarni aniqlashi mumkin. Keyin esa shu qonuniyatlarga asoslangan kontent yaratadi. Bu qobiliyat kuchli, ammo originallik va tushunish haqida savollar tug'diradi. Mashina hikoyaning hissiy ahamiyatini haqiqatan tushuna oladimi yoki faqat hissiyotli ko'rinadigan tilni yarata oladimi? Javob hali ham munozarali masala bo'lib qolmoqda. Biroq ijodiy ishning ma'nosi ko'pincha uning ortidagi insoniy niyat va tajribalarga bog'liq ekani aniq.",

      "Yana bir xavotir texnologiya va ijodiy soha mutaxassislari o'rtasidagi munosabat bilan bog'liq. Ayrim fotograflar, rassomlar, tarjimonlar va dizaynerlar kompaniyalar inson mutaxassislarga haq to'lash o'rniga avtomatlashtirilgan vositalardan foydalanishidan xavotirda. Bu ayrim yo'nalishlarda, ayniqsa mijozlar arzon narx va tezkor natijani ustun qo'yganda, imkoniyatlarni kamaytirishi mumkin. Shu bilan birga, ijodkorlikka asoslangan yangi kasblar ham paydo bo'lishi mumkin. AIdan samarali foydalanishni tushunadigan mutaxassislar yangi xizmatlar yaratishi, turli media turlarini birlashtirishi yoki ilgari juda qimmat va ko'p vaqt talab qilgan ishlarni bajarishi mumkin. Muammo texnologik taraqqiyot bu tizimlarni yaratishga yordam bergan insonlarni adolatsiz ravishda zarar ko'radigan holatga olib kelmasligini ta'minlashdir. Shu sababli AI yaratgan kontent keng tarqalgan sari mualliflik huquqi, egalik va adolatli haq to'lash masalalari tobora muhimlashadi.",

      "Ehtimol, eng istiqbolli imkoniyat inson va texnologiya o'rtasidagi hamkorlikdir. AIni rassomlar, yozuvchilar va dizaynerlarning to'liq o'rnini bosuvchi vosita sifatida ko'rish o'rniga, insonlar undan o'z tasavvurlarini qo'llab-quvvatlash uchun foydalanishi mumkin. O'quvchi biror g'oyani tanlashdan oldin bir nechta loyiha variantlarini o'rganishi mumkin. Arxitektor turli bino loyihalarini ko'rib chiqishi, kichik biznes egasi esa reklama g'oyalari bilan tajriba o'tkazishi mumkin. Bunday vaziyatlarda texnologiya mavjud imkoniyatlar doirasini kengaytiradi, ammo insoniy mulohaza baribir muhim bo'lib qoladi. Insonlar takliflarni baholashi, madaniy farqlarni tan olishi, axloqiy oqibatlarni hisobga olishi va qaysi g'oyalarni rivojlantirishga arziydiganini hal qilishi kerak. Ijodkorlik nimalarni yaratmaslik kerakligini bilishni ham o'z ichiga oladi. Bunday qarorlar texnik qobiliyatdan ko'proq narsani talab qiladi; ular mas'uliyat va inson ehtiyojlarini tushunishga bog'liq.",

      "Oxir-oqibat, texnologiya ijodiy sohalarni o'zgartirishi ehtimol, ammo inson ijodkorligining to'liq o'rnini bosish ancha murakkab masaladir. Mashinalar ta'sirli natijalar yaratishi, tajriba o'tkazishni qo'llab-quvvatlashi va ayrim vazifalarni osonlashtirishi mumkin. Biroq ijodkorlik faqat yakuniy mahsulot bilan o'lchanmaydi. U niyat, shaxsiy ma'no, madaniy tushuncha va mavjud g'oyalarga savol bera olish qobiliyatini ham o'z ichiga oladi. Kelajak yangi vositalarni rad etadigan yoki ularga to'liq bog'lanib qoladigan insonlardan ko'ra, tasavvurni texnologik bilim bilan birlashtira oladigan insonlarga tegishli bo'lishi mumkin. AI takliflar berishi mumkin, ammo nima mazmunli, qadrli va boshqalar bilan bo'lishishga arzigulik ekanini insonlar hal qiladi. Muhim vazifa har bir ishda mashinalar bilan raqobatlashish emas, balki ijodiy faoliyatga aslida ma'no beradigan insoniy fazilatlarni rivojlantirishdir."
    ],
    vocab: [
      ["distinctive", "o'ziga xos, ajralib turadigan"],
      ["imagination", "tasavvur"],
      ["generate", "yaratmoq, hosil qilmoq"],
      ["original idea", "o'ziga xos, yangi g'oya"],
      ["accessible", "foydalanish uchun qulay"],
      ["repetitive tasks", "takroriy vazifalar"],
      ["emotional meaning", "hissiy ma'no"],
      ["originality", "originallik, o'ziga xoslik"],
      ["automated tools", "avtomatlashtirilgan vositalar"],
      ["professional", "mutaxassis, professional"],
      ["copyright", "mualliflik huquqi"],
      ["collaboration", "hamkorlik"],
      ["evaluate", "baholamoq"],
      ["ethical consequences", "axloqiy oqibatlar"],
      ["human qualities", "insoniy fazilatlar"]
    ],
    mcq: [
      {
        question: "What is the main question explored in the passage?",
        options: [
          "Whether all creative professions should disappear.",
          "Whether technology can replace human creativity or mainly change how people express it.",
          "Whether professional artists should avoid using digital tools."
        ],
        answer: 1
      },
      {
        question: "How can AI tools benefit people without professional creative training?",
        options: [
          "They can make creative activities more accessible and help with certain tasks.",
          "They guarantee that every idea will be original.",
          "They remove the need for human decisions."
        ],
        answer: 0
      },
      {
        question: "Why does the writer discuss personal experiences in paragraph three?",
        options: [
          "To prove that machines cannot analyse existing material.",
          "To explain why professional artists should work alone.",
          "To show how human experiences can give creative work emotional meaning and perspective."
        ],
        answer: 2
      },
      {
        question: "What concern do creative professionals have about automated tools?",
        options: [
          "They may make all creative work more expensive.",
          "Companies may use these tools instead of employing human specialists.",
          "They prevent people from learning new creative skills."
        ],
        answer: 1
      },
      {
        question: "According to paragraph five, what remains essential when humans collaborate with AI?",
        options: [
          "Human judgement, responsibility, and the ability to evaluate suggestions.",
          "The ability to produce content without considering its purpose.",
          "Complete dependence on automated recommendations."
        ],
        answer: 0
      },
      {
        question: "Which statement best represents the writer's conclusion?",
        options: [
          "AI will eventually make human imagination unnecessary.",
          "Technology should be rejected by people who value creativity.",
          "The future of creativity may depend on combining human qualities with technological knowledge."
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Human creativity often involves imagination, emotions, and personal {{experiences}}.",
        "AI tools can reduce the time spent on {{repetitive tasks}}.",
        "The growth of AI-generated content raises questions about copyright, ownership, and fair {{payment}}.",
        "The future may depend on combining imagination with technological {{knowledge}}."
      ]
    }
  },

  {
    id: "b2-11",
    level: "B2",
    title: "The Future of Privacy in a Digital World",
    text: [
      "Every time people use the internet, they leave behind small pieces of information about themselves. A search engine may record what someone is interested in, a shopping platform may remember their preferences, and a mobile application may collect information about their location. Individually, these details may appear unimportant. However, when they are combined, they can create a surprisingly detailed picture of a person's habits, interests, and daily activities. This development has made digital privacy one of the most important issues of the modern world. Technology provides convenience and new opportunities, but it also creates questions about who controls personal information and how it should be protected. As digital systems become more powerful, society must reconsider what privacy means and how much control individuals should have over their own data.",

      "One major reason personal information has become valuable is the growth of data-driven business models. Many online services collect information to understand user behaviour and improve their products. Advertising companies can analyse browsing habits and display advertisements that are more likely to attract attention. Shopping platforms may recommend products based on previous purchases, while entertainment services suggest films or music according to personal preferences. These systems can make online experiences more convenient. However, there is a difference between collecting information to improve a service and collecting more data than necessary. Users may agree to complicated terms and conditions without fully understanding what they are accepting. As a result, they sometimes exchange personal information for free services without recognising its long-term value.",

      "Another challenge is the growing ability to monitor people's activities. Modern devices can collect information through cameras, microphones, location services, and digital records. Some forms of monitoring are useful. For example, location tracking can help emergency services find someone who needs assistance, while security cameras may help protect public spaces. Nevertheless, monitoring becomes more concerning when people are observed without clear explanations or meaningful control. Governments and private organisations may have access to large amounts of information, raising questions about transparency and the limits of their authority. A society in which individuals constantly feel observed may gradually discourage open discussion and independent behaviour. Therefore, protecting privacy is not only about keeping personal secrets; it is also connected to freedom and individual rights.",

      "Artificial intelligence introduces additional difficulties because it can analyse information in ways that were previously impossible or extremely expensive. By examining large datasets, AI systems may identify patterns and make predictions about people's behaviour. For instance, a system might estimate what products someone could purchase or identify unusual activity in a financial account. These abilities can be useful, but they may also produce unfair results if the information used is incomplete or inaccurate. Automated decisions can influence access to employment, financial services, or other opportunities. The problem becomes more serious when individuals cannot understand why a decision was made or challenge an incorrect result. For this reason, organisations using AI should explain important decisions, examine possible bias, and provide appropriate ways for people to question automated outcomes.",

      "Protecting digital privacy requires action from individuals, companies, and governments. Users can take practical steps by choosing strong passwords, enabling additional account security, limiting unnecessary application permissions, and thinking carefully before sharing sensitive information. Companies should collect only the information they genuinely need, store it securely, and explain their practices in clear language. Governments also have a responsibility to establish rules that protect citizens while allowing useful technological development. Effective privacy protection should not depend entirely on individuals reading complicated legal documents or understanding every technical risk. Organisations that design digital services must consider privacy from the beginning rather than treating it as an optional feature. Education also plays an important role because people need to understand their digital rights and recognise common online risks.",

      "The future of privacy will depend on the choices society makes today. It is unlikely that people will stop using digital services, nor would that necessarily be desirable. Technology can improve healthcare, education, communication, and many other areas of life. The real challenge is to enjoy these benefits without giving up unnecessary control over personal information. This requires a balance between innovation, security, transparency, and individual freedom. People should be able to benefit from modern technology without feeling that every action must be recorded or analysed. Privacy should not be treated as something valuable only to those who have something to hide. It is a basic condition that allows individuals to make personal decisions, express themselves, and participate in society with confidence. In a connected world, protecting privacy means protecting human freedom as well."
    ],
    translation: [
      "Har safar insonlar internetdan foydalanganda o'zlari haqida kichik ma'lumot izlarini qoldiradi. Qidiruv tizimi inson nimaga qiziqishini qayd etishi, xarid platformasi uning afzalliklarini eslab qolishi, mobil ilova esa joylashuvi haqidagi ma'lumotlarni to'plashi mumkin. Alohida qaralganda, bu tafsilotlar ahamiyatsiz ko'rinishi mumkin. Biroq ular birlashtirilganda, insonning odatlari, qiziqishlari va kundalik faoliyati haqida hayratlanarli darajada batafsil tasavvur hosil qilishi mumkin. Bu rivojlanish raqamli maxfiylikni zamonaviy dunyoning eng muhim masalalaridan biriga aylantirdi. Texnologiya qulaylik va yangi imkoniyatlar beradi, ammo shaxsiy ma'lumotlarni kim boshqarishi va ularni qanday himoya qilish kerakligi haqida savollarni ham keltirib chiqaradi. Raqamli tizimlar kuchayib borar ekan, jamiyat maxfiylik nimani anglatishi va insonlar o'z ma'lumotlari ustidan qanchalik nazoratga ega bo'lishi kerakligini qayta ko'rib chiqishi zarur.",

      "Shaxsiy ma'lumotlarning qadrli bo'lib qolishining asosiy sabablaridan biri — ma'lumotlarga asoslangan biznes modellarining rivojlanishidir. Ko'plab onlayn xizmatlar foydalanuvchi xatti-harakatlarini tushunish va mahsulotlarini yaxshilash uchun ma'lumot to'playdi. Reklama kompaniyalari internetdan foydalanish odatlarini tahlil qilib, e'tiborni jalb qilish ehtimoli yuqoriroq bo'lgan reklamalarni ko'rsatishi mumkin. Xarid platformalari avvalgi xaridlar asosida mahsulotlarni tavsiya qilishi, ko'ngilochar xizmatlar esa shaxsiy afzalliklarga qarab film yoki musiqa taklif qilishi mumkin. Bu tizimlar internetdan foydalanishni qulaylashtiradi. Biroq xizmatni yaxshilash uchun ma'lumot yig'ish bilan zarur bo'lganidan ortiq ma'lumot to'plash o'rtasida farq bor. Foydalanuvchilar murakkab foydalanish shartlariga ularni to'liq tushunmasdan rozilik bildirishi mumkin. Natijada ular bepul xizmatlar evaziga shaxsiy ma'lumotlarini berib, bu ma'lumotlarning uzoq muddatli qiymatini anglamasligi mumkin.",

      "Yana bir muammo — insonlar faoliyatini kuzatish imkoniyatining kengayishidir. Zamonaviy qurilmalar kameralar, mikrofonlar, joylashuv xizmatlari va raqamli qaydlar orqali ma'lumot to'plashi mumkin. Kuzatuvning ayrim shakllari foydalidir. Masalan, joylashuvni kuzatish favqulodda xizmatlarga yordamga muhtoj insonni topishga yordam beradi, xavfsizlik kameralari esa jamoat joylarini himoya qilishi mumkin. Shunga qaramay, insonlar aniq tushuntirishsiz yoki mazmunli nazoratsiz kuzatilganda bu holat yanada tashvishli bo'ladi. Hukumatlar va xususiy tashkilotlar katta hajmdagi ma'lumotlarga ega bo'lishi mumkin, bu esa shaffoflik va ularning vakolatlari chegarasi haqida savollar tug'diradi. Insonlar o'zini doimiy kuzatuv ostida his qiladigan jamiyatda ochiq muhokama va mustaqil xatti-harakatlar asta-sekin cheklanishi mumkin. Shu sababli maxfiylikni himoya qilish faqat shaxsiy sirlarni saqlash emas; u erkinlik va shaxsiy huquqlar bilan ham bog'liq.",

      "Sun'iy intellekt qo'shimcha qiyinchiliklarni keltirib chiqaradi, chunki u ma'lumotlarni ilgari imkonsiz yoki juda qimmat bo'lgan usullarda tahlil qilishi mumkin. Katta ma'lumotlar to'plamlarini o'rganish orqali AI tizimlari qonuniyatlarni aniqlashi va insonlarning xatti-harakatlarini bashorat qilishi mumkin. Masalan, tizim kimdir qanday mahsulot sotib olishi mumkinligini taxmin qilishi yoki moliyaviy hisobdagi noodatiy faoliyatni aniqlashi mumkin. Bu imkoniyatlar foydali bo'lishi mumkin, ammo foydalanilgan ma'lumotlar to'liq yoki aniq bo'lmasa, adolatsiz natijalarga ham olib kelishi mumkin. Avtomatlashtirilgan qarorlar ishga joylashish, moliyaviy xizmatlar yoki boshqa imkoniyatlardan foydalanishga ta'sir qilishi mumkin. Insonlar qaror nima sababdan qabul qilinganini tushunolmasa yoki noto'g'ri natijaga e'tiroz bildira olmasa, muammo yanada jiddiylashadi. Shu sababli AIdan foydalanadigan tashkilotlar muhim qarorlarni tushuntirishi, ehtimoliy tarafkashlikni tekshirishi va insonlarga avtomatlashtirilgan natijalarni shubha ostiga olish uchun tegishli imkoniyatlar yaratishi kerak.",

      "Raqamli maxfiylikni himoya qilish insonlar, kompaniyalar va hukumatlarning harakatlarini talab qiladi. Foydalanuvchilar kuchli parollar tanlash, qo'shimcha hisob xavfsizligini yoqish, keraksiz ilova ruxsatlarini cheklash va maxfiy ma'lumotlarni ulashishdan oldin yaxshilab o'ylash orqali amaliy choralar ko'rishi mumkin. Kompaniyalar faqat haqiqatan zarur bo'lgan ma'lumotlarni to'plashi, ularni xavfsiz saqlashi va o'z amaliyotlarini tushunarli tilda izohlashi kerak. Hukumatlar ham foydali texnologik rivojlanishga imkon bergan holda fuqarolarni himoya qiladigan qoidalarni belgilash mas'uliyatiga ega. Samarali maxfiylik himoyasi insonlarning murakkab huquqiy hujjatlarni o'qishi yoki har bir texnik xavfni tushunishiga to'liq bog'liq bo'lmasligi kerak. Raqamli xizmatlarni loyihalaydigan tashkilotlar maxfiylikni ixtiyoriy qo'shimcha imkoniyat sifatida emas, balki boshidanoq hisobga olishi zarur. Ta'lim ham muhim rol o'ynaydi, chunki insonlar o'z raqamli huquqlarini tushunishi va keng tarqalgan onlayn xavflarni tanib olishi kerak.",

      "Maxfiylikning kelajagi jamiyat bugun qabul qiladigan qarorlarga bog'liq bo'ladi. Insonlar raqamli xizmatlardan foydalanishni to'xtatishi ehtimoldan yiroq, bunday qilish esa har doim ham maqsadga muvofiq emas. Texnologiya sog'liqni saqlash, ta'lim, muloqot va hayotning boshqa ko'plab sohalarini yaxshilashi mumkin. Haqiqiy muammo bu foydalardan foydalanish bilan birga shaxsiy ma'lumotlar ustidan keraksiz nazoratni yo'qotmaslikdir. Buning uchun innovatsiya, xavfsizlik, shaffoflik va shaxsiy erkinlik o'rtasida muvozanat zarur. Insonlar har bir harakati qayd etilishi yoki tahlil qilinayotganini his qilmasdan zamonaviy texnologiyalardan foydalana olishi kerak. Maxfiylik faqat yashiradigan narsasi bor insonlar uchun qadrli deb qaralmasligi kerak. U insonlarga shaxsiy qarorlar qabul qilish, o'z fikrlarini ifodalash va jamiyatda ishonch bilan ishtirok etish imkonini beradigan asosiy shartdir. O'zaro bog'langan dunyoda maxfiylikni himoya qilish inson erkinligini himoya qilishni ham anglatadi."
    ],
    vocab: [
      ["digital privacy", "raqamli maxfiylik"],
      ["personal information", "shaxsiy ma'lumot"],
      ["data-driven", "ma'lumotlarga asoslangan"],
      ["browsing habits", "internetdan foydalanish odatlari"],
      ["terms and conditions", "foydalanish shartlari"],
      ["monitor", "kuzatmoq, nazorat qilmoq"],
      ["transparency", "shaffoflik"],
      ["individual rights", "shaxsiy huquqlar"],
      ["dataset", "ma'lumotlar to'plami"],
      ["bias", "tarafkashlik, biryoqlamalik"],
      ["automated decisions", "avtomatlashtirilgan qarorlar"],
      ["sensitive information", "maxfiy ma'lumot"],
      ["permissions", "ruxsatlar"],
      ["accountability", "javobgarlik"],
      ["individual freedom", "shaxsiy erkinlik"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Digital technology should be avoided to protect personal information.",
          "Digital privacy requires balancing technological benefits with individual rights and control.",
          "Companies should have complete control over all online information."
        ],
        answer: 1
      },
      {
        question: "Why can personal information become especially valuable when combined?",
        options: [
          "It can create a detailed picture of someone's habits and activities.",
          "It automatically becomes public information.",
          "It prevents companies from understanding their customers."
        ],
        answer: 0
      },
      {
        question: "What is the concern about complicated terms and conditions?",
        options: [
          "They prevent all users from accessing online services.",
          "They guarantee that personal information will never be shared.",
          "Users may agree without understanding how their information will be used."
        ],
        answer: 2
      },
      {
        question: "According to paragraph four, why can automated decisions be problematic?",
        options: [
          "They always take longer than human decisions.",
          "They may be unfair, and people may not be able to understand or challenge them.",
          "They cannot be used in financial services."
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest companies should do?",
        options: [
          "Collect as much information as possible to improve their services.",
          "Leave all privacy protection to individual users.",
          "Collect necessary data, store it securely, and explain their practices clearly."
        ],
        answer: 2
      },
      {
        question: "Which statement best reflects the writer's conclusion?",
        options: [
          "Privacy is a basic condition for personal freedom and participation in society.",
          "Only people with secrets need digital privacy.",
          "Modern technology and personal privacy cannot exist together."
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Combined personal details can create a picture of people's habits and daily {{activities}}.",
        "Users may share personal information without recognising its long-term {{value}}.",
        "AI systems may produce unfair results when their information is incomplete or {{inaccurate}}.",
        "Protecting privacy also means protecting human {{freedom}}."
      ]
    }
  },

  {
    id: "b2-12",
    level: "B2",
    title: "Cybersecurity: Protecting Our Connected Lives",
    text: [
      "Modern life depends on digital technology more than ever before. People use online banking, shopping platforms, educational websites, and communication applications almost every day. Businesses store customer records digitally, hospitals manage medical information through computer systems, and governments provide important services online. Although these developments make everyday activities faster and more convenient, they also create new risks. A single security weakness can expose personal information, interrupt essential services, or cause serious financial damage. This is why [[cybersecurity]] has become a central concern for individuals, companies, and governments. It involves protecting computer systems, networks, and information from unauthorised access, damage, or theft. In a connected society, digital security is no longer only a technical issue; it is an essential part of modern life.",

      "One of the most common threats does not require sophisticated technology. Instead, it relies on human behaviour. [[Phishing]] is a method in which criminals send misleading emails, messages, or websites that appear to come from trusted organisations. A message might claim that a bank account has been blocked and ask the recipient to confirm their details through a provided link. Someone who acts quickly without checking the message may accidentally share passwords or financial information. These attacks are often successful because they create a sense of urgency, fear, or curiosity. Criminals may also use information from social media to make their messages appear more personal and believable. Learning to recognise suspicious communication is therefore an important part of digital protection. People should check website addresses, question unexpected requests, and avoid opening unfamiliar links.",

      "Another serious problem is a [[data breach]], which occurs when private or protected information is accessed or exposed without permission. Such incidents can affect millions of users if a company fails to protect its systems properly. The stolen information may include names, email addresses, passwords, or financial records. Criminals can sometimes use these details to access other accounts, especially when people reuse the same password across several services. For this reason, using a unique and strong password for each important account is a valuable security habit. A [[password manager]] can help users create and store complex passwords without having to memorise every one. Additional protection is available through [[multi-factor authentication]], which requires users to confirm their identity in more than one way. Even if a password is stolen, this extra step can make unauthorised access more difficult.",

      "However, cybersecurity is not limited to protecting individual accounts. Organisations must also defend their networks and digital infrastructure. One approach involves using [[encryption]], a process that transforms information into a form that cannot easily be understood without the correct key. This can help protect sensitive communication and stored information. Security teams also monitor systems for unusual activity, install updates, and test their networks to identify weaknesses. A [[firewall]] can help control incoming and outgoing network traffic according to established security rules. Meanwhile, regular [[software updates]] are important because they often fix weaknesses that criminals could otherwise exploit. No single tool can guarantee complete protection, so organisations need several layers of security working together. They must also prepare plans for responding to incidents and restoring normal operations after an attack.",

      "An important challenge is that cyber threats continue to change. Criminals develop new methods, while businesses introduce new technologies and services that may create unexpected weaknesses. Artificial intelligence can help security professionals identify unusual patterns and respond to possible threats more quickly. At the same time, criminals may use similar technology to produce convincing fake messages or automate certain attacks. This creates an ongoing competition between those who protect digital systems and those who attempt to break into them. Some organisations therefore employ specialists who study weaknesses before criminals discover them. These professionals may conduct authorised security tests, examine systems, and recommend improvements. Such work requires technical knowledge, careful judgement, and a strong sense of responsibility. Cybersecurity is not simply about finding weaknesses; it is about reducing risks without causing unnecessary harm.",

      "Ultimately, digital security is a shared responsibility. Individuals should develop safer online habits, organisations must protect the information they manage, and governments need to establish clear rules and support effective cooperation. Schools can also introduce basic cybersecurity education so that young people understand how to recognise online risks before they become victims. Most importantly, people should realise that security is not a one-time action. It requires continuous attention because technology, threats, and personal habits change over time. A strong password, a suspicious message, or an ignored update may seem like a small matter, but such details can have serious consequences. As our lives become increasingly connected, protecting digital systems means protecting our finances, relationships, opportunities, and personal freedom. A safer digital future depends not only on advanced technology but also on informed and responsible people."
    ],
    translation: [
      "Zamonaviy hayot har qachongidan ham ko'proq raqamli texnologiyalarga bog'liq. Insonlar deyarli har kuni onlayn bank xizmatlari, xarid platformalari, ta'lim saytlari va muloqot ilovalaridan foydalanadi. Korxonalar mijozlar ma'lumotlarini raqamli shaklda saqlaydi, shifoxonalar tibbiy ma'lumotlarni kompyuter tizimlari orqali boshqaradi, hukumatlar esa muhim xizmatlarni internet orqali taqdim etadi. Bu rivojlanishlar kundalik faoliyatni tezroq va qulayroq qilsa-da, yangi xavflarni ham yuzaga keltiradi. Bitta xavfsizlik zaifligi shaxsiy ma'lumotlarni oshkor qilishi, muhim xizmatlarni to'xtatishi yoki jiddiy moliyaviy zarar keltirishi mumkin. Shu sababli kiberxavfsizlik insonlar, kompaniyalar va hukumatlar uchun asosiy masalaga aylandi. U kompyuter tizimlari, tarmoqlar va ma'lumotlarni ruxsatsiz kirish, zarar yetkazish yoki o'g'irlanishdan himoya qilishni anglatadi. O'zaro bog'langan jamiyatda raqamli xavfsizlik endi faqat texnik masala emas; u zamonaviy hayotning muhim qismidir.",

      "Eng keng tarqalgan tahdidlardan biri murakkab texnologiyani talab qilmaydi. Aksincha, u inson xatti-harakatlariga tayanadi. Fishing — jinoyatchilar ishonchli tashkilotlardan kelgandek ko'rinadigan chalg'ituvchi elektron xatlar, xabarlar yoki veb-saytlar yuboradigan usuldir. Xabarda bank hisob raqami bloklangani aytilib, qabul qiluvchidan taqdim etilgan havola orqali ma'lumotlarini tasdiqlash so'ralishi mumkin. Xabarni tekshirmasdan shoshilib harakat qilgan inson parollarini yoki moliyaviy ma'lumotlarini beixtiyor ulashib qo'yishi mumkin. Bunday hujumlar ko'pincha shoshilinchlik, qo'rquv yoki qiziqish hissini uyg'otgani sababli muvaffaqiyatli bo'ladi. Jinoyatchilar xabarlarini shaxsiyroq va ishonchliroq ko'rsatish uchun ijtimoiy tarmoqlardagi ma'lumotlardan ham foydalanishi mumkin. Shuning uchun shubhali muloqotni tanib olish raqamli himoyaning muhim qismidir. Insonlar sayt manzillarini tekshirishi, kutilmagan so'roqlarga shubha bilan qarashi va noma'lum havolalarni ochmasligi kerak.",

      "Yana bir jiddiy muammo — ma'lumotlar sizib chiqishi bo'lib, bu shaxsiy yoki himoyalangan ma'lumotlarga ruxsatsiz kirish yoki ularning oshkor bo'lishini anglatadi. Kompaniya o'z tizimlarini yetarlicha himoya qilmasa, bunday hodisalar millionlab foydalanuvchilarga ta'sir qilishi mumkin. O'g'irlangan ma'lumotlar ismlar, elektron pochta manzillari, parollar yoki moliyaviy qaydlarni o'z ichiga olishi mumkin. Insonlar bir xil parolni bir nechta xizmatda qayta ishlatsa, jinoyatchilar ba'zan bu ma'lumotlardan boshqa hisoblariga kirish uchun ham foydalanishi mumkin. Shu sababli har bir muhim hisob uchun alohida va kuchli paroldan foydalanish foydali xavfsizlik odatidir. Parol menejeri foydalanuvchilarga barcha parollarni yodlab qolmasdan, murakkab parollar yaratish va saqlashga yordam beradi. Ko'p faktorli autentifikatsiya orqali qo'shimcha himoya ham mavjud: bunda foydalanuvchi shaxsini bir nechta usulda tasdiqlashi kerak. Parol o'g'irlangan taqdirda ham bu qo'shimcha bosqich ruxsatsiz kirishni qiyinlashtirishi mumkin.",

      "Biroq kiberxavfsizlik faqat shaxsiy hisoblarni himoya qilish bilan cheklanmaydi. Tashkilotlar ham o'z tarmoqlari va raqamli infratuzilmasini himoya qilishi kerak. Buning bir usuli — shifrlash bo'lib, bu ma'lumotni tegishli kalitsiz tushunish qiyin bo'lgan shaklga aylantirish jarayonidir. Bu maxfiy muloqot va saqlanayotgan ma'lumotlarni himoya qilishga yordam beradi. Xavfsizlik guruhlari tizimlarni noodatiy faoliyat uchun kuzatadi, yangilanishlarni o'rnatadi va zaifliklarni aniqlash uchun tarmoqlarni sinovdan o'tkazadi. Tarmoqlararo ekran belgilangan xavfsizlik qoidalariga muvofiq kiruvchi va chiquvchi tarmoq trafikini nazorat qilishga yordam beradi. Shu bilan birga, muntazam dasturiy ta'minot yangilanishlari muhim, chunki ular jinoyatchilar foydalanishi mumkin bo'lgan zaifliklarni ko'pincha tuzatadi. Hech bir vosita to'liq himoyani kafolatlay olmaydi, shuning uchun tashkilotlar birgalikda ishlaydigan bir nechta xavfsizlik qatlamlariga muhtoj. Ular hodisalarga javob berish va hujumdan keyin odatiy faoliyatni tiklash rejalarini ham tayyorlashi kerak.",

      "Muhim muammolardan biri — kiberxavflarning doimiy o'zgarib borishidir. Jinoyatchilar yangi usullarni ishlab chiqadi, korxonalar esa kutilmagan zaifliklarni keltirib chiqarishi mumkin bo'lgan yangi texnologiya va xizmatlarni joriy qiladi. Sun'iy intellekt xavfsizlik mutaxassislariga noodatiy qonuniyatlarni aniqlash va ehtimoliy tahdidlarga tezroq javob berishda yordam berishi mumkin. Shu bilan birga, jinoyatchilar ham ishonarli soxta xabarlar yaratish yoki ayrim hujumlarni avtomatlashtirish uchun shunga o'xshash texnologiyadan foydalanishi mumkin. Bu raqamli tizimlarni himoya qiluvchilar va ularga noqonuniy kirishga urinuvchilar o'rtasida doimiy raqobatni yuzaga keltiradi. Shu sababli ayrim tashkilotlar jinoyatchilar aniqlashidan oldin zaifliklarni o'rganadigan mutaxassislarni ishga oladi. Bu mutaxassislar ruxsat etilgan xavfsizlik sinovlarini o'tkazishi, tizimlarni tekshirishi va yaxshilash bo'yicha tavsiyalar berishi mumkin. Bunday ish texnik bilim, ehtiyotkor mulohaza va kuchli mas'uliyat hissini talab qiladi. Kiberxavfsizlik shunchaki zaifliklarni topish emas; u ortiqcha zarar yetkazmasdan xavflarni kamaytirishdir.",

      "Oxir-oqibat, raqamli xavfsizlik umumiy mas'uliyatdir. Insonlar internetda xavfsizroq odatlarni rivojlantirishi, tashkilotlar boshqarayotgan ma'lumotlarini himoya qilishi, hukumatlar esa aniq qoidalar belgilashi va samarali hamkorlikni qo'llab-quvvatlashi kerak. Maktablar ham yoshlar xavf qurboniga aylanmasidan oldin onlayn tahdidlarni tanib olishni tushunishi uchun asosiy kiberxavfsizlik ta'limini joriy qilishi mumkin. Eng muhimi, insonlar xavfsizlik bir martalik harakat emasligini tushunishi kerak. Texnologiya, tahdidlar va shaxsiy odatlar vaqt o'tishi bilan o'zgargani sababli doimiy e'tibor zarur. Kuchli parol, shubhali xabar yoki e'tiborsiz qoldirilgan yangilanish kichik masaladek ko'rinishi mumkin, ammo bunday tafsilotlar jiddiy oqibatlarga olib kelishi mumkin. Hayotimiz tobora ko'proq o'zaro bog'lanar ekan, raqamli tizimlarni himoya qilish moliyamiz, munosabatlarimiz, imkoniyatlarimiz va shaxsiy erkinligimizni himoya qilishni anglatadi. Xavfsizroq raqamli kelajak nafaqat ilg'or texnologiyaga, balki bilimli va mas'uliyatli insonlarga ham bog'liq."
    ],
    vocab: [
      ["cybersecurity", "kiberxavfsizlik"],
      ["phishing", "soxta xabar yoki sayt orqali ma'lumot o'g'irlash"],
      ["data breach", "ma'lumotlar sizib chiqishi"],
      ["password manager", "parol menejeri"],
      ["multi-factor authentication", "ko'p faktorli autentifikatsiya"],
      ["encryption", "shifrlash"],
      ["firewall", "tarmoqlararo ekran"],
      ["software updates", "dasturiy ta'minot yangilanishlari"],
      ["digital infrastructure", "raqamli infratuzilma"],
      ["unauthorised access", "ruxsatsiz kirish"],
      ["suspicious communication", "shubhali muloqot"],
      ["sensitive information", "maxfiy ma'lumot"],
      ["security weakness", "xavfsizlik zaifligi"],
      ["security testing", "xavfsizlik sinovlari"],
      ["shared responsibility", "umumiy mas'uliyat"]
    ],
    mcq: [
      {
        question: "What is the main purpose of cybersecurity?",
        options: [
          "To make all online services free",
          "To protect systems, networks, and information from digital threats",
          "To prevent people from using modern technology"
        ],
        answer: 1
      },
      {
        question: "Why are phishing attacks often successful?",
        options: [
          "They always use advanced computer programs",
          "They only target large international companies",
          "They manipulate emotions such as fear, urgency, and curiosity"
        ],
        answer: 2
      },
      {
        question: "What is an important advantage of multi-factor authentication?",
        options: [
          "It adds another identity check even if a password is stolen",
          "It removes the need for all passwords",
          "It automatically prevents every type of cyberattack"
        ],
        answer: 0
      },
      {
        question: "What does the passage suggest about organisational security?",
        options: [
          "One security tool is enough to guarantee protection",
          "Several security measures should work together",
          "Only employees need to protect company networks"
        ],
        answer: 1
      },
      {
        question: "Why can artificial intelligence create both opportunities and risks in cybersecurity?",
        options: [
          "It can only be used by government organisations",
          "It makes all digital information public",
          "It can help detect threats, but criminals can also use it for attacks"
        ],
        answer: 2
      },
      {
        question: "What is the writer's overall view of digital security?",
        options: [
          "It is a continuous shared responsibility involving individuals and organisations",
          "It is mainly the responsibility of computer manufacturers",
          "It will become unnecessary as technology improves"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Phishing attacks often create a feeling of fear, curiosity, or {{urgency}}.",
        "A password manager helps users create and store {{complex passwords}}.",
        "Encryption transforms information into a form that requires the correct {{key}}.",
        "A safer digital future depends on informed and {{responsible people}}."
      ]
    }
  },

  {
    id: "b2-13",
    level: "B2",
    title: "How Technology Is Changing Human Relationships",
    text: [
      "Over the past two decades, technology has transformed the way people communicate, build friendships, and maintain relationships. In the past, staying in touch with someone who lived far away often required expensive phone calls or occasional letters. Today, a message can reach another person within seconds, regardless of the distance between them. Video calls allow families to celebrate important occasions together, while social media helps old friends reconnect after many years. These developments have made communication more accessible and convenient. However, the influence of technology on human relationships is more complicated than it first appears. Although digital platforms make it easier to stay connected, they do not automatically create meaningful relationships. Understanding the difference between communication and genuine connection is becoming increasingly important in modern society.",

      "One major advantage of digital communication is its ability to overcome geographical barriers. Students can work on projects with classmates from different countries, relatives can remain involved in one another's lives, and people with similar interests can find communities that might not exist in their local area. These online communities can be especially valuable for individuals who feel isolated or struggle to find people who understand their experiences. Technology also allows people to maintain relationships during difficult circumstances, such as moving abroad or living far from family members. Nevertheless, digital communication has certain limitations. A short message cannot always express the emotions behind a person's words, and misunderstandings may occur when facial expressions or tone of voice are missing. Communication becomes easier, but understanding one another still requires attention and effort.",

      "Another important change concerns the quality of our attention. When people meet in person, meaningful conversation often depends on listening carefully and responding thoughtfully. However, smartphones can interrupt these interactions through notifications, messages, and endless streams of online content. Even when two friends are sitting at the same table, their attention may be divided between each other and their screens. This behaviour can make people feel ignored or unimportant. Psychologists sometimes use the term [[phubbing]] to describe ignoring someone in a social situation because of a mobile phone. Although checking a notification may seem harmless, repeated interruptions can weaken the sense of connection between individuals. Building stronger relationships therefore requires not only communicating frequently but also giving others our full attention.",

      "Social media has also changed how people present themselves to others. Online profiles often contain carefully selected photographs, achievements, and positive experiences, creating an idealised version of everyday life. As a result, users may compare their own ordinary experiences with the apparently perfect lives of others. This can lead to [[social comparison]], which sometimes damages confidence and creates unrealistic expectations. People may begin to believe that their friendships, appearance, or achievements are less valuable simply because they receive less online attention. Another issue is the desire for [[validation]], particularly through likes, comments, and follower numbers. While receiving positive reactions can feel encouraging, depending too heavily on them may make self-worth dependent on other people's opinions. Healthy relationships should provide support and understanding rather than constant competition for attention.",

      "Despite these concerns, technology should not be considered the enemy of genuine human relationships. It can support emotional connection when people use it with clear intentions. For example, a video call can help someone comfort a distant family member, while a thoughtful message can remind a friend that they are not alone. Online tools can also help people organise meetings, share experiences, and maintain contact during busy periods. The key is to use technology as a tool that supports relationships instead of allowing it to replace every form of personal interaction. Some researchers and educators encourage [[digital well-being]], which involves developing healthier habits around technology use. This may include limiting unnecessary notifications, creating phone-free periods, and choosing meaningful conversations over endless scrolling. Small changes can help people regain control of their attention.",

      "Ultimately, the future of human relationships will depend less on the technology itself and more on the choices people make. Digital communication will probably become even more advanced, with artificial intelligence, virtual environments, and new forms of interaction changing how people meet and communicate. However, certain human needs are unlikely to disappear. People still want to feel understood, respected, accepted, and emotionally supported. These experiences usually require honesty, patience, empathy, and consistent effort. Technology can help people cross distances, but it cannot guarantee trust or replace genuine care. A person may have thousands of online followers and still feel lonely, while someone with a small circle of close friends may enjoy a strong sense of belonging. In the end, the quality of our relationships matters far more than the number of digital connections we collect."
    ],
    translation: [
      "So'nggi yigirma yil davomida texnologiya insonlarning muloqot qilish, do'stlik o'rnatish va munosabatlarni saqlab qolish usullarini o'zgartirdi. Ilgari uzoqda yashaydigan inson bilan aloqada bo'lish ko'pincha qimmat telefon qo'ng'iroqlari yoki vaqti-vaqti bilan yuboriladigan xatlarni talab qilardi. Bugungi kunda esa masofadan qat'i nazar, xabar boshqa insonga bir necha soniyada yetib borishi mumkin. Videoqo'ng'iroqlar oilalarga muhim kunlarni birgalikda nishonlash imkonini beradi, ijtimoiy tarmoqlar esa eski do'stlarning ko'p yillardan keyin qayta bog'lanishiga yordam beradi. Bu rivojlanishlar muloqotni qulayroq va hammabop qildi. Biroq texnologiyaning insoniy munosabatlarga ta'siri dastlab ko'ringandek oddiy emas. Raqamli platformalar aloqada bo'lishni osonlashtirsa-da, ular avtomatik ravishda mazmunli munosabatlar yaratmaydi. Muloqot va haqiqiy yaqinlik o'rtasidagi farqni tushunish zamonaviy jamiyatda tobora muhimlashmoqda.",

      "Raqamli muloqotning asosiy afzalliklaridan biri uning geografik to'siqlarni yengib o'tish qobiliyatidir. Talabalar boshqa mamlakatlardagi sinfdoshlari bilan loyihalar ustida ishlashi, qarindoshlar bir-birining hayotida ishtirok etishda davom etishi, o'xshash qiziqishlarga ega insonlar esa o'z hududida topilmasligi mumkin bo'lgan hamjamiyatlarni topishi mumkin. Bunday onlayn hamjamiyatlar o'zini yolg'iz his qiladigan yoki tajribalarini tushunadigan insonlarni topishda qiynaladigan kishilar uchun ayniqsa qadrli bo'lishi mumkin. Texnologiya chet elga ko'chib ketish yoki oiladan uzoqda yashash kabi qiyin vaziyatlarda ham munosabatlarni saqlashga imkon beradi. Shunga qaramay, raqamli muloqotning ayrim cheklovlari mavjud. Qisqa xabar inson so'zlari ortidagi his-tuyg'ularni har doim ham ifodalay olmaydi, yuz ifodalari yoki ovoz ohangi bo'lmaganda esa tushunmovchiliklar yuzaga kelishi mumkin. Muloqot osonlashadi, ammo bir-birini tushunish baribir e'tibor va harakat talab qiladi.",

      "Yana bir muhim o'zgarish diqqatimizning sifati bilan bog'liq. Insonlar yuzma-yuz uchrashganda mazmunli suhbat ko'pincha diqqat bilan tinglash va o'ylab javob berishga bog'liq bo'ladi. Biroq smartfonlar bildirishnomalar, xabarlar va cheksiz onlayn kontent orqali bu muloqotlarni to'xtatishi mumkin. Hatto ikki do'st bir stolda o'tirganida ham ularning diqqati bir-biri va telefon ekranlari o'rtasida bo'linishi mumkin. Bu xatti-harakat insonlarda o'zlarini e'tiborsiz yoki qadrsiz his qilishlariga sabab bo'ladi. Psixologlar ba'zan mobil telefon sababli ijtimoiy vaziyatda yonidagi insonni e'tiborsiz qoldirishni phubbing deb atashadi. Bildirishnomani tekshirish zararsizdek ko'rinsa-da, takroriy uzilishlar insonlar o'rtasidagi yaqinlik hissini susaytirishi mumkin. Shuning uchun mustahkam munosabatlar qurish nafaqat tez-tez muloqot qilishni, balki boshqalarga to'liq e'tibor berishni ham talab qiladi.",

      "Ijtimoiy tarmoqlar insonlarning o'zlarini boshqalarga qanday namoyon qilishini ham o'zgartirdi. Onlayn profillarda ko'pincha sinchiklab tanlangan suratlar, yutuqlar va ijobiy tajribalar joylashtiriladi. Bu kundalik hayotning ideallashtirilgan ko'rinishini yaratadi. Natijada foydalanuvchilar o'zlarining oddiy hayotini boshqalarning go'yoki mukammal hayoti bilan taqqoslashi mumkin. Bu ijtimoiy taqqoslashga olib kelishi va ba'zan o'ziga bo'lgan ishonchga zarar yetkazishi yoki haqiqiy bo'lmagan kutishlarni shakllantirishi mumkin. Insonlar o'z do'stligi, tashqi ko'rinishi yoki yutuqlari boshqalarning e'tiboriga kamroq sazovor bo'lgani uchun qadrsizroq deb o'ylay boshlashi mumkin. Yana bir muammo — ayniqsa layklar, izohlar va obunachilar soni orqali tasdiqlanishga bo'lgan ehtiyojdir. Ijobiy munosabatlar ruhlantirishi mumkin, ammo ularga haddan tashqari bog'lanish insonning o'z qadrini boshqalarning fikriga qaram qilib qo'yishi mumkin. Sog'lom munosabatlar e'tibor uchun doimiy raqobat emas, balki qo'llab-quvvatlash va tushunishni ta'minlashi kerak.",

      "Bu xavotirlarga qaramay, texnologiyani haqiqiy insoniy munosabatlarning dushmani deb hisoblamaslik kerak. Insonlar undan aniq maqsad bilan foydalansa, u hissiy yaqinlikni qo'llab-quvvatlashi mumkin. Masalan, videoqo'ng'iroq uzoqda yashaydigan oila a'zosiga tasalli berishga yordam beradi, samimiy xabar esa do'stga yolg'iz emasligini eslatishi mumkin. Onlayn vositalar uchrashuvlarni tashkil qilish, tajribalarni bo'lishish va band davrlarda aloqani saqlashga ham yordam beradi. Muhimi, texnologiyadan munosabatlarni qo'llab-quvvatlaydigan vosita sifatida foydalanish, uni shaxsiy muloqotning barcha shakllari o'rniga qo'ymaslikdir. Ayrim tadqiqotchilar va o'qituvchilar texnologiyadan foydalanishda sog'lom odatlarni rivojlantirishni anglatadigan raqamli farovonlikni targ'ib qiladi. Bunga keraksiz bildirishnomalarni cheklash, telefonsiz vaqt belgilash va cheksiz varaqlash o'rniga mazmunli suhbatlarni tanlash kirishi mumkin. Kichik o'zgarishlar insonlarga o'z diqqatini qayta boshqarishga yordam beradi.",

      "Oxir-oqibat, insoniy munosabatlarning kelajagi texnologiyaning o'zidan ko'ra ko'proq insonlar qabul qiladigan qarorlarga bog'liq bo'ladi. Raqamli muloqot yanada rivojlanishi, sun'iy intellekt, virtual muhitlar va yangi muloqot shakllari insonlarning uchrashishi va gaplashish usullarini o'zgartirishi mumkin. Biroq insonlarning ayrim ehtiyojlari yo'qolishi dargumon. Insonlar hanuz tushunilishni, hurmat qilinishni, qabul qilinishni va hissiy qo'llab-quvvatlashni istaydi. Bunday tajribalar odatda samimiylik, sabr, hamdardlik va izchil harakatni talab qiladi. Texnologiya masofalarni qisqartirishga yordam beradi, ammo ishonchni kafolatlay olmaydi yoki haqiqiy g'amxo'rlik o'rnini bosa olmaydi. Insonning minglab onlayn obunachilari bo'lishi mumkin, ammo u baribir yolg'izlikni his qilishi mumkin. Boshqa bir inson esa oz sonli yaqin do'stlari bilan kuchli tegishlilik hissini boshdan kechirishi mumkin. Oxir-oqibat, munosabatlarimizning sifati biz to'playdigan raqamli aloqalar sonidan ancha muhimroqdir."
    ],
    vocab: [
      ["geographical barriers", "geografik to'siqlar"],
      ["meaningful relationships", "mazmunli munosabatlar"],
      ["digital communication", "raqamli muloqot"],
      ["isolated", "yolg'izlangan, ajralib qolgan"],
      ["limitations", "cheklovlar"],
      ["tone of voice", "ovoz ohangi"],
      ["phubbing", "telefon sababli yonidagi insonni e'tiborsiz qoldirish"],
      ["social comparison", "ijtimoiy taqqoslash"],
      ["unrealistic expectations", "haqiqiy bo'lmagan kutishlar"],
      ["validation", "tasdiq va ma'qullanish"],
      ["emotional connection", "hissiy yaqinlik"],
      ["digital well-being", "raqamli farovonlik"],
      ["notifications", "bildirishnomalar"],
      ["empathy", "hamdardlik"],
      ["sense of belonging", "tegishlilik hissi"]
    ],
    mcq: [
      {
        question: "What is the central argument of the passage?",
        options: [
          "Technology has made traditional friendships unnecessary",
          "Technology changes relationships, but meaningful connection still requires human effort",
          "People should avoid all forms of online communication"
        ],
        answer: 1
      },
      {
        question: "How can online communities benefit isolated individuals?",
        options: [
          "They guarantee that everyone becomes popular",
          "They remove the need for face-to-face relationships",
          "They help people find others with similar interests and experiences"
        ],
        answer: 2
      },
      {
        question: "What does the term 'phubbing' refer to?",
        options: [
          "Ignoring someone in a social situation because of a mobile phone",
          "Using a phone to organise a social event",
          "Communicating with someone through video calls"
        ],
        answer: 0
      },
      {
        question: "Why can social media comparison negatively affect users?",
        options: [
          "It prevents users from sharing photographs",
          "It may encourage people to compare ordinary life with idealised online images",
          "It makes all online friendships temporary"
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest about technology and emotional connection?",
        options: [
          "Technology always creates stronger emotional bonds",
          "Emotional connection is impossible through digital communication",
          "Technology can support emotional connection when used intentionally"
        ],
        answer: 2
      },
      {
        question: "Which statement best reflects the conclusion?",
        options: [
          "The quality of relationships is more important than the number of online connections",
          "People with many followers are generally less lonely",
          "Future technology will completely replace human interaction"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Digital communication makes it easier to overcome {{geographical barriers}}.",
        "Ignoring someone because of a mobile phone is known as {{phubbing}}.",
        "Depending too heavily on online reactions may make self-worth depend on other people's {{opinions}}.",
        "Strong human relationships require honesty, patience, and {{empathy}}."
      ]
    }
  },

  {
    id: "b2-14",
    level: "B2",
    title: "The Ethical Challenges of Scientific Progress",
    text: [
      "Scientific progress has transformed human life in ways that were difficult to imagine only a century ago. Medical discoveries have helped people survive diseases that once caused widespread suffering, while modern technology has made communication, transportation, and education more accessible. Scientists are now exploring possibilities such as editing human genes, developing advanced artificial intelligence, and creating new forms of energy. These achievements offer enormous opportunities, but they also raise difficult questions. Just because something can be achieved through science does not necessarily mean that it should be done. This distinction lies at the heart of [[scientific ethics]], which examines the moral responsibilities involved in research and technological development. As scientific knowledge expands, society must consider not only what is possible but also what is fair, responsible, and beneficial for humanity.",

      "One of the most debated areas is [[genetic engineering]], which involves changing the genetic material of living organisms. In medicine, certain genetic technologies may help researchers understand inherited diseases or develop treatments for serious conditions. Some scientists are also investigating whether it may eventually become possible to prevent particular illnesses before a child is born. However, modifying human genes raises concerns about unintended consequences. Changes made to an embryo could potentially affect future generations, even when the long-term results are not fully understood. Another concern is that genetic technology might be used to select physical characteristics rather than prevent disease. If such services became available mainly to wealthy families, existing social inequalities could become even stronger. Therefore, scientific benefits must be considered alongside questions of fairness, safety, and human dignity.",

      "Artificial intelligence creates another set of ethical challenges. AI systems can analyse enormous amounts of information, recognise patterns, and assist people in making decisions. In healthcare, for example, these systems may help doctors identify possible illnesses more quickly. However, an AI system is only as reliable as the information and methods used to develop it. If its training data contains [[bias]], its recommendations may unfairly disadvantage certain groups. This is particularly concerning when automated systems influence decisions about employment, education, financial services, or healthcare. People affected by these decisions may not understand how they were made or know how to challenge them. For this reason, [[accountability]] is essential. Organisations should be able to explain how important systems operate, identify who is responsible for their decisions, and provide ways to correct harmful outcomes. Technological efficiency should never become an excuse for ignoring human rights.",

      "Medical research also demonstrates why ethical standards are necessary. Developing new medicines and treatments often requires careful scientific testing before they can be widely used. Historically, some research projects caused serious harm because participants were not properly informed or did not freely agree to take part. Modern research therefore places great importance on [[informed consent]], meaning that participants should understand the purpose, possible risks, and expected benefits of a study before agreeing to participate. Researchers must also protect personal information and treat participants fairly. An independent [[ethics committee]] may examine a research proposal to determine whether its methods are acceptable and whether potential risks are justified. These protections do not prevent scientific discovery. Instead, they help ensure that progress is achieved without treating human beings merely as tools for experimentation.",

      "Scientific progress can also create environmental and economic challenges. New technologies may improve production and reduce certain forms of pollution, but manufacturing them can require valuable natural resources and generate waste. Advanced medical treatments may save lives, yet their high costs can make them inaccessible to many people. This raises the question of who should benefit from scientific discoveries and who should carry the risks. Some researchers argue that innovation should be guided by [[social responsibility]], meaning that scientists and organisations should consider the wider consequences of their work. Governments also have an important role in establishing regulations that protect the public without unnecessarily restricting useful research. Finding this balance is difficult because rules that are too strict may slow beneficial developments, while rules that are too weak may allow serious harm. Open discussion between scientists, policymakers, and ordinary citizens can help society make better decisions.",

      "Ultimately, science and ethics should develop together rather than compete with each other. Scientific knowledge provides new possibilities, while ethical principles help determine how those possibilities should be used. Researchers need professional honesty, organisations need transparent practices, and governments need regulations that reflect public interests. Ordinary citizens should also have opportunities to understand major scientific developments and participate in discussions about their consequences. This is especially important because decisions about technology can affect generations who have no opportunity to express their opinions today. The goal should not be to stop scientific progress out of fear, nor to accept every invention simply because it is new. Instead, humanity needs a thoughtful approach that encourages discovery while respecting human dignity, equality, and the natural world. The greatest scientific achievement may not be the ability to do everything, but the wisdom to decide what is worth doing."
    ],
    translation: [
      "Ilmiy taraqqiyot inson hayotini atigi bir asr oldin tasavvur qilish qiyin bo'lgan darajada o'zgartirdi. Tibbiy kashfiyotlar ilgari keng tarqalgan azob-uqubatlarga sabab bo'lgan kasalliklardan insonlarning omon qolishiga yordam berdi, zamonaviy texnologiyalar esa muloqot, transport va ta'limni qulayroq qildi. Bugungi kunda olimlar inson genlarini o'zgartirish, ilg'or sun'iy intellektni rivojlantirish va yangi energiya shakllarini yaratish kabi imkoniyatlarni o'rganmoqda. Bu yutuqlar ulkan imkoniyatlar yaratadi, biroq qiyin savollarni ham yuzaga keltiradi. Biror narsani ilm-fan yordamida amalga oshirish mumkinligi uni albatta qilish kerakligini anglatmaydi. Aynan shu farq ilmiy tadqiqot va texnologik rivojlanish bilan bog'liq axloqiy mas'uliyatlarni o'rganadigan ilmiy etikaning asosini tashkil qiladi. Ilmiy bilimlar kengayib borar ekan, jamiyat nafaqat nimalar mumkinligini, balki nimalar adolatli, mas'uliyatli va insoniyat uchun foydali ekanini ham hisobga olishi kerak.",

      "Eng ko'p bahs-munozaralarga sabab bo'ladigan sohalardan biri genetik muhandislikdir. U tirik organizmlarning genetik materialini o'zgartirishni o'z ichiga oladi. Tibbiyotda ayrim genetik texnologiyalar tadqiqotchilarga irsiy kasalliklarni tushunish yoki jiddiy kasalliklar uchun davolash usullarini ishlab chiqishda yordam berishi mumkin. Ayrim olimlar hatto bola tug'ilishidan oldin muayyan kasalliklarning oldini olish imkoniyati kelajakda paydo bo'lishi mumkinligini ham o'rganmoqda. Biroq inson genlarini o'zgartirish kutilmagan oqibatlar haqida xavotir uyg'otadi. Embrionga kiritilgan o'zgarishlar uzoq muddatli natijalar to'liq tushunilmagan bo'lsa ham, kelajak avlodlarga ta'sir qilishi mumkin. Yana bir xavotir shundaki, genetik texnologiyalardan kasalliklarning oldini olish o'rniga tashqi jismoniy xususiyatlarni tanlash uchun foydalanilishi mumkin. Agar bunday xizmatlardan asosan boy oilalar foydalana olsa, mavjud ijtimoiy tengsizlik yanada kuchayishi mumkin. Shu sababli ilmiy foydalar adolat, xavfsizlik va inson qadr-qimmati bilan bog'liq savollar bilan birgalikda ko'rib chiqilishi kerak.",

      "Sun'iy intellekt yana bir qator axloqiy muammolarni yuzaga keltiradi. AI tizimlari juda katta hajmdagi ma'lumotlarni tahlil qilishi, qonuniyatlarni aniqlashi va insonlarga qaror qabul qilishda yordam berishi mumkin. Masalan, sog'liqni saqlash sohasida bu tizimlar shifokorlarga ehtimoliy kasalliklarni tezroq aniqlashda yordam berishi mumkin. Biroq AI tizimining ishonchliligi uni yaratishda foydalanilgan ma'lumotlar va usullarga bog'liq. Agar o'rgatish ma'lumotlarida tarafkashlik mavjud bo'lsa, uning tavsiyalari ayrim guruhlarni adolatsiz ravishda noqulay ahvolga solishi mumkin. Bu, ayniqsa, avtomatlashtirilgan tizimlar ishga joylashish, ta'lim, moliyaviy xizmatlar yoki sog'liqni saqlashga oid qarorlarga ta'sir qilganda xavotirlidir. Bunday qarorlardan ta'sirlangan insonlar ular qanday qabul qilinganini tushunmasligi yoki ularga qarshi e'tiroz bildirish yo'lini bilmasligi mumkin. Shu sababli javobgarlik juda muhim. Tashkilotlar muhim tizimlar qanday ishlashini tushuntira olishi, ularning qarorlari uchun kim mas'ul ekanini aniqlashi va zararli natijalarni tuzatish imkoniyatlarini taqdim etishi kerak. Texnologik samaradorlik inson huquqlarini e'tiborsiz qoldirish uchun bahona bo'lmasligi kerak.",

      "Tibbiy tadqiqotlar ham axloqiy me'yorlar nima uchun zarurligini ko'rsatadi. Yangi dori-darmonlar va davolash usullarini ishlab chiqish ko'pincha ularni keng qo'llashdan oldin ehtiyotkor ilmiy sinovlardan o'tkazishni talab qiladi. Tarixda ayrim tadqiqot loyihalari ishtirokchilar yetarlicha xabardor qilinmagani yoki erkin rozilik bermagani sababli jiddiy zarar keltirgan. Shu sababli zamonaviy tadqiqotlarda xabardor qilingan rozilikka katta ahamiyat beriladi. Bu ishtirokchilar tadqiqotda qatnashishga rozi bo'lishdan oldin uning maqsadi, ehtimoliy xavflari va kutilayotgan foydalarini tushunishi kerakligini anglatadi. Tadqiqotchilar shaxsiy ma'lumotlarni ham himoya qilishi va ishtirokchilarga adolatli munosabatda bo'lishi kerak. Mustaqil etika qo'mitasi tadqiqot taklifini ko'rib chiqib, uning usullari maqbul yoki yo'qligini va ehtimoliy xavflar oqlanishini baholashi mumkin. Bunday himoya choralari ilmiy kashfiyotlarga to'sqinlik qilmaydi. Aksincha, ular insonlarni shunchaki tajriba vositasi sifatida ko'rmasdan taraqqiyotga erishishga yordam beradi.",

      "Ilmiy taraqqiyot ekologik va iqtisodiy muammolarni ham keltirib chiqarishi mumkin. Yangi texnologiyalar ishlab chiqarishni yaxshilashi va ayrim ifloslanish shakllarini kamaytirishi mumkin, ammo ularni ishlab chiqarish qimmatli tabiiy resurslarni talab qilishi va chiqindilarni yuzaga keltirishi mumkin. Ilg'or tibbiy muolajalar inson hayotini saqlab qolishi mumkin, ammo ularning yuqori narxi ko'pchilik uchun ulardan foydalanishni imkonsiz qilishi mumkin. Bu ilmiy kashfiyotlardan kim foyda ko'rishi va xavflarni kim o'z zimmasiga olishi kerakligi haqidagi savolni yuzaga keltiradi. Ayrim tadqiqotchilar innovatsiyalar ijtimoiy mas'uliyat asosida yo'naltirilishi kerak deb hisoblaydi. Bu olimlar va tashkilotlar o'z ishlarining kengroq oqibatlarini hisobga olishi kerakligini anglatadi. Hukumatlar ham foydali tadqiqotlarni keraksiz cheklamasdan, jamoatchilikni himoya qiladigan qoidalarni belgilashda muhim rol o'ynaydi. Bu muvozanatni topish qiyin, chunki haddan tashqari qat'iy qoidalar foydali rivojlanishni sekinlashtirishi, juda zaif qoidalar esa jiddiy zararga yo'l ochishi mumkin. Olimlar, siyosatchilar va oddiy fuqarolar o'rtasidagi ochiq muhokamalar jamiyatga yaxshiroq qarorlar qabul qilishda yordam beradi.",

      "Oxir-oqibat, ilm-fan va etika bir-biri bilan raqobatlashmasdan, birgalikda rivojlanishi kerak. Ilmiy bilimlar yangi imkoniyatlarni taqdim etadi, axloqiy tamoyillar esa ulardan qanday foydalanish kerakligini aniqlashga yordam beradi. Tadqiqotchilar kasbiy halollikka, tashkilotlar shaffof amaliyotlarga, hukumatlar esa jamoatchilik manfaatlarini aks ettiradigan qoidalarga muhtoj. Oddiy fuqarolar ham muhim ilmiy rivojlanishlarni tushunish va ularning oqibatlari haqidagi muhokamalarda qatnashish imkoniyatiga ega bo'lishi kerak. Bu ayniqsa muhim, chunki texnologiyaga oid qarorlar bugun o'z fikrini bildirish imkoniga ega bo'lmagan kelajak avlodlarga ham ta'sir qilishi mumkin. Maqsad qo'rquv sababli ilmiy taraqqiyotni to'xtatish ham, har bir yangi ixtironi shunchaki yangiligi uchun qabul qilish ham emas. Aksincha, insoniyat kashfiyotlarni rag'batlantiradigan, shu bilan birga inson qadr-qimmati, tenglik va tabiatni hurmat qiladigan puxta yondashuvga muhtoj. Eng buyuk ilmiy yutuq hamma narsani qilish qobiliyati emas, balki nima qilishga arziydiganini aniqlash donoligi bo'lishi mumkin."
    ],
    vocab: [
      ["scientific ethics", "ilmiy etika"],
      ["genetic engineering", "genetik muhandislik"],
      ["unintended consequences", "kutilmagan oqibatlar"],
      ["social inequalities", "ijtimoiy tengsizliklar"],
      ["bias", "tarafkashlik, biryoqlama qarash"],
      ["accountability", "javobgarlik"],
      ["human rights", "inson huquqlari"],
      ["informed consent", "xabardor qilingan rozilik"],
      ["ethics committee", "etika qo'mitasi"],
      ["social responsibility", "ijtimoiy mas'uliyat"],
      ["scientific discovery", "ilmiy kashfiyot"],
      ["moral principles", "axloqiy tamoyillar"],
      ["transparent practices", "shaffof amaliyotlar"],
      ["human dignity", "inson qadr-qimmati"],
      ["long-term results", "uzoq muddatli natijalar"]
    ],
    mcq: [
      {
        question: "What is the central argument of the passage?",
        options: [
          "Scientific development should stop when ethical questions appear",
          "Scientific progress should be guided by ethical responsibility",
          "Technology is more important than human values"
        ],
        answer: 1
      },
      {
        question: "Why might genetic engineering increase social inequality?",
        options: [
          "It may become accessible mainly to wealthy families",
          "It prevents scientists from studying inherited diseases",
          "It makes all medical treatments less effective"
        ],
        answer: 0
      },
      {
        question: "How can bias in AI systems create ethical problems?",
        options: [
          "It always makes systems operate more slowly",
          "It prevents AI from analysing information",
          "It may lead to unfair decisions affecting certain groups"
        ],
        answer: 2
      },
      {
        question: "What does informed consent require?",
        options: [
          "Researchers must publish every participant's personal information",
          "Participants must understand a study's purpose and possible risks before agreeing",
          "Participants must guarantee that the research will succeed"
        ],
        answer: 1
      },
      {
        question: "Why does the writer discuss environmental and economic challenges?",
        options: [
          "To show that scientific discoveries can create wider consequences beyond laboratories",
          "To argue that scientific research should only focus on medicine",
          "To suggest that governments should control every scientific experiment"
        ],
        answer: 0
      },
      {
        question: "Which statement best represents the writer's conclusion?",
        options: [
          "Ethical rules are unnecessary when scientific results are useful",
          "Every new invention should immediately be accepted",
          "Humanity needs both scientific curiosity and the wisdom to use discoveries responsibly"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Scientific ethics examines the moral responsibilities involved in research and technological {{development}}.",
        "Genetic changes may have unintended effects on {{future generations}}.",
        "Informed consent requires participants to understand the purpose and possible {{risks}} of a study.",
        "Scientific progress should respect human dignity, equality, and the {{natural world}}."
      ]
    }
  },

  {
    id: "b2-15",
    level: "B2",
    title: "Is Traditional Education Still Relevant?",
    text: [
      "For generations, traditional schools and universities have played a central role in preparing people for adult life. Students attend classes, follow organised programmes, complete assignments, and take examinations to demonstrate what they have learned. This system provides structure and brings learners together in an environment where teachers can guide their progress. However, the world has changed considerably. The internet offers access to lectures, digital libraries, online courses, and educational communities from almost anywhere. People can now study subjects that may not be available in their local schools, often at a time that suits them. These developments have raised an important question: does traditional education still meet the needs of modern learners? Rather than assuming that one system must replace another, it is worth examining what each approach offers and where its limitations lie.",

      "One of the strongest advantages of traditional education is its structured learning environment. Students usually follow a planned curriculum, which helps them develop knowledge step by step rather than choosing topics without a clear direction. Teachers can explain difficult ideas, identify misunderstandings, and provide feedback when learners struggle. Regular lessons also create a sense of routine and encourage students to remain committed to their studies. In addition, schools offer opportunities to develop social skills through group projects, classroom discussions, and everyday interaction. These experiences can teach cooperation, communication, and respect for different opinions. For younger learners in particular, direct guidance and a supportive environment may be essential. Nevertheless, the quality of traditional education depends heavily on teaching methods, available resources, and whether students receive enough individual attention.",

      "Despite its strengths, the traditional system has several limitations. In many classrooms, students of different abilities are expected to learn at approximately the same pace, even though their interests, backgrounds, and learning needs may differ significantly. Some learners understand a concept quickly, while others need additional explanations and practice. A rigid timetable may not provide enough flexibility for either group. Another concern is that examinations sometimes place too much emphasis on memorising information rather than understanding it or applying it to real situations. Students may achieve high marks without developing the practical skills required outside the classroom. This does not mean that examinations are useless, but it suggests that academic performance should not be the only measure of a person's abilities. Education should encourage curiosity, independent thought, and the ability to solve unfamiliar problems.",

      "Digital learning has introduced new opportunities that were difficult to imagine in the past. Online platforms allow learners to access courses, practise skills, and study at their own pace. Someone living in a remote village may be able to learn programming, improve a foreign language, or attend lectures from an international university without moving abroad. This can make education more accessible, especially for people who cannot afford expensive courses or travel long distances. Digital resources can also be updated more quickly than printed textbooks, helping students explore recent developments in science and technology. However, online education requires a considerable level of [[self-discipline]]. Without regular supervision, some learners struggle to manage their time or complete courses. Access to a reliable internet connection and suitable devices is another challenge, meaning that digital education does not automatically create equal opportunities for everyone.",

      "Perhaps the most effective approach is to combine the strengths of both systems. [[Blended learning]] brings together classroom instruction and digital resources, allowing students to benefit from direct interaction while enjoying greater flexibility. For example, a teacher might introduce a topic during a classroom lesson and then recommend online exercises for additional practice. Students can review difficult explanations at home and use classroom time for discussion, experiments, or collaborative projects. This approach may also help teachers understand individual progress more clearly. However, successful blended learning requires thoughtful planning. Simply adding computers to classrooms does not guarantee better results. Educational institutions must train teachers, select useful resources, and ensure that technology supports clear learning objectives. The purpose of digital tools should be to improve education, not to introduce technology without considering its actual value.",

      "Ultimately, the relevance of traditional education depends on how effectively it adapts to a changing world. Schools and universities remain important because they provide guidance, recognised qualifications, social experiences, and opportunities for personal development. At the same time, learning should not end when a person graduates or receives a certificate. Modern careers often require people to update their knowledge, develop new skills, and respond to unfamiliar challenges. This makes [[lifelong learning]] increasingly important. Future education systems will probably combine classroom experiences, online resources, practical training, and independent study. Instead of asking whether traditional education should disappear, society should consider how it can become more flexible, inclusive, and relevant. The most successful system will not necessarily be the most technologically advanced one, but the one that helps people become capable, curious, and independent learners."
    ],
    translation: [
      "Avlodlar davomida an'anaviy maktablar va universitetlar insonlarni katta hayotga tayyorlashda markaziy rol o'ynab kelgan. O'quvchilar darslarga qatnashadi, tartiblangan dasturlarga amal qiladi, topshiriqlarni bajaradi va o'rgangan bilimlarini namoyish qilish uchun imtihon topshiradi. Bu tizim muayyan tartibni ta'minlaydi va o'qituvchilar o'quvchilarning rivojlanishiga yo'l-yo'riq ko'rsata oladigan muhitda ularni birlashtiradi. Biroq dunyo sezilarli darajada o'zgardi. Internet deyarli istalgan joydan ma'ruzalar, raqamli kutubxonalar, onlayn kurslar va ta'lim hamjamiyatlaridan foydalanish imkonini beradi. Endi insonlar mahalliy maktablarida mavjud bo'lmasligi mumkin bo'lgan fanlarni o'zlariga qulay vaqtda o'rganishi mumkin. Bu rivojlanishlar muhim savolni yuzaga keltirdi: an'anaviy ta'lim zamonaviy o'quvchilarning ehtiyojlarini hali ham qondira oladimi? Bir tizim boshqasining o'rnini egallashi shart deb hisoblash o'rniga, har bir yondashuv nimalarni taklif qilishini va uning cheklovlari qayerda ekanini o'rganish kerak.",

      "An'anaviy ta'limning eng kuchli afzalliklaridan biri tartiblangan o'quv muhitidir. O'quvchilar odatda rejalashtirilgan o'quv dasturiga amal qiladi. Bu ularga aniq yo'nalishsiz mavzularni tanlash o'rniga bilimlarni bosqichma-bosqich rivojlantirishga yordam beradi. O'qituvchilar murakkab g'oyalarni tushuntirishi, tushunmovchiliklarni aniqlashi va o'quvchilar qiynalganda fikr-mulohaza berishi mumkin. Muntazam darslar odatiy tartibni ham shakllantiradi va o'quvchilarni ta'limga sodiq qolishga undaydi. Bundan tashqari, maktablar guruh loyihalari, sinfdagi muhokamalar va kundalik muloqot orqali ijtimoiy ko'nikmalarni rivojlantirish imkoniyatini beradi. Bu tajribalar hamkorlik, muloqot va turli fikrlarga hurmat bilan qarashni o'rgatishi mumkin. Ayniqsa, yosh o'quvchilar uchun bevosita yo'l-yo'riq va qo'llab-quvvatlovchi muhit muhim bo'lishi mumkin. Shunga qaramay, an'anaviy ta'lim sifati ko'p jihatdan o'qitish usullari, mavjud resurslar va o'quvchilarga yetarlicha individual e'tibor berilishiga bog'liq.",

      "Kuchli tomonlariga qaramay, an'anaviy tizimning bir qancha cheklovlari mavjud. Ko'plab sinfxonalarda turli qobiliyatga ega o'quvchilardan taxminan bir xil tezlikda o'rganish kutiladi, holbuki ularning qiziqishlari, kelib chiqishi va o'quv ehtiyojlari sezilarli darajada farq qilishi mumkin. Ayrim o'quvchilar tushunchani tez anglaydi, boshqalarga esa qo'shimcha tushuntirish va mashq kerak bo'ladi. Qat'iy jadval ikkala guruh uchun ham yetarlicha moslashuvchanlik bermasligi mumkin. Yana bir xavotir shundaki, imtihonlar ba'zan ma'lumotni tushunish yoki haqiqiy vaziyatlarda qo'llashdan ko'ra uni yodlashga haddan tashqari katta ahamiyat beradi. O'quvchilar sinfdan tashqarida talab qilinadigan amaliy ko'nikmalarni rivojlantirmasdan ham yuqori baholar olishi mumkin. Bu imtihonlar foydasiz degani emas, lekin akademik natijalar inson qobiliyatlarining yagona o'lchovi bo'lmasligi kerakligini ko'rsatadi. Ta'lim qiziquvchanlik, mustaqil fikrlash va notanish muammolarni hal qilish qobiliyatini rivojlantirishi kerak.",

      "Raqamli ta'lim o'tmishda tasavvur qilish qiyin bo'lgan yangi imkoniyatlarni yaratdi. Onlayn platformalar o'quvchilarga kurslardan foydalanish, ko'nikmalarni mashq qilish va o'z tezligida o'rganish imkonini beradi. Olis qishloqda yashaydigan inson boshqa davlatga ko'chmasdan dasturlashni o'rganishi, chet tilini yaxshilashi yoki xalqaro universitet ma'ruzalarida qatnashishi mumkin. Bu, ayniqsa, qimmat kurslarni sotib olishga yoki uzoq masofalarga borishga qurbi yetmaydigan insonlar uchun ta'limni qulayroq qilishi mumkin. Raqamli resurslar bosma darsliklarga qaraganda tezroq yangilanishi ham mumkin, bu esa o'quvchilarga fan va texnologiyadagi so'nggi yangiliklarni o'rganishga yordam beradi. Biroq onlayn ta'lim yuqori darajadagi o'zini-o'zi boshqarishni talab qiladi. Muntazam nazorat bo'lmasa, ayrim o'quvchilar vaqtini boshqarish yoki kurslarni tugatishda qiynaladi. Ishonchli internet aloqasi va mos qurilmalardan foydalanish ham yana bir muammo. Demak, raqamli ta'lim avtomatik ravishda hamma uchun teng imkoniyat yaratmaydi.",

      "Ehtimol, eng samarali yondashuv ikkala tizimning kuchli tomonlarini birlashtirishdir. Aralash ta'lim sinfxonadagi darslar va raqamli resurslarni birlashtirib, o'quvchilarga bevosita muloqotdan foydalanish bilan birga ko'proq moslashuvchanlikni ham taqdim etadi. Masalan, o'qituvchi mavzuni sinfda tushuntirib, keyin qo'shimcha mashq uchun onlayn topshiriqlar tavsiya qilishi mumkin. O'quvchilar uyda qiyin tushuntirishlarni qayta ko'rib chiqib, sinfxona vaqtini muhokama, tajriba yoki hamkorlikdagi loyihalar uchun ishlatishi mumkin. Bu yondashuv o'qituvchilarga har bir o'quvchining rivojlanishini aniqroq tushunishga ham yordam berishi mumkin. Biroq muvaffaqiyatli aralash ta'lim puxta rejalashtirishni talab qiladi. Sinfxonalarga shunchaki kompyuterlar qo'shish yaxshi natijalarni kafolatlamaydi. Ta'lim muassasalari o'qituvchilarni tayyorlashi, foydali resurslarni tanlashi va texnologiya aniq o'quv maqsadlarini qo'llab-quvvatlashini ta'minlashi kerak. Raqamli vositalarning maqsadi ta'limni yaxshilash bo'lishi kerak, uning haqiqiy qiymatini hisobga olmasdan texnologiya joriy qilish emas.",

      "Oxir-oqibat, an'anaviy ta'limning dolzarbligi uning o'zgarayotgan dunyoga qanchalik samarali moslashishiga bog'liq. Maktablar va universitetlar yo'l-yo'riq, tan olinadigan malakalar, ijtimoiy tajribalar va shaxsiy rivojlanish imkoniyatlarini taqdim etgani uchun muhimligicha qoladi. Shu bilan birga, inson diplom olishi yoki sertifikatga ega bo'lishi bilan o'rganish tugamasligi kerak. Zamonaviy kasblar ko'pincha insonlardan bilimlarini yangilash, yangi ko'nikmalarni rivojlantirish va notanish muammolarga javob berishni talab qiladi. Bu uzluksiz ta'limni tobora muhim qilmoqda. Kelajakdagi ta'lim tizimlari, ehtimol, sinfxona tajribalari, onlayn resurslar, amaliy tayyorgarlik va mustaqil o'rganishni birlashtiradi. An'anaviy ta'lim yo'qolishi kerakmi deb so'rash o'rniga, jamiyat uni qanday qilib moslashuvchanroq, inklyuzivroq va dolzarbroq qilish mumkinligini o'ylashi kerak. Eng muvaffaqiyatli tizim albatta eng ilg'or texnologiyaga ega tizim emas, balki insonlarni bilimli, qiziquvchan va mustaqil o'rganuvchilarga aylantira oladigan tizim bo'ladi."
    ],
    vocab: [
      ["structured learning environment", "tartiblangan o'quv muhiti"],
      ["curriculum", "o'quv dasturi"],
      ["individual attention", "individual e'tibor"],
      ["learning needs", "o'quv ehtiyojlari"],
      ["rigid timetable", "qat'iy jadval"],
      ["practical skills", "amaliy ko'nikmalar"],
      ["independent thought", "mustaqil fikrlash"],
      ["digital resources", "raqamli resurslar"],
      ["self-discipline", "o'zini-o'zi boshqarish intizomi"],
      ["accessible", "foydalanish uchun qulay, hammabop"],
      ["blended learning", "aralash ta'lim"],
      ["learning objectives", "o'quv maqsadlari"],
      ["lifelong learning", "umr davomida ta'lim olish"],
      ["inclusive", "barchani qamrab oluvchi"],
      ["personal development", "shaxsiy rivojlanish"]
    ],
    mcq: [
      {
        question: "What is the main purpose of the passage?",
        options: [
          "To prove that universities are no longer necessary",
          "To compare traditional and digital education and explore how they can work together",
          "To argue that examinations should be completely removed"
        ],
        answer: 1
      },
      {
        question: "Why can a structured learning environment be valuable?",
        options: [
          "It provides guidance, routine, and opportunities for social development",
          "It guarantees that every student learns at exactly the same speed",
          "It removes the need for teachers and independent study"
        ],
        answer: 0
      },
      {
        question: "What is one limitation of traditional examinations mentioned in the text?",
        options: [
          "They always focus on practical skills",
          "They prevent students from attending university",
          "They may reward memorisation more than genuine understanding"
        ],
        answer: 2
      },
      {
        question: "Why does online education not automatically create equal opportunities?",
        options: [
          "Digital courses are always more expensive than traditional education",
          "Some learners lack reliable internet access or suitable devices",
          "Online platforms cannot provide educational information"
        ],
        answer: 1
      },
      {
        question: "What does blended learning attempt to achieve?",
        options: [
          "To combine classroom interaction with the flexibility of digital resources",
          "To replace all teachers with automated systems",
          "To make students study exclusively at home"
        ],
        answer: 0
      },
      {
        question: "What is the writer's view of the future of education?",
        options: [
          "Traditional education will disappear completely",
          "Technology alone will determine educational quality",
          "Successful education will combine different approaches and support independent learning"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Traditional education provides structure through a planned {{curriculum}}.",
        "Online education requires a considerable level of {{self-discipline}}.",
        "Blended learning combines classroom instruction with {{digital resources}}.",
        "Modern careers make {{lifelong learning}} increasingly important."
      ]
    }
  },

  {
    id: "b2-16",
    level: "B2",
    title: "The Changing Meaning of a Successful Career",
    text: [
      "For many years, a successful career was commonly associated with a stable job, a high salary, and a respected position within an organisation. People often followed a predictable path: they completed their education, found employment, gained experience, and gradually moved into more senior roles. Professional success was frequently measured through income, job titles, and social status. However, expectations about work have changed considerably. Technology has created new industries, remote employment has become more common, and younger generations increasingly question traditional definitions of success. Some people value independence and flexibility more than a prestigious position, while others want their work to contribute to society. These changes suggest that career success is becoming more personal. Instead of following one accepted model, individuals are increasingly deciding what a meaningful professional life should look like.",

      "One important factor behind this change is the growing importance of [[work-life balance]]. In the past, working long hours was sometimes viewed as evidence of ambition and commitment. Employees who regularly stayed late could be seen as more dedicated than colleagues who left on time. Today, however, many people recognise that professional achievement should not require sacrificing their physical health, relationships, or personal interests. Constant pressure can lead to [[burnout]], a condition associated with long-term exhaustion and reduced motivation. Organisations are gradually exploring flexible schedules, remote work, and policies that support employee well-being. Nevertheless, flexibility does not automatically create a healthy working environment. Employees may still feel pressure to remain available outside working hours. A genuinely successful career should allow people to perform well professionally while maintaining a reasonable quality of life.",

      "Another major change is the increasing value of personal fulfilment. Some individuals are willing to accept a lower salary if their work provides a stronger sense of purpose. Teachers, healthcare workers, researchers, and social entrepreneurs may find satisfaction in knowing that their efforts improve other people's lives. This does not mean that financial stability is unimportant. Money provides security, supports families, and creates opportunities. However, income alone may not guarantee professional satisfaction. People who feel disconnected from their responsibilities or unable to use their abilities may gradually lose motivation. This is why [[intrinsic motivation]] has become an important concept in discussions about career development. It refers to the internal satisfaction people receive from performing meaningful or interesting activities, rather than depending entirely on external rewards such as money, promotions, or recognition.",

      "The modern economy has also made career paths less predictable. In some industries, employees may change employers several times, move between different professional fields, or work independently instead of remaining with one organisation for their entire lives. Digital platforms have created opportunities for freelancers, remote employees, and entrepreneurs to reach clients around the world. However, these opportunities often come with uncertainty. Independent workers may experience irregular income, limited employment protection, and difficulties separating professional responsibilities from personal life. As a result, [[adaptability]] has become an essential career skill. People need to remain open to change, learn new technologies, and respond to changing market conditions. A successful career may therefore involve several different roles rather than one clearly defined position.",

      "Continuous development is another important part of modern professional life. Knowledge and technical skills can become outdated as industries introduce new systems and methods. Employees who rely only on what they learned years earlier may struggle to remain competitive. [[Lifelong learning]] helps people respond to these changes by encouraging them to develop new abilities throughout their careers. This may involve formal education, professional training, independent study, or learning through practical experience. Communication, critical thinking, teamwork, and problem-solving are also valuable because they can be applied across many different industries. Employers increasingly appreciate people who can combine technical knowledge with the ability to work effectively with others. Professional growth is no longer limited to promotions; it also involves becoming more capable, confident, and prepared for future challenges.",

      "Ultimately, there is no universal definition of a successful career. For one person, success may mean leading a large organisation, while another may prefer running a small business, creating useful products, or having enough time for family and personal interests. These choices can be equally meaningful because individuals have different priorities and responsibilities. What matters is understanding one's values and making professional decisions that reflect them. Society should also avoid judging people's achievements only through salaries or job titles. A career should provide opportunities for growth, financial security, and a reasonable sense of purpose. As the world of work continues to change, the ability to adapt and make thoughtful choices will become increasingly valuable. Perhaps the most meaningful form of professional success is not simply reaching the top of a career ladder, but building a working life that is both sustainable and personally rewarding."
    ],
    translation: [
      "Ko'p yillar davomida muvaffaqiyatli kasb odatda barqaror ish, yuqori maosh va tashkilotdagi hurmatli lavozim bilan bog'liq deb hisoblangan. Insonlar ko'pincha oldindan ma'lum yo'ldan borgan: ta'limni tugatgan, ish topgan, tajriba orttirgan va asta-sekin yuqoriroq lavozimlarga ko'tarilgan. Kasbiy muvaffaqiyat ko'pincha daromad, lavozim nomlari va ijtimoiy mavqe orqali o'lchangan. Biroq mehnat haqidagi kutishlar sezilarli darajada o'zgardi. Texnologiya yangi sohalarni yaratdi, masofaviy ish keng tarqaldi va yosh avlod an'anaviy muvaffaqiyat ta'riflarini tobora ko'proq savol ostiga qo'ymoqda. Ayrim insonlar nufuzli lavozimdan ko'ra mustaqillik va moslashuvchanlikni qadrlaydi, boshqalar esa o'z mehnati jamiyatga foyda keltirishini istaydi. Bu o'zgarishlar kasbiy muvaffaqiyat tobora shaxsiy tus olayotganini ko'rsatadi. Bitta qabul qilingan modelga ergashish o'rniga, insonlar mazmunli kasbiy hayot qanday bo'lishini o'zlari belgilamoqda.",

      "Bu o'zgarish ortidagi muhim omillardan biri — ish va shaxsiy hayot muvozanatining ortib borayotgan ahamiyatidir. Ilgari uzoq vaqt ishlash ba'zan intilish va sadoqat belgisi sifatida ko'rilgan. Ishdan kech qaytadigan xodimlar o'z vaqtida ketadigan hamkasblaridan ko'ra fidoyiroq deb hisoblanishi mumkin edi. Bugungi kunda esa ko'pchilik kasbiy yutuqlar jismoniy salomatlik, munosabatlar yoki shaxsiy qiziqishlardan voz kechishni talab qilmasligi kerakligini anglamoqda. Doimiy bosim uzoq muddatli charchoq va motivatsiyaning pasayishi bilan bog'liq bo'lgan kasbiy kuyishga olib kelishi mumkin. Tashkilotlar moslashuvchan jadvallar, masofaviy ish va xodimlar farovonligini qo'llab-quvvatlovchi siyosatlarni asta-sekin o'rganmoqda. Shunga qaramay, moslashuvchanlik avtomatik ravishda sog'lom ish muhitini yaratmaydi. Xodimlar ish vaqtidan tashqarida ham doimo aloqada bo'lish bosimini his qilishi mumkin. Haqiqatan ham muvaffaqiyatli kasb insonlarga shaxsiy hayot sifatini saqlagan holda professional faoliyatda yaxshi natijalarga erishish imkonini berishi kerak.",

      "Yana bir katta o'zgarish — shaxsiy qoniqishning ortib borayotgan qadri. Ayrim insonlar o'z ishidan kuchliroq maqsad hissini olsalar, kamroq maoshga ham rozi bo'lishi mumkin. O'qituvchilar, tibbiyot xodimlari, tadqiqotchilar va ijtimoiy tadbirkorlar o'z mehnati boshqa insonlarning hayotini yaxshilashini bilishdan mamnun bo'lishi mumkin. Bu moliyaviy barqarorlik ahamiyatsiz degani emas. Pul xavfsizlikni ta'minlaydi, oilalarni qo'llab-quvvatlaydi va imkoniyatlar yaratadi. Biroq daromadning o'zi kasbiy qoniqishni kafolatlamasligi mumkin. O'z vazifalaridan uzoqlashgan yoki qobiliyatlarini ishlata olmayotgan insonlar asta-sekin motivatsiyasini yo'qotishi mumkin. Shu sababli ichki motivatsiya kasbiy rivojlanish haqidagi muhokamalarda muhim tushunchaga aylandi. Bu insonlarning faqat pul, lavozim ko'tarilishi yoki e'tirof kabi tashqi mukofotlarga tayanmasdan, mazmunli yoki qiziqarli faoliyatdan oladigan ichki qoniqishini anglatadi.",

      "Zamonaviy iqtisodiyot kasbiy yo'llarni ham oldindan aytish qiyinroq holga keltirdi. Ayrim sohalarda xodimlar bir necha marta ish beruvchisini almashtirishi, turli kasbiy yo'nalishlar o'rtasida o'tishi yoki butun umri davomida bitta tashkilotda ishlash o'rniga mustaqil faoliyat yuritishi mumkin. Raqamli platformalar frilanserlar, masofaviy xodimlar va tadbirkorlarga butun dunyo bo'ylab mijozlarga chiqish imkoniyatini yaratdi. Biroq bu imkoniyatlar ko'pincha noaniqlik bilan birga keladi. Mustaqil ishlovchilar notekis daromad, cheklangan mehnat himoyasi va kasbiy mas'uliyatlarni shaxsiy hayotdan ajratishdagi qiyinchiliklarga duch kelishi mumkin. Natijada moslashuvchanlik muhim kasbiy ko'nikmaga aylandi. Insonlar o'zgarishlarga ochiq bo'lishi, yangi texnologiyalarni o'rganishi va bozor sharoitlariga moslashishi kerak. Demak, muvaffaqiyatli kasb bitta aniq lavozimdan ko'ra bir nechta turli rollarni o'z ichiga olishi mumkin.",

      "Doimiy rivojlanish zamonaviy kasbiy hayotning yana bir muhim qismidir. Sanoat yangi tizimlar va usullarni joriy qilgani sari bilimlar va texnik ko'nikmalar eskirishi mumkin. Faqat ko'p yillar oldin o'rgangan bilimlariga tayanadigan xodimlar raqobatbardosh bo'lib qolishda qiynalishi mumkin. Umr davomida ta'lim olish insonlarni butun kasbiy faoliyati davomida yangi qobiliyatlarni rivojlantirishga undab, bunday o'zgarishlarga javob berishga yordam beradi. Bunga rasmiy ta'lim, kasbiy tayyorgarlik, mustaqil o'rganish yoki amaliy tajriba orqali bilim olish kirishi mumkin. Muloqot, tanqidiy fikrlash, jamoaviy ish va muammolarni hal qilish ham qadrli, chunki ular ko'plab turli sohalarda qo'llanilishi mumkin. Ish beruvchilar texnik bilimni boshqalar bilan samarali ishlash qobiliyati bilan birlashtira oladigan insonlarni tobora ko'proq qadrlamoqda. Kasbiy o'sish endi faqat lavozim ko'tarilishi bilan cheklanmaydi; u yanada qobiliyatli, ishonchli va kelajakdagi qiyinchiliklarga tayyor bo'lishni ham anglatadi.",

      "Oxir-oqibat, muvaffaqiyatli kasbning yagona universal ta'rifi mavjud emas. Bir inson uchun muvaffaqiyat katta tashkilotga rahbarlik qilish bo'lsa, boshqasi kichik biznes yuritishni, foydali mahsulotlar yaratishni yoki oila va shaxsiy qiziqishlar uchun yetarli vaqtga ega bo'lishni afzal ko'rishi mumkin. Insonlarning ustuvorliklari va mas'uliyatlari turlicha bo'lgani sababli bu tanlovlarning barchasi birdek mazmunli bo'lishi mumkin. Muhimi, o'z qadriyatlarini tushunish va ularga mos kasbiy qarorlar qabul qilishdir. Jamiyat ham insonlarning yutuqlarini faqat maosh yoki lavozim nomlari orqali baholashdan qochishi kerak. Kasb rivojlanish, moliyaviy xavfsizlik va ma'lum bir maqsad hissi uchun imkoniyat yaratishi lozim. Mehnat dunyosi o'zgarishda davom etar ekan, moslasha olish va puxta o'ylangan qarorlar qabul qilish tobora qadrli bo'ladi. Ehtimol, kasbiy muvaffaqiyatning eng mazmunli shakli shunchaki martaba zinapoyasining eng yuqorisiga chiqish emas, balki barqaror va shaxsiy qoniqish beradigan mehnat hayotini qurishdir."
    ],
    vocab: [
      ["work-life balance", "ish va shaxsiy hayot muvozanati"],
      ["burnout", "kasbiy kuyish, kuchli ruhiy va jismoniy charchash"],
      ["flexible schedules", "moslashuvchan ish jadvallari"],
      ["employee well-being", "xodimlar farovonligi"],
      ["personal fulfilment", "shaxsiy qoniqish"],
      ["intrinsic motivation", "ichki motivatsiya"],
      ["external rewards", "tashqi mukofotlar"],
      ["career paths", "kasbiy yo'llar"],
      ["adaptability", "moslashuvchanlik"],
      ["irregular income", "notekis daromad"],
      ["lifelong learning", "umr davomida ta'lim olish"],
      ["professional growth", "kasbiy rivojlanish"],
      ["competitive", "raqobatbardosh"],
      ["priorities", "ustuvorliklar"],
      ["personally rewarding", "shaxsiy qoniqish beradigan"]
    ],
    mcq: [
      {
        question: "How has the traditional definition of career success changed?",
        options: [
          "People now consider personal values, flexibility, and purpose alongside income and status",
          "High salaries have become completely unimportant",
          "Most people no longer want professional development"
        ],
        answer: 0
      },
      {
        question: "What can happen when employees experience constant professional pressure?",
        options: [
          "They automatically become more productive",
          "They may experience burnout and reduced motivation",
          "They always receive better promotions"
        ],
        answer: 1
      },
      {
        question: "What does intrinsic motivation refer to?",
        options: [
          "Working only to receive a higher salary",
          "Depending entirely on recognition from managers",
          "Finding internal satisfaction in meaningful or interesting work"
        ],
        answer: 2
      },
      {
        question: "What is one possible difficulty faced by independent workers?",
        options: [
          "They are unable to work with international clients",
          "They may experience irregular income and limited employment protection",
          "They are never required to learn new skills"
        ],
        answer: 1
      },
      {
        question: "Why is lifelong learning increasingly important?",
        options: [
          "It helps people respond to changing industries and professional demands",
          "It guarantees that people will never change employers",
          "It replaces all forms of practical work experience"
        ],
        answer: 0
      },
      {
        question: "What is the writer's main conclusion about career success?",
        options: [
          "Everyone should aim to become a senior manager",
          "Financial success is the only reliable measure of achievement",
          "A meaningful career should reflect personal values and provide sustainable satisfaction"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Constant professional pressure can lead to {{burnout}} and reduced motivation.",
        "Intrinsic motivation comes from the internal satisfaction of meaningful {{activities}}.",
        "Modern workers need {{adaptability}} to respond to changing market conditions.",
        "A successful career should reflect an individual's personal {{values}}."
      ]
    }
  },

  {
    id: "b2-17",
    level: "B2",
    title: "Why Economic Inequality Persists",
    text: [
      "Economic inequality is one of the most persistent challenges facing modern societies. Although global wealth and living standards have increased in many parts of the world, the benefits of economic development have not been shared equally. Some individuals own valuable businesses, properties, and investments, while others struggle to afford housing, healthcare, or quality education. Differences in income are not necessarily unfair in every situation, since people may have different responsibilities, skills, and professional achievements. However, problems arise when opportunities are distributed so unevenly that a person's future is strongly influenced by the circumstances into which they are born. [[Economic inequality]] refers to differences in income, wealth, and access to economic opportunities between individuals or groups. Understanding why it continues requires examining not only personal choices but also the wider systems that shape people's lives.",

      "One important factor is the influence of family background. Children growing up in financially secure households may have access to better schools, private lessons, reliable technology, and professional networks. Their parents may also be able to support them while they attend university or search for their first job. By contrast, young people from low-income families may need to work early, help support relatives, or study in schools with fewer resources. These differences can affect educational achievement and future employment opportunities. Over time, advantages and disadvantages may pass from one generation to another. This process is sometimes described as [[intergenerational inequality]]. It does not mean that individuals cannot improve their circumstances, but it shows that personal effort alone may not be enough when people begin their lives with very different levels of support.",

      "Education is often considered one of the most effective ways to reduce economic inequality. People with relevant knowledge and skills generally have access to a wider range of employment opportunities. However, the quality of education is not equally available to everyone. Wealthier families may afford expensive schools, additional courses, and international educational experiences, while students in disadvantaged communities may face overcrowded classrooms or a shortage of qualified teachers. The [[digital divide]] creates another difficulty because students without reliable internet access or suitable devices may struggle to benefit from online learning. As a result, education can sometimes reproduce existing inequalities instead of reducing them. Making education more affordable and improving its quality in underserved areas can help individuals develop their abilities regardless of their financial background.",

      "The structure of the economy also plays an important role. Some industries offer high salaries and strong opportunities for career development, while others provide low wages and limited job security. Technological progress can increase productivity, but its benefits may be concentrated among business owners and highly skilled workers. Employees whose jobs can be automated may face unemployment or pressure to accept lower wages. Meanwhile, people who own valuable assets such as property or shares may increase their wealth without relying entirely on their salaries. This creates a difference between earning income through work and receiving income from ownership. The growing concentration of wealth can make it more difficult for people with limited financial resources to improve their economic position. Therefore, inequality is influenced not only by how hard individuals work but also by how economic rewards are distributed.",

      "Governments can influence these patterns through public policy. Investments in education, healthcare, transportation, and affordable housing can improve access to essential opportunities. [[Progressive taxation]], in which higher earners pay a larger proportion of their income in taxes, is one approach governments may use to finance public services and reduce extreme differences in living standards. Social protection programmes can also support individuals during unemployment, illness, or other difficult circumstances. However, these policies require careful planning. Poorly designed programmes may waste public resources, discourage certain forms of economic activity, or fail to reach the people who need assistance most. Effective policies should aim to reduce unnecessary barriers while encouraging employment, innovation, and responsible economic growth. Finding the right balance requires reliable information, transparent institutions, and public discussion.",

      "Ultimately, reducing economic inequality does not necessarily mean that everyone must earn exactly the same amount of money. People will continue to have different interests, abilities, and professional goals. The more important objective is to create a society in which individuals have a fair chance to develop their potential and improve their living conditions. This requires accessible education, decent employment opportunities, effective public services, and institutions that treat people fairly. It also requires recognising that poverty is not always the result of poor personal decisions. Some individuals face barriers that are difficult to overcome without wider social support. Economic progress should therefore be measured not only by the total wealth a country produces but also by how many people can benefit from it. A fairer society is one in which a person's future is shaped more by their abilities and choices than by the financial circumstances of their birth."
    ],
    translation: [
      "Iqtisodiy tengsizlik zamonaviy jamiyatlar duch kelayotgan eng davomli muammolardan biridir. Dunyoning ko'plab hududlarida umumiy boylik va turmush darajasi oshgan bo'lsa-da, iqtisodiy rivojlanishning foydalari teng taqsimlanmagan. Ayrim insonlar qimmatli bizneslar, ko'chmas mulk va investitsiyalarga egalik qiladi, boshqalar esa uy-joy, tibbiy xizmat yoki sifatli ta'lim uchun pul topishda qiynaladi. Daromadlar o'rtasidagi farqlar har doim ham adolatsiz emas, chunki insonlarning mas'uliyati, ko'nikmalari va kasbiy yutuqlari turlicha bo'lishi mumkin. Biroq imkoniyatlar shu qadar notekis taqsimlanganda muammolar yuzaga keladiki, insonning kelajagiga u tug'ilgan sharoit kuchli ta'sir ko'rsatadi. Iqtisodiy tengsizlik insonlar yoki guruhlar o'rtasidagi daromad, boylik va iqtisodiy imkoniyatlardan foydalanishdagi farqlarni anglatadi. Uning nima sababdan davom etayotganini tushunish uchun nafaqat shaxsiy tanlovlarni, balki insonlar hayotini shakllantiradigan kengroq tizimlarni ham o'rganish kerak.",

      "Muhim omillardan biri — oilaviy sharoitning ta'siridir. Moliyaviy jihatdan ta'minlangan oilalarda ulg'aygan bolalar yaxshiroq maktablar, xususiy darslar, ishonchli texnologiyalar va kasbiy aloqalardan foydalanish imkoniga ega bo'lishi mumkin. Ularning ota-onalari universitetda o'qish yoki birinchi ishini izlash davrida ham qo'llab-quvvatlay oladi. Aksincha, kam daromadli oilalardan chiqqan yoshlar erta ishlashga, qarindoshlarini qo'llab-quvvatlashga yoki resurslari kamroq maktablarda o'qishga majbur bo'lishi mumkin. Bu farqlar ta'lim natijalari va kelajakdagi ish imkoniyatlariga ta'sir qilishi mumkin. Vaqt o'tishi bilan afzalliklar va kamchiliklar bir avloddan boshqasiga o'tishi mumkin. Bu jarayon avlodlararo tengsizlik deb ataladi. Bu insonlar o'z sharoitlarini yaxshilay olmaydi degani emas, ammo insonlar hayotni turli darajadagi qo'llab-quvvatlash bilan boshlaganda, faqat shaxsiy harakatning o'zi yetarli bo'lmasligi mumkinligini ko'rsatadi.",

      "Ta'lim ko'pincha iqtisodiy tengsizlikni kamaytirishning eng samarali usullaridan biri hisoblanadi. Tegishli bilim va ko'nikmalarga ega insonlar odatda kengroq ish imkoniyatlaridan foydalanishi mumkin. Biroq ta'lim sifati hamma uchun teng darajada mavjud emas. Badavlat oilalar qimmat maktablar, qo'shimcha kurslar va xalqaro ta'lim tajribasini moliyalashtirishi mumkin, imkoniyati cheklangan hududlardagi o'quvchilar esa haddan tashqari gavjum sinfxonalar yoki malakali o'qituvchilar yetishmasligi muammosiga duch kelishi mumkin. Raqamli tafovut ham yana bir qiyinchilik tug'diradi, chunki ishonchli internet yoki mos qurilmalari bo'lmagan o'quvchilar onlayn ta'limdan foydalanishda qiynalishi mumkin. Natijada ta'lim ba'zan mavjud tengsizlikni kamaytirish o'rniga uni qayta ishlab chiqarishi mumkin. Ta'limni hamyonbop qilish va yetarlicha xizmat ko'rsatilmaydigan hududlarda uning sifatini oshirish insonlarga moliyaviy kelib chiqishidan qat'i nazar qobiliyatlarini rivojlantirishga yordam beradi.",

      "Iqtisodiyotning tuzilishi ham muhim rol o'ynaydi. Ayrim sohalar yuqori maosh va kasbiy rivojlanish uchun yaxshi imkoniyatlar yaratadi, boshqalari esa past ish haqi va cheklangan ish barqarorligini taklif qiladi. Texnologik taraqqiyot unumdorlikni oshirishi mumkin, biroq uning foydalari biznes egalari va yuqori malakali xodimlar orasida to'planishi mumkin. Ishlari avtomatlashtirilishi mumkin bo'lgan xodimlar ishsizlik yoki pastroq maoshga rozi bo'lish bosimiga duch kelishi mumkin. Shu bilan birga, ko'chmas mulk yoki aksiyalar kabi qimmatli aktivlarga egalik qiluvchi insonlar faqat maoshlariga tayanmasdan boyliklarini oshirishi mumkin. Bu mehnat orqali daromad olish va mulkka egalik orqali daromad olish o'rtasida farq yuzaga keltiradi. Boylikning tobora oz sonli insonlar qo'lida to'planishi cheklangan moliyaviy resurslarga ega kishilarning iqtisodiy mavqeini yaxshilashini qiyinlashtirishi mumkin. Demak, tengsizlikka nafaqat insonlarning qanchalik ko'p mehnat qilishi, balki iqtisodiy mukofotlarning qanday taqsimlanishi ham ta'sir qiladi.",

      "Hukumatlar davlat siyosati orqali bu jarayonlarga ta'sir ko'rsatishi mumkin. Ta'lim, sog'liqni saqlash, transport va hamyonbop uy-joyga investitsiyalar asosiy imkoniyatlardan foydalanishni yaxshilashi mumkin. Progressiv soliqqa tortish — bunda yuqori daromad oluvchilar daromadining kattaroq qismini soliq sifatida to'laydi — hukumatlar davlat xizmatlarini moliyalashtirish va turmush darajasidagi keskin farqlarni kamaytirish uchun foydalanishi mumkin bo'lgan yondashuvlardan biridir. Ijtimoiy himoya dasturlari ishsizlik, kasallik yoki boshqa qiyin vaziyatlarda insonlarni qo'llab-quvvatlashi mumkin. Biroq bunday siyosatlar puxta rejalashtirilishi kerak. Noto'g'ri ishlab chiqilgan dasturlar davlat resurslarini isrof qilishi, ayrim iqtisodiy faoliyat turlariga bo'lgan rag'batni kamaytirishi yoki yordamga eng muhtoj insonlarga yetib bormasligi mumkin. Samarali siyosatlar ish bilan ta'minlanish, innovatsiya va mas'uliyatli iqtisodiy o'sishni rag'batlantirgan holda keraksiz to'siqlarni kamaytirishga intilishi kerak. To'g'ri muvozanatni topish ishonchli ma'lumotlar, shaffof institutlar va jamoatchilik muhokamasini talab qiladi.",

      "Oxir-oqibat, iqtisodiy tengsizlikni kamaytirish hamma aynan bir xil miqdorda pul topishi kerakligini anglatmaydi. Insonlarning qiziqishlari, qobiliyatlari va kasbiy maqsadlari turlicha bo'lib qoladi. Muhimroq maqsad — insonlar o'z salohiyatini rivojlantirish va turmush sharoitlarini yaxshilash uchun adolatli imkoniyatga ega bo'lgan jamiyatni yaratishdir. Buning uchun hammabop ta'lim, munosib ish imkoniyatlari, samarali davlat xizmatlari va insonlarga adolatli munosabatda bo'ladigan institutlar zarur. Shuningdek, qashshoqlik har doim ham noto'g'ri shaxsiy qarorlarning natijasi emasligini tan olish kerak. Ayrim insonlar kengroq ijtimoiy yordamsiz yengish qiyin bo'lgan to'siqlarga duch keladi. Shu sababli iqtisodiy taraqqiyot nafaqat mamlakat ishlab chiqaradigan umumiy boylik, balki undan qancha inson foydalana olishi bilan ham o'lchanishi kerak. Adolatliroq jamiyat — insonning kelajagi uning tug'ilgan paytdagi moliyaviy sharoitidan ko'ra ko'proq qobiliyatlari va tanlovlari bilan belgilanadigan jamiyatdir."
    ],
    vocab: [
      ["economic inequality", "iqtisodiy tengsizlik"],
      ["living standards", "turmush darajasi"],
      ["economic opportunities", "iqtisodiy imkoniyatlar"],
      ["family background", "oilaviy kelib chiqish va sharoit"],
      ["intergenerational inequality", "avlodlararo tengsizlik"],
      ["disadvantaged communities", "imkoniyati cheklangan jamoalar"],
      ["digital divide", "raqamli tafovut"],
      ["employment opportunities", "ish bilan ta'minlanish imkoniyatlari"],
      ["concentration of wealth", "boylikning to'planishi"],
      ["financial resources", "moliyaviy resurslar"],
      ["progressive taxation", "progressiv soliqqa tortish"],
      ["social protection programmes", "ijtimoiy himoya dasturlari"],
      ["public policy", "davlat siyosati"],
      ["social support", "ijtimoiy yordam"],
      ["fair chance", "adolatli imkoniyat"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Economic inequality is caused only by individual decisions",
          "Economic inequality is influenced by personal circumstances and wider social and economic systems",
          "All differences in income are necessarily unfair"
        ],
        answer: 1
      },
      {
        question: "How can family background influence a person's future?",
        options: [
          "It can affect access to education, professional networks, and financial support",
          "It determines every career decision permanently",
          "It guarantees that wealthy children will become successful"
        ],
        answer: 0
      },
      {
        question: "What is the digital divide?",
        options: [
          "The difference between online shopping and traditional shopping",
          "The separation between public and private companies",
          "Unequal access to digital technology and internet services"
        ],
        answer: 2
      },
      {
        question: "Why might technological progress increase economic inequality?",
        options: [
          "It always reduces the number of available jobs equally",
          "Its benefits may be concentrated among business owners and highly skilled workers",
          "It prevents companies from improving productivity"
        ],
        answer: 1
      },
      {
        question: "What is the purpose of progressive taxation as described in the passage?",
        options: [
          "To help finance public services and reduce extreme differences in living standards",
          "To ensure that everyone receives exactly the same salary",
          "To remove the need for employment opportunities"
        ],
        answer: 0
      },
      {
        question: "What does the writer consider a fairer society?",
        options: [
          "A society where nobody earns more than anyone else",
          "A society where family wealth determines professional success",
          "A society where people have fair opportunities to develop their potential"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Economic inequality includes differences in income, wealth, and economic {{opportunities}}.",
        "Advantages and disadvantages can pass from one generation to another through {{intergenerational inequality}}.",
        "The {{digital divide}} can prevent some students from benefiting from online education.",
        "A fairer society should provide people with a {{fair chance}} to develop their potential."
      ]
    }
  },

  {
    id: "b2-18",
    level: "B2",
    title: "The Importance of Freedom of Expression",
    text: [
      "The ability to express ideas, question decisions, and discuss difficult subjects is an essential part of a healthy society. People need opportunities to share their opinions, communicate their experiences, and disagree with those in positions of authority. This principle is known as [[freedom of expression]]. It allows individuals to participate in public discussions and contribute to the development of their communities. Without it, important problems may remain hidden, and people may become afraid to challenge unfair decisions. However, freedom of expression does not mean that every statement is harmless or that individuals should never be held responsible for their words. The challenge is to protect people's right to communicate while also considering the possible consequences of what they say. Finding this balance is important for both individual rights and social stability.",

      "One of the strongest reasons to protect freedom of expression is that it makes public institutions more accountable. Journalists, researchers, activists, and ordinary citizens can investigate problems, question government decisions, and bring attention to issues that might otherwise be ignored. When people are able to discuss public matters openly, leaders have greater pressure to explain their actions. This process supports [[transparency]] and can help reduce corruption. It also gives communities an opportunity to identify mistakes and suggest improvements. Of course, public criticism is not always accurate or fair. Some people may spread misleading information or make accusations without sufficient evidence. Nevertheless, preventing all criticism would create even greater problems. A society needs open discussion, reliable information, and fair ways to examine claims rather than simply expecting everyone to agree with those in power.",

      "Freedom of expression is also closely connected to education and the development of knowledge. Scientific discoveries often begin when someone questions an accepted explanation or introduces an unfamiliar idea. In classrooms, students learn more effectively when they can ask questions, challenge arguments, and explain their own understanding. This encourages [[intellectual curiosity]] and helps people become independent thinkers. If students are only expected to repeat information without examining it, they may struggle to solve unfamiliar problems. The same principle applies to universities, research institutions, and workplaces. Different perspectives can reveal weaknesses in existing ideas and lead to better solutions. However, meaningful discussion requires more than simply speaking. People must also be willing to listen, examine evidence, and change their opinions when convincing arguments are presented.",

      "The development of the internet has created new opportunities for people to express themselves. Social media platforms allow individuals to share personal experiences, discuss public issues, and reach audiences far beyond their local communities. Someone without access to traditional media may now communicate directly with thousands of people. This can help underrepresented groups gain attention and participate in wider discussions. At the same time, online communication creates serious challenges. False information can spread rapidly, while personal attacks and harassment may discourage people from sharing their views. Some platforms use automated systems to remove harmful content, but these systems do not always understand context correctly. This raises questions about [[content moderation]] and who should decide which opinions are acceptable. Technology companies therefore have an important responsibility to protect users without unnecessarily restricting legitimate discussion.",

      "Although freedom of expression is a fundamental right, it is not unlimited in every legal system. Direct threats, certain forms of harassment, and statements that deliberately encourage violence may be restricted under particular laws. Such restrictions are intended to protect other people's safety and rights. However, the definition of harmful speech can sometimes become controversial. Governments or powerful organisations may use broad restrictions to silence journalists, critics, or political opponents. This is why any limitation should be carefully justified, clearly defined, and applied fairly. The idea of [[proportionality]] is important here: restrictions should not go further than necessary to address a genuine risk. Independent courts, clear legal standards, and public oversight can help prevent rules designed for protection from becoming tools of censorship.",

      "Ultimately, freedom of expression is not simply the right to say whatever comes to mind. It also involves accepting responsibility for one's words and respecting the rights of others. People should be able to disagree strongly without treating every opposing opinion as a personal attack. Developing [[media literacy]] can help individuals recognise unreliable sources, identify manipulation, and make informed judgments before sharing information. Listening carefully is just as important as speaking confidently. A society becomes stronger when its members can discuss uncomfortable questions without fear, while remaining willing to correct mistakes and consider different perspectives. Protecting this freedom requires more than laws; it requires a culture of openness, respect, and responsibility. When people are free to think, question, and communicate, society gains a better opportunity to learn from its mistakes and build a more informed future."
    ],
    translation: [
      "Fikrlarni ifoda etish, qarorlarni savol ostiga qo'yish va murakkab mavzularni muhokama qilish imkoniyati sog'lom jamiyatning muhim qismidir. Insonlarga o'z fikrlarini bildirish, tajribalarini boshqalar bilan bo'lishish va hokimiyat vakillari bilan kelishmaslik imkoniyati kerak. Bu tamoyil so'z erkinligi deb ataladi. U insonlarga jamoatchilik muhokamalarida qatnashish va o'z jamiyatlarining rivojlanishiga hissa qo'shish imkonini beradi. Busiz muhim muammolar yashirin qolishi va insonlar adolatsiz qarorlarga qarshi chiqishdan qo'rqishi mumkin. Biroq so'z erkinligi har qanday bayonot zararsiz yoki insonlar o'z so'zlari uchun hech qachon javob bermasligi kerak degani emas. Asosiy qiyinchilik — insonlarning muloqot qilish huquqini himoya qilish bilan birga, aytilgan gaplarning ehtimoliy oqibatlarini ham hisobga olishdir. Bu muvozanatni topish ham shaxsiy huquqlar, ham ijtimoiy barqarorlik uchun muhimdir.",

      "So'z erkinligini himoya qilishning eng kuchli sabablaridan biri — uning davlat va jamoat institutlarini hisobdor bo'lishga undashidir. Jurnalistlar, tadqiqotchilar, faollar va oddiy fuqarolar muammolarni o'rganishi, hukumat qarorlarini savol ostiga qo'yishi va aks holda e'tiborsiz qolishi mumkin bo'lgan masalalarga e'tibor qaratishi mumkin. Insonlar jamoat masalalarini ochiq muhokama qila olganda, rahbarlarga o'z harakatlarini tushuntirish uchun kuchliroq bosim yuzaga keladi. Bu jarayon shaffoflikni qo'llab-quvvatlaydi va korrupsiyani kamaytirishga yordam berishi mumkin. Shuningdek, jamoalarga xatolarni aniqlash va yaxshilanish yo'llarini taklif qilish imkonini beradi. Albatta, jamoatchilik tanqidi har doim ham aniq yoki adolatli bo'lmaydi. Ayrimlar noto'g'ri ma'lumot tarqatishi yoki yetarli dalilsiz ayblovlar qo'yishi mumkin. Shunga qaramay, barcha tanqidlarning oldini olish bundan ham katta muammolarni keltirib chiqaradi. Jamiyatga shunchaki hokimiyat vakillari bilan kelishish emas, balki ochiq muhokama, ishonchli ma'lumot va fikrlarni adolatli tekshirish usullari kerak.",

      "So'z erkinligi ta'lim va bilimlarning rivojlanishi bilan ham chambarchas bog'liq. Ilmiy kashfiyotlar ko'pincha kimdir qabul qilingan tushuntirishni savol ostiga qo'yganda yoki notanish g'oyani ilgari surganda boshlanadi. Sinfxonalarda o'quvchilar savol berish, dalillarni muhokama qilish va o'z tushunchalarini izohlash imkoniga ega bo'lganda samaraliroq o'rganadi. Bu intellektual qiziqishni rag'batlantiradi va insonlarga mustaqil fikrlovchi bo'lishga yordam beradi. Agar o'quvchilardan faqat ma'lumotni takrorlash talab qilinsa, ular notanish muammolarni hal qilishda qiynalishi mumkin. Xuddi shu tamoyil universitetlar, ilmiy muassasalar va ish joylariga ham tegishli. Turli nuqtayi nazarlar mavjud g'oyalardagi zaif tomonlarni aniqlashi va yaxshiroq yechimlarga olib kelishi mumkin. Biroq mazmunli muhokama faqat gapirishdan iborat emas. Insonlar tinglashga, dalillarni o'rganishga va ishonchli fikrlar keltirilganda o'z qarashlarini o'zgartirishga ham tayyor bo'lishi kerak.",

      "Internetning rivojlanishi insonlar o'z fikrlarini ifoda etishi uchun yangi imkoniyatlar yaratdi. Ijtimoiy tarmoqlar odamlarga shaxsiy tajribalarini bo'lishish, jamoat muammolarini muhokama qilish va o'z mahalliy jamoalaridan ancha uzoqdagi auditoriyaga yetib borish imkonini beradi. An'anaviy ommaviy axborot vositalaridan foydalanish imkoniga ega bo'lmagan inson endi minglab kishilar bilan bevosita muloqot qilishi mumkin. Bu yetarlicha e'tibor qaratilmaydigan guruhlarga o'z muammolarini ko'tarish va kengroq muhokamalarda qatnashishga yordam beradi. Shu bilan birga, onlayn muloqot jiddiy qiyinchiliklarni ham yuzaga keltiradi. Yolg'on ma'lumot tez tarqalishi, shaxsiy hujumlar va ta'qiblar esa insonlarni o'z fikrlarini bildirishdan qaytarishi mumkin. Ayrim platformalar zararli kontentni o'chirish uchun avtomatlashtirilgan tizimlardan foydalanadi, ammo bu tizimlar har doim ham vaziyat mazmunini to'g'ri tushunmaydi. Bu kontentni nazorat qilish va qaysi fikrlar maqbul ekanini kim hal qilishi kerakligi haqida savollar tug'diradi. Shu sababli texnologiya kompaniyalari foydalanuvchilarni himoya qilish bilan birga qonuniy muhokamalarni keraksiz cheklamaslik uchun ham muhim mas'uliyatga ega.",

      "So'z erkinligi asosiy huquq bo'lsa-da, har bir huquqiy tizimda u cheksiz emas. Bevosita tahdidlar, ta'qibning ayrim shakllari va zo'ravonlikka ataylab undaydigan bayonotlar muayyan qonunlar asosida cheklanishi mumkin. Bunday cheklovlar boshqa insonlarning xavfsizligi va huquqlarini himoya qilishga qaratilgan. Biroq zararli nutqning ta'rifi ba'zan bahsli bo'lishi mumkin. Hukumatlar yoki qudratli tashkilotlar jurnalistlar, tanqidchilar yoki siyosiy raqiblarning ovozini o'chirish uchun keng qamrovli cheklovlardan foydalanishi mumkin. Shu sababli har qanday cheklov puxta asoslangan, aniq belgilangan va adolatli qo'llanilgan bo'lishi kerak. Mutanosiblik tamoyili bu yerda muhim: cheklovlar haqiqiy xavfni bartaraf etish uchun zarur bo'lganidan ortiq bo'lmasligi kerak. Mustaqil sudlar, aniq huquqiy me'yorlar va jamoatchilik nazorati himoya uchun yaratilgan qoidalarning senzura vositasiga aylanishining oldini olishga yordam beradi.",

      "Oxir-oqibat, so'z erkinligi shunchaki xayolga kelgan hamma narsani aytish huquqi emas. U o'z so'zlari uchun mas'uliyatni qabul qilish va boshqalarning huquqlarini hurmat qilishni ham o'z ichiga oladi. Insonlar har qanday qarama-qarshi fikrni shaxsiy hujum deb qabul qilmasdan, keskin ravishda kelishmaslik imkoniga ega bo'lishi kerak. Media savodxonligini rivojlantirish insonlarga ishonchsiz manbalarni tanish, manipulyatsiyani aniqlash va ma'lumotni ulashishdan oldin asosli xulosa chiqarishga yordam beradi. Diqqat bilan tinglash ham ishonch bilan gapirish kabi muhimdir. Jamiyat a'zolari noqulay savollarni qo'rqmasdan muhokama qila olganda, shu bilan birga xatolarini tuzatishga va turli nuqtayi nazarlarni ko'rib chiqishga tayyor bo'lganda kuchliroq bo'ladi. Bu erkinlikni himoya qilish qonunlardan ko'proq narsani talab qiladi; buning uchun ochiqlik, hurmat va mas'uliyat madaniyati kerak. Insonlar erkin fikrlash, savol berish va muloqot qilish imkoniga ega bo'lsa, jamiyat xatolaridan saboq olish va yanada xabardor kelajakni qurish uchun yaxshiroq imkoniyatga ega bo'ladi."
    ],
    vocab: [
      ["freedom of expression", "so'z erkinligi"],
      ["transparency", "shaffoflik"],
      ["accountable", "hisobdor, javobgar"],
      ["intellectual curiosity", "intellektual qiziqish"],
      ["independent thinkers", "mustaqil fikrlovchilar"],
      ["underrepresented groups", "yetarlicha vakillik qilinmaydigan guruhlar"],
      ["content moderation", "kontentni nazorat qilish"],
      ["harassment", "ta'qib, bezovta qilish"],
      ["fundamental right", "asosiy huquq"],
      ["proportionality", "mutanosiblik"],
      ["censorship", "senzura"],
      ["public oversight", "jamoatchilik nazorati"],
      ["media literacy", "media savodxonligi"],
      ["misleading information", "chalg'ituvchi ma'lumot"],
      ["social stability", "ijtimoiy barqarorlik"]
    ],
    mcq: [
      {
        question: "What is the central message of the passage?",
        options: [
          "Freedom of expression should be unlimited in every situation",
          "Freedom of expression is important, but it must be balanced with responsibility and the rights of others",
          "Public discussions are usually harmful to society"
        ],
        answer: 1
      },
      {
        question: "How does freedom of expression support accountability?",
        options: [
          "It allows people to question decisions and bring hidden problems to public attention",
          "It prevents journalists from investigating public institutions",
          "It ensures that all public criticism is correct"
        ],
        answer: 0
      },
      {
        question: "What does intellectual curiosity encourage?",
        options: [
          "Accepting every existing explanation without question",
          "Avoiding unfamiliar ideas",
          "Questioning accepted ideas and developing independent understanding"
        ],
        answer: 2
      },
      {
        question: "What is one challenge created by online content moderation?",
        options: [
          "Social media platforms cannot reach large audiences",
          "Automated systems may misunderstand context and remove legitimate discussions",
          "All online information is automatically reliable"
        ],
        answer: 1
      },
      {
        question: "Why is proportionality important when restricting expression?",
        options: [
          "It ensures restrictions do not go further than necessary to address a genuine risk",
          "It allows authorities to ban all disagreement",
          "It removes the need for independent courts"
        ],
        answer: 0
      },
      {
        question: "According to the passage, what makes public discussion meaningful?",
        options: [
          "Speaking more loudly than people with opposing views",
          "Avoiding difficult subjects to maintain agreement",
          "Listening, examining evidence, and being willing to reconsider opinions"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Freedom of expression allows individuals to participate in public discussions and contribute to their {{communities}}.",
        "Open discussion can support {{transparency}} and help reduce corruption.",
        "Technology companies face challenges related to {{content moderation}}.",
        "Developing {{media literacy}} helps people recognise unreliable sources and manipulation."
      ]
    }
  },

  {
    id: "b2-19",
    level: "B2",
    title: "How Globalization Shapes Local Cultures",
    text: [
      "People today can communicate with someone on the other side of the world, watch films produced in different countries, and experience international food without leaving their hometown. These everyday experiences are part of [[globalization]], a process that connects countries through trade, technology, travel, education, and cultural exchange. As societies become more connected, ideas and traditions move across national borders more easily than ever before. This creates opportunities for people to discover different ways of life and learn from other communities. However, globalization also raises questions about the future of local cultures. Some people worry that traditional languages, customs, and identities may gradually disappear as international trends become more influential. Understanding this process requires recognising that globalization can create both cultural opportunities and serious challenges.",

      "One of the most visible effects of globalization is the spread of international entertainment, fashion, and food. Films, music, and television programmes can become popular in countries far beyond their places of origin. Young people may follow international fashion trends, listen to foreign artists, or adopt expressions from other languages. Restaurants serving international dishes have also become common in many cities. These developments can make everyday life more diverse and introduce people to unfamiliar experiences. At the same time, widely advertised international products may receive more attention than traditional local alternatives. Large companies often have greater financial resources to promote their products, making it difficult for small local businesses to compete. This can lead to [[cultural homogenization]], a process in which different societies begin to look and behave more similarly. Nevertheless, people do not simply accept every foreign influence; they often adapt international trends to their own tastes and traditions.",

      "Language is another important area influenced by globalization. English has become widely used in international business, science, tourism, and higher education. Knowing a global language can help individuals access information, communicate with international communities, and find professional opportunities abroad. However, the growing importance of major languages can create difficulties for smaller linguistic communities. When younger generations use their traditional languages less frequently, valuable expressions, stories, and cultural knowledge may gradually be lost. Language is not simply a communication tool; it also carries a community's history and way of understanding the world. This is why [[cultural preservation]] is important. Supporting local languages through schools, literature, digital platforms, and public media can help communities remain connected to their heritage while participating in international communication.",

      "Globalization does not only influence cultures through entertainment and language. It also changes the way people work, study, travel, and understand social expectations. International universities attract students from different backgrounds, while global companies bring employees with different experiences together. These interactions can encourage [[cross-cultural understanding]] and challenge stereotypes about unfamiliar communities. A person who studies or works with people from another country may discover that many assumptions about foreign cultures are inaccurate. However, cultural differences can sometimes lead to misunderstandings, particularly when people interpret behaviour according to their own traditions. Developing respect for different perspectives requires curiosity, patience, and a willingness to communicate. Instead of assuming that one culture is superior to another, people can recognise that societies have developed different responses to their historical and social circumstances.",

      "Local communities are not powerless in the face of international influence. In fact, many successfully combine modern ideas with traditional practices. Local designers may introduce traditional patterns into contemporary clothing, while musicians may mix regional instruments with international musical styles. Restaurants can present traditional dishes in new ways without abandoning their original ingredients and meanings. Tourism can also create economic opportunities by introducing visitors to local history, architecture, crafts, and festivals. However, communities must be careful that cultural traditions are not reduced to commercial attractions. When traditions are presented only to satisfy visitors, their original meaning may become less important. Responsible cultural exchange should benefit local people and respect the communities that maintain these traditions. The goal should be [[cultural adaptation]] rather than the complete replacement of local identity.",

      "Ultimately, globalization does not have to destroy local cultures, nor does protecting cultural identity require rejecting international connections. Societies can benefit from global knowledge, technology, and cooperation while continuing to value their languages, traditions, and historical experiences. This balance requires effort from individuals, educational institutions, businesses, and governments. Young people can learn foreign languages while remaining interested in their own history. Businesses can introduce international products while supporting local producers. Governments can encourage cultural exchange and invest in protecting important heritage. The future of local cultures will depend partly on the choices communities make today. A strong cultural identity is not necessarily one that remains unchanged; it is one that can develop while maintaining a meaningful connection to its roots. In an interconnected world, respecting cultural differences may be just as important as learning to work together."
    ],
    translation: [
      "Bugungi kunda insonlar dunyoning narigi tomonidagi kishi bilan muloqot qilishi, turli mamlakatlarda ishlab chiqarilgan filmlarni tomosha qilishi va hatto o'z shahridan chiqmasdan xalqaro taomlarni tatib ko'rishi mumkin. Bu kundalik tajribalar globallashuvning bir qismidir. Globallashuv — mamlakatlarni savdo, texnologiya, sayohat, ta'lim va madaniy almashinuv orqali bog'laydigan jarayon. Jamiyatlar o'zaro bog'lanib borgani sari g'oyalar va an'analar milliy chegaralardan avvalgidan ko'ra osonroq o'tmoqda. Bu insonlarga turli turmush tarzlarini kashf etish va boshqa jamoalardan o'rganish imkoniyatini yaratadi. Biroq globallashuv mahalliy madaniyatlarning kelajagi haqida ham savollar tug'diradi. Ayrimlar xalqaro tendensiyalar ta'siri kuchaygani sari an'anaviy tillar, urf-odatlar va o'zlik asta-sekin yo'qolishidan xavotirda. Bu jarayonni tushunish uchun globallashuv ham madaniy imkoniyatlar, ham jiddiy muammolar yaratishi mumkinligini tan olish kerak.",

      "Globallashuvning eng ko'zga ko'ringan ta'sirlaridan biri xalqaro ko'ngilochar mahsulotlar, moda va taomlarning tarqalishidir. Filmlar, musiqa va televizion dasturlar o'zlari yaratilgan mamlakatlardan ancha uzoqda ham mashhur bo'lishi mumkin. Yoshlar xalqaro moda tendensiyalariga ergashishi, xorijiy ijodkorlarni tinglashi yoki boshqa tillardagi iboralarni o'zlashtirishi mumkin. Xalqaro taomlar taklif qiladigan restoranlar ham ko'plab shaharlarda odatiy holga aylangan. Bu o'zgarishlar kundalik hayotni rang-barang qilib, insonlarni notanish tajribalar bilan tanishtirishi mumkin. Shu bilan birga, keng reklama qilinadigan xalqaro mahsulotlar an'anaviy mahalliy muqobillarga qaraganda ko'proq e'tibor qozonishi mumkin. Yirik kompaniyalar ko'pincha o'z mahsulotlarini targ'ib qilish uchun ko'proq moliyaviy resurslarga ega bo'ladi, bu esa kichik mahalliy bizneslar uchun raqobatni qiyinlashtiradi. Natijada madaniy bir xillashuv yuzaga kelishi mumkin, ya'ni turli jamiyatlar bir-biriga o'xshashroq ko'rina va harakat qila boshlaydi. Shunga qaramay, insonlar har qanday xorijiy ta'sirni shunchaki qabul qilavermaydi; ular ko'pincha xalqaro tendensiyalarni o'z didi va an'analariga moslashtiradi.",

      "Til globallashuv ta'sir ko'rsatadigan yana bir muhim sohadir. Ingliz tili xalqaro biznes, ilm-fan, turizm va oliy ta'limda keng qo'llaniladigan tilga aylandi. Global tilni bilish insonlarga ma'lumotlardan foydalanish, xalqaro jamoalar bilan muloqot qilish va chet elda kasbiy imkoniyatlar topishda yordam beradi. Biroq yirik tillarning ahamiyati ortishi kichik til jamoalari uchun qiyinchiliklar tug'dirishi mumkin. Yosh avlod o'z an'anaviy tillaridan kamroq foydalansa, qimmatli iboralar, hikoyalar va madaniy bilimlar asta-sekin yo'qolishi mumkin. Til shunchaki muloqot vositasi emas; u jamoaning tarixi va dunyoni tushunish usulini ham o'zida saqlaydi. Shu sababli madaniy merosni asrash muhimdir. Mahalliy tillarni maktablar, adabiyot, raqamli platformalar va ommaviy axborot vositalari orqali qo'llab-quvvatlash jamoalarga xalqaro muloqotda qatnashgan holda o'z merosi bilan aloqani saqlashga yordam beradi.",

      "Globallashuv madaniyatlarga faqat ko'ngilochar mahsulotlar va til orqali ta'sir qilmaydi. U insonlarning ishlash, o'qish, sayohat qilish va ijtimoiy me'yorlarni tushunish usullarini ham o'zgartiradi. Xalqaro universitetlar turli kelib chiqishga ega talabalarni jalb qiladi, global kompaniyalar esa turli tajribaga ega xodimlarni birlashtiradi. Bunday o'zaro aloqalar madaniyatlararo tushunishni rivojlantirishi va notanish jamoalar haqidagi stereotiplarga qarshi turishi mumkin. Boshqa mamlakat vakillari bilan o'qigan yoki ishlagan inson xorijiy madaniyatlar haqidagi ko'plab taxminlar noto'g'ri ekanini anglab yetishi mumkin. Biroq insonlar xatti-harakatlarni o'z an'analari asosida talqin qilganda madaniy farqlar ba'zan tushunmovchiliklarga olib kelishi mumkin. Turli qarashlarga hurmat bilan munosabatda bo'lish qiziquvchanlik, sabr-toqat va muloqot qilishga tayyorlikni talab qiladi. Bir madaniyatni boshqasidan ustun deb hisoblash o'rniga, jamiyatlar o'z tarixiy va ijtimoiy sharoitlariga qarab turlicha rivojlanganini tan olish mumkin.",

      "Mahalliy jamoalar xalqaro ta'sir qarshisida ojiz emas. Aslida, ko'plab jamoalar zamonaviy g'oyalarni an'anaviy amaliyotlar bilan muvaffaqiyatli birlashtiradi. Mahalliy dizaynerlar an'anaviy naqshlarni zamonaviy kiyimlarga kiritishi, musiqachilar esa mintaqaviy cholg'ularni xalqaro musiqa uslublari bilan uyg'unlashtirishi mumkin. Restoranlar an'anaviy taomlarni ularning asl masalliqlari va ma'nosidan voz kechmasdan yangicha taqdim etishi mumkin. Turizm ham tashrif buyuruvchilarni mahalliy tarix, me'morchilik, hunarmandchilik va festivallar bilan tanishtirib, iqtisodiy imkoniyatlar yaratishi mumkin. Biroq jamoalar madaniy an'analar tijoriy tomoshaga aylantirib yuborilmasligiga e'tibor berishi kerak. An'analar faqat sayyohlarni xursand qilish uchun namoyish etilganda, ularning asl ma'nosi ahamiyatini yo'qotishi mumkin. Mas'uliyatli madaniy almashinuv mahalliy aholiga foyda keltirishi va an'analarni saqlab kelayotgan jamoalarni hurmat qilishi kerak. Maqsad mahalliy o'zlikni butunlay almashtirish emas, balki madaniy moslashuv bo'lishi lozim.",

      "Oxir-oqibat, globallashuv mahalliy madaniyatlarni yo'q qilishi shart emas, xuddi madaniy o'zlikni himoya qilish xalqaro aloqalarni rad etishni talab qilmagani kabi. Jamiyatlar o'z tillari, an'analari va tarixiy tajribalarini qadrlashda davom etgan holda global bilim, texnologiya va hamkorlikdan foyda olishi mumkin. Bu muvozanat insonlar, ta'lim muassasalari, bizneslar va hukumatlarning sa'y-harakatlarini talab qiladi. Yoshlar o'z tarixiga qiziqishni saqlagan holda xorijiy tillarni o'rganishi mumkin. Bizneslar mahalliy ishlab chiqaruvchilarni qo'llab-quvvatlash bilan birga xalqaro mahsulotlarni ham taklif qilishi mumkin. Hukumatlar madaniy almashinuvni rag'batlantirishi va muhim merosni asrashga investitsiya kiritishi mumkin. Mahalliy madaniyatlarning kelajagi qisman jamoalarning bugungi tanlovlariga bog'liq bo'ladi. Kuchli madaniy o'zlik o'zgarmay qoladigan o'zlik bo'lishi shart emas; u o'z ildizlari bilan mazmunli aloqani saqlagan holda rivojlana oladigan o'zlikdir. O'zaro bog'langan dunyoda madaniy farqlarni hurmat qilish hamkorlik qilishni o'rganish kabi muhim bo'lishi mumkin."
    ],
    vocab: [
      ["globalization", "globallashuv"],
      ["cultural exchange", "madaniy almashinuv"],
      ["cultural homogenization", "madaniy bir xillashuv"],
      ["cultural preservation", "madaniy merosni asrash"],
      ["linguistic communities", "til jamoalari"],
      ["heritage", "meros"],
      ["cross-cultural understanding", "madaniyatlararo tushunish"],
      ["stereotypes", "stereotiplar"],
      ["underrepresented", "yetarlicha vakillik qilinmagan"],
      ["local alternatives", "mahalliy muqobil variantlar"],
      ["cultural identity", "madaniy o'zlik"],
      ["cultural adaptation", "madaniy moslashuv"],
      ["commercial attractions", "tijoriy tomoshalar va diqqatga sazovor obyektlar"],
      ["international influence", "xalqaro ta'sir"],
      ["interconnected world", "o'zaro bog'langan dunyo"]
    ],
    mcq: [
      {
        question: "What is the main idea of the passage?",
        options: [
          "Globalization always destroys traditional cultures",
          "Globalization creates both opportunities and challenges for local cultures",
          "Local communities should completely avoid international influences"
        ],
        answer: 1
      },
      {
        question: "How can international companies affect local businesses?",
        options: [
          "They always provide financial support to small businesses",
          "They prevent international products from reaching local markets",
          "Their greater advertising resources can make competition difficult for local businesses"
        ],
        answer: 2
      },
      {
        question: "Why is cultural preservation important for smaller language communities?",
        options: [
          "It helps protect their history, stories, and cultural knowledge",
          "It prevents people from learning international languages",
          "It guarantees that traditional languages will never change"
        ],
        answer: 0
      },
      {
        question: "What can cross-cultural interactions help people understand?",
        options: [
          "All societies have exactly the same traditions",
          "Some common assumptions about foreign cultures may be inaccurate",
          "One culture should be considered superior to others"
        ],
        answer: 1
      },
      {
        question: "What risk does the passage identify when traditions become commercial attractions?",
        options: [
          "Tourism always reduces employment",
          "Traditional food becomes impossible to produce",
          "The original meaning of traditions may become less important"
        ],
        answer: 2
      },
      {
        question: "What does the writer suggest about a strong cultural identity?",
        options: [
          "It can develop while maintaining a meaningful connection to its roots",
          "It must remain exactly the same across generations",
          "It requires rejecting modern technology and international cooperation"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Globalization connects countries through trade, technology, travel, education, and {{cultural exchange}}.",
        "The spread of similar lifestyles across societies can lead to {{cultural homogenization}}.",
        "Supporting local languages is one way of protecting cultural {{heritage}}.",
        "The goal should be cultural {{adaptation}} rather than the complete replacement of local identity."
      ]
    }
  },

  {
    id: "b2-20",
    level: "B2",
    title: "The Future of Entrepreneurship",
    text: [
      "Throughout history, entrepreneurs have played an important role in changing the way people live and work. They identify problems, develop new products, and introduce services that make everyday life easier. Some build small businesses to support their families, while others create technology companies that eventually reach millions of users. However, entrepreneurship is not simply about making money or becoming famous. It involves recognising opportunities, accepting uncertainty, and taking responsibility for turning an idea into something useful. In today's rapidly changing world, the ability to create and develop businesses is becoming increasingly valuable. [[Entrepreneurship]] refers to the process of identifying opportunities and organising resources to create value through a business or project. Its future will be influenced by technology, changing customer expectations, global competition, and the willingness of individuals to solve real problems.",

      "One major development shaping the future of entrepreneurship is technology. In the past, starting a business often required expensive equipment, physical offices, and access to large distribution networks. Today, digital tools allow individuals to create websites, advertise products, communicate with customers, and sell services without owning a traditional shop. Online platforms have reduced some of the barriers that previously prevented people from entering the market. A student with a useful idea can build a simple product, receive feedback, and improve it without investing enormous amounts of money. This has encouraged the growth of [[digital entrepreneurship]]. However, technology alone does not guarantee success. A business still needs a clear purpose, reliable service, and an understanding of what customers actually need. The most successful founders use technology as a tool rather than treating it as a replacement for careful planning and meaningful human interaction.",

      "Another important feature of modern entrepreneurship is innovation. Many people assume that successful businesses must introduce completely new inventions, but innovation can also involve improving something that already exists. A company might make an existing service faster, more affordable, or easier to access. An educational platform, for example, could help students in remote communities learn subjects that were previously unavailable to them. This kind of [[problem-solving]] can create both commercial value and positive social impact. However, identifying a real problem requires listening to people rather than simply trusting personal assumptions. Entrepreneurs often need to conduct research, interview potential customers, and test early versions of their products. This process is known as [[market research]]. It helps founders understand whether people genuinely need their idea and whether they would be willing to use or pay for the proposed solution.",

      "Despite the opportunities, building a business involves considerable risk. A product may fail to attract customers, expenses may become higher than expected, or competitors may offer better alternatives. Some entrepreneurs also experience difficulties finding reliable employees or managing their finances. This is why [[financial planning]] is essential. Business owners need to understand their costs, estimate future income, and make realistic decisions about how to use available resources. Many new companies begin with limited funding, so founders must decide which activities are most important. Some choose to start small, test their ideas, and expand only when there is sufficient demand. This approach can reduce unnecessary expenses and help businesses respond to customer feedback. Although taking risks is part of entrepreneurship, successful founders do not take every risk blindly. They try to understand possible consequences and prepare for different outcomes.",

      "The future of entrepreneurship will also depend on social and environmental responsibility. Modern consumers increasingly pay attention to how companies treat employees, use natural resources, and affect local communities. A business that earns money while creating serious environmental damage or treating workers unfairly may eventually lose public trust. In response, some entrepreneurs are developing [[sustainable business models]] that aim to balance financial performance with social and environmental goals. Others are creating social enterprises that use business methods to address problems such as limited access to education, unemployment, or poverty. These organisations still need to manage their finances carefully, but their success is also measured by the positive changes they create. This demonstrates that business growth and social responsibility do not always have to compete with each other. In many cases, solving an important social problem can become the foundation of a successful business.",

      "Ultimately, the future will belong not only to people with large amounts of money but also to those who can learn, adapt, and recognise valuable opportunities. New technologies will continue to change industries, and some existing professions and business models will disappear. Entrepreneurs will therefore need [[adaptability]], creativity, communication skills, and the ability to make decisions with incomplete information. They must also understand that failure is not always the opposite of success. A failed product or unsuccessful strategy can provide valuable lessons if people examine what went wrong and make improvements. Building something meaningful usually takes time, patience, and consistent effort. Perhaps the most important quality of an entrepreneur is the willingness to begin before everything is perfect, while remaining open to learning along the way. The businesses that shape the future may be those that combine useful ideas, responsible decisions, and a genuine desire to improve people's lives."
    ],
    translation: [
      "Tarix davomida tadbirkorlar insonlarning yashash va ishlash tarzini o'zgartirishda muhim rol o'ynagan. Ular muammolarni aniqlaydi, yangi mahsulotlar ishlab chiqadi va kundalik hayotni osonlashtiradigan xizmatlarni taklif qiladi. Ayrimlar oilasini ta'minlash uchun kichik biznes quradi, boshqalar esa oxir-oqibat millionlab foydalanuvchilarga yetib boradigan texnologik kompaniyalar yaratadi. Biroq tadbirkorlik shunchaki pul topish yoki mashhur bo'lish emas. U imkoniyatlarni anglash, noaniqlikni qabul qilish va g'oyani foydali narsaga aylantirish mas'uliyatini o'z zimmasiga olishni anglatadi. Bugungi tez o'zgarayotgan dunyoda biznes yaratish va rivojlantirish qobiliyati tobora qadrli bo'lib bormoqda. Tadbirkorlik — imkoniyatlarni aniqlash va biznes yoki loyiha orqali qiymat yaratish uchun resurslarni tashkil etish jarayonidir. Uning kelajagiga texnologiya, mijozlarning o'zgarayotgan kutishlari, global raqobat va insonlarning haqiqiy muammolarni hal qilishga tayyorligi ta'sir qiladi.",

      "Tadbirkorlik kelajagini shakllantirayotgan asosiy o'zgarishlardan biri texnologiyadir. Ilgari biznes boshlash ko'pincha qimmat uskunalar, jismoniy ofislar va katta tarqatish tarmoqlariga kirish imkonini talab qilgan. Bugungi kunda esa raqamli vositalar insonlarga an'anaviy do'konga ega bo'lmasdan veb-sayt yaratish, mahsulotlarni reklama qilish, mijozlar bilan muloqot qilish va xizmatlarni sotish imkonini beradi. Onlayn platformalar ilgari insonlarning bozorga kirishiga to'sqinlik qilgan ayrim cheklovlarni kamaytirdi. Foydali g'oyaga ega talaba katta mablag' sarflamasdan oddiy mahsulot yaratishi, fikr-mulohazalar olishi va uni takomillashtirishi mumkin. Bu raqamli tadbirkorlikning rivojlanishiga yordam berdi. Biroq texnologiyaning o'zi muvaffaqiyatni kafolatlamaydi. Biznesga baribir aniq maqsad, ishonchli xizmat va mijozlarga aslida nima kerakligini tushunish zarur. Eng muvaffaqiyatli asoschilar texnologiyani vosita sifatida ishlatadi, uni puxta rejalashtirish va mazmunli insoniy muloqot o'rniga qo'ymaydi.",

      "Zamonaviy tadbirkorlikning yana bir muhim xususiyati innovatsiyadir. Ko'pchilik muvaffaqiyatli biznes mutlaqo yangi ixtirolarni taqdim etishi kerak deb o'ylaydi, ammo innovatsiya mavjud narsani yaxshilashni ham anglatishi mumkin. Kompaniya mavjud xizmatni tezroq, hamyonboproq yoki foydalanish uchun qulayroq qilishi mumkin. Masalan, ta'lim platformasi chekka hududlardagi o'quvchilarga ilgari ular uchun mavjud bo'lmagan fanlarni o'rganishga yordam berishi mumkin. Muammoni bunday hal qilish ham tijoriy qiymat, ham ijobiy ijtimoiy ta'sir yaratishi mumkin. Biroq haqiqiy muammoni aniqlash shaxsiy taxminlarga ishonishdan ko'ra insonlarni tinglashni talab qiladi. Tadbirkorlar ko'pincha tadqiqot o'tkazishi, ehtimoliy mijozlar bilan suhbatlashishi va mahsulotlarining dastlabki versiyalarini sinab ko'rishi kerak. Bu jarayon bozor tadqiqoti deb ataladi. U asoschilarga insonlar o'z g'oyasiga haqiqatan ham muhtojmi va taklif qilingan yechimdan foydalanishga yoki uning uchun pul to'lashga tayyormi, shuni tushunishga yordam beradi.",

      "Imkoniyatlarga qaramay, biznes qurish sezilarli tavakkalchilikni o'z ichiga oladi. Mahsulot mijozlarni jalb qila olmasligi, xarajatlar kutilganidan oshib ketishi yoki raqobatchilar yaxshiroq muqobil variantlarni taklif qilishi mumkin. Ayrim tadbirkorlar ishonchli xodimlarni topish yoki moliyasini boshqarishda ham qiyinchiliklarga duch keladi. Shu sababli moliyaviy rejalashtirish juda muhim. Biznes egalari xarajatlarini tushunishi, kelajakdagi daromadni taxmin qilishi va mavjud resurslardan qanday foydalanish haqida real qarorlar qabul qilishi kerak. Ko'plab yangi kompaniyalar cheklangan mablag' bilan boshlaydi, shuning uchun asoschilar qaysi faoliyatlar eng muhim ekanini hal qilishi kerak. Ayrimlar kichik boshlash, g'oyalarini sinab ko'rish va faqat yetarli talab mavjud bo'lganda kengayishni tanlaydi. Bunday yondashuv keraksiz xarajatlarni kamaytirishi va biznesga mijozlar fikriga moslashishga yordam berishi mumkin. Tavakkal qilish tadbirkorlikning bir qismi bo'lsa-da, muvaffaqiyatli asoschilar har qanday xavfga ko'r-ko'rona bormaydi. Ular ehtimoliy oqibatlarni tushunishga va turli natijalarga tayyorlanishga harakat qiladi.",

      "Tadbirkorlik kelajagi ijtimoiy va ekologik mas'uliyatga ham bog'liq bo'ladi. Zamonaviy iste'molchilar kompaniyalarning xodimlarga qanday munosabatda bo'lishi, tabiiy resurslardan foydalanishi va mahalliy jamoalarga ta'siriga tobora ko'proq e'tibor qaratmoqda. Xodimlarga adolatsiz munosabatda bo'lish yoki atrof-muhitga jiddiy zarar yetkazish orqali daromad topadigan biznes oxir-oqibat jamoatchilik ishonchini yo'qotishi mumkin. Bunga javoban ayrim tadbirkorlar moliyaviy natijalarni ijtimoiy va ekologik maqsadlar bilan muvozanatlashtirishga intiladigan barqaror biznes modellarini ishlab chiqmoqda. Boshqalar esa ta'limdan foydalanish imkoniyatining cheklanganligi, ishsizlik yoki qashshoqlik kabi muammolarni hal qilish uchun biznes usullaridan foydalanadigan ijtimoiy korxonalar yaratmoqda. Bunday tashkilotlar ham moliyasini ehtiyotkorlik bilan boshqarishi kerak, biroq ularning muvaffaqiyati yaratgan ijobiy o'zgarishlari bilan ham o'lchanadi. Bu biznesning o'sishi va ijtimoiy mas'uliyat har doim bir-biriga zid bo'lishi shart emasligini ko'rsatadi. Ko'p hollarda muhim ijtimoiy muammoni hal qilish muvaffaqiyatli biznesning asosiga aylanishi mumkin.",

      "Oxir-oqibat, kelajak nafaqat katta miqdordagi pulga ega insonlarga, balki o'rganish, moslashish va qimmatli imkoniyatlarni anglash qobiliyatiga ega insonlarga ham tegishli bo'ladi. Yangi texnologiyalar sohalarni o'zgartirishda davom etadi, ayrim mavjud kasblar va biznes modellari esa yo'qoladi. Shu sababli tadbirkorlarga moslashuvchanlik, ijodkorlik, muloqot ko'nikmalari va to'liq bo'lmagan ma'lumotlar asosida qaror qabul qilish qobiliyati kerak bo'ladi. Ular muvaffaqiyatsizlik har doim muvaffaqiyatning aksi emasligini ham tushunishi kerak. Agar insonlar nima noto'g'ri bo'lganini o'rganib, yaxshilanishlar kiritsa, muvaffaqiyatsiz mahsulot yoki strategiya qimmatli saboq berishi mumkin. Mazmunli biror narsa yaratish odatda vaqt, sabr va izchil harakatni talab qiladi. Ehtimol, tadbirkorning eng muhim fazilati — hamma narsa mukammal bo'lishini kutmasdan boshlash va shu bilan birga yo'l davomida o'rganishga ochiq qolishdir. Kelajakni shakllantiradigan bizneslar foydali g'oyalar, mas'uliyatli qarorlar va insonlar hayotini yaxshilashga bo'lgan samimiy istakni birlashtiradigan bizneslar bo'lishi mumkin."
    ],
    vocab: [
      ["entrepreneurship", "tadbirkorlik"],
      ["digital entrepreneurship", "raqamli tadbirkorlik"],
      ["problem-solving", "muammoni hal qilish"],
      ["market research", "bozor tadqiqoti"],
      ["financial planning", "moliyaviy rejalashtirish"],
      ["sustainable business models", "barqaror biznes modellari"],
      ["adaptability", "moslashuvchanlik"],
      ["uncertainty", "noaniqlik"],
      ["distribution networks", "tarqatish tarmoqlari"],
      ["customer expectations", "mijozlarning kutishlari"],
      ["commercial value", "tijoriy qiymat"],
      ["potential customers", "ehtimoliy mijozlar"],
      ["limited funding", "cheklangan moliyalashtirish"],
      ["social enterprises", "ijtimoiy korxonalar"],
      ["public trust", "jamoatchilik ishonchi"]
    ],
    mcq: [
      {
        question: "What is the main idea of the passage?",
        options: [
          "Entrepreneurship is mainly about becoming wealthy as quickly as possible",
          "Technology has made business success automatic",
          "Future entrepreneurship will require innovation, adaptability, responsibility, and an understanding of real problems"
        ],
        answer: 2
      },
      {
        question: "How have digital tools changed starting a business?",
        options: [
          "They have reduced some barriers by making it easier to reach customers and sell services",
          "They have removed the need to understand customers",
          "They have made physical businesses impossible"
        ],
        answer: 0
      },
      {
        question: "Why is market research important?",
        options: [
          "It guarantees that every new product will succeed",
          "It helps entrepreneurs understand whether customers genuinely need a proposed solution",
          "It allows companies to avoid communicating with customers"
        ],
        answer: 1
      },
      {
        question: "What does the passage suggest about taking business risks?",
        options: [
          "Entrepreneurs should avoid every possible risk",
          "Successful founders should invest all their resources immediately",
          "Entrepreneurs should understand possible consequences and prepare for different outcomes"
        ],
        answer: 2
      },
      {
        question: "What distinguishes a social enterprise?",
        options: [
          "It uses business methods to address social problems while managing its finances",
          "It focuses exclusively on increasing prices",
          "It does not need to consider financial management"
        ],
        answer: 0
      },
      {
        question: "According to the writer, what can failure provide?",
        options: [
          "Proof that an entrepreneur should never try again",
          "Valuable lessons that can help improve future decisions",
          "A guarantee of immediate success"
        ],
        answer: 1
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Digital tools have reduced some of the barriers to starting a {{business}}.",
        "Entrepreneurs use {{market research}} to understand whether customers need their ideas.",
        "Careful {{financial planning}} helps business owners manage costs and available resources.",
        "Future entrepreneurs will need creativity and {{adaptability}} to respond to changing industries."
      ]
    }
  },

  {
    id: "b2-21",
    level: "B2",
    title: "Can One Person Change an Entire Society?",
    text: [
      "When people think about major changes in society, they often imagine powerful governments, large organisations, or influential political leaders. However, many important developments have started with individuals who noticed a problem and decided to do something about it. A person may challenge an unfair rule, create an educational project, protect a local environment, or encourage others to support a neglected community. Although one individual cannot solve every social problem alone, their actions can influence the behaviour and decisions of many others. This raises an important question: how much power does an ordinary person really have? [[Social change]] refers to significant transformations in the way a society thinks, behaves, and organises itself. Such transformations rarely happen overnight. They usually develop through individual initiatives, collective effort, and a gradual shift in public attitudes.",

      "One reason individuals can influence society is that new ideas often begin outside established institutions. A person who experiences a particular problem may understand its effects more directly than someone who only studies it from a distance. For example, a teacher who notices that students in a rural area lack learning materials might organise a small community project to provide books and digital resources. At first, the project may support only a few children. However, if it demonstrates positive results, other teachers, parents, and organisations may become interested. The original idea can then grow into a much larger initiative. This process demonstrates the importance of [[grassroots movements]], which begin with ordinary members of a community rather than powerful institutions. Their strength often comes from understanding local needs and building trust among the people directly affected by a problem.",

      "History provides many examples of individuals whose actions influenced wider movements. Some people challenged discrimination, others defended freedom of expression, and many worked to improve access to education or healthcare. Their achievements were rarely the result of personal effort alone. They often depended on cooperation with supporters, volunteers, researchers, and community leaders. Nevertheless, an individual's willingness to take the first step can be extremely important. It may encourage others to recognise that a different future is possible. This is sometimes called [[collective action]], when individuals work together towards a shared objective. A single person can introduce an idea, but lasting progress usually requires many people to support it, adapt it, and continue working after the original founder is no longer involved. Social transformation is therefore better understood as a shared process than as the achievement of one extraordinary individual.",

      "Modern technology has created new ways for individuals to influence public discussions. Social media platforms allow people to share information, organise campaigns, and connect with supporters across geographical boundaries. A local environmental problem, for instance, may receive international attention after someone publishes reliable photographs and evidence online. Digital communication can help communities organise fundraising activities, promote educational projects, or ask authorities to address serious concerns. However, visibility does not automatically lead to meaningful progress. Online campaigns may attract attention for a short period and then disappear without producing lasting results. False information can also damage public trust and weaken legitimate causes. Effective [[social activism]] requires more than attracting followers. It involves understanding the problem, communicating responsibly, organising practical activities, and evaluating whether real improvements have taken place.",

      "There are also important limits to what one individual can achieve. Social problems such as poverty, unequal education, and environmental damage are connected to complex economic, political, and cultural systems. A person may identify a problem and offer a useful solution, but they may lack the resources, authority, or support needed to expand it. In some situations, individuals who challenge established practices may face criticism or resistance from people who benefit from the existing system. This is why [[institutional support]] can be essential. Schools, businesses, governments, and community organisations can provide funding, expertise, and opportunities for successful ideas to reach more people. At the same time, institutions should not take control of every initiative in a way that removes the involvement of local communities. Effective change requires cooperation between motivated individuals and organisations capable of providing long-term support.",

      "Ultimately, changing society does not always mean becoming famous or influencing millions of people directly. A person who helps several children receive a better education, improves access to information in a remote community, or creates a useful service may already have made a meaningful difference. The results of such actions are not always immediately visible. Sometimes their greatest influence appears years later, when the people who benefited decide to help others in return. This creates a lasting [[ripple effect]], in which one positive action encourages further actions across a community. The important lesson is that individuals should not underestimate the value of their contribution, but they should also recognise the importance of cooperation and persistence. Large transformations often begin with small decisions made by people who refuse to accept that existing problems are impossible to solve. One person may not change an entire society alone, but they can help start a process that eventually changes it."
    ],
    translation: [
      "Insonlar jamiyatdagi katta o'zgarishlar haqida o'ylaganda, ko'pincha qudratli hukumatlar, yirik tashkilotlar yoki nufuzli siyosiy rahbarlarni tasavvur qiladi. Biroq ko'plab muhim rivojlanishlar muammoni ko'rib, unga qarshi biror narsa qilishga qaror qilgan insonlardan boshlangan. Bir kishi adolatsiz qoidaga qarshi chiqishi, ta'lim loyihasini yaratishi, mahalliy tabiatni himoya qilishi yoki boshqalarni e'tibordan chetda qolgan jamoani qo'llab-quvvatlashga undashi mumkin. Garchi bir inson barcha ijtimoiy muammolarni yolg'iz hal qila olmasa-da, uning harakatlari ko'plab boshqa insonlarning xulqi va qarorlariga ta'sir qilishi mumkin. Bu muhim savolni tug'diradi: oddiy inson aslida qanchalik kuchga ega? Ijtimoiy o'zgarish jamiyatning fikrlashi, xatti-harakati va o'zini tashkil etish usullaridagi muhim o'zgarishlarni anglatadi. Bunday o'zgarishlar kamdan-kam hollarda bir kechada yuz beradi. Ular odatda shaxsiy tashabbuslar, jamoaviy harakatlar va jamoatchilik qarashlarining bosqichma-bosqich o'zgarishi orqali rivojlanadi.",

      "Insonlarning jamiyatga ta'sir ko'rsata olishining sabablaridan biri — yangi g'oyalar ko'pincha mavjud institutlardan tashqarida paydo bo'lishidir. Muayyan muammoni boshidan kechirgan inson uning oqibatlarini bu muammoni faqat uzoqdan o'rgangan kishiga qaraganda yaxshiroq tushunishi mumkin. Masalan, qishloq hududidagi o'quvchilarda o'quv materiallari yetishmasligini sezgan o'qituvchi kitoblar va raqamli resurslar bilan ta'minlash uchun kichik jamoaviy loyiha tashkil qilishi mumkin. Dastlab loyiha faqat bir nechta bolaga yordam berishi mumkin. Biroq ijobiy natijalarni ko'rsatsa, boshqa o'qituvchilar, ota-onalar va tashkilotlar ham unga qiziqishi mumkin. Shunda dastlabki g'oya ancha yirik tashabbusga aylanishi mumkin. Bu kuchli institutlardan emas, balki jamiyatning oddiy a'zolaridan boshlanadigan tub tashabbuslarning ahamiyatini ko'rsatadi. Ularning kuchi ko'pincha mahalliy ehtiyojlarni tushunish va muammodan bevosita ta'sirlangan insonlar orasida ishonch qurishdan kelib chiqadi.",

      "Tarix harakatlari kengroq ijtimoiy oqimlarga ta'sir ko'rsatgan ko'plab insonlarga misol bo'la oladi. Ayrimlar kamsitishga qarshi chiqqan, boshqalar so'z erkinligini himoya qilgan, ko'plari esa ta'lim yoki tibbiy xizmatdan foydalanish imkoniyatlarini yaxshilash uchun ishlagan. Ularning yutuqlari kamdan-kam hollarda faqat shaxsiy mehnat natijasi bo'lgan. Ular ko'pincha tarafdorlar, ko'ngillilar, tadqiqotchilar va jamoa yetakchilari bilan hamkorlikka bog'liq bo'lgan. Shunga qaramay, birinchi qadamni tashlashga tayyor bo'lgan insonning qarori nihoyatda muhim bo'lishi mumkin. Bu boshqalarga boshqacha kelajak mumkinligini anglashga yordam beradi. Bu ba'zan jamoaviy harakat deb ataladi, ya'ni insonlar umumiy maqsad sari birgalikda ishlaydi. Bitta inson g'oyani ilgari surishi mumkin, ammo uzoq davom etadigan taraqqiyot odatda ko'plab insonlarning uni qo'llab-quvvatlashi, moslashtirishi va dastlabki asoschi faoliyatini to'xtatganidan keyin ham davom ettirishini talab qiladi. Shu sababli ijtimoiy o'zgarishni bir favqulodda insonning yutug'i emas, balki umumiy jarayon sifatida tushunish to'g'riroqdir.",

      "Zamonaviy texnologiyalar insonlarga jamoatchilik muhokamalariga ta'sir ko'rsatishning yangi usullarini yaratdi. Ijtimoiy tarmoqlar insonlarga ma'lumot ulashish, kampaniyalar tashkil qilish va geografik chegaralardan tashqaridagi tarafdorlar bilan bog'lanish imkonini beradi. Masalan, kimdir ishonchli suratlar va dalillarni internetga joylaganidan keyin mahalliy ekologik muammo xalqaro e'tiborga tushishi mumkin. Raqamli muloqot jamoalarga mablag' yig'ish tadbirlarini tashkil etish, ta'lim loyihalarini targ'ib qilish yoki jiddiy muammolarga e'tibor qaratishni rasmiylardan so'rashda yordam beradi. Biroq ko'rinishning o'zi mazmunli taraqqiyotga olib kelmaydi. Onlayn kampaniyalar qisqa vaqt davomida e'tibor qozonib, keyinchalik uzoq muddatli natijalar yaratmasdan yo'qolib ketishi mumkin. Yolg'on ma'lumot ham jamoatchilik ishonchiga zarar yetkazishi va asosli tashabbuslarni zaiflashtirishi mumkin. Samarali ijtimoiy faollik shunchaki obunachilarni jalb qilishdan ko'proq narsani talab qiladi. U muammoni tushunish, mas'uliyat bilan muloqot qilish, amaliy faoliyatni tashkil etish va haqiqiy yaxshilanishlar yuz berganini baholashni o'z ichiga oladi.",

      "Bitta inson erisha oladigan natijalarning ham muhim chegaralari mavjud. Qashshoqlik, ta'limdagi tengsizlik va atrof-muhitga zarar yetkazish kabi ijtimoiy muammolar murakkab iqtisodiy, siyosiy va madaniy tizimlar bilan bog'liq. Inson muammoni aniqlashi va foydali yechim taklif qilishi mumkin, ammo uni kengaytirish uchun zarur resurslar, vakolat yoki qo'llab-quvvatlashga ega bo'lmasligi mumkin. Ayrim vaziyatlarda mavjud tartibdan foyda ko'radigan insonlar amaldagi usullarga qarshi chiqqanlarni tanqid qilishi yoki ularga qarshilik ko'rsatishi mumkin. Shu sababli institutsional yordam juda muhim bo'lishi mumkin. Maktablar, bizneslar, hukumatlar va jamoat tashkilotlari muvaffaqiyatli g'oyalarning ko'proq insonlarga yetib borishi uchun mablag', tajriba va imkoniyatlar taqdim eta oladi. Shu bilan birga, institutlar barcha tashabbuslarni mahalliy jamoalarning ishtirokini yo'qotadigan tarzda nazorat qilmasligi kerak. Samarali o'zgarish faol insonlar va uzoq muddatli yordam bera oladigan tashkilotlar o'rtasidagi hamkorlikni talab qiladi.",

      "Oxir-oqibat, jamiyatni o'zgartirish har doim ham mashhur bo'lish yoki millionlab insonlarga bevosita ta'sir ko'rsatishni anglatmaydi. Bir nechta bolaning yaxshiroq ta'lim olishiga yordam bergan, chekka hududdagi ma'lumotlardan foydalanish imkoniyatini yaxshilagan yoki foydali xizmat yaratgan inson allaqachon mazmunli o'zgarishga erishgan bo'lishi mumkin. Bunday harakatlarning natijalari darhol ko'rinmasligi mumkin. Ba'zan ularning eng katta ta'siri yillar o'tib, yordam olgan insonlar o'z navbatida boshqalarga yordam berishga qaror qilganda namoyon bo'ladi. Bu bir ijobiy harakat butun jamoa bo'ylab boshqa harakatlarni rag'batlantiradigan zanjirli ta'sirni yuzaga keltiradi. Muhim saboq shuki, insonlar o'z hissasining qiymatini past baholamasligi, lekin hamkorlik va qat'iyatning ahamiyatini ham tan olishi kerak. Katta o'zgarishlar ko'pincha mavjud muammolarni hal qilib bo'lmaydi deb qabul qilishni istamaydigan insonlarning kichik qarorlaridan boshlanadi. Bir inson butun jamiyatni yolg'iz o'zgartira olmasligi mumkin, ammo oxir-oqibat jamiyatni o'zgartiradigan jarayonni boshlab berishi mumkin."
    ],
    vocab: [
      ["social change", "ijtimoiy o'zgarish"],
      ["grassroots movements", "tub tashabbuslar va xalq harakatlari"],
      ["collective action", "jamoaviy harakat"],
      ["social activism", "ijtimoiy faollik"],
      ["institutional support", "institutsional yordam"],
      ["public attitudes", "jamoatchilik qarashlari"],
      ["community initiatives", "jamoaviy tashabbuslar"],
      ["influential", "ta'sir kuchiga ega"],
      ["neglected", "e'tibordan chetda qolgan"],
      ["geographical boundaries", "geografik chegaralar"],
      ["public trust", "jamoatchilik ishonchi"],
      ["long-term progress", "uzoq muddatli taraqqiyot"],
      ["social transformation", "ijtimoiy o'zgarish va yangilanish"],
      ["persistence", "qat'iyat va davomiy harakat"],
      ["ripple effect", "zanjirli ta'sir"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Only political leaders can create meaningful social change",
          "Individuals can initiate change, but lasting progress usually requires cooperation",
          "Social media is the only effective way to improve society"
        ],
        answer: 1
      },
      {
        question: "Why can individuals sometimes identify problems effectively?",
        options: [
          "They always have more resources than large organisations",
          "They are not affected by social or economic systems",
          "Their personal experiences may help them understand local needs directly"
        ],
        answer: 2
      },
      {
        question: "What is collective action?",
        options: [
          "People working together towards a shared objective",
          "One individual making every decision for a community",
          "Governments preventing independent initiatives"
        ],
        answer: 0
      },
      {
        question: "What limitation of online campaigns does the passage mention?",
        options: [
          "They cannot reach people in other countries",
          "They may attract temporary attention without producing lasting results",
          "They always reduce public trust"
        ],
        answer: 1
      },
      {
        question: "Why can institutional support be important?",
        options: [
          "It guarantees that every individual idea will succeed",
          "It removes the need for local community involvement",
          "It can provide resources and expertise to expand successful initiatives"
        ],
        answer: 2
      },
      {
        question: "What does the ripple effect describe?",
        options: [
          "One positive action encouraging further positive actions",
          "A problem becoming impossible to solve",
          "An individual receiving immediate public recognition"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Social change involves significant transformations in how a society thinks and {{behaves}}.",
        "Grassroots movements begin with ordinary members of a {{community}}.",
        "Lasting progress often requires {{collective action}} rather than individual effort alone.",
        "One positive action can create a {{ripple effect}} across society."
      ]
    }
  },

  {
    id: "b2-22",
    level: "B2",
    title: "The Search for Life Beyond Earth",
    text: [
      "For thousands of years, humans have looked at the night sky and wondered whether life exists beyond our planet. Today, this question is no longer limited to philosophy or imagination. Scientists use powerful telescopes, space missions, and advanced instruments to investigate distant worlds. The universe contains an enormous number of stars and planets, making it difficult to believe that Earth is necessarily the only place where life could exist. However, finding evidence of life elsewhere is an extremely challenging task. Researchers must distinguish between ordinary chemical processes and possible signs of living organisms. The scientific search for [[extraterrestrial life]] is therefore based on careful observation, testing, and evidence rather than assumptions. Although no confirmed discovery of life beyond Earth has been made, each new observation helps scientists understand where and how life might develop.",

      "One important discovery in modern astronomy has been the identification of planets orbiting stars beyond our Solar System. These planets are known as [[exoplanets]]. Some are extremely hot, while others may have temperatures that could allow liquid water to exist under suitable conditions. Scientists pay particular attention to planets located in what is called the [[habitable zone]], the region around a star where temperatures may permit liquid water on a planet's surface. Water is considered essential for life as we understand it, although researchers cannot completely rule out the possibility of unfamiliar forms of biology. Discovering a planet in this zone does not prove that it contains living organisms. Its atmosphere, surface conditions, and chemical composition must also be examined. Nevertheless, the growing number of known exoplanets has significantly expanded the possibilities scientists can investigate.",

      "Another promising location in the search for life is within our own Solar System. Mars has attracted scientific attention because evidence suggests that liquid water existed on its surface in the distant past. Modern robotic missions study its rocks, soil, and atmosphere to understand whether conditions were once suitable for microorganisms. Scientists are also interested in icy moons such as Europa, which orbits Jupiter, and Enceladus, which orbits Saturn. Observations suggest that these moons may contain large oceans beneath their frozen surfaces. If such environments provide energy and the necessary chemical ingredients, they could potentially support simple forms of life. Future missions may examine materials from these environments for [[biosignatures]], which are possible signs of biological activity. However, interpreting such evidence requires great care because some non-living processes can produce similar chemical patterns.",

      "Scientists also study distant planets by examining the light that passes through their atmospheres. Different gases absorb and interact with light in particular ways, leaving patterns that researchers can analyse. This method, called [[spectroscopy]], can help identify substances such as water vapour, carbon dioxide, and methane. The presence of certain gases may be interesting because biological activity can produce them. However, their existence alone is not enough to confirm life. Geological processes and other natural reactions can also create similar substances. Researchers therefore look for combinations of chemical signals and examine whether the surrounding conditions could support living organisms. Advanced space telescopes are making these investigations increasingly possible. Even so, the enormous distances involved mean that scientists may have to study extremely faint signals from planets many light-years away.",

      "The search for extraterrestrial life is not only a scientific challenge; it also raises important ethical questions. If researchers discover evidence of microorganisms on another world, they must consider how human activities could affect that environment. Spacecraft travelling to other planets can accidentally carry microorganisms from Earth. This could contaminate an environment and make it difficult to determine whether discovered organisms are genuinely native to that world. Scientists therefore follow [[planetary protection]] guidelines designed to prevent biological contamination. Another question concerns how humanity should respond to the discovery of intelligent life. Such a finding could change our understanding of our place in the universe, but researchers would need to verify the evidence carefully before making public claims. Scientific communication must remain responsible, especially when discoveries could influence millions of people.",

      "Ultimately, the search for life beyond Earth is about more than finding another living organism. It encourages humanity to develop new technologies, understand planetary environments, and examine the conditions that make life possible. Even if scientists discover no life elsewhere, their research can teach us a great deal about Earth's uniqueness and the importance of protecting its ecosystems. If life is eventually found, it may be very different from the organisms we know. It could exist as simple microorganisms rather than intelligent beings capable of communication. The possibility of such a discovery reminds us that our current knowledge is still limited. Scientific progress depends on asking difficult questions and accepting that some answers may take decades to find. For now, the universe remains full of mysteries, and the search continues with curiosity, patience, and an open mind."
    ],
    translation: [
      "Minglab yillar davomida insonlar tungi osmonga qarab, sayyoramizdan tashqarida hayot mavjudmi, deb o'ylab kelgan. Bugungi kunda bu savol endi faqat falsafa yoki tasavvur bilan cheklanmaydi. Olimlar uzoq olamlarni o'rganish uchun kuchli teleskoplar, kosmik missiyalar va ilg'or asboblardan foydalanadi. Koinotda nihoyatda ko'p yulduz va sayyoralar mavjud, shuning uchun Yer hayot mavjud bo'lishi mumkin bo'lgan yagona joy ekaniga ishonish qiyin. Biroq boshqa joyda hayot dalillarini topish juda murakkab vazifadir. Tadqiqotchilar oddiy kimyoviy jarayonlarni tirik organizmlarning ehtimoliy belgilaridan farqlashi kerak. Shu sababli Yerdan tashqaridagi hayotni ilmiy izlash taxminlarga emas, balki puxta kuzatuv, sinov va dalillarga asoslanadi. Yer tashqarisida hayot mavjudligi hali tasdiqlanmagan bo'lsa-da, har bir yangi kuzatuv olimlarga hayot qayerda va qanday rivojlanishi mumkinligini tushunishga yordam beradi.",

      "Zamonaviy astronomiyadagi muhim kashfiyotlardan biri Quyosh tizimimizdan tashqaridagi yulduzlar atrofida aylanadigan sayyoralarning aniqlanishidir. Bunday sayyoralar ekzoplanetalar deb ataladi. Ayrimlari nihoyatda issiq, boshqalarida esa mos sharoitlarda suyuq suv mavjud bo'lishiga imkon beradigan harorat bo'lishi mumkin. Olimlar yashash mumkin bo'lgan hudud deb ataladigan mintaqada joylashgan sayyoralarga alohida e'tibor beradi. Bu yulduz atrofidagi harorat sayyora yuzasida suyuq suv mavjud bo'lishiga imkon berishi mumkin bo'lgan hududdir. Biz tushunadigan hayot uchun suv muhim hisoblanadi, garchi tadqiqotchilar biologiyaning notanish shakllari mavjud bo'lishi ehtimolini butunlay inkor eta olmasa ham. Sayyoraning ushbu hududda joylashgani uning tirik organizmlarga ega ekanini isbotlamaydi. Uning atmosferasi, yuzasidagi sharoitlar va kimyoviy tarkibi ham o'rganilishi kerak. Shunga qaramay, ma'lum ekzoplanetalar sonining ortishi olimlar o'rganishi mumkin bo'lgan imkoniyatlarni sezilarli darajada kengaytirdi.",

      "Hayot izlashdagi yana bir umidli joy — o'z Quyosh tizimimizdir. Mars uzoq o'tmishda uning yuzasida suyuq suv bo'lganini ko'rsatuvchi dalillar sababli ilmiy e'tiborni tortgan. Zamonaviy robotlashtirilgan missiyalar mikroorganizmlar uchun sharoitlar ilgari mos bo'lgan-bo'lmaganini tushunish maqsadida uning toshlari, tuprog'i va atmosferasini o'rganadi. Olimlar Yupiter atrofida aylanuvchi Europa va Saturn atrofida aylanuvchi Enceladus kabi muzli yo'ldoshlarga ham qiziqadi. Kuzatuvlar bu yo'ldoshlarning muzlagan yuzalari ostida katta okeanlar bo'lishi mumkinligini ko'rsatadi. Agar bunday muhitlarda energiya va zarur kimyoviy moddalar mavjud bo'lsa, ular oddiy hayot shakllarini qo'llab-quvvatlashi mumkin. Kelajakdagi missiyalar bunday muhitlardan olingan materiallarda biologik faollikning ehtimoliy belgilari bo'lgan biosignaturalarni izlashlari mumkin. Biroq bunday dalillarni talqin qilishda juda ehtiyot bo'lish kerak, chunki ayrim jonsiz jarayonlar ham o'xshash kimyoviy ko'rinishlarni hosil qilishi mumkin.",

      "Olimlar yorug'likning sayyoralar atmosferasidan o'tishini o'rganish orqali uzoq sayyoralarni ham tadqiq qiladi. Turli gazlar yorug'likni o'ziga xos usullarda yutadi va u bilan o'zaro ta'sirga kirishadi, natijada tadqiqotchilar tahlil qilishi mumkin bo'lgan naqshlar paydo bo'ladi. Spektroskopiya deb ataladigan bu usul suv bug'i, karbonat angidrid va metan kabi moddalarni aniqlashga yordam beradi. Ayrim gazlarning mavjudligi qiziqarli bo'lishi mumkin, chunki biologik faollik ularni hosil qilishi mumkin. Biroq ularning mavjudligi hayotni tasdiqlash uchun yetarli emas. Geologik jarayonlar va boshqa tabiiy reaksiyalar ham shunga o'xshash moddalarni hosil qilishi mumkin. Shu sababli tadqiqotchilar kimyoviy signallarning kombinatsiyalarini izlaydi va atrofdagi sharoitlar tirik organizmlarni qo'llab-quvvatlay oladimi, shuni tekshiradi. Ilg'or kosmik teleskoplar bunday tadqiqotlarni tobora amalga oshirish mumkin qilmoqda. Shunga qaramay, ulkan masofalar sababli olimlar ko'plab yorug'lik yillari uzoqlikdagi sayyoralardan kelayotgan nihoyatda zaif signallarni o'rganishiga to'g'ri kelishi mumkin.",

      "Yerdan tashqaridagi hayotni izlash nafaqat ilmiy qiyinchilik, balki muhim axloqiy savollarni ham yuzaga keltiradi. Agar tadqiqotchilar boshqa olamda mikroorganizmlar mavjudligiga dalil topsa, inson faoliyati o'sha muhitga qanday ta'sir qilishi mumkinligini hisobga olishi kerak. Boshqa sayyoralarga uchadigan kosmik apparatlar tasodifan Yerdan mikroorganizmlarni olib ketishi mumkin. Bu muhitni ifloslantirib, aniqlangan organizmlar haqiqatan ham o'sha olamga tegishli yoki yo'qligini aniqlashni qiyinlashtirishi mumkin. Shu sababli olimlar biologik ifloslanishning oldini olishga qaratilgan sayyoralarni himoya qilish qoidalariga amal qiladi. Yana bir savol — insoniyat aqlli hayot mavjudligini aniqlasa, qanday munosabatda bo'lishi kerak. Bunday kashfiyot koinotdagi o'rnimiz haqidagi tushunchamizni o'zgartirishi mumkin, ammo olimlar ommaviy bayonot berishdan oldin dalillarni sinchiklab tekshirishi kerak. Ayniqsa, kashfiyotlar millionlab insonlarga ta'sir qilishi mumkin bo'lganida ilmiy muloqot mas'uliyatli bo'lishi lozim.",

      "Oxir-oqibat, Yerdan tashqaridagi hayotni izlash boshqa tirik organizmni topishdan ko'ra ko'proq narsani anglatadi. Bu insoniyatni yangi texnologiyalarni rivojlantirishga, sayyora muhitlarini tushunishga va hayot mavjud bo'lishi uchun qanday sharoitlar zarurligini o'rganishga undaydi. Olimlar boshqa joyda hayot topa olmasa ham, ularning tadqiqotlari Yerning o'ziga xosligi va uning ekotizimlarini himoya qilish muhimligi haqida ko'p narsalarni o'rgatishi mumkin. Agar hayot topilsa, u biz biladigan organizmlardan juda farq qilishi mumkin. U muloqot qila oladigan aqlli mavjudotlar emas, balki oddiy mikroorganizmlar shaklida bo'lishi mumkin. Bunday kashfiyot ehtimoli hozirgi bilimlarimiz hali cheklanganligini eslatadi. Ilmiy taraqqiyot murakkab savollar berish va ayrim javoblarni topish uchun o'nlab yillar kerak bo'lishi mumkinligini qabul qilishga bog'liq. Hozircha koinot sirlar bilan to'la va izlanish qiziquvchanlik, sabr hamda ochiq fikr bilan davom etmoqda."
    ],
    vocab: [
      ["extraterrestrial life", "Yerdan tashqaridagi hayot"],
      ["exoplanets", "ekzoplanetalar"],
      ["habitable zone", "yashash mumkin bo'lgan hudud"],
      ["liquid water", "suyuq suv"],
      ["biosignatures", "biologik faollik belgilari"],
      ["microorganisms", "mikroorganizmlar"],
      ["spectroscopy", "spektroskopiya"],
      ["chemical composition", "kimyoviy tarkib"],
      ["planetary protection", "sayyoralarni biologik ifloslanishdan himoya qilish"],
      ["biological contamination", "biologik ifloslanish"],
      ["space missions", "kosmik missiyalar"],
      ["atmosphere", "atmosfera"],
      ["scientific evidence", "ilmiy dalil"],
      ["geological processes", "geologik jarayonlar"],
      ["intelligent life", "aqlli hayot"]
    ],
    mcq: [
      {
        question: "What is the main purpose of the search for extraterrestrial life?",
        options: [
          "To prove that intelligent aliens definitely exist",
          "To investigate whether life could exist beyond Earth using scientific evidence",
          "To find planets that can immediately replace Earth"
        ],
        answer: 1
      },
      {
        question: "Why are planets in the habitable zone interesting to scientists?",
        options: [
          "They may have conditions that allow liquid water to exist",
          "They are guaranteed to contain intelligent life",
          "They are always closer to Earth than other planets"
        ],
        answer: 0
      },
      {
        question: "Why are Europa and Enceladus scientifically interesting?",
        options: [
          "They have confirmed cities beneath their surfaces",
          "They receive more sunlight than Earth",
          "They may contain oceans beneath their icy surfaces"
        ],
        answer: 2
      },
      {
        question: "What is a limitation of detecting gases in a distant planet's atmosphere?",
        options: [
          "Scientists cannot study light from distant planets",
          "Non-living natural processes can also produce some of these gases",
          "All atmospheric gases disappear before observation"
        ],
        answer: 1
      },
      {
        question: "Why is planetary protection important?",
        options: [
          "It helps prevent Earth microorganisms from contaminating other worlds",
          "It prevents scientists from studying other planets",
          "It ensures that every space mission finds life"
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about the possibility of discovering life?",
        options: [
          "Only intelligent life would be scientifically important",
          "The discovery is certain to happen within a few years",
          "Life might be simple and very different from organisms on Earth"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Scientists investigate distant planets using telescopes and advanced scientific {{instruments}}.",
        "Planets in the {{habitable zone}} may have conditions suitable for liquid water.",
        "Researchers examine possible {{biosignatures}} to identify signs of biological activity.",
        "Planetary protection aims to prevent biological {{contamination}} during space missions."
      ]
    }
  },

  {
    id: "b2-23",
    level: "B2",
    title: "Could Humans Eventually Live on Mars?",
    text: [
      "For generations, Mars has captured the human imagination. Its reddish appearance, enormous mountains, and ancient valleys have made it one of the most fascinating objects in our Solar System. Today, however, the discussion about Mars is becoming more practical. Scientists, engineers, and private space companies are investigating whether humans could eventually establish a permanent presence there. Some entrepreneurs, including Elon Musk, have publicly discussed the possibility of building a settlement on the planet. Their vision is connected to the idea of making humanity a [[multi-planetary species]], meaning that human civilization would exist on more than one planet. Although this ambition remains far from reality, technological progress has encouraged serious discussion about what such a future might require.",

      "One of the greatest obstacles is the journey itself. Mars is separated from Earth by millions of kilometres, and the distance changes as both planets move around the Sun. A spacecraft carrying people would need to provide food, water, oxygen, and protection throughout the journey. Astronauts would also experience [[microgravity]] for extended periods, which can weaken muscles and bones. In addition, exposure to [[radiation]] outside Earth's protective atmosphere and magnetic field presents a significant health risk. Scientists are investigating shielding systems and medical solutions, but these challenges cannot be ignored. Even after reaching Mars, a crew would have to survive in an environment that is extremely different from anything humans experience naturally on Earth.",

      "The Martian environment creates another set of difficulties. Its atmosphere is very thin and consists mostly of carbon dioxide, meaning that people cannot breathe the air without special equipment. Temperatures can fall to extremely low levels, while dust storms may reduce visibility and interfere with machinery. Human settlements would therefore need carefully designed [[habitats]] that maintain suitable pressure, temperature, and air quality. These structures might be built partly underground or covered with local materials to reduce exposure to radiation. Engineers would also need reliable energy sources, such as solar panels or compact nuclear systems. Every essential resource would have to be managed efficiently because sending replacement supplies from Earth would be expensive and complicated.",

      "Water is particularly important because it supports human survival and could also be used to produce oxygen and rocket fuel. Scientists have found evidence of water ice beneath parts of the Martian surface. Future explorers may be able to extract and process this material using specialised equipment. This approach is known as [[in-situ resource utilization]], which means using resources available at the destination instead of transporting everything from Earth. Growing food presents a similar challenge. Plants require water, nutrients, light, and suitable temperatures, so researchers are studying controlled farming systems that could operate inside protected environments. Such systems might help future settlers become less dependent on supplies from their home planet. Nevertheless, establishing a stable food and water supply would require extensive testing before a permanent settlement could depend on it.",

      "Living on Mars would also involve social and psychological challenges. A small group of settlers could spend months or even years far from their families, with limited communication and few opportunities to return home. Conflicts, loneliness, and stress could become serious problems in an isolated community. For this reason, future missions would need people with different professional skills as well as the ability to cooperate under pressure. A permanent settlement would require doctors, engineers, scientists, builders, and educators. Questions of leadership and responsibility would also become important. Who would make decisions about shared resources? How would disagreements be resolved? These issues demonstrate that building a community on another planet involves much more than developing advanced spacecraft. It requires planning for human relationships, institutions, and [[long-term sustainability]].",

      "Despite these difficulties, research into living on Mars could produce valuable benefits for people on Earth. Technologies developed for space exploration may improve water purification, renewable energy, medicine, and recycling systems. However, supporters and critics disagree about how much money and attention should be directed towards establishing settlements beyond Earth. Some argue that humanity should first address urgent problems such as poverty, environmental destruction, and inequality. Others believe that exploring space can expand scientific knowledge and protect the long-term future of civilization. Perhaps both perspectives highlight important responsibilities. Mars should not become an excuse to neglect our own planet, which remains the only world known to support human life. Whether permanent settlement becomes possible in the coming decades or much later, the attempt will test the limits of human cooperation, creativity, and scientific achievement."
    ],
    translation: [
      "Avlodlar davomida Mars inson tasavvurini o'ziga jalb qilib kelgan. Uning qizg'ish ko'rinishi, ulkan tog'lari va qadimiy vodiylari uni Quyosh tizimimizdagi eng qiziqarli osmon jismlaridan biriga aylantirgan. Biroq bugungi kunda Mars haqidagi muhokamalar tobora amaliy tus olmoqda. Olimlar, muhandislar va xususiy kosmik kompaniyalar insonlar u yerda doimiy yashash maskanini tashkil eta oladimi, degan savolni o'rganmoqda. Ayrim tadbirkorlar, jumladan Elon Musk, sayyorada aholi manzilgohini qurish imkoniyati haqida ochiq fikr bildirgan. Ularning qarashlari insoniyatning ko'p sayyorali turga aylanishi g'oyasi bilan bog'liq. Bu insoniyat sivilizatsiyasi bir nechta sayyorada mavjud bo'lishini anglatadi. Ushbu maqsad haqiqatdan hali ancha uzoq bo'lsa-da, texnologik taraqqiyot bunday kelajak uchun nimalar kerakligi haqida jiddiy muhokamalarga sabab bo'ldi.",

      "Eng katta to'siqlardan biri — sayohatning o'zidir. Mars Yerdan millionlab kilometr masofada joylashgan va ikkala sayyora Quyosh atrofida harakatlangani sababli bu masofa o'zgarib turadi. Odamlarni olib ketadigan kosmik kema butun safar davomida oziq-ovqat, suv, kislorod va himoya bilan ta'minlashi kerak bo'ladi. Astronavtlar uzoq vaqt mikrogravitatsiya sharoitida ham bo'ladi, bu esa mushaklar va suyaklarni zaiflashtirishi mumkin. Bundan tashqari, Yer atmosferasi va magnit maydonining himoyasidan tashqarida radiatsiya ta'siriga uchrash sog'liq uchun jiddiy xavf tug'diradi. Olimlar himoya tizimlari va tibbiy yechimlarni o'rganmoqda, ammo bu muammolarni e'tiborsiz qoldirib bo'lmaydi. Marsga yetib borgandan keyin ham ekipaj Yerda insonlar tabiiy ravishda boshdan kechirmaydigan muhitda yashashi kerak bo'ladi.",

      "Mars muhiti yana bir qator qiyinchiliklarni yuzaga keltiradi. Uning atmosferasi juda yupqa va asosan karbonat angidriddan iborat, shuning uchun odamlar maxsus uskunalarsiz u yerdagi havodan nafas ololmaydi. Harorat juda past darajagacha tushishi mumkin, chang bo'ronlari esa ko'rinishni pasaytirib, mexanizmlarning ishlashiga xalaqit berishi mumkin. Shu sababli insonlar yashaydigan maskanlar mos bosim, harorat va havo sifatini saqlaydigan maxsus yashash inshootlariga ega bo'lishi kerak. Bu inshootlar qisman yer ostida qurilishi yoki radiatsiya ta'sirini kamaytirish uchun mahalliy materiallar bilan qoplanishi mumkin. Muhandislar quyosh panellari yoki ixcham yadro tizimlari kabi ishonchli energiya manbalarini ham yaratishi kerak bo'ladi. Yer yuzidan yangi mahsulotlarni yuborish qimmat va murakkab bo'lgani uchun har bir muhim resurs samarali boshqarilishi kerak.",

      "Suv ayniqsa muhim, chunki u inson hayotini ta'minlaydi va kislorod hamda raketa yoqilg'isi ishlab chiqarishda ham ishlatilishi mumkin. Olimlar Mars yuzasining ayrim qismlari ostida suv muzlari mavjudligiga dalillar topgan. Kelajakdagi tadqiqotchilar maxsus uskunalar yordamida bu materialni qazib olib, qayta ishlashi mumkin. Bu yondashuv joyning o'zida mavjud resurslardan foydalanish deb ataladi. Bu boradigan manzildagi resurslardan foydalanish, ya'ni hamma narsani Yerdan tashish o'rniga o'sha joydagi imkoniyatlarni ishga solish deganidir. Oziq-ovqat yetishtirish ham shunga o'xshash muammodir. O'simliklarga suv, oziq moddalar, yorug'lik va mos harorat kerak, shu sababli tadqiqotchilar himoyalangan muhitlarda ishlay oladigan nazoratli dehqonchilik tizimlarini o'rganmoqda. Bunday tizimlar kelajakdagi ko'chib boruvchilarning o'z sayyorasidan keladigan ta'minotga qaramligini kamaytirishi mumkin. Shunga qaramay, doimiy manzilgoh ularga tayanishidan oldin barqaror oziq-ovqat va suv ta'minoti keng ko'lamda sinovdan o'tkazilishi kerak.",

      "Marsda yashash ijtimoiy va psixologik qiyinchiliklarni ham keltirib chiqaradi. Kichik bir guruh ko'chib boruvchilar oilalaridan uzoqda, aloqa imkoniyatlari cheklangan va uyga qaytish imkonisiz oylar yoki hatto yillar o'tkazishi mumkin. Mojarolar, yolg'izlik va stress yakkalangan jamoada jiddiy muammoga aylanishi mumkin. Shu sababli kelajakdagi missiyalar turli kasbiy ko'nikmalarga ega hamda bosim ostida hamkorlik qila oladigan insonlarni talab qiladi. Doimiy manzilgohda shifokorlar, muhandislar, olimlar, quruvchilar va o'qituvchilar kerak bo'ladi. Rahbarlik va mas'uliyat masalalari ham muhim ahamiyat kasb etadi. Umumiy resurslar haqida kim qaror qabul qiladi? Kelishmovchiliklar qanday hal etiladi? Bu savollar boshqa sayyorada jamoa qurish ilg'or kosmik kemalarni yaratishdan ancha kengroq vazifa ekanini ko'rsatadi. Buning uchun insoniy munosabatlar, muassasalar va uzoq muddatli barqarorlikni rejalashtirish kerak.",

      "Ushbu qiyinchiliklarga qaramay, Marsda yashash bo'yicha tadqiqotlar Yer aholisi uchun ham katta foyda keltirishi mumkin. Kosmik tadqiqotlar uchun ishlab chiqilgan texnologiyalar suvni tozalash, qayta tiklanuvchi energiya, tibbiyot va qayta ishlash tizimlarini yaxshilashi mumkin. Biroq tarafdorlar va tanqidchilar Yerdan tashqarida manzilgohlar qurishga qancha mablag' va e'tibor ajratish kerakligi borasida turlicha fikrda. Ayrimlar insoniyat avvalo qashshoqlik, atrof-muhitning buzilishi va tengsizlik kabi dolzarb muammolarni hal qilishi kerak, deb hisoblaydi. Boshqalar esa koinotni o'rganish ilmiy bilimlarni kengaytirishi va sivilizatsiyaning uzoq muddatli kelajagini himoya qilishi mumkinligini ta'kidlaydi. Ehtimol, har ikki qarash ham muhim mas'uliyatlarni ko'rsatadi. Mars bizning o'z sayyoramizni e'tiborsiz qoldirish uchun bahona bo'lmasligi kerak, chunki Yer inson hayotini qo'llab-quvvatlashi ma'lum bo'lgan yagona olamdir. Doimiy manzilgoh kelgusi o'n yilliklarda yoki ancha keyin amalga oshishidan qat'i nazar, bu urinish insoniyat hamkorligi, ijodkorligi va ilmiy yutuqlarining chegaralarini sinovdan o'tkazadi."
    ],
    vocab: [
      ["multi-planetary species", "ko'p sayyorali tur"],
      ["microgravity", "mikrogravitatsiya"],
      ["radiation", "radiatsiya"],
      ["habitats", "yashash inshootlari"],
      ["in-situ resource utilization", "joyning o'zida mavjud resurslardan foydalanish"],
      ["water purification", "suvni tozalash"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["isolated community", "yakkalangan jamoa"],
      ["long-term sustainability", "uzoq muddatli barqarorlik"],
      ["permanent presence", "doimiy mavjudlik"],
      ["Martian environment", "Mars muhiti"],
      ["food supply", "oziq-ovqat ta'minoti"],
      ["magnetic field", "magnit maydon"],
      ["space exploration", "koinotni o'rganish"],
      ["scientific achievement", "ilmiy yutuq"]
    ],
    mcq: [
      {
        question: "What does the idea of becoming a multi-planetary species mean?",
        options: [
          "Humans would live on more than one planet",
          "Humans would stop exploring space",
          "Every planet would have the same environment"
        ],
        answer: 0
      },
      {
        question: "Why is radiation a concern for astronauts travelling to Mars?",
        options: [
          "It makes spacecraft travel faster",
          "It can create significant health risks",
          "It prevents all forms of communication"
        ],
        answer: 1
      },
      {
        question: "Why would Martian habitats need special engineering?",
        options: [
          "Mars has an atmosphere identical to Earth's",
          "People could breathe naturally outside",
          "They must maintain suitable pressure, temperature, and air quality"
        ],
        answer: 2
      },
      {
        question: "What is the purpose of in-situ resource utilization?",
        options: [
          "To use resources available at the destination",
          "To transport every resource from Earth",
          "To eliminate the need for scientific research"
        ],
        answer: 0
      },
      {
        question: "Which challenge does the writer associate with a permanent Martian settlement?",
        options: [
          "The complete absence of scientific work",
          "The difficulty of managing relationships and shared resources",
          "The inability to build any communication system"
        ],
        answer: 1
      },
      {
        question: "What is the writer's overall position on human settlement on Mars?",
        options: [
          "It is already easy and economically practical",
          "It should replace all efforts to protect Earth",
          "It is a challenging possibility that requires careful planning and research"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The idea of becoming a {{multi-planetary species}} involves human civilization living on several planets.",
        "Mars settlements would require specially designed {{habitats}} to protect residents from the environment.",
        "Scientists may use {{in-situ resource utilization}} to reduce dependence on supplies from Earth.",
        "A permanent settlement must consider human relationships and {{long-term sustainability}}."
      ]
    }
  },

  {
    id: "b2-24",
    level: "B2",
    title: "The Future of Human Evolution",
    text: [
      "For millions of years, human beings have changed through a process known as [[evolution]]. Early human ancestors gradually developed physical and cognitive characteristics that helped them survive in different environments. These changes occurred across many generations through natural selection, as certain inherited characteristics became more common within populations. However, modern technology is introducing new possibilities that could influence how humans develop in the future. Medical treatments, genetic research, artificial organs, and advanced computer systems may eventually change aspects of human life that were previously considered impossible to influence. Some scientists believe that technology could become an increasingly important factor in human development. Yet the future of our species will not depend on technology alone. Environmental conditions, social decisions, and biological processes will continue to shape human life in complex ways.",

      "One area attracting considerable attention is [[genetic engineering]]. Scientists can now study and modify particular sections of DNA, the biological material that carries genetic information. One promising technique, known as CRISPR, allows researchers to make targeted changes to genetic sequences. In medicine, such methods could potentially help prevent or treat certain inherited diseases. For example, a person might receive treatment designed to correct a genetic problem responsible for a serious medical condition. Nevertheless, changing human DNA raises difficult questions. A modification affecting future generations could have consequences that are not immediately predictable. There is also a difference between treating a disease and attempting to select characteristics such as height, appearance, or intelligence. The possibility of designing future generations creates ethical concerns about equality, parental choice, and the limits of scientific intervention.",

      "Technology may also influence human development by changing the relationship between the body and machines. Artificial limbs, advanced hearing devices, and other medical technologies already help people perform activities that would otherwise be difficult or impossible. Researchers are developing [[brain-computer interfaces]], systems that allow the brain to communicate directly with external devices. Such technology could help people with certain physical disabilities control computers or robotic equipment using brain signals. In the future, more advanced systems might support communication, movement, or medical treatment. However, these possibilities also introduce concerns about privacy and security. If a device can interpret signals from the brain, questions arise about who can access that information and how it should be protected. Technological improvement must therefore be accompanied by responsible design and clear regulations.",

      "Another possible development involves the use of artificial organs and biological materials. Scientists are investigating ways to produce replacement tissues and organs that could reduce dependence on traditional transplantation. This research may improve treatment for people whose organs have been damaged by disease or injury. Advances in regenerative medicine could also help the body repair certain types of damage more effectively. Some people imagine a future in which medical technology significantly extends human [[life expectancy]]. However, living longer does not automatically mean living healthier or happier. Ageing is influenced by many biological systems, and extending one part of the body's function may not prevent other forms of decline. Researchers must therefore consider not only how long people live but also the quality of those additional years. Access to expensive treatments could become another source of inequality if their benefits are limited to wealthy populations.",

      "The environment will remain another major influence on human evolution. Climate change, urbanisation, changing diets, and new diseases may affect the conditions in which people live. Over long periods, populations may experience biological changes in response to environmental pressures, although such developments cannot be predicted with certainty. Modern medicine and global transportation also influence which biological characteristics are passed between generations. Furthermore, technology may allow humans to adapt to environments that were previously difficult to inhabit, including regions with extreme temperatures or even space habitats. These developments raise questions about whether future human populations could become biologically different from one another. Nevertheless, it is important to distinguish realistic scientific possibilities from speculative predictions. Human evolution is a complex process, not a project that can simply be controlled according to a fixed plan.",

      "Ultimately, the future of human evolution will involve choices about what kind of society we want to create. Scientific discoveries may provide opportunities to reduce suffering, improve health, and expand human abilities. At the same time, they could create new forms of discrimination if some groups gain access to enhancements while others are excluded. Society will need to discuss questions of fairness, consent, safety, and human dignity before introducing powerful technologies on a large scale. International cooperation will be important because scientific developments in one country may affect people across the world. Perhaps the most important challenge is to ensure that progress benefits humanity as a whole rather than a privileged minority. Humans have always adapted to changing conditions, but our growing ability to influence biology gives us greater responsibility. The future may transform what it means to be human, and the decisions we make today will help determine the direction of that transformation."
    ],
    translation: [
      "Millionlab yillar davomida insonlar evolyutsiya deb ataladigan jarayon orqali o'zgarib kelgan. Insonning qadimgi ajdodlari turli muhitlarda yashab qolishlariga yordam bergan jismoniy va aqliy xususiyatlarni asta-sekin rivojlantirgan. Bu o'zgarishlar ko'plab avlodlar davomida tabiiy tanlanish orqali yuz bergan, ya'ni ayrim irsiy xususiyatlar populyatsiyalar orasida tobora keng tarqalgan. Biroq zamonaviy texnologiyalar insonlarning kelajakda qanday rivojlanishiga ta'sir ko'rsatishi mumkin bo'lgan yangi imkoniyatlarni yaratmoqda. Tibbiy muolajalar, genetik tadqiqotlar, sun'iy organlar va ilg'or kompyuter tizimlari ilgari ta'sir o'tkazish imkonsiz deb hisoblangan inson hayotining ayrim jihatlarini o'zgartirishi mumkin. Ayrim olimlar texnologiya insoniyat rivojlanishida tobora muhimroq omilga aylanishi mumkin deb hisoblaydi. Shunga qaramay, turimizning kelajagi faqat texnologiyaga bog'liq bo'lmaydi. Atrof-muhit sharoitlari, ijtimoiy qarorlar va biologik jarayonlar inson hayotini murakkab tarzda shakllantirishda davom etadi.",

      "Katta e'tibor qaratilayotgan sohalardan biri — genetik muhandislik. Olimlar endi DNKning muayyan qismlarini, ya'ni genetik ma'lumotni saqlovchi biologik materialni o'rganishi va o'zgartirishi mumkin. CRISPR deb ataladigan istiqbolli usul tadqiqotchilarga genetik ketma-ketliklarga aniq o'zgarishlar kiritish imkonini beradi. Tibbiyotda bunday usullar ayrim irsiy kasalliklarning oldini olish yoki ularni davolashga yordam berishi mumkin. Masalan, inson jiddiy kasallikka sabab bo'ladigan genetik muammoni tuzatishga mo'ljallangan davolash usulini olishi mumkin. Shunga qaramay, inson DNKsini o'zgartirish murakkab savollarni yuzaga keltiradi. Kelajak avlodlarga ta'sir qiladigan o'zgarish darhol oldindan aytib bo'lmaydigan oqibatlarga olib kelishi mumkin. Kasallikni davolash bilan bo'y, tashqi ko'rinish yoki aql kabi xususiyatlarni tanlashga urinish o'rtasida ham farq bor. Kelajak avlodlarni loyihalash imkoniyati tenglik, ota-onalarning tanlovi va ilmiy aralashuv chegaralari haqida axloqiy xavotirlarni keltirib chiqaradi.",

      "Texnologiya tana va mashinalar o'rtasidagi munosabatni o'zgartirish orqali ham inson rivojlanishiga ta'sir qilishi mumkin. Sun'iy qo'l-oyoqlar, ilg'or eshitish moslamalari va boshqa tibbiy texnologiyalar odamlarga aks holda qiyin yoki imkonsiz bo'lgan faoliyatlarni bajarishga yordam beradi. Tadqiqotchilar miya bilan kompyuter interfeyslarini, ya'ni miyaning tashqi qurilmalar bilan bevosita aloqa qilishiga imkon beradigan tizimlarni ishlab chiqmoqda. Bunday texnologiya ayrim jismoniy imkoniyati cheklangan insonlarga miya signallari orqali kompyuter yoki robot uskunalarini boshqarishda yordam berishi mumkin. Kelajakda yanada ilg'or tizimlar muloqot, harakat yoki tibbiy davolanishni qo'llab-quvvatlashi mumkin. Biroq bu imkoniyatlar maxfiylik va xavfsizlik bilan bog'liq xavotirlarni ham keltirib chiqaradi. Agar qurilma miyadan kelayotgan signallarni talqin qila olsa, bu ma'lumotlarga kim kira olishi va ularni qanday himoya qilish kerakligi haqida savollar paydo bo'ladi. Shu sababli texnologik taraqqiyot mas'uliyatli loyihalash va aniq qoidalar bilan birga rivojlanishi kerak.",

      "Yana bir ehtimoliy rivojlanish sun'iy organlar va biologik materiallardan foydalanish bilan bog'liq. Olimlar an'anaviy transplantatsiyaga qaramlikni kamaytirishi mumkin bo'lgan almashtiruvchi to'qimalar va organlarni yaratish usullarini o'rganmoqda. Ushbu tadqiqot kasallik yoki jarohat tufayli organlari shikastlangan insonlarni davolashni yaxshilashi mumkin. Regenerativ tibbiyotdagi yutuqlar tanaga ayrim turdagi shikastlanishlarni samaraliroq tiklashda ham yordam berishi mumkin. Ayrim insonlar kelajakda tibbiy texnologiyalar inson umrining davomiyligini sezilarli darajada oshiradigan davrni tasavvur qiladi. Biroq uzoq yashash avtomatik ravishda sog'lomroq yoki baxtliroq yashash degani emas. Qarish ko'plab biologik tizimlarga bog'liq va tananing bir qismi faoliyatini uzaytirish boshqa turdagi zaiflashuvlarning oldini olmasligi mumkin. Shu sababli tadqiqotchilar insonlar qancha yashashigina emas, balki qo'shimcha yillarning sifati haqida ham o'ylashi kerak. Agar qimmat davolash usullaridan faqat boy qatlamlar foydalana olsa, ulardan foydalanish imkoniyati yana bir tengsizlik manbaiga aylanishi mumkin.",

      "Atrof-muhit inson evolyutsiyasiga ta'sir ko'rsatadigan yana bir muhim omil bo'lib qoladi. Iqlim o'zgarishi, shaharlashuv, ovqatlanishdagi o'zgarishlar va yangi kasalliklar insonlar yashaydigan sharoitlarga ta'sir qilishi mumkin. Uzoq vaqt davomida populyatsiyalar atrof-muhit bosimiga javoban biologik o'zgarishlarni boshdan kechirishi mumkin, garchi bunday rivojlanishlarni aniq bashorat qilib bo'lmasa ham. Zamonaviy tibbiyot va global transport ham qaysi biologik xususiyatlar avloddan avlodga o'tishiga ta'sir qiladi. Bundan tashqari, texnologiya insonlarga ilgari yashash qiyin bo'lgan muhitlarga, jumladan, keskin haroratli hududlarga yoki hatto kosmik yashash maskanlariga moslashish imkonini berishi mumkin. Bunday rivojlanishlar kelajakdagi inson populyatsiyalari biologik jihatdan bir-biridan farq qilishi mumkinmi, degan savolni tug'diradi. Shunga qaramay, real ilmiy imkoniyatlarni taxminiy bashoratlardan ajratish muhim. Inson evolyutsiyasi oddiygina qat'iy reja asosida boshqarish mumkin bo'lgan loyiha emas, balki murakkab jarayondir.",

      "Oxir-oqibat, inson evolyutsiyasining kelajagi biz qanday jamiyat yaratishni istashimiz haqidagi qarorlarni ham o'z ichiga oladi. Ilmiy kashfiyotlar azob-uqubatlarni kamaytirish, salomatlikni yaxshilash va inson imkoniyatlarini kengaytirish uchun sharoit yaratishi mumkin. Shu bilan birga, ayrim guruhlar texnologik takomillashtirish imkoniyatidan foydalansa, boshqalari bundan chetda qolsa, yangi kamsitish shakllari paydo bo'lishi mumkin. Kuchli texnologiyalarni keng miqyosda joriy etishdan oldin jamiyat adolat, rozilik, xavfsizlik va inson qadr-qimmati haqidagi masalalarni muhokama qilishi kerak. Xalqaro hamkorlik muhim bo'ladi, chunki bir mamlakatdagi ilmiy rivojlanish butun dunyodagi odamlarga ta'sir qilishi mumkin. Ehtimol, eng muhim vazifa taraqqiyot imtiyozli ozchilikka emas, balki butun insoniyatga foyda keltirishini ta'minlashdir. Insonlar doimo o'zgaruvchan sharoitlarga moslashib kelgan, ammo biologiyaga ta'sir o'tkazish qobiliyatimiz ortgani sari mas'uliyatimiz ham oshmoqda. Kelajak inson bo'lish nimani anglatishini o'zgartirishi mumkin va bugun qabul qiladigan qarorlarimiz bu o'zgarish yo'nalishini belgilashga yordam beradi."
    ],
    vocab: [
      ["evolution", "evolyutsiya"],
      ["natural selection", "tabiiy tanlanish"],
      ["genetic engineering", "genetik muhandislik"],
      ["inherited diseases", "irsiy kasalliklar"],
      ["genetic sequences", "genetik ketma-ketliklar"],
      ["brain-computer interfaces", "miya-kompyuter interfeyslari"],
      ["artificial limbs", "sun'iy qo'l-oyoqlar"],
      ["regenerative medicine", "regenerativ tibbiyot"],
      ["life expectancy", "umr davomiyligi"],
      ["biological systems", "biologik tizimlar"],
      ["environmental pressures", "atrof-muhit bosimlari"],
      ["biological characteristics", "biologik xususiyatlar"],
      ["technological enhancement", "texnologik takomillashtirish"],
      ["human dignity", "inson qadr-qimmati"],
      ["international cooperation", "xalqaro hamkorlik"]
    ],
    mcq: [
      {
        question: "According to the passage, what has traditionally driven human evolution?",
        options: [
          "Natural selection across many generations",
          "Modern computer systems",
          "Decisions made by individual scientists"
        ],
        answer: 0
      },
      {
        question: "What is one potential medical use of genetic engineering?",
        options: [
          "Making every person physically identical",
          "Preventing or treating certain inherited diseases",
          "Eliminating the need for all medical treatment"
        ],
        answer: 1
      },
      {
        question: "How might brain-computer interfaces help some people?",
        options: [
          "By allowing them to stop using their brains",
          "By guaranteeing complete physical recovery",
          "By enabling them to control external devices using brain signals"
        ],
        answer: 2
      },
      {
        question: "Why does the writer question whether longer life automatically means a better life?",
        options: [
          "Because ageing and health involve many biological systems",
          "Because medical technology cannot influence health",
          "Because all people prefer shorter lives"
        ],
        answer: 0
      },
      {
        question: "What concern could arise from unequal access to technological enhancements?",
        options: [
          "Natural selection would immediately stop",
          "New forms of discrimination could develop",
          "International cooperation would become unnecessary"
        ],
        answer: 1
      },
      {
        question: "What is the central message of the passage?",
        options: [
          "Technology will completely control human evolution",
          "Human biology will never change again",
          "Future developments require scientific progress alongside ethical responsibility"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Traditional human development has been influenced by {{natural selection}} over many generations.",
        "CRISPR allows researchers to make targeted changes to {{genetic sequences}}.",
        "Medical technology may increase {{life expectancy}}, but longer life does not guarantee better health.",
        "Scientific progress should respect fairness, consent, safety, and {{human dignity}}."
      ]
    }
  },

  {
    id: "b2-25",
    level: "B2",
    title: "The Race to Solve Climate Change",
    text: [
      "Climate change has become one of the most significant challenges facing modern civilization. Although Earth's climate has changed naturally throughout its history, the rapid warming observed in recent decades is primarily driven by human activities. Burning coal, oil, and gas releases large amounts of [[greenhouse gases]] into the atmosphere. These gases trap heat and gradually increase the planet's average temperature, a process commonly known as [[global warming]]. Industrial production, transportation, agriculture, and deforestation all contribute to the problem. The consequences are already visible in many parts of the world, including rising sea levels, more frequent heatwaves, and changes in rainfall patterns. Scientists warn that delaying action could make some environmental changes increasingly difficult or expensive to reverse. Consequently, governments, businesses, and individuals are under growing pressure to reduce emissions and prepare for a changing climate.",

      "One of the main difficulties is that climate change affects different regions in different ways. Coastal communities face the risk of flooding as sea levels rise, while areas that depend on agriculture may experience longer periods of drought. Extreme heat can threaten public health, particularly among older people, outdoor workers, and those without reliable access to cooling systems. Developing countries may face additional difficulties because they often have fewer financial resources to respond to environmental disasters. This creates an important question of [[climate justice]]: should countries that have historically produced the largest share of emissions carry greater responsibility for addressing the damage? Many experts argue that international cooperation must recognise differences in economic development, historical contributions, and vulnerability. Without fair agreements, countries may struggle to reach common goals.",

      "A major part of the solution involves transforming the way societies produce and consume energy. [[Renewable energy]] sources such as solar, wind, and hydropower generate electricity without burning fossil fuels during operation. Their costs have fallen in many markets, making them increasingly competitive with traditional energy sources. However, renewable systems also present practical challenges. Solar panels produce less electricity when sunlight is limited, while wind turbines depend on weather conditions. Energy storage technologies, including advanced batteries, can help balance supply and demand. Governments are also investing in modern electricity networks that can manage energy from different sources. Moving towards cleaner energy will require not only new technology but also long-term investment, effective planning, and changes in existing infrastructure.",

      "Another important strategy is improving the efficiency of buildings, transport systems, and industrial processes. Better insulation can reduce the energy needed to heat or cool homes, while public transport and electric vehicles can lower emissions from everyday travel. In industry, companies are exploring methods of producing materials such as steel and cement with less environmental impact. Some organisations are also using [[carbon capture]] technologies to collect carbon dioxide before it enters the atmosphere or remove it from industrial emissions. Nevertheless, these systems can be expensive and require substantial energy. Experts therefore emphasise that technological solutions should complement direct reductions in fossil fuel use rather than become an excuse to continue polluting. A successful transition will depend on combining several approaches instead of expecting one invention to solve the entire problem.",

      "Governments play a central role in creating the conditions for climate action. They can introduce environmental regulations, support clean energy research, improve public transport, and encourage businesses to adopt sustainable practices. International agreements, including the Paris Agreement, provide a framework for countries to set targets and cooperate on reducing emissions. However, announcing ambitious goals is not the same as achieving them. Governments must measure progress, publish reliable information, and adjust policies when results fall short. Businesses also have responsibilities because their investment decisions influence how resources are used. At the same time, ordinary citizens can contribute through everyday choices, such as reducing unnecessary consumption, saving energy, and supporting responsible organisations. Individual action alone cannot replace structural reform, but public participation can create pressure for wider change.",

      "Ultimately, solving climate change requires a combination of scientific innovation, political commitment, economic transformation, and social cooperation. There is no single solution that can immediately remove all environmental risks. Some consequences of past emissions will continue for years, which means societies must also invest in [[climate adaptation]]. This includes protecting vulnerable communities, improving water management, developing heat-resistant crops, and designing cities that can withstand extreme weather. The decisions made today will influence the living conditions of future generations. Although the challenge is enormous, the transition towards a more sustainable world can also create opportunities for new industries, employment, and technological progress. The race against climate change is not simply about preventing environmental damage; it is about deciding what kind of future humanity wants to build. Success will depend on whether countries can move beyond short-term interests and act with a shared sense of responsibility."
    ],
    translation: [
      "Iqlim o'zgarishi zamonaviy sivilizatsiya oldida turgan eng muhim muammolardan biriga aylandi. Yer iqlimi tarix davomida tabiiy ravishda o'zgarib turgan bo'lsa-da, so'nggi o'n yilliklarda kuzatilayotgan tezkor isish asosan inson faoliyati bilan bog'liq. Ko'mir, neft va gazni yoqish atmosferaga katta miqdorda issiqxona gazlarini chiqaradi. Bu gazlar issiqlikni ushlab qoladi va sayyoraning o'rtacha haroratini asta-sekin oshiradi. Bu jarayon odatda global isish deb ataladi. Sanoat ishlab chiqarishi, transport, qishloq xo'jaligi va o'rmonlarning kesilishi muammoga o'z hissasini qo'shadi. Oqibatlar dunyoning ko'plab hududlarida allaqachon ko'rinmoqda: dengiz sathining ko'tarilishi, issiq to'lqinlarning ko'payishi va yog'ingarchilik tartibining o'zgarishi shular jumlasidandir. Olimlar harakatlarni kechiktirish ayrim ekologik o'zgarishlarni ortga qaytarishni tobora qiyin yoki qimmat qilishi mumkinligi haqida ogohlantirmoqda. Shu sababli hukumatlar, bizneslar va oddiy insonlarga chiqindilarni kamaytirish hamda o'zgarayotgan iqlimga tayyorlanish bo'yicha bosim ortmoqda.",

      "Asosiy qiyinchiliklardan biri — iqlim o'zgarishi turli hududlarga turlicha ta'sir qilishidir. Dengiz bo'yidagi jamoalar dengiz sathi ko'tarilishi sababli suv toshqini xavfiga duch keladi, qishloq xo'jaligiga bog'liq hududlarda esa qurg'oqchilik davrlari uzayishi mumkin. Haddan tashqari issiqlik, ayniqsa, keksalar, ochiq havoda ishlaydiganlar va sovitish tizimlaridan ishonchli foydalana olmaydigan insonlarning salomatligiga tahdid soladi. Rivojlanayotgan mamlakatlar qo'shimcha qiyinchiliklarga duch kelishi mumkin, chunki ularda ekologik ofatlarga javob qaytarish uchun moliyaviy resurslar ko'pincha kamroq bo'ladi. Bu iqlim adolati haqidagi muhim savolni yuzaga keltiradi: tarixan eng ko'p chiqindi chiqargan mamlakatlar zararni bartaraf etishda ko'proq mas'uliyatni o'z zimmasiga olishi kerakmi? Ko'plab mutaxassislar xalqaro hamkorlik iqtisodiy rivojlanish, tarixiy hissalar va zaiflik darajasidagi farqlarni hisobga olishi kerakligini ta'kidlaydi. Adolatli kelishuvlarsiz mamlakatlar umumiy maqsadlarga erishishda qiynalishi mumkin.",

      "Yechimning asosiy qismlaridan biri jamiyatlarning energiyani ishlab chiqarish va iste'mol qilish usullarini o'zgartirishdir. Quyosh, shamol va gidroenergiya kabi qayta tiklanuvchi energiya manbalari ishlash jarayonida qazilma yoqilg'ilarni yoqmasdan elektr energiyasi ishlab chiqaradi. Ko'plab bozorlarda ularning narxi pasayib, an'anaviy energiya manbalari bilan raqobatbardosh bo'lib bormoqda. Biroq qayta tiklanuvchi tizimlarda amaliy qiyinchiliklar ham mavjud. Quyosh panellari quyosh nuri kam bo'lganda kamroq elektr ishlab chiqaradi, shamol turbinalari esa ob-havo sharoitlariga bog'liq. Ilg'or batareyalar kabi energiya saqlash texnologiyalari taklif va talab o'rtasidagi muvozanatni saqlashga yordam beradi. Hukumatlar turli manbalardan keladigan energiyani boshqara oladigan zamonaviy elektr tarmoqlariga ham sarmoya kiritmoqda. Toza energiyaga o'tish uchun nafaqat yangi texnologiya, balki uzoq muddatli investitsiya, samarali rejalashtirish va mavjud infratuzilmadagi o'zgarishlar ham zarur.",

      "Yana bir muhim strategiya binolar, transport tizimlari va sanoat jarayonlari samaradorligini oshirishdir. Yaxshi izolyatsiya uylarni isitish yoki sovitish uchun kerak bo'ladigan energiyani kamaytirishi mumkin, jamoat transporti va elektromobillar esa kundalik sayohatlardan keladigan chiqindilarni pasaytirishi mumkin. Sanoatda kompaniyalar po'lat va sement kabi materiallarni atrof-muhitga kamroq zarar yetkazgan holda ishlab chiqarish usullarini o'rganmoqda. Ayrim tashkilotlar karbonat angidrid atmosferaga chiqishidan oldin uni yig'ish yoki sanoat chiqindilaridan olib tashlash uchun uglerodni ushlash texnologiyalaridan ham foydalanmoqda. Shunga qaramay, bu tizimlar qimmat bo'lishi va katta energiya talab qilishi mumkin. Shu sababli mutaxassislar texnologik yechimlar qazilma yoqilg'idan foydalanishni bevosita kamaytirishni to'ldirishi kerakligini, ifloslanishni davom ettirish uchun bahona bo'lmasligi kerakligini ta'kidlaydi. Muvaffaqiyatli o'tish bitta ixtiroga tayanishdan ko'ra bir nechta yondashuvni birlashtirishga bog'liq.",

      "Hukumatlar iqlim bo'yicha harakatlar uchun zarur sharoitlarni yaratishda markaziy rol o'ynaydi. Ular ekologik qoidalarni joriy qilishi, toza energiya tadqiqotlarini qo'llab-quvvatlashi, jamoat transportini yaxshilashi va bizneslarni barqaror amaliyotlarga undashi mumkin. Parij kelishuvi kabi xalqaro bitimlar mamlakatlarga maqsadlar belgilash va chiqindilarni kamaytirish bo'yicha hamkorlik qilish uchun asos yaratadi. Biroq ulkan maqsadlarni e'lon qilish ularga erishish bilan bir xil emas. Hukumatlar taraqqiyotni o'lchashi, ishonchli ma'lumotlarni e'lon qilishi va natijalar kutilganidan past bo'lsa, siyosatni o'zgartirishi kerak. Bizneslar ham mas'uliyatga ega, chunki ularning investitsiya qarorlari resurslardan qanday foydalanilishiga ta'sir qiladi. Shu bilan birga, oddiy fuqarolar keraksiz iste'molni kamaytirish, energiyani tejash va mas'uliyatli tashkilotlarni qo'llab-quvvatlash kabi kundalik tanlovlar orqali hissa qo'shishi mumkin. Shaxsiy harakatlar tizimli islohotlarning o'rnini bosa olmaydi, ammo jamoatchilik ishtiroki kengroq o'zgarishlar uchun bosim yaratishi mumkin.",

      "Oxir-oqibat, iqlim o'zgarishini hal qilish ilmiy innovatsiyalar, siyosiy qat'iyat, iqtisodiy o'zgarishlar va ijtimoiy hamkorlikni birlashtirishni talab qiladi. Barcha ekologik xavflarni darhol yo'q qiladigan yagona yechim mavjud emas. O'tmishdagi chiqindilarning ayrim oqibatlari yillar davomida saqlanib qoladi, demak, jamiyatlar iqlimga moslashishga ham sarmoya kiritishi kerak. Bunga zaif jamoalarni himoya qilish, suv boshqaruvini yaxshilash, issiqqa chidamli ekinlarni rivojlantirish va ekstremal ob-havoga bardosh bera oladigan shaharlarni loyihalash kiradi. Bugun qabul qilinadigan qarorlar kelajak avlodlarning yashash sharoitlariga ta'sir qiladi. Muammo nihoyatda katta bo'lsa-da, barqarorroq dunyoga o'tish yangi sanoat tarmoqlari, ish o'rinlari va texnologik taraqqiyot uchun imkoniyatlar ham yaratishi mumkin. Iqlim o'zgarishiga qarshi kurash faqat ekologik zararning oldini olish haqida emas; u insoniyat qanday kelajak qurishni istashi haqidagi qarordir. Muvaffaqiyat mamlakatlar qisqa muddatli manfaatlardan yuqoriga ko'tarilib, umumiy mas'uliyat hissi bilan harakat qila olishiga bog'liq."
    ],
    vocab: [
      ["greenhouse gases", "issiqxona gazlari"],
      ["global warming", "global isish"],
      ["climate justice", "iqlim adolati"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["energy storage", "energiyani saqlash"],
      ["carbon capture", "uglerodni ushlash"],
      ["fossil fuels", "qazilma yoqilg'ilar"],
      ["environmental regulations", "ekologik qoidalar"],
      ["climate adaptation", "iqlimga moslashish"],
      ["emissions", "chiqindilar"],
      ["deforestation", "o'rmonlarning kesilishi"],
      ["infrastructure", "infratuzilma"],
      ["sustainable practices", "barqaror amaliyotlar"],
      ["extreme weather", "ekstremal ob-havo"],
      ["international cooperation", "xalqaro hamkorlik"]
    ],
    mcq: [
      {
        question: "What is identified as the primary cause of recent rapid global warming?",
        options: [
          "Natural changes in Earth's orbit alone",
          "Human activities that release greenhouse gases",
          "The movement of the Moon around Earth"
        ],
        answer: 1
      },
      {
        question: "What does the concept of climate justice focus on?",
        options: [
          "Differences in responsibility and vulnerability between countries",
          "Making all countries use exactly the same energy sources",
          "Preventing developing countries from industrialising"
        ],
        answer: 0
      },
      {
        question: "Why is energy storage important for renewable energy systems?",
        options: [
          "It removes the need for electricity networks",
          "It makes weather conditions predictable",
          "It helps balance changes in energy supply and demand"
        ],
        answer: 2
      },
      {
        question: "What is the writer's point about carbon capture?",
        options: [
          "It can replace every other climate solution",
          "It can be useful but should complement direct emission reductions",
          "It is already available without any cost"
        ],
        answer: 1
      },
      {
        question: "Why are individual actions not enough on their own?",
        options: [
          "Large-scale structural changes are also necessary",
          "Citizens have no influence on society",
          "Environmental problems are entirely natural"
        ],
        answer: 0
      },
      {
        question: "What is the main message of the final paragraph?",
        options: [
          "Climate change can be solved by one invention",
          "Only governments are responsible for the planet",
          "Solving climate change requires cooperation and long-term responsibility"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Human activities release {{greenhouse gases}} that trap heat in the atmosphere.",
        "The concept of {{climate justice}} considers historical responsibility and vulnerability.",
        "Technologies such as advanced batteries support {{energy storage}} in renewable systems.",
        "Societies must invest in {{climate adaptation}} to prepare for unavoidable environmental changes."
      ]
    }
  },

  {
    id: "b2-26",
    level: "B2",
    title: "Are We Responsible for Protecting Every Species?",
    text: [
      "The natural world contains an extraordinary variety of living organisms, from microscopic bacteria to enormous whales. Each species has developed particular characteristics that allow it to survive within its environment. Together, these organisms form complex [[ecosystems]] in which plants, animals, fungi, and microorganisms interact. However, human activities are placing increasing pressure on many of these systems. Deforestation, pollution, overfishing, and climate change have contributed to the decline of numerous species. Scientists warn that the current rate of extinction is unusually high compared with natural background levels. This raises an important question: does humanity have a responsibility to protect every species, even those that appear to offer no direct benefit to people? The answer involves scientific, ethical, and practical considerations that are more complicated than they may initially seem.",

      "One reason biodiversity matters is that living organisms are connected through relationships that are not always immediately visible. Bees and other insects pollinate many plants, while predators help regulate animal populations. Certain microorganisms contribute to soil fertility and the decomposition of organic material. When one species disappears, the consequences may extend far beyond that individual organism. The loss of an important species can disrupt an entire [[food chain]] and affect other populations that depend on it. In some cases, these changes may reduce the ability of an ecosystem to recover from environmental disturbances. Scientists use the term [[biodiversity]] to describe the variety of life at different levels, including genes, species, and ecosystems. Maintaining this diversity can make natural environments more stable and better able to respond to change. Nevertheless, not every species has the same ecological influence, and understanding these relationships requires continued research.",

      "Human societies also depend on healthy natural environments in ways that are often underestimated. Forests absorb carbon dioxide, wetlands help reduce flooding, and healthy soils support agriculture. Oceans provide food and influence global climate systems. These benefits are sometimes described as [[ecosystem services]], meaning the natural processes that contribute to human well-being. When ecosystems are damaged, communities may experience economic losses, food insecurity, and greater exposure to environmental risks. For example, the destruction of coastal wetlands can remove natural protection against storms. Similarly, declining pollinator populations can threaten the production of certain crops. Protecting nature is therefore not simply an activity motivated by emotional attachment to animals. It can also be a practical investment in human health, economic stability, and long-term security.",

      "Despite these benefits, conservation efforts involve difficult decisions. Governments and environmental organisations often have limited budgets, so they must decide which species and habitats require the most urgent attention. Some programmes focus on [[endangered species]] whose populations have fallen to dangerously low levels. Others concentrate on protecting large areas of land or restoring damaged environments. In certain situations, conservation projects may conflict with the needs of local communities. For example, restrictions on hunting, farming, or land use can affect the income of people who depend on those activities. If local residents are excluded from decision-making, conservation policies may create resentment and become difficult to enforce. Successful programmes therefore often involve [[community participation]], fair compensation, education, and opportunities for local people to benefit from protecting their natural surroundings.",

      "Another challenge concerns the ethical value of species that have little obvious economic importance. Some people argue that humans should prioritise animals and plants that provide food, medicine, or other useful resources. Others believe that living organisms have value beyond their usefulness to humanity. From this perspective, humans have no automatic right to destroy a species simply because it does not serve their interests. There is also a question of responsibility. Since human activities have caused much of the damage to natural environments, people may have a moral obligation to reduce that damage. However, protecting every species equally may be impossible in practice. Conservation decisions sometimes require difficult compromises, especially when resources are limited or when one intervention creates risks for another part of an ecosystem.",

      "Ultimately, protecting biodiversity requires more than saving individual animals or creating isolated nature reserves. It involves addressing the wider causes of environmental destruction, including unsustainable consumption, habitat loss, pollution, and poorly planned development. Governments can introduce stronger environmental regulations, while businesses can reduce the damage caused by their supply chains. Researchers can identify threatened populations and develop effective recovery strategies. Individuals can support responsible organisations and make choices that reduce unnecessary environmental pressure. International cooperation is particularly important because many species migrate across national borders, and environmental problems rarely remain within one country's territory. Humanity may not be able to protect every organism in every circumstance, but that does not remove its responsibility to act carefully. The future of biodiversity will depend on whether people recognise that the natural world is not merely a collection of resources, but a complex living system of which humanity is also a part."
    ],
    translation: [
      "Tabiat olami mikroskopik bakteriyalardan tortib ulkan kitlargacha bo'lgan nihoyatda xilma-xil tirik organizmlarni o'z ichiga oladi. Har bir tur o'z muhitida yashab qolish imkonini beradigan muayyan xususiyatlarni rivojlantirgan. Bu organizmlar birgalikda o'simliklar, hayvonlar, zamburug'lar va mikroorganizmlar o'zaro ta'sirlashadigan murakkab ekotizimlarni tashkil etadi. Biroq inson faoliyati ko'plab bunday tizimlarga tobora kuchli bosim o'tkazmoqda. O'rmonlarning kesilishi, ifloslanish, haddan tashqari baliq ovlash va iqlim o'zgarishi ko'plab turlar sonining kamayishiga sabab bo'lgan. Olimlar hozirgi yo'qolib ketish sur'ati tabiiy sharoitdagi odatiy darajaga nisbatan juda yuqori ekanligi haqida ogohlantirmoqda. Bu muhim savolni tug'diradi: insoniyat hatto odamlarga bevosita foyda keltirmaydigan turlarni ham himoya qilishga mas'ulmi? Javob dastlab ko'ringandan ko'ra murakkabroq bo'lgan ilmiy, axloqiy va amaliy jihatlarni o'z ichiga oladi.",

      "Biologik xilma-xillik muhimligining sabablaridan biri shundaki, tirik organizmlar o'rtasidagi bog'liqliklar har doim ham darhol ko'zga tashlanmaydi. Asalarilar va boshqa hasharotlar ko'plab o'simliklarni changlatadi, yirtqichlar esa hayvonlar populyatsiyasini tartibga solishga yordam beradi. Ayrim mikroorganizmlar tuproq unumdorligi va organik moddalarning parchalanishiga hissa qo'shadi. Bitta tur yo'qolganida, oqibatlar o'sha organizmdan ancha uzoqqa tarqalishi mumkin. Muhim turning yo'qolishi butun oziq zanjirini buzishi va unga bog'liq boshqa populyatsiyalarga ta'sir qilishi mumkin. Ayrim holatlarda bu o'zgarishlar ekotizimning ekologik buzilishlardan tiklanish qobiliyatini pasaytirishi mumkin. Olimlar biologik xilma-xillik atamasidan hayotning turli darajalaridagi xilma-xillikni, jumladan genlar, turlar va ekotizimlarni ifodalash uchun foydalanadi. Bu xilma-xillikni saqlash tabiiy muhitlarni barqarorroq va o'zgarishlarga chidamliroq qilishi mumkin. Shunga qaramay, barcha turlar ekologik jihatdan bir xil ta'sirga ega emas va bu munosabatlarni tushunish uchun izlanishlarni davom ettirish zarur.",

      "Insoniyat jamiyatlari ham ko'pincha yetarlicha baholanmaydigan usullarda sog'lom tabiiy muhitga bog'liq. O'rmonlar karbonat angidridni yutadi, botqoqliklar suv toshqinlarini kamaytirishga yordam beradi, sog'lom tuproq esa qishloq xo'jaligini qo'llab-quvvatlaydi. Okeanlar oziq-ovqat beradi va global iqlim tizimlariga ta'sir ko'rsatadi. Bu foydalar ekotizim xizmatlari deb ataladi, ya'ni inson farovonligiga hissa qo'shadigan tabiiy jarayonlardir. Ekotizimlar zararlanganda, jamoalar iqtisodiy yo'qotishlar, oziq-ovqat xavfsizligi bilan bog'liq muammolar va ekologik xavflarga ko'proq duch kelishi mumkin. Masalan, qirg'oq botqoqliklarining yo'q qilinishi bo'ronlardan tabiiy himoyani yo'qotishga olib kelishi mumkin. Xuddi shuningdek, changlatuvchilar sonining kamayishi ayrim ekinlarning hosiliga tahdid solishi mumkin. Shu sababli tabiatni himoya qilish faqat hayvonlarga bo'lgan hissiy munosabatdan kelib chiqadigan faoliyat emas. Bu inson salomatligi, iqtisodiy barqarorlik va uzoq muddatli xavfsizlikka qaratilgan amaliy investitsiya ham bo'lishi mumkin.",

      "Bu foydalarga qaramay, tabiatni muhofaza qilish qiyin qarorlarni talab qiladi. Hukumatlar va ekologik tashkilotlarning byudjeti ko'pincha cheklangan bo'ladi, shuning uchun ular qaysi turlar va yashash hududlari eng shoshilinch e'tiborga muhtojligini aniqlashi kerak. Ayrim dasturlar soni xavfli darajada kamaygan yo'qolib ketish xavfi ostidagi turlarga e'tibor qaratadi. Boshqalari esa katta yer maydonlarini himoya qilish yoki zararlangan muhitlarni tiklashga yo'naltiriladi. Ayrim vaziyatlarda tabiatni muhofaza qilish loyihalari mahalliy jamoalar ehtiyojlariga zid kelishi mumkin. Masalan, ovchilik, dehqonchilik yoki yerdan foydalanishga qo'yilgan cheklovlar ushbu faoliyatga bog'liq insonlarning daromadiga ta'sir qilishi mumkin. Agar mahalliy aholi qaror qabul qilish jarayonidan chetlashtirilsa, muhofaza siyosati norozilik keltirib chiqarishi va uni amalga oshirishni qiyinlashtirishi mumkin. Shu sababli muvaffaqiyatli dasturlar ko'pincha jamoatchilik ishtiroki, adolatli kompensatsiya, ta'lim va mahalliy aholining tabiatni himoya qilishdan foyda ko'rish imkoniyatlarini o'z ichiga oladi.",

      "Yana bir qiyinchilik iqtisodiy ahamiyati aniq ko'rinmaydigan turlarning axloqiy qiymati bilan bog'liq. Ayrim insonlar oziq-ovqat, dori-darmon yoki boshqa foydali resurslarni taqdim etadigan hayvon va o'simliklarga ustuvor ahamiyat berish kerak, deb hisoblaydi. Boshqalar esa tirik organizmlar insoniyatga foydasidan tashqari ham qiymatga ega, deb ishonadi. Bu nuqtai nazarga ko'ra, insonlar biror turni faqat o'z manfaatlariga xizmat qilmagani uchun yo'q qilish huquqiga ega emas. Bu yerda mas'uliyat masalasi ham mavjud. Inson faoliyati tabiiy muhitga yetkazilgan zararning katta qismiga sabab bo'lganligi sababli, odamlar bu zararni kamaytirish uchun axloqiy majburiyatga ega bo'lishi mumkin. Biroq amaliyotda har bir turni teng darajada himoya qilish imkonsiz bo'lishi mumkin. Ayniqsa, resurslar cheklangan yoki bitta aralashuv ekotizimning boshqa qismi uchun xavf tug'diradigan vaziyatlarda tabiatni muhofaza qilish qarorlari qiyin murosalarni talab qiladi.",

      "Oxir-oqibat, biologik xilma-xillikni himoya qilish alohida hayvonlarni qutqarish yoki ajratilgan qo'riqxonalar yaratishdan ko'proq narsani talab qiladi. Buning uchun barqaror bo'lmagan iste'mol, yashash hududlarining yo'qolishi, ifloslanish va noto'g'ri rejalashtirilgan rivojlanish kabi ekologik vayronagarchilikning kengroq sabablarini hal qilish zarur. Hukumatlar kuchliroq ekologik qoidalarni joriy qilishi, bizneslar esa ta'minot zanjirlaridan kelib chiqadigan zararni kamaytirishi mumkin. Tadqiqotchilar xavf ostidagi populyatsiyalarni aniqlashi va ularni tiklashning samarali strategiyalarini ishlab chiqishi mumkin. Shaxslar mas'uliyatli tashkilotlarni qo'llab-quvvatlashi va tabiatga keraksiz bosimni kamaytiradigan tanlovlar qilishi mumkin. Xalqaro hamkorlik ayniqsa muhim, chunki ko'plab turlar davlat chegaralari bo'ylab ko'chib yuradi va ekologik muammolar kamdan-kam hollarda faqat bitta mamlakat hududida qoladi. Insoniyat har qanday vaziyatda har bir organizmni himoya qila olmasligi mumkin, ammo bu ehtiyotkorlik bilan harakat qilish mas'uliyatini yo'q qilmaydi. Biologik xilma-xillikning kelajagi insonlar tabiatni shunchaki resurslar to'plami emas, balki insoniyatning o'zi ham bir qismi bo'lgan murakkab tirik tizim sifatida tan olishiga bog'liq."
    ],
    vocab: [
      ["ecosystems", "ekotizimlar"],
      ["food chain", "oziq zanjiri"],
      ["biodiversity", "biologik xilma-xillik"],
      ["ecosystem services", "ekotizim xizmatlari"],
      ["endangered species", "yo'qolib ketish xavfi ostidagi turlar"],
      ["community participation", "jamoatchilik ishtiroki"],
      ["habitat loss", "yashash muhitining yo'qolishi"],
      ["natural resources", "tabiiy resurslar"],
      ["ecological balance", "ekologik muvozanat"],
      ["conservation efforts", "tabiatni muhofaza qilish harakatlari"],
      ["environmental pressure", "atrof-muhitga bosim"],
      ["extinction", "yo'qolib ketish"],
      ["sustainable consumption", "barqaror iste'mol"],
      ["local communities", "mahalliy jamoalar"],
      ["moral obligation", "axloqiy majburiyat"]
    ],
    mcq: [
      {
        question: "What is the main concern raised in the introduction?",
        options: [
          "Whether humans should stop using all natural resources",
          "Whether humanity has a responsibility to protect species without direct human benefits",
          "Whether all animals can survive in the same environment"
        ],
        answer: 1
      },
      {
        question: "Why can the disappearance of one species affect an entire ecosystem?",
        options: [
          "Species are connected through ecological relationships",
          "Every species produces the same amount of food",
          "All organisms depend directly on humans"
        ],
        answer: 0
      },
      {
        question: "What does the term ecosystem services refer to?",
        options: [
          "Services provided by environmental organisations",
          "Financial payments made to farmers",
          "Natural processes that contribute to human well-being"
        ],
        answer: 2
      },
      {
        question: "Why might conservation policies create problems for local communities?",
        options: [
          "They always increase employment opportunities",
          "Restrictions can affect the income of people who depend on certain activities",
          "They remove the need for local decision-making"
        ],
        answer: 1
      },
      {
        question: "What ethical argument is presented in the fifth paragraph?",
        options: [
          "Species may have value beyond their usefulness to humans",
          "Only economically valuable organisms deserve protection",
          "Humans have no influence on the natural world"
        ],
        answer: 0
      },
      {
        question: "What is the writer's overall conclusion?",
        options: [
          "Protecting every species equally is always possible",
          "Conservation should be left entirely to private organisations",
          "Humanity should recognise its responsibility for protecting the wider living system"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Plants, animals, and microorganisms interact within complex {{ecosystems}}.",
        "The variety of life at different biological levels is known as {{biodiversity}}.",
        "Successful conservation often requires {{community participation}} and fair opportunities for local residents.",
        "Humans may have a {{moral obligation}} to reduce the environmental damage they cause."
      ]
    }
  },

  {
    id: "b2-27",
    level: "B2",
    title: "The Science of Memory and Human Intelligence",
    text: [
      "The human brain is one of the most complex structures known to science. Although it weighs relatively little compared with the rest of the body, it controls movement, processes information, produces emotions, and allows us to learn from experience. One of its most remarkable abilities is memory, the process through which information is encoded, stored, and later retrieved. Without memory, everyday activities such as recognising familiar faces, understanding language, or making decisions would become extremely difficult. However, memory is not a perfect recording system. It is an active and changing process influenced by attention, emotions, previous experiences, and the way information is organised. Understanding how memory works can therefore help people develop more effective learning strategies and gain a clearer picture of human intelligence.",

      "Scientists generally distinguish between several types of memory. [[Short-term memory]] allows us to hold a limited amount of information for a brief period, such as remembering a phone number long enough to write it down. [[Working memory]] goes further by allowing us to temporarily hold and manipulate information while performing a task. For example, solving a mathematical problem requires us to remember numbers, follow instructions, and compare possible answers at the same time. Long-term memory, by contrast, can preserve information for much longer periods, sometimes throughout a person's entire life. These systems work together, although they are not identical. Information that receives attention and is meaningfully processed has a better chance of becoming part of long-term memory. This explains why simply looking at a page repeatedly does not always result in genuine understanding or lasting knowledge.",

      "The formation of memories involves communication between nerve cells known as neurons. These cells transmit information through connections called [[synapses]]. When we learn something new, patterns of activity between particular neurons may become stronger or change. This process is associated with [[neuroplasticity]], the brain's ability to reorganise its connections in response to learning and experience. It means that the brain is not a fixed structure that remains unchanged throughout life. Practising a skill, studying a language, or learning to play an instrument can influence neural networks over time. However, improvement requires repeated engagement and appropriate practice. Merely spending many hours on an activity does not guarantee progress if the person is not paying attention or correcting mistakes. The quality of learning is therefore just as important as the amount of time invested.",

      "One of the most effective ways to strengthen learning is [[retrieval practice]], which involves trying to remember information without immediately looking at the original material. For instance, after reading a chapter, a student can close the book and explain its main ideas from memory. This effort helps identify gaps in understanding and makes future recall more reliable. Another useful method is [[spaced repetition]], in which information is reviewed at gradually increasing intervals rather than all at once. These techniques are especially valuable when learning vocabulary, scientific concepts, or mathematical principles. Sleep also plays an important role because the brain continues processing and organising information during rest. In contrast, repeatedly studying without sufficient breaks can reduce concentration and make learning less efficient. Effective education therefore depends not only on how much students study, but also on how intelligently they organise their practice.",

      "Human intelligence is closely connected to learning, but it cannot be reduced to memory alone. Intelligence involves reasoning, problem-solving, adapting to unfamiliar situations, and understanding relationships between ideas. Researchers have developed different ways to study cognitive abilities, although measuring intelligence remains a complex issue. Some tests focus on logical reasoning and verbal skills, while others examine spatial understanding or working memory. However, test results cannot fully describe a person's creativity, emotional awareness, practical judgement, or potential for future development. Intelligence is also influenced by both biological factors and environmental conditions. Education, nutrition, social experiences, and opportunities for intellectual activity can all affect cognitive development. Consequently, scientists generally avoid treating intelligence as a completely fixed characteristic that determines everything a person can achieve.",

      "Ultimately, understanding memory and intelligence changes the way we think about education and personal development. Students are not simply containers that receive information; they actively construct knowledge through attention, practice, reflection, and meaningful connections. Teachers and learning platforms can support this process by encouraging active recall, providing useful feedback, and introducing opportunities to apply new knowledge. Individuals can also improve their learning habits by protecting their sleep, reducing unnecessary distractions, and reviewing material over time. Although people differ in their abilities and learning conditions, the brain retains a capacity for development throughout life. The most useful lesson from neuroscience may be that learning is not just about collecting information. It is about transforming information into understanding that can be remembered, questioned, and applied in new situations."
    ],
    translation: [
      "Inson miyasi ilm-fanga ma'lum bo'lgan eng murakkab tuzilmalardan biridir. Tananing qolgan qismiga nisbatan ancha yengil bo'lishiga qaramay, u harakatlarni boshqaradi, ma'lumotlarni qayta ishlaydi, his-tuyg'ularni yuzaga keltiradi va tajribadan o'rganish imkonini beradi. Uning eng ajoyib qobiliyatlaridan biri xotira bo'lib, u ma'lumotlarni kodlash, saqlash va keyinchalik qayta esga tushirish jarayonidir. Xotirasiz tanish yuzlarni aniqlash, tilni tushunish yoki qaror qabul qilish kabi kundalik faoliyatlar nihoyatda qiyinlashardi. Biroq xotira mukammal yozib olish tizimi emas. U diqqat, his-tuyg'ular, avvalgi tajribalar va ma'lumotlarning qanday tartiblanganiga bog'liq bo'lgan faol hamda o'zgaruvchan jarayondir. Shu sababli xotira qanday ishlashini tushunish odamlarga samaraliroq o'rganish strategiyalarini ishlab chiqish va inson intellektini yaxshiroq anglashga yordam beradi.",

      "Olimlar odatda xotiraning bir nechta turini farqlaydi. Qisqa muddatli xotira telefon raqamini yozib olish uchun yetarlicha vaqt davomida eslab turish kabi ma'lumotlarning cheklangan miqdorini qisqa vaqt saqlash imkonini beradi. Ishchi xotira esa vazifani bajarayotganda ma'lumotlarni vaqtincha saqlash va ular ustida amallar bajarish imkonini beradi. Masalan, matematik masalani yechish bir vaqtning o'zida sonlarni eslab qolish, ko'rsatmalarga amal qilish va mumkin bo'lgan javoblarni taqqoslashni talab qiladi. Uzoq muddatli xotira esa ma'lumotlarni ancha uzoq vaqt, ba'zan insonning butun umri davomida saqlashi mumkin. Bu tizimlar birgalikda ishlaydi, lekin ular bir xil emas. Diqqat qaratilgan va mazmunli qayta ishlangan ma'lumotlarning uzoq muddatli xotiraning bir qismiga aylanish ehtimoli yuqoriroq. Bu sahifaga qayta-qayta qarash har doim ham haqiqiy tushunish yoki uzoq muddatli bilimga olib kelmasligini tushuntiradi.",

      "Xotiralarning shakllanishi neyronlar deb ataladigan nerv hujayralari o'rtasidagi aloqa bilan bog'liq. Bu hujayralar sinapslar deb ataladigan bog'lanishlar orqali ma'lumot uzatadi. Biz yangi narsani o'rganganimizda, ayrim neyronlar o'rtasidagi faollik shakllari kuchayishi yoki o'zgarishi mumkin. Bu jarayon neyroplastiklik bilan bog'liq bo'lib, u miyaning o'rganish va tajribaga javoban o'z aloqalarini qayta tashkil etish qobiliyatidir. Bu miya butun hayot davomida o'zgarmaydigan qat'iy tuzilma emasligini anglatadi. Biror ko'nikmani mashq qilish, til o'rganish yoki musiqa asbobini chalishni o'rganish vaqt o'tishi bilan neyron tarmoqlarga ta'sir qilishi mumkin. Biroq yaxshilanish takroriy shug'ullanish va to'g'ri mashq qilishni talab qiladi. Agar inson diqqatini jamlamasa yoki xatolarini tuzatmasa, biror faoliyatga ko'p soat sarflashning o'zi taraqqiyotni kafolatlamaydi. Shu sababli o'rganish sifati sarflangan vaqt miqdori kabi muhimdir.",

      "O'rganishni mustahkamlashning eng samarali usullaridan biri faol esga tushirish mashqi bo'lib, bunda inson dastlabki materialga darhol qaramasdan ma'lumotni xotirasidan qaytarishga harakat qiladi. Masalan, bobni o'qigandan keyin o'quvchi kitobni yopib, uning asosiy g'oyalarini xotirasidan tushuntirishi mumkin. Bu urinish tushunishdagi bo'shliqlarni aniqlashga yordam beradi va keyinchalik esga tushirishni ishonchliroq qiladi. Yana bir foydali usul — oraliqli takrorlash bo'lib, bunda ma'lumotlar bir martada ko'p o'rganish o'rniga asta-sekin uzayib boradigan vaqt oralig'ida takrorlanadi. Bu usullar ayniqsa lug'at, ilmiy tushunchalar yoki matematik tamoyillarni o'rganishda foydalidir. Uyqu ham muhim rol o'ynaydi, chunki dam olish paytida ham miya ma'lumotlarni qayta ishlash va tartibga solishda davom etadi. Aksincha, yetarli tanaffuslarsiz qayta-qayta o'qish diqqatni pasaytirishi va o'rganishni samarasiz qilishi mumkin. Demak, samarali ta'lim nafaqat o'quvchilar qancha o'qishiga, balki mashqlarini qanchalik oqilona tashkil etishiga ham bog'liq.",

      "Inson intellekti o'rganish bilan chambarchas bog'liq, ammo uni faqat xotiraga tenglashtirib bo'lmaydi. Intellekt mantiqiy fikrlash, muammolarni hal qilish, notanish vaziyatlarga moslashish va g'oyalar o'rtasidagi bog'liqliklarni tushunishni o'z ichiga oladi. Tadqiqotchilar kognitiv qobiliyatlarni o'rganishning turli usullarini ishlab chiqqan, garchi intellektni o'lchash murakkab masala bo'lib qolsa ham. Ayrim testlar mantiqiy fikrlash va nutq ko'nikmalariga, boshqalari esa fazoviy tushunish yoki ishchi xotiraga e'tibor qaratadi. Biroq test natijalari insonning ijodkorligi, hissiy anglash qobiliyati, amaliy mulohazasi yoki kelajakda rivojlanish salohiyatini to'liq ifodalay olmaydi. Intellektga biologik omillar ham, atrof-muhit sharoitlari ham ta'sir qiladi. Ta'lim, ovqatlanish, ijtimoiy tajribalar va aqliy faoliyat imkoniyatlari kognitiv rivojlanishga ta'sir qilishi mumkin. Shu sababli olimlar intellektni inson erisha oladigan barcha narsani belgilaydigan mutlaqo o'zgarmas xususiyat sifatida ko'rishdan odatda qochadi.",

      "Oxir-oqibat, xotira va intellektni tushunish ta'lim hamda shaxsiy rivojlanish haqidagi fikrlarimizni o'zgartiradi. O'quvchilar shunchaki ma'lumot qabul qiladigan idishlar emas; ular diqqat, mashq, mulohaza va mazmunli bog'lanishlar orqali bilimni faol ravishda shakllantiradi. O'qituvchilar va ta'lim platformalari faol esga tushirishni rag'batlantirish, foydali fikr-mulohaza berish va yangi bilimlarni qo'llash imkoniyatlarini yaratish orqali bu jarayonni qo'llab-quvvatlashi mumkin. Shaxslar ham uyquni himoya qilish, keraksiz chalg'ituvchi omillarni kamaytirish va materiallarni vaqt davomida takrorlash orqali o'rganish odatlarini yaxshilashi mumkin. Insonlarning qobiliyatlari va o'rganish sharoitlari turlicha bo'lsa-da, miya butun hayot davomida rivojlanish imkoniyatini saqlab qoladi. Neyrofanlardan olinadigan eng foydali saboq shuki, o'rganish faqat ma'lumot to'plash emas. Bu ma'lumotni eslab qolish, savol ostiga qo'yish va yangi vaziyatlarda qo'llash mumkin bo'lgan tushunchaga aylantirishdir."
    ],
    vocab: [
      ["Short-term memory", "qisqa muddatli xotira"],
      ["Working memory", "ishchi xotira"],
      ["Long-term memory", "uzoq muddatli xotira"],
      ["neurons", "neyronlar"],
      ["synapses", "sinapslar"],
      ["neuroplasticity", "neyroplastiklik"],
      ["retrieval practice", "faol esga tushirish mashqi"],
      ["spaced repetition", "oraliqli takrorlash"],
      ["cognitive abilities", "kognitiv qobiliyatlar"],
      ["reasoning", "mantiqiy fikrlash"],
      ["problem-solving", "muammolarni hal qilish"],
      ["intellectual development", "aqliy rivojlanish"],
      ["concentration", "diqqatni jamlash"],
      ["lasting knowledge", "uzoq muddat saqlanadigan bilim"],
      ["environmental conditions", "atrof-muhit sharoitlari"]
    ],
    mcq: [
      {
        question: "What is the main idea of the passage?",
        options: [
          "Memory and intelligence are complex abilities that can be influenced by learning and experience",
          "Human intelligence depends entirely on short-term memory",
          "The brain stops developing after childhood"
        ],
        answer: 0
      },
      {
        question: "How is working memory different from long-term memory?",
        options: [
          "Working memory stores every experience permanently",
          "Working memory temporarily holds and manipulates information during tasks",
          "Working memory is only used during sleep"
        ],
        answer: 1
      },
      {
        question: "What does neuroplasticity demonstrate?",
        options: [
          "The brain cannot change after birth",
          "All people have identical neural connections",
          "The brain can reorganise its connections through learning and experience"
        ],
        answer: 2
      },
      {
        question: "Why is retrieval practice useful?",
        options: [
          "It encourages learners to recall information and identify gaps in understanding",
          "It removes the need to understand a subject",
          "It guarantees that information will never be forgotten"
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about intelligence tests?",
        options: [
          "They measure every aspect of a person's potential",
          "They provide information but cannot fully describe all human abilities",
          "They are completely unrelated to cognitive abilities"
        ],
        answer: 1
      },
      {
        question: "What is the writer's overall message about learning?",
        options: [
          "Studying for longer is always the most effective strategy",
          "Only naturally intelligent people can develop strong memories",
          "Effective learning requires active practice, understanding, and meaningful application"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The brain's ability to reorganise its connections through experience is called {{neuroplasticity}}.",
        "Trying to recall information without immediately checking the material is known as {{retrieval practice}}.",
        "Reviewing information at gradually increasing intervals is called {{spaced repetition}}.",
        "The brain's ability to develop throughout life is influenced by learning and {{environmental conditions}}."
      ]
    }
  },

  {
    id: "b2-28",
    level: "B2",
    title: "Discoveries That Changed Our Understanding of the World",
    text: [
      "Human history has been shaped not only by wars, political decisions, and economic changes, but also by scientific discoveries. Throughout the centuries, people have questioned explanations that once seemed unquestionable. They have investigated natural phenomena, examined living organisms, and developed new ways of understanding the universe. Some discoveries have gradually improved everyday life, while others have completely transformed humanity's view of its place in the world. Interestingly, scientific progress rarely happens because of one brilliant individual working alone. It usually develops through years of observation, experimentation, disagreement, and cooperation. A discovery may begin with a simple question, but its consequences can influence medicine, technology, education, and society for generations.",

      "One of the most influential changes in scientific thinking came from the development of the scientific method. Instead of accepting traditional explanations without examination, researchers began to emphasise [[systematic observation]], experimentation, and evidence. This approach encouraged people to test ideas rather than simply defend existing beliefs. The work of scientists such as Galileo Galilei helped challenge established views about the movement of celestial bodies. Later, Isaac Newton's laws of motion and gravity provided a powerful framework for explaining physical events on Earth and in space. Although scientific theories can be revised when new evidence appears, this does not make science unreliable. On the contrary, the willingness to question earlier conclusions is one of its greatest strengths. Knowledge becomes more accurate because explanations must remain open to examination.",

      "Another major transformation occurred when scientists discovered the importance of microorganisms. For centuries, many people had little understanding of how infectious diseases spread. The development of [[germ theory]] demonstrated that particular microorganisms could cause certain illnesses. Researchers such as Louis Pasteur and Robert Koch contributed to this change in medical understanding. Their work influenced sanitation, food safety, vaccination, and modern healthcare. The discovery of antibiotics later provided doctors with powerful tools against many bacterial infections. These advances significantly improved human health, although they did not eliminate every disease. The growing problem of [[antibiotic resistance]] now demonstrates that medical progress can create new challenges when treatments are used irresponsibly. Scientific knowledge must therefore be accompanied by careful public policy and responsible behaviour.",

      "The discovery of the structure of DNA introduced another revolutionary perspective on life itself. Scientists established that DNA carries [[genetic information]] that helps determine how living organisms develop and function. This understanding created new opportunities in genetics, agriculture, medicine, and criminal investigation. Researchers can now identify certain inherited conditions, study relationships between organisms, and investigate possible treatments for genetic diseases. However, the ability to influence biological processes also raises difficult ethical questions. For example, should scientists be allowed to modify human genes to prevent inherited illnesses? What happens if advanced treatments are available only to wealthy individuals? These questions show that scientific discoveries do not exist separately from society. Their consequences depend partly on how governments, institutions, and individuals decide to use them.",

      "Our understanding of the universe has also changed dramatically. Earlier generations often viewed Earth as the central point of existence, but astronomical observations gradually revealed a much larger and more complex reality. Scientists discovered that Earth is one planet among several orbiting the Sun, which is itself one star in a vast galaxy. Modern telescopes have allowed researchers to observe distant galaxies, investigate black holes, and identify planets beyond our solar system. The development of [[space exploration]] has also created opportunities to study the Moon, Mars, and other celestial bodies directly. These discoveries have expanded our knowledge while raising new questions about the possibility of life elsewhere. They also remind humanity that many things once considered impossible can become subjects of serious scientific investigation.",

      "Despite these achievements, scientific progress is not simply a collection of successful experiments and technological inventions. Discoveries can be misunderstood, misused, or distributed unfairly. New technologies may improve living standards while creating environmental problems or increasing social inequality. In addition, scientific explanations sometimes conflict with cultural expectations or established interests, making public acceptance difficult. This is why [[scientific literacy]] is increasingly important. People do not need to become professional researchers, but they should be able to evaluate evidence, recognise uncertainty, and distinguish reliable information from misleading claims. Ultimately, the greatest value of science may not be the number of questions it has answered, but its ability to teach us how to ask better questions. Every major discovery opens new possibilities, reminding us that understanding the world is an ongoing process rather than a finished achievement."
    ],
    translation: [
      "Insoniyat tarixi nafaqat urushlar, siyosiy qarorlar va iqtisodiy o'zgarishlar, balki ilmiy kashfiyotlar orqali ham shakllangan. Asrlar davomida odamlar bir vaqtlar shubhasiz deb hisoblangan tushuntirishlarni savol ostiga qo'yishgan. Ular tabiiy hodisalarni o'rganishgan, tirik organizmlarni tekshirishgan va koinotni anglashning yangi usullarini ishlab chiqishgan. Ayrim kashfiyotlar kundalik hayotni asta-sekin yaxshilagan bo'lsa, boshqalari insoniyatning dunyodagi o'rni haqidagi tasavvurini butunlay o'zgartirgan. Qizig'i shundaki, ilmiy taraqqiyot kamdan-kam hollarda yolg'iz ishlayotgan bitta daho tufayli yuz beradi. Odatda u yillar davom etadigan kuzatish, tajriba, bahs-munozara va hamkorlik natijasida rivojlanadi. Kashfiyot oddiy savoldan boshlanishi mumkin, ammo uning oqibatlari tibbiyot, texnologiya, ta'lim va jamiyatga avlodlar davomida ta'sir ko'rsatishi mumkin.",

      "Ilmiy tafakkurdagi eng ta'sirchan o'zgarishlardan biri ilmiy metodning rivojlanishi bo'ldi. An'anaviy tushuntirishlarni tekshirmasdan qabul qilish o'rniga, tadqiqotchilar tizimli kuzatish, tajriba va dalillarga katta ahamiyat bera boshlashdi. Bu yondashuv odamlarni mavjud e'tiqodlarni shunchaki himoya qilish o'rniga g'oyalarni sinab ko'rishga undadi. Galileo Galiley kabi olimlarning ishlari osmon jismlarining harakati haqidagi avvalgi qarashlarga qarshi chiqishga yordam berdi. Keyinchalik Isaak Nyutonning harakat va tortishish qonunlari Yerdagi hamda koinotdagi fizik hodisalarni tushuntirish uchun kuchli asos yaratdi. Yangi dalillar paydo bo'lganda ilmiy nazariyalar qayta ko'rib chiqilishi mumkin, ammo bu ilm-fanni ishonchsiz qilmaydi. Aksincha, avvalgi xulosalarni shubha ostiga qo'yishga tayyorlik uning eng katta kuchlaridan biridir. Tushuntirishlar tekshiruv uchun ochiq bo'lgani sababli bilim yanada aniqroq bo'lib boradi.",

      "Yana bir katta o'zgarish olimlar mikroorganizmlarning ahamiyatini kashf etganida yuz berdi. Asrlar davomida ko'pchilik yuqumli kasalliklar qanday tarqalishi haqida yetarli tushunchaga ega bo'lmagan. Mikrob nazariyasining rivojlanishi muayyan mikroorganizmlar ayrim kasalliklarni keltirib chiqarishini ko'rsatdi. Lui Paster va Robert Kox kabi tadqiqotchilar tibbiy tushunchalardagi bu o'zgarishga hissa qo'shgan. Ularning ishlari sanitariya, oziq-ovqat xavfsizligi, emlash va zamonaviy sog'liqni saqlash tizimiga ta'sir ko'rsatdi. Keyinchalik antibiotiklarning kashf etilishi shifokorlarga ko'plab bakterial infeksiyalarga qarshi kuchli vositalarni taqdim etdi. Bu yutuqlar inson salomatligini sezilarli darajada yaxshiladi, garchi barcha kasalliklarni yo'q qilmagan bo'lsa ham. Antibiotiklarga chidamlilik muammosining kuchayishi davolash vositalari mas'uliyatsiz qo'llanganda tibbiy taraqqiyot yangi muammolarni ham keltirib chiqarishi mumkinligini ko'rsatmoqda. Shu sababli ilmiy bilimlar ehtiyotkor davlat siyosati va mas'uliyatli xatti-harakatlar bilan birga bo'lishi kerak.",

      "DNK tuzilishining kashf etilishi hayotning o'ziga nisbatan yana bir inqilobiy qarashni yuzaga keltirdi. Olimlar DNK tirik organizmlarning rivojlanishi va faoliyatiga yordam beradigan genetik ma'lumotni saqlashini aniqlashdi. Bu tushuncha genetika, qishloq xo'jaligi, tibbiyot va jinoyatlarni tergov qilish sohalarida yangi imkoniyatlar yaratdi. Tadqiqotchilar endi ayrim irsiy kasalliklarni aniqlashlari, organizmlar o'rtasidagi qarindoshlikni o'rganishlari va genetik kasalliklarni davolashning mumkin bo'lgan usullarini tekshirishlari mumkin. Biroq biologik jarayonlarga ta'sir o'tkazish qobiliyati murakkab axloqiy savollarni ham tug'diradi. Masalan, olimlarga irsiy kasalliklarning oldini olish uchun inson genlarini o'zgartirishga ruxsat berilishi kerakmi? Agar ilg'or davolash usullari faqat boy insonlar uchun mavjud bo'lsa, nima sodir bo'ladi? Bu savollar ilmiy kashfiyotlar jamiyatdan alohida mavjud emasligini ko'rsatadi. Ularning oqibatlari qisman hukumatlar, muassasalar va shaxslarning ulardan qanday foydalanishni tanlashiga bog'liq.",

      "Koinot haqidagi tushunchalarimiz ham keskin o'zgargan. Avvalgi avlodlar ko'pincha Yerni mavjudlikning markaziy nuqtasi deb tasavvur qilishgan, biroq astronomik kuzatishlar asta-sekin ancha katta va murakkab haqiqatni ochib berdi. Olimlar Yer Quyosh atrofida aylanadigan bir nechta sayyoralardan biri ekanini, Quyoshning o'zi esa ulkan galaktikadagi yulduzlardan biri ekanini aniqlashdi. Zamonaviy teleskoplar tadqiqotchilarga uzoq galaktiyalarni kuzatish, qora tuynuklarni o'rganish va Quyosh tizimidan tashqaridagi sayyoralarni aniqlash imkonini berdi. Koinotni tadqiq qilishning rivojlanishi Oy, Mars va boshqa osmon jismlarini bevosita o'rganish uchun ham imkoniyatlar yaratdi. Bu kashfiyotlar bilimlarimizni kengaytirish bilan birga, boshqa joylarda hayot mavjudligi ehtimoli haqida yangi savollarni ham tug'diradi. Ular bir vaqtlar imkonsiz deb hisoblangan ko'plab narsalar jiddiy ilmiy tadqiqot mavzusiga aylanishi mumkinligini ham eslatadi.",

      "Bu yutuqlarga qaramay, ilmiy taraqqiyot shunchaki muvaffaqiyatli tajribalar va texnologik ixtirolar to'plami emas. Kashfiyotlar noto'g'ri tushunilishi, noto'g'ri maqsadlarda ishlatilishi yoki adolatsiz taqsimlanishi mumkin. Yangi texnologiyalar turmush darajasini yaxshilash bilan birga ekologik muammolarni keltirib chiqarishi yoki ijtimoiy tengsizlikni kuchaytirishi mumkin. Bundan tashqari, ilmiy tushuntirishlar ba'zan madaniy qarashlar yoki mavjud manfaatlarga zid keladi va bu ularning jamoatchilik tomonidan qabul qilinishini qiyinlashtiradi. Shu sababli ilmiy savodxonlik tobora muhim ahamiyat kasb etmoqda. Odamlar professional tadqiqotchiga aylanishlari shart emas, ammo ular dalillarni baholay olishlari, noaniqlikni tan olishlari va ishonchli ma'lumotni chalg'ituvchi da'volardan ajrata olishlari kerak. Oxir-oqibat, ilm-fanning eng katta qadriyati u javob bergan savollar sonida emas, balki bizga yaxshiroq savollar berishni o'rgatish qobiliyatida bo'lishi mumkin. Har bir yirik kashfiyot yangi imkoniyatlarni ochadi va dunyoni anglash tugallangan yutuq emas, balki davom etadigan jarayon ekanini eslatadi."
    ],
    vocab: [
      ["systematic observation", "tizimli kuzatish"],
      ["germ theory", "mikrob nazariyasi"],
      ["antibiotic resistance", "antibiotiklarga chidamlilik"],
      ["genetic information", "genetik ma'lumot"],
      ["space exploration", "koinotni tadqiq qilish"],
      ["scientific literacy", "ilmiy savodxonlik"],
      ["natural phenomena", "tabiiy hodisalar"],
      ["scientific method", "ilmiy metod"],
      ["celestial bodies", "osmon jismlari"],
      ["experimentation", "tajriba o'tkazish"],
      ["infectious diseases", "yuqumli kasalliklar"],
      ["inherited conditions", "irsiy kasalliklar"],
      ["ethical questions", "axloqiy savollar"],
      ["astronomical observations", "astronomik kuzatishlar"],
      ["social inequality", "ijtimoiy tengsizlik"]
    ],
    mcq: [
      {
        question: "What is the central message of the passage?",
        options: [
          "Scientific discoveries have changed how people understand the world, but they also create new responsibilities",
          "Only a small number of famous scientists have contributed to human progress",
          "Modern technology has made further scientific research unnecessary"
        ],
        answer: 0
      },
      {
        question: "Why does the writer describe the scientific method as a strength?",
        options: [
          "It prevents scientists from changing their opinions",
          "It encourages explanations to be tested and revised when new evidence appears",
          "It allows researchers to avoid experimentation"
        ],
        answer: 1
      },
      {
        question: "What does the example of antibiotic resistance demonstrate?",
        options: [
          "All bacterial infections are impossible to treat",
          "Medical discoveries always produce positive results",
          "Scientific advances can create additional challenges if used irresponsibly"
        ],
        answer: 2
      },
      {
        question: "What concern is raised by genetic discoveries?",
        options: [
          "Advanced biological treatments may not be equally accessible to everyone",
          "DNA has no practical applications in medicine",
          "Scientists have stopped studying inherited conditions"
        ],
        answer: 0
      },
      {
        question: "How have astronomical discoveries influenced human thinking?",
        options: [
          "They proved that Earth is the only planet in existence",
          "They revealed that Earth is part of a much larger universe",
          "They demonstrated that space cannot be explored directly"
        ],
        answer: 1
      },
      {
        question: "What does the writer suggest about scientific literacy?",
        options: [
          "It is useful only for professional scientists",
          "It means accepting every scientific claim without question",
          "It helps ordinary people evaluate evidence and recognise misleading information"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The scientific approach emphasises experimentation, evidence, and {{systematic observation}}.",
        "The explanation that microorganisms cause certain illnesses is known as {{germ theory}}.",
        "DNA carries the {{genetic information}} that helps living organisms develop and function.",
        "The ability to evaluate evidence and recognise misleading claims is called {{scientific literacy}}."
      ]
    }
  },

  {
    id: "b2-29",
    level: "B2",
    title: "Is Economic Growth Always a Good Thing?",
    text: [
      "Economic growth is often presented as one of the most important goals of modern societies. Governments celebrate rising national income, businesses welcome expanding markets, and citizens hope that a stronger economy will create better opportunities. In general, economic growth refers to an increase in the production of goods and services within a country over time. It can support job creation, improve infrastructure, and provide governments with additional resources for education and healthcare. However, a growing economy does not automatically guarantee a better quality of life for everyone. The benefits may be distributed unevenly, while environmental damage and rising living costs can create new difficulties. This raises an important question: should economic success be measured only by how much a country produces, or should we also consider how people actually live?",

      "One of the most common ways to measure economic performance is [[Gross Domestic Product]] (GDP), which represents the total value of goods and services produced within a country during a particular period. When GDP increases, it generally indicates that economic activity is expanding. This can be a positive development because businesses may invest in new facilities, employ more workers, and introduce innovative products. Governments may also collect more tax revenue, allowing them to improve public services. Nevertheless, GDP has significant limitations. It does not directly measure happiness, personal freedom, income equality, or environmental quality. For example, a country may experience rapid economic expansion while a large proportion of its population struggles to afford housing. Therefore, GDP provides useful information, but it cannot tell the complete story of national progress.",

      "Another concern is the relationship between economic development and [[income inequality]]. Even when a country's total wealth increases, the additional income may flow mainly to people who already own businesses, property, or financial assets. Meanwhile, workers with lower salaries may experience little improvement in their living conditions. This situation can reduce social mobility and create frustration among communities that feel excluded from economic opportunities. Governments can respond through effective education systems, fair taxation, social protection, and policies that support employment. However, simply distributing money is not enough to solve every problem. People also need access to quality education, reliable healthcare, and opportunities to develop valuable skills. A successful economy should create conditions in which individuals from different backgrounds can participate in its development.",

      "Environmental consequences present another challenge. Industrial production, transportation, and energy consumption can increase [[carbon emissions]], contribute to air pollution, and place pressure on natural resources. Economic growth based on unlimited consumption may therefore damage the very environment that future generations will depend on. Some countries are attempting to address this problem through [[sustainable development]], which aims to improve living standards without destroying the natural systems that support human life. Investments in renewable energy, efficient public transport, and environmentally responsible manufacturing can create employment while reducing environmental harm. However, these changes require financial resources, long-term planning, and cooperation between governments and private businesses. Sustainable development is not simply about protecting nature; it is also about building an economy that can remain productive over time.",

      "Some economists argue that economic growth remains essential because it gives societies the resources needed to address poverty, disease, and other serious problems. Without productive industries and reliable employment, governments may struggle to finance public services or invest in research. Others point out that endless expansion may not be realistic on a planet with limited natural resources. They argue that societies should focus more on well-being, efficiency, and responsible consumption rather than measuring success through increasing production alone. These perspectives do not necessarily contradict each other. Economic growth can be valuable when it improves people's lives, but its benefits depend on the decisions made by institutions, businesses, and consumers. The challenge is to ensure that economic activity serves human needs instead of becoming an objective in itself.",

      "Ultimately, the question is not whether economic growth is good or bad, but what kind of growth societies should pursue. A country should consider whether new industries provide decent employment, whether public services become more accessible, and whether natural resources are being used responsibly. Measures such as life expectancy, educational achievement, environmental quality, and access to essential services can provide a broader picture of progress. Economic statistics remain important, but they should be considered alongside the experiences of ordinary people. A truly successful economy is not simply one that becomes larger every year. It is one that creates meaningful opportunities, reduces unnecessary hardship, and protects the conditions required for future generations to live well."
    ],
    translation: [
      "Iqtisodiy o'sish ko'pincha zamonaviy jamiyatlarning eng muhim maqsadlaridan biri sifatida taqdim etiladi. Hukumatlar milliy daromadning oshishini nishonlaydi, bizneslar kengayayotgan bozorlarni mamnuniyat bilan kutib oladi, fuqarolar esa kuchliroq iqtisodiyot yaxshiroq imkoniyatlar yaratishiga umid qiladi. Umuman olganda, iqtisodiy o'sish mamlakatda ma'lum vaqt davomida ishlab chiqariladigan tovarlar va xizmatlar hajmining ortishini anglatadi. U yangi ish o'rinlarini yaratish, infratuzilmani yaxshilash va hukumatlarga ta'lim hamda sog'liqni saqlash uchun qo'shimcha resurslar taqdim etishda yordam berishi mumkin. Biroq o'sayotgan iqtisodiyot avtomatik ravishda hamma uchun yaxshiroq hayot sifatini kafolatlamaydi. Foydalar notekis taqsimlanishi mumkin, ekologik zarar va yashash xarajatlarining oshishi esa yangi qiyinchiliklarni yuzaga keltiradi. Bu muhim savolni tug'diradi: iqtisodiy muvaffaqiyat faqat mamlakat qancha mahsulot ishlab chiqarishi bilan o'lchanishi kerakmi yoki odamlarning amalda qanday yashashini ham hisobga olishimiz kerakmi?",

      "Iqtisodiy samaradorlikni o'lchashning eng keng tarqalgan usullaridan biri yalpi ichki mahsulot (GDP) bo'lib, u muayyan davrda mamlakat ichida ishlab chiqarilgan tovarlar va xizmatlarning umumiy qiymatini ifodalaydi. GDP oshganda, odatda iqtisodiy faollik kengayayotganini bildiradi. Bu ijobiy rivojlanish bo'lishi mumkin, chunki korxonalar yangi obyektlarga sarmoya kiritishi, ko'proq ishchi yollashi va innovatsion mahsulotlarni joriy qilishi mumkin. Hukumatlar ham ko'proq soliq daromadi yig'ib, davlat xizmatlarini yaxshilashi mumkin. Shunga qaramay, GDPning sezilarli cheklovlari bor. U baxt, shaxsiy erkinlik, daromadlar tengligi yoki ekologik sifatni bevosita o'lchamaydi. Masalan, mamlakat iqtisodiyoti tez kengayayotgan bir paytda aholining katta qismi uy-joy xarajatlarini qoplashda qiynalishi mumkin. Shu sababli GDP foydali ma'lumot beradi, ammo milliy taraqqiyotning to'liq manzarasini ko'rsata olmaydi.",

      "Yana bir muammo iqtisodiy rivojlanish va daromadlar tengsizligi o'rtasidagi munosabatdir. Mamlakatning umumiy boyligi ortgan taqdirda ham qo'shimcha daromad asosan biznes, mulk yoki moliyaviy aktivlarga egalik qiladigan insonlarga borib tushishi mumkin. Shu bilan birga, kamroq maosh oladigan ishchilar turmush sharoitida deyarli hech qanday yaxshilanishni sezmasligi mumkin. Bu holat ijtimoiy harakatchanlikni kamaytirib, iqtisodiy imkoniyatlardan chetda qolganini his qiladigan jamoalarda norozilikni yuzaga keltirishi mumkin. Hukumatlar samarali ta'lim tizimlari, adolatli soliqqa tortish, ijtimoiy himoya va bandlikni qo'llab-quvvatlovchi siyosat orqali javob berishi mumkin. Biroq shunchaki pul taqsimlash barcha muammolarni hal qilish uchun yetarli emas. Odamlarga sifatli ta'lim, ishonchli tibbiy xizmat va qimmatli ko'nikmalarni rivojlantirish imkoniyatlari ham kerak. Muvaffaqiyatli iqtisodiyot turli kelib chiqishga ega insonlar uning rivojlanishida ishtirok eta oladigan sharoitlarni yaratishi kerak.",

      "Ekologik oqibatlar yana bir muammoni yuzaga keltiradi. Sanoat ishlab chiqarishi, transport va energiya iste'moli uglerod chiqindilarini ko'paytirishi, havoni ifloslantirishi va tabiiy resurslarga bosim o'tkazishi mumkin. Shu sababli cheksiz iste'molga asoslangan iqtisodiy o'sish kelajak avlodlar tayanadigan atrof-muhitga zarar yetkazishi mumkin. Ayrim mamlakatlar bu muammoni inson hayotini qo'llab-quvvatlaydigan tabiiy tizimlarni yo'q qilmasdan turmush darajasini yaxshilashga qaratilgan barqaror rivojlanish orqali hal qilishga urinmoqda. Qayta tiklanuvchi energiya, samarali jamoat transporti va ekologik mas'uliyatli ishlab chiqarishga sarmoya kiritish atrof-muhitga zararni kamaytirish bilan birga ish o'rinlarini ham yaratishi mumkin. Biroq bu o'zgarishlar moliyaviy resurslar, uzoq muddatli rejalashtirish va hukumatlar hamda xususiy bizneslar o'rtasidagi hamkorlikni talab qiladi. Barqaror rivojlanish faqat tabiatni himoya qilish emas; u vaqt o'tishi bilan ham samarali bo'lib qoladigan iqtisodiyotni qurishdir.",

      "Ayrim iqtisodchilar iqtisodiy o'sish zarurligini ta'kidlaydi, chunki u jamiyatlarga qashshoqlik, kasallik va boshqa jiddiy muammolarni hal qilish uchun resurslar beradi. Samarali sanoat va ishonchli bandlik bo'lmasa, hukumatlar davlat xizmatlarini moliyalashtirish yoki tadqiqotlarga sarmoya kiritishda qiynalishi mumkin. Boshqalar esa tabiiy resurslari cheklangan sayyorada cheksiz kengayish real bo'lmasligi mumkinligini ta'kidlaydi. Ularning fikricha, jamiyatlar muvaffaqiyatni faqat ishlab chiqarishning ortishi bilan o'lchash o'rniga farovonlik, samaradorlik va mas'uliyatli iste'molga ko'proq e'tibor qaratishi kerak. Bu qarashlar bir-biriga mutlaqo zid emas. Iqtisodiy o'sish insonlar hayotini yaxshilaganda qadrli bo'lishi mumkin, biroq uning foydasi muassasalar, bizneslar va iste'molchilar qabul qiladigan qarorlarga bog'liq. Muammo iqtisodiy faoliyatning o'z-o'zidan maqsadga aylanib qolmasdan, inson ehtiyojlariga xizmat qilishini ta'minlashdir.",

      "Oxir-oqibat, savol iqtisodiy o'sish yaxshi yoki yomon ekanida emas, balki jamiyatlar qanday o'sishni maqsad qilishi kerakligidadir. Mamlakat yangi sanoat tarmoqlari munosib ish o'rinlarini yaratayaptimi, davlat xizmatlari yanada qulaylashyaptimi va tabiiy resurslardan mas'uliyat bilan foydalanilyaptimi, degan savollarni hisobga olishi kerak. O'rtacha umr ko'rish davomiyligi, ta'limdagi yutuqlar, ekologik sifat va asosiy xizmatlardan foydalanish imkoniyati kabi ko'rsatkichlar taraqqiyotning kengroq manzarasini taqdim etishi mumkin. Iqtisodiy statistika muhimligicha qoladi, ammo u oddiy insonlarning hayotiy tajribasi bilan birgalikda ko'rib chiqilishi kerak. Haqiqatan muvaffaqiyatli iqtisodiyot har yili shunchaki kattalashib boradigan iqtisodiyot emas. U mazmunli imkoniyatlar yaratadigan, keraksiz qiyinchiliklarni kamaytiradigan va kelajak avlodlarning yaxshi yashashi uchun zarur sharoitlarni himoya qiladigan iqtisodiyotdir."
    ],
    vocab: [
      ["Gross Domestic Product", "yalpi ichki mahsulot"],
      ["income inequality", "daromadlar tengsizligi"],
      ["carbon emissions", "uglerod chiqindilari"],
      ["sustainable development", "barqaror rivojlanish"],
      ["quality of life", "hayot sifati"],
      ["economic performance", "iqtisodiy samaradorlik"],
      ["tax revenue", "soliq daromadi"],
      ["social mobility", "ijtimoiy harakatchanlik"],
      ["public services", "davlat xizmatlari"],
      ["natural resources", "tabiiy resurslar"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["long-term planning", "uzoq muddatli rejalashtirish"],
      ["productive industries", "samarali sanoat tarmoqlari"],
      ["responsible consumption", "mas'uliyatli iste'mol"],
      ["living standards", "turmush darajasi"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Economic growth should be stopped in every country",
          "Economic growth is valuable, but its benefits and consequences must be considered",
          "GDP is the only reliable way to measure national success"
        ],
        answer: 1
      },
      {
        question: "What is one important limitation of GDP?",
        options: [
          "It does not directly measure factors such as happiness or environmental quality",
          "It measures only the income of wealthy individuals",
          "It cannot indicate changes in economic activity"
        ],
        answer: 0
      },
      {
        question: "Why can income inequality remain high during economic growth?",
        options: [
          "All citizens receive exactly the same income",
          "Economic growth always reduces employment",
          "Additional wealth may mainly benefit people who already own assets"
        ],
        answer: 2
      },
      {
        question: "How can sustainable development benefit society?",
        options: [
          "By eliminating the need for economic activity",
          "By improving living standards while protecting natural systems",
          "By encouraging unlimited consumption"
        ],
        answer: 1
      },
      {
        question: "What do the different economic perspectives in paragraph five suggest?",
        options: [
          "Economic growth and human well-being are necessarily incompatible",
          "Natural resources have no influence on economic development",
          "Economic growth can be useful, but its purpose and consequences matter"
        ],
        answer: 2
      },
      {
        question: "Which statement best reflects the writer's conclusion?",
        options: [
          "A successful economy should create opportunities and protect future generations",
          "A country's success depends entirely on the size of its GDP",
          "Environmental protection should always be separated from economic policy"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The total value of goods and services produced within a country is measured by {{Gross Domestic Product}}.",
        "Unequal distribution of income across a population is known as {{income inequality}}.",
        "Economic progress that protects natural systems is associated with {{sustainable development}}.",
        "Using goods and services carefully while considering their wider effects is called {{responsible consumption}}."
      ]
    }
  },

  {
    id: "b2-30",
    level: "B2",
    title: "The Challenge of Building a Sustainable World",
    text: [
      "For much of modern history, economic development has been closely connected to industrial expansion, technological progress, and increasing consumption. These changes have improved living standards for millions of people, providing better housing, transportation, healthcare, and access to information. However, the same model of development has placed considerable pressure on the natural environment. Forests have disappeared, oceans have become polluted, and the demand for energy and raw materials continues to increase. Scientists warn that many ecosystems cannot recover if human activities exceed their natural limits. This situation has encouraged governments, businesses, and communities to reconsider what progress should look like. The concept of [[sustainability]] offers a different approach: improving human well-being while protecting the resources and natural systems that future generations will depend on.",

      "One of the central challenges is changing how societies produce and consume energy. For decades, many economies have relied heavily on [[fossil fuels]], including coal, oil, and natural gas. Although these sources have supported industrial development, burning them releases greenhouse gases that contribute to climate change. Moving towards [[renewable energy]] is therefore an important part of building a sustainable future. Solar panels, wind turbines, and hydropower systems can generate electricity with much lower direct emissions. Nevertheless, the transition is not simple. Renewable sources can depend on weather conditions, and electricity systems require reliable storage and distribution. Countries must invest in modern infrastructure, improve energy efficiency, and ensure that cleaner energy remains affordable. A successful transition requires long-term planning rather than quick promises.",

      "Another important issue concerns the way products are manufactured, used, and discarded. Traditional economic systems often follow a [[linear economy]] model: natural resources are extracted, converted into products, consumed, and eventually thrown away. This approach creates enormous amounts of waste and encourages unnecessary consumption. An alternative is the [[circular economy]], which aims to keep materials in use for as long as possible. Products can be designed to last longer, repaired instead of replaced, and recycled when their original purpose has ended. Businesses can also develop systems for reusing packaging and recovering valuable materials. However, recycling alone cannot solve the problem if people continue purchasing more than they need. Sustainable production must be combined with responsible consumption and better product design.",

      "Cities will play a particularly important role in this transformation because a large proportion of the world's population lives in urban areas. Poorly planned cities can suffer from traffic congestion, air pollution, housing shortages, and inefficient energy use. In contrast, [[sustainable cities]] are designed to make everyday life healthier and more resource-efficient. Reliable public transportation can reduce dependence on private cars, while safe walking and cycling routes encourage people to choose cleaner forms of travel. Green spaces can improve air quality, provide places for recreation, and help cities manage extreme temperatures. Modern buildings can also use less electricity through better insulation and efficient heating systems. These improvements require investment, but they can reduce long-term costs and make urban communities more comfortable and resilient.",

      "Building a sustainable world also involves questions of fairness. Developing countries may need additional energy, infrastructure, and industrial capacity to improve living conditions. However, they may have fewer financial resources to invest in expensive environmental technologies. At the same time, wealthier countries have historically contributed a significant share of global emissions. This creates a debate about [[climate justice]] and the responsibility of different nations. International cooperation can help through financial support, technology sharing, and agreements that encourage countries to reduce pollution. Yet global commitments are effective only when they lead to practical action. Local communities, scientists, businesses, and governments must all participate. Environmental policies are more likely to succeed when people understand their purpose and believe that the costs and benefits are distributed fairly.",

      "Ultimately, sustainability is not a single invention or a project that can be completed within a few years. It requires changes in technology, economic systems, public policy, and individual behaviour. Governments must create clear environmental standards, companies should consider the long-term effects of their products, and consumers can make more thoughtful decisions about what they buy and use. Education is equally important because people need to understand how their choices influence the wider world. There will be disagreements about priorities, costs, and the speed of change, but avoiding difficult decisions may make future problems more expensive. A sustainable society is not one that refuses development. It is one that recognises the limits of natural resources and finds intelligent ways to improve human life within those limits. The challenge is not simply to leave a cleaner planet behind, but to build a world in which both people and nature can thrive."
    ],
    translation: [
      "Zamonaviy tarixning katta qismida iqtisodiy rivojlanish sanoatning kengayishi, texnologik taraqqiyot va iste'molning ortishi bilan chambarchas bog'liq bo'lgan. Bu o'zgarishlar millionlab insonlarning turmush darajasini yaxshilab, ularga yaxshiroq uy-joy, transport, tibbiy xizmat va axborotdan foydalanish imkoniyatlarini taqdim etdi. Biroq ayni rivojlanish modeli tabiiy muhitga katta bosim o'tkazdi. O'rmonlar yo'qolmoqda, okeanlar ifloslanmoqda, energiya va xomashyoga bo'lgan talab esa ortishda davom etmoqda. Olimlar inson faoliyati tabiiy chegaralardan oshib ketsa, ko'plab ekotizimlar tiklana olmasligi haqida ogohlantirmoqda. Bu vaziyat hukumatlar, bizneslar va jamoalarni taraqqiyot qanday ko'rinishda bo'lishi kerakligini qayta ko'rib chiqishga undadi. Barqarorlik tushunchasi boshqacha yondashuvni taklif qiladi: kelajak avlodlar tayanadigan resurslar va tabiiy tizimlarni himoya qilgan holda inson farovonligini yaxshilash.",

      "Asosiy muammolardan biri jamiyatlarning energiya ishlab chiqarish va iste'mol qilish usulini o'zgartirishdir. O'nlab yillar davomida ko'plab iqtisodiyotlar ko'mir, neft va tabiiy gaz kabi qazilma yoqilg'ilarga katta darajada tayanib kelgan. Bu manbalar sanoat rivojlanishini qo'llab-quvvatlagan bo'lsa-da, ularni yoqish iqlim o'zgarishiga hissa qo'shadigan issiqxona gazlarini chiqaradi. Shu sababli qayta tiklanuvchi energiyaga o'tish barqaror kelajakni qurishning muhim qismidir. Quyosh panellari, shamol turbinalari va gidroenergetika tizimlari to'g'ridan-to'g'ri chiqindilarni ancha kamaytirgan holda elektr energiyasi ishlab chiqarishi mumkin. Shunga qaramay, bu o'tish oson emas. Qayta tiklanuvchi manbalar ob-havo sharoitlariga bog'liq bo'lishi mumkin, elektr tizimlari esa ishonchli energiya saqlash va taqsimlash imkoniyatlarini talab qiladi. Mamlakatlar zamonaviy infratuzilmaga sarmoya kiritishi, energiya samaradorligini oshirishi va toza energiya hamyonbop bo'lib qolishini ta'minlashi kerak. Muvaffaqiyatli o'tish shoshilinch va'dalarni emas, uzoq muddatli rejalashtirishni talab qiladi.",

      "Yana bir muhim masala mahsulotlarning qanday ishlab chiqarilishi, ishlatilishi va tashlab yuborilishiga bog'liq. An'anaviy iqtisodiy tizimlar ko'pincha chiziqli iqtisodiyot modeliga amal qiladi: tabiiy resurslar qazib olinadi, mahsulotlarga aylantiriladi, iste'mol qilinadi va oxir-oqibat tashlab yuboriladi. Bu yondashuv juda ko'p chiqindi hosil qiladi va keraksiz iste'molni rag'batlantiradi. Muqobil yondashuv — materiallarni imkon qadar uzoq vaqt foydalanishda saqlashga qaratilgan aylanma iqtisodiyotdir. Mahsulotlar uzoqroq xizmat qiladigan qilib loyihalashtirilishi, yangisiga almashtirish o'rniga ta'mirlanishi va dastlabki vazifasi tugagach qayta ishlanishi mumkin. Bizneslar qadoqlarni qayta ishlatish va qimmatli materiallarni qayta olish tizimlarini ham rivojlantirishi mumkin. Biroq odamlar ehtiyojidan ortiq mahsulot sotib olishda davom etsa, faqat qayta ishlash muammoni hal qila olmaydi. Barqaror ishlab chiqarish mas'uliyatli iste'mol va yaxshiroq mahsulot dizayni bilan birga bo'lishi kerak.",

      "Dunyo aholisining katta qismi shaharlarda yashagani sababli shaharlar bu o'zgarishda alohida muhim rol o'ynaydi. Noto'g'ri rejalashtirilgan shaharlar tirbandlik, havo ifloslanishi, uy-joy yetishmovchiligi va energiyadan samarasiz foydalanish muammolariga duch kelishi mumkin. Aksincha, barqaror shaharlar kundalik hayotni sog'lomroq va resurslardan foydalanish jihatidan samaraliroq qilish uchun loyihalashtiriladi. Ishonchli jamoat transporti shaxsiy avtomobillarga qaramlikni kamaytirishi, xavfsiz piyoda va velosiped yo'llari esa odamlarni tozaroq transport turlarini tanlashga undashi mumkin. Yashil hududlar havo sifatini yaxshilaydi, dam olish joylarini yaratadi va shaharlarga keskin haroratlarni boshqarishda yordam beradi. Zamonaviy binolar ham yaxshiroq issiqlik izolyatsiyasi va samarali isitish tizimlari orqali kamroq elektr energiyasi sarflashi mumkin. Bu yaxshilanishlar sarmoya talab qiladi, ammo uzoq muddatli xarajatlarni kamaytirib, shahar jamoalarini qulayroq va bardoshliroq qilishi mumkin.",

      "Barqaror dunyoni qurish adolat masalalarini ham o'z ichiga oladi. Rivojlanayotgan mamlakatlarga turmush sharoitini yaxshilash uchun qo'shimcha energiya, infratuzilma va sanoat salohiyati kerak bo'lishi mumkin. Biroq ularda qimmat ekologik texnologiyalarga sarmoya kiritish uchun moliyaviy resurslar kamroq bo'lishi mumkin. Shu bilan birga, boyroq mamlakatlar tarixan global chiqindilarning katta qismiga hissa qo'shgan. Bu iqlim adolati va turli mamlakatlarning mas'uliyati haqida munozaralarni yuzaga keltiradi. Xalqaro hamkorlik moliyaviy yordam, texnologiyalarni almashish va mamlakatlarni ifloslanishni kamaytirishga undovchi kelishuvlar orqali yordam berishi mumkin. Biroq global majburiyatlar amaliy harakatga aylangandagina samarali bo'ladi. Mahalliy jamoalar, olimlar, bizneslar va hukumatlarning barchasi ishtirok etishi kerak. Odamlar ekologik siyosatning maqsadini tushunsa va xarajatlar hamda foydalar adolatli taqsimlanayotganiga ishonsa, bunday siyosat muvaffaqiyatli bo'lish ehtimoli yuqoriroq.",

      "Oxir-oqibat, barqarorlik bitta ixtiro yoki bir necha yil ichida yakunlanadigan loyiha emas. U texnologiya, iqtisodiy tizimlar, davlat siyosati va shaxsiy xatti-harakatlardagi o'zgarishlarni talab qiladi. Hukumatlar aniq ekologik standartlarni yaratishi, kompaniyalar mahsulotlarining uzoq muddatli oqibatlarini hisobga olishi, iste'molchilar esa nimani sotib olish va ishlatish borasida puxtaroq qarorlar qabul qilishi kerak. Ta'lim ham xuddi shunday muhim, chunki odamlar o'z tanlovlari kengroq dunyoga qanday ta'sir qilishini tushunishlari kerak. Ustuvor vazifalar, xarajatlar va o'zgarish tezligi haqida kelishmovchiliklar bo'lishi tabiiy, biroq qiyin qarorlardan qochish kelajakdagi muammolarni yanada qimmatga tushirishi mumkin. Barqaror jamiyat rivojlanishni rad etadigan jamiyat emas. U tabiiy resurslarning chegaralarini tan oladigan va shu chegaralar doirasida inson hayotini yaxshilashning oqilona usullarini topadigan jamiyatdir. Muammo shunchaki ortda tozaroq sayyora qoldirish emas, balki insonlar va tabiat birgalikda ravnaq topa oladigan dunyoni qurishdir."
    ],
    vocab: [
      ["sustainability", "barqarorlik"],
      ["fossil fuels", "qazilma yoqilg'ilar"],
      ["renewable energy", "qayta tiklanuvchi energiya"],
      ["linear economy", "chiziqli iqtisodiyot"],
      ["circular economy", "aylanma iqtisodiyot"],
      ["sustainable cities", "barqaror shaharlar"],
      ["climate justice", "iqlim adolati"],
      ["natural resources", "tabiiy resurslar"],
      ["industrial expansion", "sanoatning kengayishi"],
      ["greenhouse gases", "issiqxona gazlari"],
      ["energy efficiency", "energiya samaradorligi"],
      ["raw materials", "xomashyo"],
      ["environmental standards", "ekologik standartlar"],
      ["long-term effects", "uzoq muddatli oqibatlar"],
      ["international cooperation", "xalqaro hamkorlik"]
    ],
    mcq: [
      {
        question: "What is the main purpose of the passage?",
        options: [
          "To argue that economic development should completely stop",
          "To explain the challenges and principles involved in building a sustainable world",
          "To show that renewable energy can solve every environmental problem"
        ],
        answer: 1
      },
      {
        question: "Why is the transition to renewable energy challenging?",
        options: [
          "Renewable energy sources produce more emissions than coal",
          "Every country already has sufficient energy storage systems",
          "It requires investment, reliable storage, infrastructure, and long-term planning"
        ],
        answer: 2
      },
      {
        question: "What is the main difference between a linear and a circular economy?",
        options: [
          "A circular economy aims to keep materials in use for longer instead of discarding them",
          "A linear economy depends entirely on renewable energy",
          "A circular economy encourages people to purchase more disposable products"
        ],
        answer: 0
      },
      {
        question: "How can sustainable cities improve everyday life?",
        options: [
          "By replacing all public transportation with private cars",
          "By encouraging cleaner transport, green spaces, and efficient buildings",
          "By removing parks to create more industrial areas"
        ],
        answer: 1
      },
      {
        question: "Why is climate justice an important issue?",
        options: [
          "All countries have contributed equally to historical emissions",
          "Developing countries do not need modern infrastructure",
          "Countries have different resources, responsibilities, and capacities to address climate change"
        ],
        answer: 2
      },
      {
        question: "What does the writer believe sustainability ultimately requires?",
        options: [
          "Coordinated changes in technology, policy, economic systems, and individual behaviour",
          "A complete rejection of technological progress",
          "Leaving environmental decisions entirely to individual consumers"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The principle of improving human well-being while protecting future resources is called {{sustainability}}.",
        "An economic system that aims to keep materials in use for as long as possible is a {{circular economy}}.",
        "The transition towards cleaner energy includes investment in {{renewable energy}}.",
        "The debate about different countries' environmental responsibilities is connected to {{climate justice}}."
      ]
    }
  },

  {
    id: "b2-31",
    level: "B2",
    title: "Why Some Nations Develop Faster Than Others",
    text: [
      "Around the world, countries differ significantly in their levels of economic and social development. Some have built advanced industries, reliable infrastructure, and strong education systems, while others continue to struggle with poverty, limited employment, and inadequate public services. These differences are often discussed as if they were simply the result of how hard a population works. In reality, national development is influenced by a much wider range of factors, many of which are connected to history, institutions, geography, and international relationships. Understanding these differences is important because it helps explain why certain societies make progress more quickly than others. It also challenges the assumption that every country can follow exactly the same path towards prosperity.",

      "One major factor is the quality of a country's [[institutions]]. Governments, courts, public organisations, and regulatory systems influence how resources are managed and how decisions are made. When institutions are transparent and reliable, businesses are more likely to invest, citizens can have greater confidence in public services, and public money can be used more effectively. In contrast, corruption, political instability, and weak administration may discourage investment and prevent important projects from being completed. [[Political stability]] can also create conditions for long-term planning, although stability alone does not guarantee good governance. What matters is whether institutions are capable of protecting rights, enforcing fair rules, and responding to the needs of society. Strong institutions can therefore support development by creating an environment in which individuals and businesses have opportunities to succeed.",

      "Education is another essential factor. Countries that invest in schools, universities, vocational training, and scientific research often develop a more skilled workforce. Education improves people's ability to solve problems, use technology, and create new products and services. It can also increase [[human capital]], which refers to the knowledge, skills, and abilities that individuals contribute to economic activity. However, simply increasing the number of schools is not enough. The quality of teaching, access to learning materials, and relevance of educational programmes are equally important. If graduates cannot find suitable employment or if talented individuals have limited opportunities, a country may fail to benefit fully from its investment in education. A successful education system should therefore connect learning with real economic and social needs.",

      "Geography and natural resources can influence development as well, but their effects are not always straightforward. Countries with access to major trade routes, navigable rivers, or valuable natural resources may have certain economic advantages. On the other hand, landlocked countries can face higher transportation costs, while regions affected by extreme climates may experience difficulties in agriculture and infrastructure development. Nevertheless, geography does not determine a nation's future. Some countries with limited natural resources have achieved remarkable progress by developing technology, manufacturing, and international trade. Others with significant oil, gas, or mineral reserves have struggled to create broad prosperity. This difference is sometimes connected to the [[resource curse]], a situation in which dependence on natural resources contributes to corruption, economic instability, or weak development in other sectors.",

      "Another important element is [[technological innovation]]. Countries that develop or successfully adopt new technologies can increase productivity, improve public services, and compete in international markets. Digital infrastructure, scientific research, and efficient transportation systems can help businesses operate more effectively. International trade also allows nations to access new markets, exchange knowledge, and attract investment. However, the benefits of globalisation are not distributed equally. Countries with limited infrastructure or weak educational systems may find it difficult to compete with more advanced economies. This can create a [[development gap]] between nations. Reducing this gap requires more than financial assistance. It also involves improving institutions, developing local expertise, encouraging innovation, and creating conditions in which domestic businesses can grow.",

      "Ultimately, national development is a long-term process rather than a race with a single finish line. Countries must make decisions that reflect their own history, resources, population, and social priorities. There is no universal formula that guarantees success, but certain principles appear repeatedly: effective institutions, quality education, productive investment, technological progress, and opportunities for a wide range of people. Governments also need to consider whether economic growth improves living standards beyond major cities and wealthy communities. Development should not be judged only by national income or the number of modern buildings. It should also be measured by people's access to education, healthcare, employment, and personal opportunities. A nation's greatest resource may ultimately be the abilities and potential of its people, especially when they have the freedom and support to use them."
    ],
    translation: [
      "Dunyo bo'ylab mamlakatlar iqtisodiy va ijtimoiy rivojlanish darajasi jihatidan sezilarli farq qiladi. Ayrimlari rivojlangan sanoat, ishonchli infratuzilma va kuchli ta'lim tizimlarini yaratgan bo'lsa, boshqalari qashshoqlik, ish o'rinlarining cheklanganligi va yetarli bo'lmagan davlat xizmatlari bilan kurashishda davom etmoqda. Bu farqlar ba'zan aholining qanchalik mehnat qilishi bilan bog'liqdek tasvirlanadi. Aslida esa milliy rivojlanishga ancha keng omillar ta'sir qiladi va ularning ko'pi tarix, institutlar, geografiya hamda xalqaro munosabatlar bilan bog'liq. Bu farqlarni tushunish muhim, chunki ular nima sababdan ayrim jamiyatlar boshqalariga qaraganda tezroq taraqqiy etishini tushuntirishga yordam beradi. Shuningdek, har bir mamlakat farovonlik sari aynan bir xil yo'ldan borishi mumkin degan taxminni ham shubha ostiga qo'yadi.",

      "Asosiy omillardan biri mamlakat institutlarining sifatidir. Hukumatlar, sudlar, davlat tashkilotlari va tartibga solish tizimlari resurslar qanday boshqarilishi va qarorlar qanday qabul qilinishiga ta'sir qiladi. Institutlar shaffof va ishonchli bo'lsa, bizneslar sarmoya kiritishga ko'proq moyil bo'ladi, fuqarolar davlat xizmatlariga ko'proq ishonadi va davlat mablag'laridan samaraliroq foydalanish mumkin bo'ladi. Aksincha, korrupsiya, siyosiy beqarorlik va zaif boshqaruv sarmoyani kamaytirishi hamda muhim loyihalarning yakunlanishiga to'sqinlik qilishi mumkin. Siyosiy barqarorlik ham uzoq muddatli rejalashtirish uchun sharoit yaratishi mumkin, garchi barqarorlikning o'zi yaxshi boshqaruvni kafolatlamasa ham. Muhimi, institutlar huquqlarni himoya qilish, adolatli qoidalarni amalga oshirish va jamiyat ehtiyojlariga javob berishga qodir bo'lishidir. Shunday qilib, kuchli institutlar shaxslar va bizneslar muvaffaqiyatga erisha oladigan muhitni yaratish orqali rivojlanishni qo'llab-quvvatlaydi.",

      "Ta'lim yana bir muhim omildir. Maktablar, universitetlar, kasbiy ta'lim va ilmiy tadqiqotlarga sarmoya kiritadigan mamlakatlar ko'pincha malakali ishchi kuchini rivojlantiradi. Ta'lim insonlarning muammolarni hal qilish, texnologiyadan foydalanish hamda yangi mahsulot va xizmatlar yaratish qobiliyatini oshiradi. Shuningdek, u inson kapitalini ko'paytirishi mumkin. Inson kapitali deganda shaxslarning iqtisodiy faoliyatga qo'shadigan bilimlari, ko'nikmalari va qobiliyatlari tushuniladi. Biroq maktablar sonini ko'paytirishning o'zi yetarli emas. Ta'lim berish sifati, o'quv materiallaridan foydalanish imkoniyati va ta'lim dasturlarining dolzarbligi ham birdek muhim. Agar bitiruvchilar munosib ish topa olmasa yoki iste'dodli insonlarning imkoniyatlari cheklangan bo'lsa, mamlakat ta'limga kiritgan sarmoyasidan to'liq foydalana olmasligi mumkin. Shu sababli muvaffaqiyatli ta'lim tizimi o'rganishni haqiqiy iqtisodiy va ijtimoiy ehtiyojlar bilan bog'lashi kerak.",

      "Geografiya va tabiiy resurslar ham rivojlanishga ta'sir qilishi mumkin, biroq ularning ta'siri har doim ham oddiy emas. Yirik savdo yo'llariga, kemalar qatnaydigan daryolarga yoki qimmatli tabiiy resurslarga ega mamlakatlar muayyan iqtisodiy ustunliklarga ega bo'lishi mumkin. Boshqa tomondan, dengizga chiqish imkoniyati bo'lmagan mamlakatlar yuqori transport xarajatlariga duch kelishi, keskin iqlimli hududlar esa qishloq xo'jaligi va infratuzilmani rivojlantirishda qiyinchiliklarga duch kelishi mumkin. Shunga qaramay, geografiya mamlakat kelajagini belgilab bermaydi. Tabiiy resurslari cheklangan ayrim mamlakatlar texnologiya, ishlab chiqarish va xalqaro savdoni rivojlantirish orqali ajoyib taraqqiyotga erishgan. Katta neft, gaz yoki mineral zaxiralariga ega boshqalari esa keng farovonlik yaratishda qiynalgan. Bu farq ba'zan tabiiy resurslarga qaramlik korrupsiya, iqtisodiy beqarorlik yoki boshqa sohalarning zaif rivojlanishiga olib keladigan resurslar la'nati bilan bog'liq.",

      "Yana bir muhim omil texnologik innovatsiyadir. Yangi texnologiyalarni ishlab chiqadigan yoki muvaffaqiyatli o'zlashtiradigan mamlakatlar unumdorlikni oshirishi, davlat xizmatlarini yaxshilashi va xalqaro bozorlarda raqobatlasha olishi mumkin. Raqamli infratuzilma, ilmiy tadqiqotlar va samarali transport tizimlari bizneslarning yanada samarali ishlashiga yordam beradi. Xalqaro savdo ham mamlakatlarga yangi bozorlarga chiqish, bilim almashish va sarmoya jalb qilish imkonini beradi. Biroq globallashuvning foydalari teng taqsimlanmaydi. Infratuzilmasi cheklangan yoki ta'lim tizimi zaif mamlakatlar rivojlangan iqtisodiyotlar bilan raqobatlashishda qiynalishi mumkin. Bu davlatlar o'rtasida rivojlanish tafovutini yuzaga keltirishi mumkin. Ushbu tafovutni kamaytirish uchun moliyaviy yordamning o'zi yetarli emas. Buning uchun institutlarni yaxshilash, mahalliy mutaxassislarni tayyorlash, innovatsiyalarni rag'batlantirish va mahalliy bizneslar o'sishi mumkin bo'lgan sharoitlarni yaratish ham zarur.",

      "Oxir-oqibat, milliy rivojlanish bitta marraga ega poyga emas, balki uzoq muddatli jarayondir. Mamlakatlar o'z tarixi, resurslari, aholisi va ijtimoiy ustuvorliklarini hisobga olgan holda qarorlar qabul qilishi kerak. Muvaffaqiyatni kafolatlaydigan universal formula mavjud emas, biroq ayrim tamoyillar qayta-qayta namoyon bo'ladi: samarali institutlar, sifatli ta'lim, unumdor sarmoya, texnologik taraqqiyot va keng doiradagi insonlar uchun imkoniyatlar. Hukumatlar iqtisodiy o'sish yirik shaharlardan tashqarida va boy jamoalarda ham turmush darajasini yaxshilayotganini hisobga olishi kerak. Rivojlanish faqat milliy daromad yoki zamonaviy binolar soni bilan baholanmasligi kerak. U odamlarning ta'lim, tibbiy xizmat, bandlik va shaxsiy imkoniyatlardan foydalanish darajasi bilan ham o'lchanishi kerak. Oxir-oqibat, mamlakatning eng katta boyligi uning aholisi qobiliyati va salohiyati bo'lishi mumkin, ayniqsa ularga bu salohiyatdan foydalanish erkinligi va yordami berilsa."
    ],
    vocab: [
      ["institutions", "institutlar"],
      ["political stability", "siyosiy barqarorlik"],
      ["human capital", "inson kapitali"],
      ["resource curse", "resurslar la'nati"],
      ["technological innovation", "texnologik innovatsiya"],
      ["development gap", "rivojlanish tafovuti"],
      ["economic development", "iqtisodiy rivojlanish"],
      ["public services", "davlat xizmatlari"],
      ["political instability", "siyosiy beqarorlik"],
      ["skilled workforce", "malakali ishchi kuchi"],
      ["natural resources", "tabiiy resurslar"],
      ["international trade", "xalqaro savdo"],
      ["digital infrastructure", "raqamli infratuzilma"],
      ["productive investment", "unumdor sarmoya"],
      ["living standards", "turmush darajasi"]
    ],
    mcq: [
      {
        question: "What is the main purpose of the passage?",
        options: [
          "To argue that geography is the only factor determining national wealth",
          "To explain the different factors that influence how quickly nations develop",
          "To compare the political systems of individual countries"
        ],
        answer: 1
      },
      {
        question: "Why are strong institutions important for development?",
        options: [
          "They eliminate the need for private businesses",
          "They guarantee that every citizen earns the same salary",
          "They can create reliable conditions for investment and effective public services"
        ],
        answer: 2
      },
      {
        question: "What does human capital refer to?",
        options: [
          "The knowledge, skills, and abilities people contribute to economic activity",
          "The total amount of money owned by a government",
          "The natural resources available within a country's borders"
        ],
        answer: 0
      },
      {
        question: "What does the resource curse illustrate?",
        options: [
          "Natural resources always guarantee national prosperity",
          "Resource wealth can sometimes contribute to corruption and economic instability",
          "Countries without minerals cannot develop modern industries"
        ],
        answer: 1
      },
      {
        question: "Why can the development gap become wider?",
        options: [
          "All countries have equal access to technology and education",
          "International trade prevents every country from investing",
          "Countries with weaker infrastructure and education may struggle to compete"
        ],
        answer: 2
      },
      {
        question: "What does the writer identify as a nation's greatest potential resource?",
        options: [
          "The abilities and potential of its people",
          "Its geographical size alone",
          "The number of natural resources it exports"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Reliable systems of government and public administration are known as {{institutions}}.",
        "The knowledge and skills that individuals contribute to the economy are called {{human capital}}.",
        "The problems that may arise from excessive dependence on natural resources are sometimes described as the {{resource curse}}.",
        "Differences in development levels between countries can create a {{development gap}}."
      ]
    }
  },

  {
    id: "b2-32",
    level: "B2",
    title: "The Future of Human Communication",
    text: [
      "Human communication has changed dramatically throughout history. People once depended on spoken language, handwritten letters, and face-to-face meetings to exchange information across distances. The invention of printing, the telephone, radio, and the internet gradually transformed how quickly ideas could travel. Today, billions of people communicate through messaging applications, video calls, and social media platforms. These technologies have made it possible to maintain relationships across continents and collaborate with people who may never meet in person. However, the next stage of communication could be even more significant. Advances in artificial intelligence, translation systems, and digital interfaces are beginning to change not only how people exchange information, but also how they understand one another.",

      "One of the most promising developments is [[real-time translation]]. Modern translation tools can already convert spoken and written language into other languages within seconds. As these systems improve, conversations between people who do not share a common language may become considerably easier. This could create new opportunities in international education, tourism, business, and scientific cooperation. A student in one country might attend a lesson delivered by a teacher on another continent without needing to understand the teacher's native language. Nevertheless, translation is not simply a matter of replacing words. Meaning often depends on humour, cultural references, emotions, and the situation in which something is said. Even advanced systems may misunderstand these elements, so human judgement will remain important when accuracy and sensitivity matter.",

      "Artificial intelligence is also influencing the way people create and exchange messages. Digital assistants can summarise lengthy documents, suggest improvements to written communication, and help individuals express ideas more clearly. In professional environments, these tools may reduce repetitive tasks and make international collaboration more efficient. However, relying too heavily on automated communication creates potential problems. Messages may become less personal, and people may gradually lose confidence in expressing complex ideas independently. There is also a risk that [[algorithmic bias]] could influence which information people receive or how their messages are interpreted. For this reason, technology should support human communication rather than completely replace the judgement and responsibility of the people using it.",

      "Another major change concerns the development of [[immersive technology]], including virtual and augmented reality. These systems can create digital environments in which people interact with computer-generated objects or with one another. In education, students may explore historical locations, practise scientific experiments, or attend virtual classrooms that feel more interactive than traditional video calls. Businesses could use similar environments for training, product demonstrations, and international meetings. Such experiences may reduce geographical barriers, although they cannot perfectly reproduce physical presence. Facial expressions, body language, and small social signals are sometimes difficult to communicate through digital environments. In addition, expensive equipment and unreliable internet access may prevent some communities from benefiting equally.",

      "Despite technological progress, the quality of communication will remain an important concern. The ability to send messages instantly does not necessarily mean that people understand each other better. Online discussions can become aggressive, misunderstandings may spread quickly, and misleading information can influence public opinion. Furthermore, the collection of personal data raises questions about [[digital privacy]]. People may not always know how their conversations are stored, analysed, or shared with other organisations. Developing responsible communication systems therefore requires clear rules, reliable security, and greater awareness among users. Digital literacy will become increasingly important because individuals must learn not only how to use communication tools, but also how to evaluate information and behave respectfully online.",

      "Ultimately, the future of communication will depend on the relationship between technological innovation and human needs. New tools may make international conversations faster, reduce language barriers, and create educational opportunities that were previously difficult to imagine. Yet successful communication involves more than transferring information from one person to another. It requires trust, empathy, cultural understanding, and the ability to listen carefully. Technology can help people connect, but it cannot automatically create meaningful relationships or guarantee mutual respect. The most valuable communication systems will therefore be those that combine technological convenience with human responsibility. As the world becomes increasingly connected, the central challenge will not simply be learning how to communicate faster, but learning how to understand one another more deeply."
    ],
    translation: [
      "Insonlar o'rtasidagi muloqot tarix davomida keskin o'zgargan. Odamlar ilgari uzoq masofalarda ma'lumot almashish uchun og'zaki nutq, qo'lda yozilgan xatlar va yuzma-yuz uchrashuvlarga tayanishgan. Bosmaxona, telefon, radio va internetning ixtiro qilinishi g'oyalarning qanchalik tez tarqalishini asta-sekin o'zgartirdi. Bugungi kunda milliardlab odamlar xabar almashish ilovalari, videoqo'ng'iroqlar va ijtimoiy tarmoqlar orqali muloqot qiladi. Bu texnologiyalar qit'alar bo'ylab munosabatlarni saqlash va hech qachon yuzma-yuz uchrashmasligi mumkin bo'lgan insonlar bilan hamkorlik qilish imkonini berdi. Biroq muloqotning keyingi bosqichi bundan ham muhimroq bo'lishi mumkin. Sun'iy intellekt, tarjima tizimlari va raqamli interfeyslardagi yutuqlar nafaqat odamlarning ma'lumot almashish usulini, balki bir-birini tushunish usulini ham o'zgartirmoqda.",

      "Eng istiqbolli rivojlanishlardan biri real vaqt rejimidagi tarjimadir. Zamonaviy tarjima vositalari og'zaki va yozma nutqni bir necha soniya ichida boshqa tillarga aylantira oladi. Bu tizimlar yaxshilangani sari umumiy tilga ega bo'lmagan insonlar o'rtasidagi suhbatlar ancha osonlashishi mumkin. Bu xalqaro ta'lim, turizm, biznes va ilmiy hamkorlikda yangi imkoniyatlar yaratadi. Bir mamlakatdagi talaba boshqa qit'adagi o'qituvchi olib borayotgan darsda o'qituvchining ona tilini bilmasdan ham qatnashishi mumkin. Shunga qaramay, tarjima shunchaki so'zlarni almashtirishdan iborat emas. Ma'no ko'pincha hazil, madaniy ishoralar, his-tuyg'ular va gap aytilayotgan vaziyatga bog'liq bo'ladi. Hatto ilg'or tizimlar ham bu jihatlarni noto'g'ri tushunishi mumkin, shu sababli aniqlik va sezgirlik muhim bo'lgan holatlarda inson mulohazasi ahamiyatini saqlab qoladi.",

      "Sun'iy intellekt odamlarning xabar yaratish va almashish usuliga ham ta'sir ko'rsatmoqda. Raqamli yordamchilar uzun hujjatlarni qisqartirishi, yozma muloqotni yaxshilash bo'yicha takliflar berishi va insonlarga o'z fikrlarini aniqroq ifodalashda yordam berishi mumkin. Kasbiy muhitda bu vositalar takroriy vazifalarni kamaytirib, xalqaro hamkorlikni samaraliroq qilishi mumkin. Biroq avtomatlashtirilgan muloqotga haddan tashqari tayanish muammolarni keltirib chiqaradi. Xabarlar kamroq shaxsiy tus olishi, odamlar esa murakkab fikrlarni mustaqil ifodalashga bo'lgan ishonchini asta-sekin yo'qotishi mumkin. Shuningdek, algoritmik tarafkashlik odamlar qanday ma'lumot olishi yoki ularning xabarlari qanday talqin qilinishiga ta'sir qilishi mumkin. Shu sababli texnologiya undan foydalanayotgan insonlarning mulohazasi va mas'uliyatini butunlay almashtirmasdan, insonlar muloqotini qo'llab-quvvatlashi kerak.",

      "Yana bir katta o'zgarish virtual va kengaytirilgan reallikni o'z ichiga olgan immersiv texnologiyalarning rivojlanishi bilan bog'liq. Bu tizimlar odamlar kompyuter yaratgan obyektlar yoki bir-biri bilan o'zaro aloqa qiladigan raqamli muhitlarni yaratishi mumkin. Ta'limda o'quvchilar tarixiy joylarni o'rganishi, ilmiy tajribalarni mashq qilishi yoki an'anaviy videoqo'ng'iroqlardan ko'ra interaktivroq tuyuladigan virtual darslarda qatnashishi mumkin. Bizneslar shunga o'xshash muhitlardan trening, mahsulot namoyishi va xalqaro uchrashuvlar uchun foydalanishi mumkin. Bunday tajribalar geografik to'siqlarni kamaytirishi mumkin, ammo ular jismonan bir joyda bo'lishni to'liq takrorlay olmaydi. Yuz ifodalari, tana tili va kichik ijtimoiy ishoralarni raqamli muhit orqali yetkazish ba'zan qiyin. Bundan tashqari, qimmat uskunalar va ishonchsiz internet ayrim jamoalarning bu imkoniyatlardan teng foydalanishiga to'sqinlik qilishi mumkin.",

      "Texnologik taraqqiyotga qaramay, muloqot sifati muhim masala bo'lib qoladi. Xabarlarni bir zumda yuborish odamlar bir-birini yaxshiroq tushunishini anglatmaydi. Onlayn munozaralar tajovuzkor tus olishi, tushunmovchiliklar tez tarqalishi va chalg'ituvchi ma'lumotlar jamoatchilik fikriga ta'sir qilishi mumkin. Bundan tashqari, shaxsiy ma'lumotlarning yig'ilishi raqamli maxfiylik haqida savollarni tug'diradi. Odamlar suhbatlari qanday saqlanishi, tahlil qilinishi yoki boshqa tashkilotlar bilan bo'lishilishini har doim ham bilmasligi mumkin. Shu sababli mas'uliyatli muloqot tizimlarini yaratish aniq qoidalar, ishonchli xavfsizlik va foydalanuvchilar orasida yuqori xabardorlikni talab qiladi. Raqamli savodxonlik tobora muhimlashadi, chunki insonlar nafaqat muloqot vositalaridan foydalanishni, balki ma'lumotlarni baholashni va internetda hurmat bilan munosabatda bo'lishni ham o'rganishi kerak.",

      "Oxir-oqibat, muloqot kelajagi texnologik innovatsiyalar va inson ehtiyojlari o'rtasidagi munosabatga bog'liq bo'ladi. Yangi vositalar xalqaro suhbatlarni tezlashtirishi, til to'siqlarini kamaytirishi va ilgari tasavvur qilish qiyin bo'lgan ta'lim imkoniyatlarini yaratishi mumkin. Biroq muvaffaqiyatli muloqot ma'lumotni bir insondan boshqasiga yetkazishdan ko'proq narsani anglatadi. U ishonch, hamdardlik, madaniy tushunish va diqqat bilan tinglash qobiliyatini talab qiladi. Texnologiya insonlarga bog'lanishga yordam berishi mumkin, ammo u avtomatik ravishda mazmunli munosabatlarni yarata olmaydi yoki o'zaro hurmatni kafolatlay olmaydi. Shu sababli eng qimmatli muloqot tizimlari texnologik qulaylikni insoniy mas'uliyat bilan birlashtiradigan tizimlar bo'ladi. Dunyo tobora ko'proq bog'lanib borar ekan, asosiy vazifa shunchaki tezroq muloqot qilishni emas, balki bir-birimizni chuqurroq tushunishni o'rganish bo'ladi."
    ],
    vocab: [
      ["real-time translation", "real vaqt rejimidagi tarjima"],
      ["algorithmic bias", "algoritmik tarafkashlik"],
      ["immersive technology", "immersiv texnologiya"],
      ["digital privacy", "raqamli maxfiylik"],
      ["digital literacy", "raqamli savodxonlik"],
      ["face-to-face meetings", "yuzma-yuz uchrashuvlar"],
      ["international collaboration", "xalqaro hamkorlik"],
      ["cultural references", "madaniy ishoralar"],
      ["automated communication", "avtomatlashtirilgan muloqot"],
      ["virtual classrooms", "virtual sinfxonalar"],
      ["geographical barriers", "geografik to'siqlar"],
      ["misleading information", "chalg'ituvchi ma'lumot"],
      ["human responsibility", "insoniy mas'uliyat"],
      ["mutual respect", "o'zaro hurmat"],
      ["technological innovation", "texnologik innovatsiya"]
    ],
    mcq: [
      {
        question: "What is the central idea of the passage?",
        options: [
          "Modern communication technology will make human relationships unnecessary",
          "Future communication will depend on combining technological progress with human understanding and responsibility",
          "Traditional forms of communication are always more effective than digital tools"
        ],
        answer: 1
      },
      {
        question: "Why might real-time translation still be imperfect?",
        options: [
          "It cannot process written information",
          "It only works between closely related languages",
          "It may struggle with cultural references, humour, and emotional meaning"
        ],
        answer: 2
      },
      {
        question: "What is one potential risk of depending too much on automated communication?",
        options: [
          "People may become less confident expressing complex ideas independently",
          "International communication will become impossible",
          "People will completely stop using digital devices"
        ],
        answer: 0
      },
      {
        question: "How could immersive technology benefit education?",
        options: [
          "By removing the need for teachers and educational planning",
          "By creating interactive environments for learning and exploration",
          "By guaranteeing equal access to every student"
        ],
        answer: 1
      },
      {
        question: "Why does the writer discuss digital privacy?",
        options: [
          "To argue that personal conversations should never happen online",
          "To show that communication tools cannot store information",
          "To highlight concerns about how personal conversations and data may be collected and used"
        ],
        answer: 2
      },
      {
        question: "According to the conclusion, what makes communication meaningful?",
        options: [
          "Trust, empathy, cultural understanding, and careful listening",
          "The ability to send messages as quickly as possible",
          "Using the most expensive communication technology"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "Technology that converts spoken or written language within seconds is known as {{real-time translation}}.",
        "Unfair patterns in automated systems that influence their decisions are called {{algorithmic bias}}.",
        "Digital environments that allow interactive experiences are created through {{immersive technology}}.",
        "The ability to evaluate online information and use digital tools responsibly is called {{digital literacy}}."
      ]
    }
  },

  {
    id: "b2-33",
    level: "B2",
    title: "Should Scientific Research Have Limits?",
    text: [
      "Throughout history, scientific research has transformed human life. Discoveries in medicine have helped people survive diseases that were once considered deadly, while advances in engineering and technology have changed how societies work and communicate. Scientific knowledge has also expanded our understanding of the universe, the human body, and the natural environment. However, progress frequently raises difficult questions. Just because researchers have the ability to develop a particular technology does not necessarily mean that they should use it without restrictions. Modern science increasingly deals with powerful tools that may affect millions of people, future generations, and even the balance of ecosystems. This raises an important question: should scientific research have limits, and if so, who should decide where those limits begin?",

      "One area that demonstrates the complexity of this issue is [[genetic engineering]]. Scientists can now modify certain parts of genetic material, creating possibilities for treating inherited diseases and improving medical knowledge. Some techniques may eventually help prevent conditions that cause significant suffering. Nevertheless, changing human genes also creates ethical concerns. Researchers must distinguish between treating serious illnesses and making changes simply to satisfy personal preferences. The possibility of modifying characteristics in future generations is particularly controversial because those individuals cannot agree to the decisions made on their behalf. Moreover, advanced treatments may initially be available only to wealthy families, potentially increasing existing social inequalities. Scientific ability, therefore, must be considered alongside fairness and human dignity.",

      "Artificial intelligence provides another example of why research requires careful consideration. AI systems can analyse enormous quantities of information, identify patterns, and support decisions in areas such as healthcare, transportation, and education. These capabilities can bring substantial benefits, but they may also create serious risks. A poorly designed system could produce discriminatory results, expose private information, or make important decisions without sufficient human supervision. Researchers and technology companies have a responsibility to examine these consequences before introducing powerful systems into everyday life. Independent evaluation can help identify weaknesses, while transparent development allows society to understand how important decisions are made. Innovation should not be prevented simply because a technology is unfamiliar, but its potential impact should not be ignored either.",

      "The question becomes even more complicated when scientific experiments involve human participants or animals. Medical research often requires testing new treatments to establish whether they are safe and effective. However, participants must understand the possible risks and agree voluntarily to take part. This principle is known as [[informed consent]]. Independent ethics committees review many research proposals to determine whether potential benefits justify the risks involved. Animal experiments also raise moral questions, particularly when alternative methods are available. Some researchers argue that certain experiments are necessary to develop life-saving treatments, while others believe that animal suffering should be reduced as much as possible. In both cases, responsible research requires clear standards rather than unlimited permission.",

      "There are also concerns about who controls scientific knowledge and who benefits from its discoveries. If a small number of companies or governments control important technologies, they may gain considerable influence over the wider population. For example, access to advanced medical treatments, genetic technologies, or powerful computing systems could become unevenly distributed. Furthermore, research developed for peaceful purposes might sometimes be adapted for harmful applications. This possibility is often described as [[dual-use research]]. Governments, universities, and international organisations therefore need to cooperate when dealing with technologies that could create widespread harm. At the same time, restrictions must be designed carefully. Excessive control could discourage talented researchers, limit international cooperation, and prevent useful discoveries from reaching the public.",

      "Ultimately, the goal should not be to choose between unrestricted scientific freedom and strict control. Both extremes can create problems. Without appropriate safeguards, scientific discoveries may be misused or produce consequences that society is not prepared to manage. On the other hand, unreasonable restrictions could slow medical progress and prevent solutions to major global challenges. A balanced approach should protect human rights, encourage openness, support independent evaluation, and ensure that researchers accept responsibility for the consequences of their work. Scientific progress is most valuable when it improves people's lives without sacrificing their dignity or safety. The important question is therefore not whether science should continue advancing, but how humanity can guide that progress wisely."
    ],
    translation: [
      "Tarix davomida ilmiy tadqiqotlar inson hayotini o'zgartirib kelgan. Tibbiyotdagi kashfiyotlar odamlarga ilgari o'limga olib kelishi mumkin deb hisoblangan kasalliklardan omon qolishga yordam berdi, muhandislik va texnologiyadagi yutuqlar esa jamiyatlarning ishlash va muloqot qilish usullarini o'zgartirdi. Ilmiy bilimlar koinot, inson tanasi va tabiiy muhit haqidagi tushunchalarimizni ham kengaytirdi. Biroq taraqqiyot ko'pincha murakkab savollarni keltirib chiqaradi. Tadqiqotchilar muayyan texnologiyani yaratish imkoniyatiga ega ekanligi, uni hech qanday cheklovlarsiz qo'llashlari kerakligini anglatmaydi. Zamonaviy fan tobora millionlab odamlarga, kelajak avlodlarga va hatto ekotizimlar muvozanatiga ta'sir qilishi mumkin bo'lgan kuchli vositalar bilan shug'ullanmoqda. Bu muhim savolni tug'diradi: ilmiy tadqiqotlar cheklovlarga ega bo'lishi kerakmi va agar shunday bo'lsa, bu chegaralarni kim belgilashi kerak?",

      "Bu masalaning murakkabligini ko'rsatadigan sohalardan biri genetik muhandislikdir. Olimlar hozirda genetik materialning ayrim qismlarini o'zgartira oladilar, bu esa irsiy kasalliklarni davolash va tibbiy bilimlarni rivojlantirish imkoniyatlarini yaratmoqda. Ba'zi usullar kelajakda jiddiy azob-uqubatlarga sabab bo'ladigan kasalliklarning oldini olishga yordam berishi mumkin. Shunga qaramay, inson genlarini o'zgartirish axloqiy xavotirlarni ham keltirib chiqaradi. Tadqiqotchilar jiddiy kasalliklarni davolash bilan shunchaki shaxsiy istaklarni qondirish uchun o'zgarishlar qilish o'rtasidagi farqni ajratishlari kerak. Kelajak avlodlar genlarini o'zgartirish imkoniyati ayniqsa bahsli, chunki bu insonlar o'zlari nomidan qabul qilinayotgan qarorlarga rozilik bera olmaydi. Bundan tashqari, ilg'or davolash usullari dastlab faqat boy oilalar uchun mavjud bo'lishi mumkin va bu mavjud ijtimoiy tengsizlikni kuchaytirishi ehtimoli bor. Shuning uchun ilmiy imkoniyatlar adolat va inson qadr-qimmati bilan birgalikda ko'rib chiqilishi kerak.",

      "Sun'iy intellekt tadqiqotlar nega ehtiyotkorlikni talab qilishiga yana bir misoldir. AI tizimlari juda katta hajmdagi ma'lumotlarni tahlil qilishi, qonuniyatlarni aniqlashi va sog'liqni saqlash, transport hamda ta'lim kabi sohalarda qarorlarni qo'llab-quvvatlashi mumkin. Bu imkoniyatlar katta foyda keltirishi mumkin, ammo jiddiy xavflarni ham yuzaga chiqaradi. Noto'g'ri ishlab chiqilgan tizim kamsituvchi natijalarni keltirib chiqarishi, shaxsiy ma'lumotlarni oshkor qilishi yoki yetarli inson nazoratisiz muhim qarorlar qabul qilishi mumkin. Tadqiqotchilar va texnologiya kompaniyalari kuchli tizimlarni kundalik hayotga joriy etishdan oldin bu oqibatlarni o'rganish mas'uliyatiga ega. Mustaqil baholash zaif tomonlarni aniqlashga yordam beradi, shaffof ishlab chiqish esa jamiyatga muhim qarorlar qanday qabul qilinishini tushunish imkonini beradi. Texnologiya notanish bo'lgani uchungina innovatsiyani to'xtatish kerak emas, biroq uning ehtimoliy ta'sirini ham e'tiborsiz qoldirib bo'lmaydi.",

      "Ilmiy tajribalar insonlar yoki hayvonlarni o'z ichiga olganda, masala yanada murakkablashadi. Tibbiy tadqiqotlar ko'pincha yangi davolash usullari xavfsiz va samarali ekanini aniqlash uchun sinovlarni talab qiladi. Biroq ishtirokchilar ehtimoliy xavflarni tushunishlari va qatnashishga ixtiyoriy ravishda rozilik berishlari kerak. Bu tamoyil xabardor qilingan rozilik deb ataladi. Mustaqil axloqiy qo'mitalar ko'plab tadqiqot takliflarini ko'rib chiqib, ehtimoliy foyda mavjud xavflarni oqlashini aniqlaydi. Hayvonlar ustida o'tkaziladigan tajribalar ham axloqiy savollarni tug'diradi, ayniqsa muqobil usullar mavjud bo'lsa. Ayrim tadqiqotchilar hayotni saqlab qoluvchi davolash usullarini ishlab chiqish uchun ba'zi tajribalar zarur deb hisoblaydi, boshqalari esa hayvonlarning azoblanishini imkon qadar kamaytirish kerakligini ta'kidlaydi. Har ikki holatda ham mas'uliyatli tadqiqotlar cheksiz ruxsat o'rniga aniq standartlarni talab qiladi.",

      "Ilmiy bilimlarni kim nazorat qilishi va kashfiyotlardan kim foyda olishi haqida ham xavotirlar mavjud. Agar muhim texnologiyalarni oz sonli kompaniyalar yoki hukumatlar nazorat qilsa, ular keng aholi ustidan katta ta'sirga ega bo'lishi mumkin. Masalan, ilg'or tibbiy muolajalar, genetik texnologiyalar yoki kuchli hisoblash tizimlaridan foydalanish imkoniyati teng taqsimlanmasligi mumkin. Bundan tashqari, tinch maqsadlarda yaratilgan tadqiqotlar ba'zan zararli maqsadlarga moslashtirilishi mumkin. Bu ehtimol ko'pincha ikki xil maqsadda foydalanilishi mumkin bo'lgan tadqiqot deb ta'riflanadi. Shu sababli hukumatlar, universitetlar va xalqaro tashkilotlar keng ko'lamli zarar keltirishi mumkin bo'lgan texnologiyalar bilan shug'ullanishda hamkorlik qilishi kerak. Shu bilan birga, cheklovlar ehtiyotkorlik bilan ishlab chiqilishi lozim. Haddan tashqari nazorat iste'dodli tadqiqotchilarning faoliyatiga to'sqinlik qilishi, xalqaro hamkorlikni cheklashi va foydali kashfiyotlarning aholiga yetib borishiga xalaqit berishi mumkin.",

      "Oxir-oqibat, maqsad cheklanmagan ilmiy erkinlik va qat'iy nazorat o'rtasidan birini tanlash bo'lmasligi kerak. Har ikki keskin yondashuv ham muammolarni keltirib chiqarishi mumkin. Tegishli himoya choralarisiz ilmiy kashfiyotlardan noto'g'ri foydalanilishi yoki jamiyat boshqarishga tayyor bo'lmagan oqibatlar yuzaga kelishi mumkin. Boshqa tomondan, asossiz cheklovlar tibbiy taraqqiyotni sekinlashtirishi va yirik global muammolarga yechim topishga to'sqinlik qilishi mumkin. Muvozanatli yondashuv inson huquqlarini himoya qilishi, ochiqlikni rag'batlantirishi, mustaqil baholashni qo'llab-quvvatlashi va tadqiqotchilarni o'z ishlari oqibatlari uchun mas'uliyatni qabul qilishga undashi kerak. Ilmiy taraqqiyot insonlarning qadr-qimmati yoki xavfsizligini qurbon qilmasdan, ularning hayotini yaxshilaganda eng katta qiymatga ega bo'ladi. Demak, muhim savol fan rivojlanishda davom etishi kerakmi, degani emas, balki insoniyat bu taraqqiyotni qanday qilib oqilona yo'naltira olishi haqidadir."
    ],
    vocab: [
      ["genetic engineering", "genetik muhandislik"],
      ["inherited diseases", "irsiy kasalliklar"],
      ["human dignity", "inson qadr-qimmati"],
      ["social inequalities", "ijtimoiy tengsizliklar"],
      ["human supervision", "inson nazorati"],
      ["informed consent", "xabardor qilingan rozilik"],
      ["ethics committees", "axloqiy qo'mitalar"],
      ["potential benefits", "ehtimoliy foydalar"],
      ["independent evaluation", "mustaqil baholash"],
      ["transparent development", "shaffof ishlab chiqish"],
      ["dual-use research", "ikki xil maqsadda foydalaniladigan tadqiqot"],
      ["international cooperation", "xalqaro hamkorlik"],
      ["appropriate safeguards", "tegishli himoya choralari"],
      ["scientific freedom", "ilmiy erkinlik"],
      ["ethical responsibility", "axloqiy mas'uliyat"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Scientific research should be stopped whenever it creates uncertainty",
          "Scientific progress needs a balance between freedom, responsibility, and appropriate safeguards",
          "Governments should control every scientific discovery"
        ],
        answer: 1
      },
      {
        question: "Why is changing the genes of future generations controversial?",
        options: [
          "Future individuals cannot consent to decisions made on their behalf",
          "Genetic research cannot help treat inherited diseases",
          "Scientists have no understanding of genetic material"
        ],
        answer: 0
      },
      {
        question: "What is one possible danger of poorly designed AI systems?",
        options: [
          "They always reduce the cost of education",
          "They prevent researchers from analysing information",
          "They may produce discriminatory results or expose private information"
        ],
        answer: 2
      },
      {
        question: "What does informed consent require?",
        options: [
          "Participants must accept every possible risk without explanation",
          "Participants should understand potential risks and voluntarily agree to take part",
          "Researchers can make decisions without informing participants"
        ],
        answer: 1
      },
      {
        question: "What is meant by dual-use research?",
        options: [
          "Research that can be used for both beneficial and harmful purposes",
          "Research conducted by two universities at the same time",
          "Research that focuses exclusively on medical treatment"
        ],
        answer: 0
      },
      {
        question: "What does the writer suggest about restrictions on science?",
        options: [
          "All restrictions should be removed",
          "Scientific discoveries should only benefit wealthy countries",
          "Restrictions should prevent harm without unnecessarily discouraging innovation"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The scientific process of modifying genetic material is known as {{genetic engineering}}.",
        "Voluntary agreement based on understanding possible risks is called {{informed consent}}.",
        "Research that may be adapted for both peaceful and harmful purposes is described as {{dual-use research}}.",
        "Measures designed to reduce risks and prevent misuse are called {{appropriate safeguards}}."
      ]
    }
  },

  {
    id: "b2-34",
    level: "B2",
    title: "What Makes a Society Truly Successful?",
    text: [
      "When people discuss successful countries, they often mention economic growth, advanced technology, impressive buildings, or international influence. These factors can certainly demonstrate a nation's development, but they do not necessarily reveal how well its citizens live. A country may have a powerful economy while many families struggle to afford housing, education, or healthcare. Similarly, a city may appear modern while its residents experience pollution, loneliness, or limited opportunities. This raises a deeper question: what does it actually mean for a society to be successful? Increasingly, researchers and policymakers recognise that national progress should be measured through several dimensions rather than economic performance alone. A truly successful society must create conditions in which people can live healthy, meaningful, and secure lives.",

      "One of the most important foundations of such a society is [[equal opportunity]]. People should have a reasonable chance to develop their abilities regardless of their family background, income, or geographical location. Education plays a particularly important role because it provides knowledge, practical skills, and access to future opportunities. However, simply opening schools is not enough. Students also need qualified teachers, appropriate learning materials, safe environments, and support when they face difficulties. When quality education is available only to wealthy families or people living in major cities, talent is wasted and social divisions become stronger. By investing in accessible education, societies can allow more individuals to contribute to economic, scientific, and cultural development.",

      "Another essential element is [[social mobility]], which describes the possibility of improving one's social and economic position through education, employment, or other opportunities. In societies with limited mobility, a person's future may depend heavily on the circumstances into which they were born. Wealthy families can often provide better educational opportunities, professional connections, and financial security to their children, while disadvantaged individuals face additional obstacles. This does not mean that everyone should have identical incomes or lifestyles. Rather, people should have a realistic opportunity to improve their circumstances through effort and ability. Fair employment practices, accessible education, and effective public services can help reduce unnecessary barriers and create a more balanced society.",

      "Economic stability also matters because people need reliable access to essential resources. Governments require sufficient [[public services]], including healthcare, transportation, sanitation, and education, to maintain a reasonable quality of life. These services are not simply expenses; they can strengthen productivity and support long-term development. For example, healthier populations are generally better able to study and work, while reliable public transport allows individuals to reach employment and educational institutions. Nevertheless, providing such services requires responsible financial planning and trustworthy institutions. If public resources are wasted through corruption or poor management, even a country with substantial natural wealth may struggle to improve living standards. Good governance therefore plays a central role in national success.",

      "However, a society should not focus exclusively on material progress. Environmental protection, personal freedom, public safety, and social trust also influence people's well-being. A rapidly growing economy may create serious problems if development destroys natural resources or exposes communities to dangerous levels of pollution. Similarly, technological progress does not automatically guarantee happiness if individuals experience constant pressure, discrimination, or a lack of meaningful relationships. The idea of [[sustainable development]] addresses some of these concerns by encouraging societies to improve living conditions without damaging the ability of future generations to meet their own needs. Long-term thinking is essential because decisions that produce immediate economic benefits may create significant environmental or social costs later.",

      "Ultimately, there is no single measure that can fully describe the success of a society. Economic strength, education, healthcare, freedom, environmental responsibility, and public trust are connected rather than independent goals. A country may perform well in one area while facing serious difficulties in another. For this reason, governments should consider a broad range of indicators when evaluating national progress, including health outcomes, educational access, environmental quality, and people's reported well-being. Citizens also have a role to play by participating in their communities, respecting different perspectives, and holding institutions accountable. A truly successful society is not simply one that produces more wealth or builds impressive cities. It is one that uses its resources and knowledge to expand human potential and improve life for present and future generations."
    ],
    translation: [
      "Odamlar muvaffaqiyatli davlatlar haqida gapirganda, ko'pincha iqtisodiy o'sish, ilg'or texnologiyalar, hayratlanarli binolar yoki xalqaro ta'sirni tilga olishadi. Bu omillar, albatta, mamlakat taraqqiyotini ko'rsatishi mumkin, ammo ular fuqarolarning qanchalik yaxshi yashayotganini doimo ochib bermaydi. Mamlakat kuchli iqtisodiyotga ega bo'lishi mumkin, lekin ko'plab oilalar uy-joy, ta'lim yoki tibbiy xizmat uchun pul to'lashda qiynalishi mumkin. Xuddi shuningdek, shahar zamonaviy ko'rinishi mumkin, ammo uning aholisi ifloslanish, yolg'izlik yoki cheklangan imkoniyatlarga duch kelishi mumkin. Bu yanada chuqurroq savolni tug'diradi: jamiyatning muvaffaqiyatli ekanligi aslida nimani anglatadi? Borgan sari tadqiqotchilar va siyosatchilar milliy taraqqiyot faqat iqtisodiy ko'rsatkichlar bilan emas, balki bir nechta yo'nalish orqali baholanishi kerakligini tan olishmoqda. Haqiqatan muvaffaqiyatli jamiyat insonlar sog'lom, mazmunli va xavfsiz hayot kechirishi mumkin bo'lgan sharoitlarni yaratishi kerak.",

      "Bunday jamiyatning eng muhim asoslaridan biri teng imkoniyatdir. Insonlar oilaviy kelib chiqishi, daromadi yoki yashash joyidan qat'i nazar, o'z qobiliyatlarini rivojlantirish uchun munosib imkoniyatga ega bo'lishi kerak. Ta'lim ayniqsa muhim rol o'ynaydi, chunki u bilim, amaliy ko'nikmalar va kelajakdagi imkoniyatlardan foydalanish yo'lini beradi. Biroq shunchaki maktablar ochish yetarli emas. O'quvchilarga malakali o'qituvchilar, mos o'quv materiallari, xavfsiz muhit va qiyinchiliklarga duch kelganda yordam ham kerak. Sifatli ta'lim faqat boy oilalar yoki yirik shaharlarda yashovchilar uchun mavjud bo'lsa, iste'dodlar boy beriladi va ijtimoiy tafovutlar kuchayadi. Qulay ta'limga sarmoya kiritish orqali jamiyatlar ko'proq insonlarga iqtisodiy, ilmiy va madaniy taraqqiyotga hissa qo'shish imkonini berishi mumkin.",

      "Yana bir muhim unsur — ijtimoiy mobillik bo'lib, u ta'lim, ish yoki boshqa imkoniyatlar orqali insonning ijtimoiy va iqtisodiy mavqeini yaxshilash imkoniyatini anglatadi. Mobillik cheklangan jamiyatlarda insonning kelajagi ko'p jihatdan qaysi sharoitda tug'ilganiga bog'liq bo'lishi mumkin. Boy oilalar ko'pincha farzandlariga yaxshiroq ta'lim imkoniyatlari, kasbiy aloqalar va moliyaviy xavfsizlikni taqdim eta oladi, imkoniyati cheklangan insonlar esa qo'shimcha to'siqlarga duch keladi. Bu hammaning daromadi yoki turmush tarzi bir xil bo'lishi kerak degani emas. Aksincha, insonlar mehnati va qobiliyati orqali o'z sharoitlarini yaxshilash uchun haqiqiy imkoniyatga ega bo'lishi kerak. Adolatli ishga qabul qilish amaliyoti, qulay ta'lim va samarali davlat xizmatlari keraksiz to'siqlarni kamaytirishga yordam beradi.",

      "Iqtisodiy barqarorlik ham muhim, chunki insonlarga asosiy resurslardan ishonchli foydalanish imkoniyati kerak. Hukumatlar munosib hayot sifatini saqlash uchun sog'liqni saqlash, transport, sanitariya va ta'lim kabi davlat xizmatlariga yetarli resurs ajratishi kerak. Bu xizmatlar shunchaki xarajat emas; ular samaradorlikni kuchaytirishi va uzoq muddatli taraqqiyotni qo'llab-quvvatlashi mumkin. Masalan, sog'lom aholi odatda yaxshiroq o'qish va ishlash imkoniyatiga ega bo'ladi, ishonchli jamoat transporti esa insonlarga ish va ta'lim muassasalariga yetib borishga yordam beradi. Biroq bunday xizmatlarni taqdim etish mas'uliyatli moliyaviy rejalashtirish va ishonchli institutlarni talab qiladi. Agar davlat resurslari korrupsiya yoki yomon boshqaruv tufayli isrof qilinsa, hatto katta tabiiy boylikka ega mamlakat ham turmush darajasini yaxshilashda qiynalishi mumkin. Shuning uchun samarali boshqaruv milliy muvaffaqiyatda markaziy o'rin tutadi.",

      "Biroq jamiyat faqat moddiy taraqqiyotga e'tibor qaratmasligi kerak. Atrof-muhitni himoya qilish, shaxsiy erkinlik, jamoat xavfsizligi va ijtimoiy ishonch ham insonlarning farovonligiga ta'sir qiladi. Tez rivojlanayotgan iqtisodiyot, agar taraqqiyot tabiiy resurslarni yo'q qilsa yoki jamoalarni xavfli darajadagi ifloslanishga duchor qilsa, jiddiy muammolarni keltirib chiqarishi mumkin. Xuddi shuningdek, agar insonlar doimiy bosim, kamsitish yoki mazmunli munosabatlarning yetishmasligini boshdan kechirsa, texnologik taraqqiyot avtomatik ravishda baxtni kafolatlamaydi. Barqaror rivojlanish g'oyasi jamiyatlarni kelajak avlodlarning o'z ehtiyojlarini qondirish imkoniyatiga zarar yetkazmasdan, hayot sharoitlarini yaxshilashga undaydi. Uzoq muddatli fikrlash muhim, chunki darhol iqtisodiy foyda keltiradigan qarorlar keyinchalik katta ekologik yoki ijtimoiy xarajatlarni keltirib chiqarishi mumkin.",

      "Oxir-oqibat, jamiyat muvaffaqiyatini to'liq ifodalay oladigan yagona o'lchov mavjud emas. Iqtisodiy kuch, ta'lim, sog'liqni saqlash, erkinlik, ekologik mas'uliyat va jamoatchilik ishonchi bir-biridan mustaqil maqsadlar emas, balki o'zaro bog'liqdir. Mamlakat bir yo'nalishda yaxshi natija ko'rsatishi, boshqa yo'nalishda esa jiddiy qiyinchiliklarga duch kelishi mumkin. Shu sababli hukumatlar milliy taraqqiyotni baholashda sog'liq ko'rsatkichlari, ta'lim imkoniyatlari, ekologik sifat va aholining farovonlik darajasi kabi keng ko'lamli mezonlarni hisobga olishi kerak. Fuqarolar ham o'z jamoalarida faol qatnashish, turli qarashlarni hurmat qilish va davlat institutlaridan hisobdorlik talab qilish orqali o'z hissasini qo'shishi mumkin. Haqiqatan muvaffaqiyatli jamiyat shunchaki ko'proq boylik ishlab chiqaradigan yoki hayratlanarli shaharlar quradigan jamiyat emas. U o'z resurslari va bilimlaridan hozirgi va kelajak avlodlarning insoniy salohiyatini kengaytirish va hayotini yaxshilash uchun foydalanadigan jamiyatdir."
    ],
    vocab: [
      ["equal opportunity", "teng imkoniyat"],
      ["social mobility", "ijtimoiy mobillik"],
      ["public services", "davlat xizmatlari"],
      ["sustainable development", "barqaror rivojlanish"],
      ["quality of life", "hayot sifati"],
      ["economic performance", "iqtisodiy ko'rsatkichlar"],
      ["family background", "oilaviy kelib chiqish"],
      ["qualified teachers", "malakali o'qituvchilar"],
      ["social divisions", "ijtimoiy tafovutlar"],
      ["financial security", "moliyaviy xavfsizlik"],
      ["fair employment practices", "adolatli ishga qabul qilish amaliyoti"],
      ["long-term development", "uzoq muddatli taraqqiyot"],
      ["natural resources", "tabiiy resurslar"],
      ["public trust", "jamoatchilik ishonchi"],
      ["human potential", "insoniy salohiyat"]
    ],
    mcq: [
      {
        question: "What is the main argument of the passage?",
        options: [
          "Economic growth is the only reliable measure of national success",
          "A successful society must improve people's lives through several connected dimensions",
          "Modern technology is more important than education and healthcare"
        ],
        answer: 1
      },
      {
        question: "Why is accessible education important for society?",
        options: [
          "It guarantees that everyone will have the same income",
          "It removes the need for professional experience",
          "It allows more people to develop their abilities and contribute to society"
        ],
        answer: 2
      },
      {
        question: "What does social mobility refer to?",
        options: [
          "The possibility of improving one's social and economic position",
          "The movement of people from cities to rural areas",
          "The ability of governments to control employment"
        ],
        answer: 0
      },
      {
        question: "According to the passage, how can public services support development?",
        options: [
          "By replacing all private businesses",
          "By improving health, education, and access to employment",
          "By reducing the importance of financial planning"
        ],
        answer: 1
      },
      {
        question: "Why does the writer discuss sustainable development?",
        options: [
          "To argue that economic growth should completely stop",
          "To explain why natural resources are no longer necessary",
          "To show that present progress should not damage future generations' opportunities"
        ],
        answer: 2
      },
      {
        question: "What role should citizens play in a successful society?",
        options: [
          "Participating in communities and holding institutions accountable",
          "Leaving all public decisions to economic experts",
          "Focusing exclusively on their personal financial success"
        ],
        answer: 0
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The principle that people should have fair chances regardless of their background is called {{equal opportunity}}.",
        "The possibility of improving one's social and economic position is known as {{social mobility}}.",
        "Services such as healthcare, education, and transportation are examples of {{public services}}.",
        "Development that protects the needs and opportunities of future generations is called {{sustainable development}}."
      ]
    }
  },

  {
    id: "b2-35",
    level: "B2",
    title: "The World We Are Creating for Future Generations",
    text: [
      "Every generation inherits a world shaped by the decisions of those who came before it. The buildings we live in, the institutions we depend on, the technologies we use, and the natural environment around us are all influenced by choices made in the past. Today, humanity has more knowledge and technological power than ever before. We can communicate across continents, develop advanced medical treatments, explore space, and produce enormous amounts of information. Yet these achievements come with serious responsibilities. Climate change, inequality, political instability, and environmental destruction demonstrate that progress can create new problems when it is not carefully managed. The central question is not simply what the future will look like, but what kind of world we are choosing to leave behind.",

      "One of the greatest responsibilities of our generation is protecting the natural systems that support human life. Industrial development and growing consumption have placed considerable pressure on forests, oceans, freshwater supplies, and biodiversity. Although technology can help address these challenges, solutions require more than scientific inventions. Governments must establish effective environmental policies, businesses should reduce unnecessary waste, and individuals need to make more responsible choices. The idea of [[intergenerational responsibility]] reminds us that the benefits of today's decisions should not come at the expense of people who will live tomorrow. Protecting the planet is therefore not simply an environmental preference; it is a responsibility towards those who have not yet had the opportunity to influence the decisions affecting their lives.",

      "Education will be equally important in shaping the future. Children growing up today will enter a world in which many professions may change significantly because of artificial intelligence, automation, and scientific innovation. Some jobs may disappear, while entirely new industries will emerge. As a result, future generations will need more than the ability to memorise information. They will require critical thinking, creativity, digital literacy, and the willingness to continue learning throughout their lives. This is where [[lifelong learning]] becomes essential. Education systems should prepare students not only for their first jobs, but also for unexpected changes and opportunities. Access to high-quality education must also be expanded so that a person's future is not determined simply by the family or community into which they were born.",

      "Technology could make the coming decades more prosperous, but its benefits will not automatically reach everyone. Artificial intelligence may improve healthcare, accelerate scientific discoveries, and make education more accessible. However, poorly managed innovation could increase unemployment, strengthen surveillance, or concentrate economic power in the hands of a small number of organisations. This creates a need for [[responsible innovation]], in which new technologies are developed with attention to their social consequences. Governments, researchers, businesses, and ordinary citizens should participate in discussions about how these systems are designed and used. In addition, [[digital inclusion]] must become a priority. People living in rural communities or low-income households should not be excluded from opportunities simply because they lack reliable internet access or modern equipment.",

      "Another challenge is building societies in which people can live together despite their differences. Future generations will inherit a world connected by trade, migration, communication, and shared environmental challenges. Cultural diversity can strengthen communities by introducing different experiences, ideas, and ways of solving problems. However, cooperation requires trust, respect, and a willingness to understand perspectives different from our own. Strong [[social institutions]], fair laws, and reliable public services can help maintain stability and protect individual rights. International cooperation is equally necessary because problems such as climate change, infectious diseases, and cybercrime rarely remain within national borders. No country can solve every global challenge independently, regardless of its economic or technological strength.",

      "Ultimately, the future is not a fixed destination waiting for humanity to arrive. It is influenced by countless decisions made by governments, organisations, communities, and individuals every day. A young person who gains access to education, a scientist who develops a life-saving treatment, or a community that protects its environment may contribute to changes that continue for decades. Our choices also have a [[long-term impact]], even when their consequences are not immediately visible. We cannot predict every challenge that future generations will face, but we can give them stronger foundations: knowledge, healthy ecosystems, fair opportunities, and institutions that deserve their trust. The true measure of our generation's success may therefore be the opportunities we leave for others. We should not ask only whether we are making the world better for ourselves, but whether we are making it possible for those who come after us to build an even better one."
    ],
    translation: [
      "Har bir avlod o'zidan oldin yashagan insonlarning qarorlari ta'sirida shakllangan dunyoni meros qilib oladi. Biz yashaydigan binolar, tayanadigan institutlar, foydalanadigan texnologiyalar va atrofimizdagi tabiiy muhit o'tmishda qabul qilingan tanlovlar ta'sirida shakllangan. Bugungi kunda insoniyat har qachongidan ham ko'proq bilim va texnologik kuchga ega. Biz qit'alar osha muloqot qila olamiz, ilg'or tibbiy davolash usullarini ishlab chiqamiz, kosmosni o'rganamiz va juda katta hajmdagi ma'lumotlarni yaratamiz. Biroq bu yutuqlar jiddiy mas'uliyat bilan birga keladi. Iqlim o'zgarishi, tengsizlik, siyosiy beqarorlik va atrof-muhitning vayron bo'lishi taraqqiyot ehtiyotkorlik bilan boshqarilmasa, yangi muammolarni keltirib chiqarishi mumkinligini ko'rsatadi. Asosiy savol shunchaki kelajak qanday ko'rinishda bo'lishi emas, balki biz qanday dunyoni kelajak avlodlarga qoldirishni tanlayotganimizdir.",

      "Bizning avlodimizning eng katta mas'uliyatlaridan biri inson hayotini qo'llab-quvvatlaydigan tabiiy tizimlarni himoya qilishdir. Sanoat taraqqiyoti va iste'molning ortishi o'rmonlar, okeanlar, chuchuk suv zaxiralari va biologik xilma-xillikka katta bosim o'tkazdi. Texnologiya bu muammolarni hal qilishga yordam berishi mumkin bo'lsa-da, yechimlar ilmiy ixtirolarning o'zidan ko'proq narsani talab qiladi. Hukumatlar samarali ekologik siyosat ishlab chiqishi, bizneslar keraksiz chiqindilarni kamaytirishi, insonlar esa mas'uliyatliroq tanlovlar qilishi kerak. Avlodlararo mas'uliyat g'oyasi bugungi qarorlarning foydasi ertaga yashaydigan insonlar hisobiga bo'lmasligi kerakligini eslatadi. Demak, sayyorani himoya qilish shunchaki ekologik xohish emas, balki hayotiga ta'sir qiladigan qarorlarga hali ta'sir ko'rsata olmagan insonlar oldidagi mas'uliyatdir.",

      "Ta'lim kelajakni shakllantirishda xuddi shunday muhim bo'ladi. Bugun ulg'ayayotgan bolalar sun'iy intellekt, avtomatlashtirish va ilmiy innovatsiyalar sababli ko'plab kasblar sezilarli darajada o'zgarishi mumkin bo'lgan dunyoga kirib boradi. Ayrim ish o'rinlari yo'qolishi, butunlay yangi sanoat tarmoqlari esa paydo bo'lishi mumkin. Natijada kelajak avlodlariga ma'lumotni yodlab olish qobiliyatidan ko'proq narsa kerak bo'ladi. Ularga tanqidiy fikrlash, ijodkorlik, raqamli savodxonlik va butun umri davomida o'rganishga tayyorlik zarur bo'ladi. Shu yerda umrbod ta'lim muhim ahamiyat kasb etadi. Ta'lim tizimlari o'quvchilarni nafaqat birinchi ishiga, balki kutilmagan o'zgarishlar va imkoniyatlarga ham tayyorlashi kerak. Sifatli ta'limdan foydalanish imkoniyati ham kengaytirilishi lozim, toki insonning kelajagi faqat qaysi oilada yoki jamoada tug'ilganiga bog'liq bo'lib qolmasin.",

      "Texnologiya kelgusi o'n yilliklarni yanada farovon qilishi mumkin, biroq uning foydasi avtomatik ravishda hammaga yetib bormaydi. Sun'iy intellekt sog'liqni saqlashni yaxshilashi, ilmiy kashfiyotlarni tezlashtirishi va ta'limni yanada qulay qilishi mumkin. Biroq noto'g'ri boshqarilgan innovatsiyalar ishsizlikni kuchaytirishi, kuzatuv tizimlarini kengaytirishi yoki iqtisodiy kuchni oz sonli tashkilotlar qo'lida jamlashi mumkin. Bu yangi texnologiyalarni ishlab chiqishda ularning ijtimoiy oqibatlarini hisobga oladigan mas'uliyatli innovatsiyaga ehtiyoj tug'diradi. Hukumatlar, tadqiqotchilar, bizneslar va oddiy fuqarolar bu tizimlar qanday yaratilishi va ishlatilishi haqidagi muhokamalarda qatnashishi kerak. Bundan tashqari, raqamli inklyuziya ustuvor vazifaga aylanishi lozim. Qishloq hududlarida yoki kam daromadli oilalarda yashovchi insonlar ishonchli internet yoki zamonaviy uskunalari yo'qligi sababli imkoniyatlardan chetda qolmasligi kerak.",

      "Yana bir muammo — insonlar o'zaro farqlariga qaramay birga yashay oladigan jamiyatlarni qurishdir. Kelajak avlodlari savdo, migratsiya, muloqot va umumiy ekologik muammolar orqali bog'langan dunyoni meros qilib oladi. Madaniy xilma-xillik turli tajribalar, g'oyalar va muammolarni hal qilish usullarini olib kirish orqali jamoalarni kuchaytirishi mumkin. Biroq hamkorlik ishonch, hurmat va o'zimiznikidan farqli qarashlarni tushunishga tayyorlikni talab qiladi. Kuchli ijtimoiy institutlar, adolatli qonunlar va ishonchli davlat xizmatlari barqarorlikni saqlash hamda shaxsiy huquqlarni himoya qilishga yordam beradi. Xalqaro hamkorlik ham zarur, chunki iqlim o'zgarishi, yuqumli kasalliklar va kiberjinoyat kabi muammolar kamdan-kam hollarda milliy chegaralar bilan cheklanadi. Iqtisodiy yoki texnologik kuchidan qat'i nazar, hech bir mamlakat barcha global muammolarni mustaqil hal qila olmaydi.",

      "Oxir-oqibat, kelajak insoniyat yetib borishini kutayotgan o'zgarmas manzil emas. U hukumatlar, tashkilotlar, jamoalar va alohida insonlar tomonidan har kuni qabul qilinadigan son-sanoqsiz qarorlar ta'sirida shakllanadi. Ta'lim olish imkoniyatiga ega bo'lgan yosh inson, hayotni saqlab qoluvchi davolash usulini ishlab chiqqan olim yoki atrof-muhitni himoya qilayotgan jamoa o'nlab yillar davom etadigan o'zgarishlarga hissa qo'shishi mumkin. Bizning tanlovlarimiz ham oqibatlari darhol ko'rinmasa-da, uzoq muddatli ta'sirga ega. Kelajak avlodlari qanday muammolarga duch kelishini oldindan bila olmaymiz, ammo ularga mustahkam asoslar qoldirishimiz mumkin: bilim, sog'lom ekotizimlar, adolatli imkoniyatlar va ishonchga loyiq institutlar. Shu sababli avlodimiz muvaffaqiyatining haqiqiy o'lchovi boshqalarga qoldiradigan imkoniyatlarimiz bo'lishi mumkin. Biz faqat dunyoni o'zimiz uchun yaxshilayapmizmi, deb emas, balki bizdan keyin keladigan insonlar undan ham yaxshiroq dunyo qurishi uchun sharoit yaratyapmizmi, deb so'rashimiz kerak."
    ],
    vocab: [
      ["intergenerational responsibility", "avlodlararo mas'uliyat"],
      ["lifelong learning", "umrbod ta'lim"],
      ["responsible innovation", "mas'uliyatli innovatsiya"],
      ["digital inclusion", "raqamli inklyuziya"],
      ["social institutions", "ijtimoiy institutlar"],
      ["long-term impact", "uzoq muddatli ta'sir"],
      ["environmental destruction", "atrof-muhitning vayron bo'lishi"],
      ["biodiversity", "biologik xilma-xillik"],
      ["environmental policies", "ekologik siyosat"],
      ["critical thinking", "tanqidiy fikrlash"],
      ["digital literacy", "raqamli savodxonlik"],
      ["economic power", "iqtisodiy kuch"],
      ["cultural diversity", "madaniy xilma-xillik"],
      ["international cooperation", "xalqaro hamkorlik"],
      ["future generations", "kelajak avlodlari"]
    ],
    mcq: [
      {
        question: "What is the central message of the passage?",
        options: [
          "Future generations will solve all the problems created by current societies",
          "The world we leave behind depends on responsible decisions made by people today",
          "Technological development is more important than environmental protection"
        ],
        answer: 1
      },
      {
        question: "What does intergenerational responsibility mean in the passage?",
        options: [
          "Ensuring that today's decisions do not unfairly harm people in the future",
          "Giving future generations complete control over current governments",
          "Avoiding all industrial and technological development"
        ],
        answer: 0
      },
      {
        question: "Why will lifelong learning become increasingly important?",
        options: [
          "Because formal education will no longer be useful",
          "Because every future profession will require the same skills",
          "Because technology and employment will continue to change"
        ],
        answer: 2
      },
      {
        question: "What is one possible consequence of poorly managed technological innovation?",
        options: [
          "It will automatically improve opportunities for everyone",
          "It may increase unemployment or concentrate economic power",
          "It will eliminate the need for international cooperation"
        ],
        answer: 1
      },
      {
        question: "Why does the passage emphasise international cooperation?",
        options: [
          "Because global challenges often cross national borders",
          "Because individual countries have no useful resources",
          "Because cultural differences must disappear"
        ],
        answer: 0
      },
      {
        question: "According to the final paragraph, how should we measure our generation's success?",
        options: [
          "By the number of technologies we invent",
          "By how much wealth we accumulate during our lifetime",
          "By the opportunities and foundations we leave for future generations"
        ],
        answer: 2
      }
    ],
    notes: {
      title: "Complete the notes",
      items: [
        "The responsibility to consider the well-being of people who will live in the future is called {{intergenerational responsibility}}.",
        "The process of continuing to gain knowledge and skills throughout life is known as {{lifelong learning}}.",
        "Developing new technologies while considering their social consequences is described as {{responsible innovation}}.",
        "Ensuring that people can access and benefit from digital technologies is known as {{digital inclusion}}."
      ]
    }
  }

  /*------------------------------b2-end------------------------------------*/
];

/* StepwiseSchool Reading (data.js dan keyin ulanadi)
   Ixtiyoriy maydonlar: vocab [en, uz, ipa, pos, example]; mcq {explain} */
(function () {
  "use strict";
  const root = document.getElementById("reading-app");

  /* ===== 1. Saqlash ===== */
  const load = (key, base) => {
    try { return Object.assign(base, JSON.parse(localStorage.getItem(key))); } catch (e) { return base; }
  };
  const put = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { } };
  const KEY = "stepwise.reading.v1";
  const store = load(KEY, { read: {}, opened: {}, score: {}, size: 1.2 });

  /* ===== 2. Yordamchilar ===== */
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => root.querySelectorAll(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/[ʻʼ‘’`´]/g, "'").replace(/\s+/g, " ").replace(/^[\s.,!?;:"]+|[\s.,!?;:"]+$/g, "");
  const plain = (s) => s.replace(/\[\[|\]\]/g, "");
  const words = (r) => plain(r.text.join(" ")).trim().split(/\s+/).length;
  const minutes = (r) => Math.max(1, Math.ceil(words(r) / ({ A1: 60, A2: 80, B1: 110, B2: 140 }[r.level] || 120)));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const bar = (p) => `<div class="rd-bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
  const isDone = (id) => !!store.read[id] && store.score[id] !== undefined;
  const status = (id) => isDone(id) ? "✓ Tugallangan" : store.read[id] ? "O'qildi" : store.score[id] !== undefined ? "Test bajarilgan" : store.opened[id] ? "Boshlangan" : "Yangi";

  /* ===== 3. Audio ===== */
  let session = 0;
  function stopAudio() {
    session++;
    window.speechSynthesis?.cancel();
    $$(".speaking").forEach((p) => p.classList.remove("speaking"));
  }
  function utter(text) {
    const u = new SpeechSynthesisUtterance(text);
    let accent = "gb";
    try { accent = localStorage.getItem("vocabAccent") || "gb"; } catch (e) { }
    u.lang = accent === "us" ? "en-US" : "en-GB";
    const voice = speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === u.lang);
    if (voice) u.voice = voice;
    u.rate = 0.85;
    return u;
  }

  /* ===== 4. Ro'yxat ===== */
  let level = (new URLSearchParams(location.search).get("level") || "").toUpperCase();
  if (!READING_LEVELS.some((l) => l.id === level)) level = "ALL";
  let query = "";

  function showList() {
    stopAudio();
    closeWord();
    const done = READINGS.filter((r) => isDone(r.id)).length;
    const scores = READINGS.map((r) => store.score[r.id]).filter((s) => s !== undefined);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + "%" : "—";
    const pills = [{ id: "ALL", name: "All" }, ...READING_LEVELS];

    root.innerHTML = `
      <header class="rd-head"><h1>Reading</h1><p>Darajani tanlang, matnni o'qing va topshiriqlarni bajaring.</p></header>
      <div class="rd-stats">
        ${[[READINGS.length, "matn"], [done, "tugallangan"], [avg, "o'rtacha test natijasi"], [pct(done, READINGS.length) + "%", "umumiy natija"]]
        .map(([v, l]) => `<span><b>${v}</b> ${l}</span>`).join("")}
        ${bar(pct(done, READINGS.length))}
      </div>
      <details class="rd-stats"><summary>Batafsil natijalar</summary>${analytics()}</details>
      <div class="rd-filters">
        <div class="rd-pills" role="tablist">${pills.map((p) => `<button class="rd-pill" role="tab" aria-selected="${p.id === level}" data-level="${p.id}">${p.name}<em>${READINGS.filter((r) => p.id === "ALL" || r.level === p.id).length}</em></button>`).join("")}</div>
        <input class="rd-search" type="search" placeholder="Matn qidirish | Search" value="${esc(query)}" aria-label="Matn qidirish">
      </div>
      <p class="rd-summary"></p>
      <div class="rd-grid"></div>`;

    $$(".rd-pill").forEach((b) => (b.onclick = () => {
      level = b.dataset.level;
      const u = new URL(location.href);
      level === "ALL" ? u.searchParams.delete("level") : u.searchParams.set("level", level);
      history.replaceState(null, "", u);
      showList();
    }));
    $(".rd-search").oninput = (e) => { query = e.target.value; drawGrid(); };
    drawGrid();
  }

  function analytics() {
    const rows = READING_LEVELS.map((l) => {
      const all = READINGS.filter((r) => r.level === l.id);
      return `<li>${l.name}: ${all.filter((r) => isDone(r.id)).length} / ${all.length} tugallangan</li>`;
    });
    const miss = {};
    (store.attempts || []).forEach((a) => a.missed.forEach((t) => (miss[t] = (miss[t] || 0) + 1)));
    const names = { mcq: "Test", note: "Note completion", tfng: "True/False/NG", match: "Matching", short: "Short answer", vocab: "Vocabulary" };
    const errors = Object.entries(miss).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${names[t] || t}: ${n}`).join(", ");
    return `<ul>${rows.join("")}</ul><p>Xatolar: ${errors || "hozircha yo'q"}</p>
      <p>Saqlangan so'zlar: ${Words.saved().length} · O'rganilgan: ${Words.learned().length} · <a href="vocabulary.html">Mening so'zlarim</a></p>`;
  }

  function drawGrid() {
    const q = norm(query);
    // Sarlavha (EN) va tarjima matni (UZ) bo'yicha qidiradi
    const list = READINGS.filter((r) => (level === "ALL" || r.level === level) && norm([r.title, r.uzTitle, plain(r.text.join(" ")), r.translation.join(" ")].join(" ")).includes(q));
    $(".rd-summary").textContent = `${list.length} ta matn`;
    $(".rd-grid").innerHTML = list.length ? list.map((r) => `
      <article class="rd-card ${isDone(r.id) ? "is-read" : ""}" tabindex="0" role="button" data-id="${r.id}">
        <div class="rd-card-top"><span class="rd-level">${r.level}</span><span class="rd-badge">${status(r.id)}</span></div>
        <h3>${r.title}</h3><small lang="uz">${r.uzTitle || ""}</small>
        <p>${plain(r.text.join(" ")).slice(0, 100)}…</p>
        <footer>${words(r)} so'z · ${minutes(r)} daqiqa${store.score[r.id] !== undefined ? ` · Test: ${store.score[r.id]}%` : ""}</footer>
        <span class="rd-action">${isDone(r.id) ? "Qayta o'qish" : store.opened[r.id] ? "Davom etish" : "O'qishni boshlash"}</span>
      </article>`).join("") : '<p class="rd-empty">Hech narsa topilmadi. Boshqacha yozib ko\'ring.</p>';
    $$(".rd-card").forEach((c) => {
      c.onclick = () => openReading(c.dataset.id);
      c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); c.click(); } };
    });
  }

  /* ===== 5. So'z oynasi ===== */
  const pop = document.createElement("div");
  pop.className = "rd-pop";
  pop.setAttribute("role", "dialog");
  pop.hidden = true;
  document.body.append(pop);
  let opener;

  function closeWord() {
    if (pop.hidden) return;
    pop.hidden = true;
    opener?.focus({ preventScroll: true });
  }
  function findWord(r, text) {
    const w = norm(text);
    const forms = [w, w.replace(/s$/, ""), w.replace(/d$/, ""), w.replace(/ed$/, ""), w.replace(/ing$/, ""), w.replace(/ing$/, "e")];
    return forms.map((f) => r.vocab.find((v) => norm(v[0]) === f)).find(Boolean);
  }
  function openWord(r, el) {
    const text = el.dataset.w;
    const found = findWord(r, text);
    const info = { ...Words.get(found ? found[0] : text), ...(found ? Words.from(found) : { en: text }) };
    const { en, uz = "Tarjima hali qo'shilmagan", ipa, pos, ex: example, exUz } = info;
    const isSaved = () => !!Words.get(en)?.saved;
    opener = el;
    pop.innerHTML = `<button class="rd-close" aria-label="Yopish">×</button>
      <strong>${en}</strong><small>${[ipa, pos].filter(Boolean).join(" · ")}</small>
      <p>${uz}</p>${example ? `<p><i>${example}</i><br>${exUz || ""}</p>` : ""}
      <button class="rd-btn rd-ghost" data-a="say">Tinglash</button>
      <button class="rd-btn rd-ghost" data-a="save" aria-pressed="${isSaved()}">${isSaved() ? "Saqlangan" : "Saqlash"}</button>`;
    pop.hidden = false;
    const box = el.getBoundingClientRect();
    pop.style.top = `${box.bottom + scrollY + 8}px`;
    pop.style.left = `${Math.max(12, Math.min(box.left + scrollX, innerWidth - 292))}px`;
    pop.querySelector(".rd-close").onclick = closeWord;
    pop.querySelector('[data-a="say"]').onclick = () => { stopAudio(); Words.say(info); };
    pop.querySelector('[data-a="save"]').onclick = (e) => {
      Words.toggle(en, "saved", info, r.id);
      e.target.textContent = isSaved() ? "Saqlangan" : "Saqlash";
      e.target.setAttribute("aria-pressed", isSaved());
    };
    pop.querySelector(".rd-close").focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeWord());
  document.addEventListener("click", (e) => { if (!pop.contains(e.target) && !e.target.closest("[data-w]")) closeWord(); });

  /* ===== 6. O'qish sahifasi ===== */
  function openReading(id) {
    stopAudio();
    closeWord();
    const i = READINGS.findIndex((x) => x.id === id), r = READINGS[i];
    const prev = READINGS[i - 1], next = READINGS[i + 1];
    store.opened[id] = true;
    put(KEY, store);
    const hl = (s) => s.replace(/\[\[(.+?)\]\]/g, (_, w) => `<button class="hl" data-w="${esc(w)}">${w}</button>`);
    const answers = [];
    // extra: {type:"tfng"|"match"|"short"|"vocab", q, options, answer, explain}
    const questions = [...r.mcq, ...(r.extra || [])].map((q) => q.type === "tfng"
      ? { ...q, options: ["True", "False", "Not Given"] } : q);
    const field = (q, n) => q.type === "short"
      ? `<input class="rd-gap" data-q aria-label="Qisqa javob" autocomplete="off">`
      : q.type === "match"
        ? `<select class="rd-gap" data-q aria-label="Moslikni tanlang"><option value="">Tanlang</option>${q.options.map((o, k) => `<option value="${k}">${o}</option>`).join("")}</select>`
        : q.options.map((o, k) => `<label class="rd-opt"><input type="radio" name="q${n}" value="${k}"><span>${o}</span></label>`).join("");
    const notes = r.notes.items.map((t) => t.replace(/\{\{(.+?)\}\}/g, (_, a) => {
      answers.push(a.split("|"));
      return `<input class="rd-gap" autocomplete="off" autocapitalize="off" aria-label="${answers.length}-bo'sh joy">`;
    }));

    root.innerHTML = `<div class="rd-reader">
      <div class="rd-top"><button class="rd-link" id="back">← Ro'yxatga qaytish</button><span class="rd-count">${i + 1} / ${READINGS.length} · <span id="state">${status(id)}</span></span></div>
      ${bar(pct(i + 1, READINGS.length))}
      <article class="rd-paper">
        <span class="rd-level">${r.level}</span> <span class="rd-count">${words(r)} so'z · ${minutes(r)} daqiqa</span>
        <h2>${r.title}</h2><p class="rd-count" lang="uz">${r.uzTitle || ""}</p>
        <div class="rd-tools">
          <button class="rd-btn rd-ghost" id="play">Tinglash</button>
          <button class="rd-btn rd-ghost" id="stop">To'xtatish</button>
          <button class="rd-btn rd-ghost" id="tr" aria-pressed="false">Tarjimani ko'rsatish</button>
          <button class="rd-btn rd-ghost" data-size="-0.08" aria-label="Shriftni kichraytirish">A−</button>
          <button class="rd-btn rd-ghost" data-size="0.08" aria-label="Shriftni kattalashtirish">A+</button>
        </div>
        <div class="rd-text" style="--size:${store.size}rem">${r.text.map((p, n) => `<p>${hl(p)}</p><p class="rd-tr" lang="uz" hidden>${r.translation[n] || ""}</p>`).join("")}</div>
      </article>
      <section class="rd-block"><h3>Yangi so'zlar</h3>
        <ul class="rd-vocab">${r.vocab.map(([w, uz]) => `<li><button class="hl" data-w="${esc(w)}">${w}</button><span>${uz}</span></li>`).join("")}</ul>
      </section>
      <section class="rd-block"><h3>Test</h3>
        ${questions.map((q, n) => `<fieldset class="rd-q"><legend>${n + 1}. ${q.q}</legend>${field(q, n)}<p class="rd-fb" hidden></p></fieldset>`).join("")}
      </section>
      <section class="rd-block"><h3>Note completion</h3>
        <p class="rd-note-title">${r.notes.title}</p>
        <ul class="rd-notes">${notes.map((t) => `<li>${t}</li>`).join("")}</ul>
        <ul class="rd-fb" id="gap-fb"></ul>
        <div class="rd-actions"><button class="rd-btn" id="check">Javoblarni tekshirish</button><span class="rd-score" id="score" aria-live="polite"></span></div>
      </section>
      <nav class="rd-nav">
        <button class="rd-btn rd-ghost" id="prev" ${prev ? "" : "disabled"}>← Oldingi</button>
        <button class="rd-btn rd-read" id="read"></button>
        <button class="rd-btn rd-ghost" id="next" ${next ? "" : "disabled"}>Keyingi →</button>
      </nav></div>`;

    window.scrollTo({ top: 0 });
    const paintRead = () => {
      const on = !!store.read[id], b = $("#read");
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "✓ O'qildi" : "O'qildi deb belgilash";
      $("#state").textContent = status(id);
    };
    paintRead();

    $("#back").onclick = showList;
    $("#prev").onclick = () => prev && openReading(prev.id);
    $("#next").onclick = () => next && openReading(next.id);
    $("#read").onclick = () => { store.read[id] = !store.read[id]; put(KEY, store); paintRead(); };
    $$("[data-w]").forEach((b) => (b.onclick = () => openWord(r, b)));
    $("#tr").onclick = (e) => {
      const show = e.target.getAttribute("aria-pressed") !== "true";
      $$(".rd-tr").forEach((p) => (p.hidden = !show));
      e.target.setAttribute("aria-pressed", show);
      e.target.textContent = show ? "Tarjimani yashirish" : "Tarjimani ko'rsatish";
    };
    $$("[data-size]").forEach((b) => (b.onclick = () => {
      store.size = Math.min(1.45, Math.max(1.04, store.size + Number(b.dataset.size)));
      $(".rd-text").style.setProperty("--size", store.size + "rem");
      put(KEY, store);
    }));

    // Tinglash, pauza, davom ettirish
    let playing = false;
    const play = $("#play");
    const reset = () => { stopAudio(); playing = false; play.textContent = "Tinglash"; };
    $("#stop").onclick = reset;
    play.onclick = () => {
      const synth = window.speechSynthesis;
      if (!synth) return (play.textContent = "Brauzer ovozni qo'llamaydi");
      if (playing) {
        const resume = play.textContent === "Davom ettirish";
        resume ? synth.resume() : synth.pause();
        play.textContent = resume ? "Pauza" : "Davom ettirish";
        return;
      }
      stopAudio();
      playing = true;
      play.textContent = "Pauza";
      const current = session, paras = [...$$(".rd-text p:not(.rd-tr)")];
      paras.forEach((p, n) => {
        const u = utter(plain(r.text[n]));
        u.onstart = () => current === session && p.classList.add("speaking");
        u.onend = () => {
          p.classList.remove("speaking");
          if (current === session && n === paras.length - 1) reset();
        };
        synth.speak(u);
      });
    };

    /* ===== 7. Tekshirish ===== */
    $("#check").onclick = () => {
      const gaps = [...$$(".rd-gap:not([data-q])")], sets = [...$$(".rd-q")];
      if (sets.some((f) => !f.querySelector(":checked") && !f.querySelector("[data-q]")?.value.trim()) || gaps.some((g) => !g.value.trim())) {
        $("#score").textContent = "Avval barcha savollarga javob bering.";
        return;
      }
      let ok = 0;
      const missed = [];
      sets.forEach((f, n) => {
        const q = questions[n], input = f.querySelector("[data-q]");
        const picked = input ? input.value : Number(f.querySelector(":checked").value);
        const accepted = [].concat(q.answer);
        const right = q.type === "short" ? accepted.some((x) => norm(x) === norm(picked)) : Number(picked) === q.answer;
        const correct = q.type === "short" ? accepted.join(" / ") : q.options[q.answer];
        if (right) ok++; else missed.push(q.type || "mcq");
        if (input) { input.classList.toggle("good", right); input.classList.toggle("bad", !right); }
        f.querySelectorAll(".rd-opt").forEach((l, k) => {
          l.classList.toggle("good", k === q.answer);
          l.classList.toggle("bad", k === picked && !right);
        });
        const fb = f.querySelector(".rd-fb");
        fb.hidden = false;
        fb.textContent = (right ? "To'g'ri." : `Noto'g'ri. To'g'ri javob: ${correct}.`) + (q.explain ? " " + q.explain : "");
      });
      const wrong = [];
      gaps.forEach((g, n) => {
        const good = answers[n].some((a) => norm(a) === norm(g.value));
        if (good) ok++;
        else wrong.push(`<li>${n + 1}-bo'sh joy: to'g'ri javob "${esc(answers[n].join(" / "))}". Imlo va so'z shaklini tekshiring.</li>`);
        g.classList.toggle("good", good);
        g.classList.toggle("bad", !good);
      });
      $("#gap-fb").innerHTML = wrong.join("");
      const total = sets.length + gaps.length;
      store.score[id] = pct(ok, total);
      wrong.forEach(() => missed.push("note"));
      (store.attempts ||= []).push({ id, at: Date.now(), score: store.score[id], missed });
      store.attempts = store.attempts.slice(-200);
      put(KEY, store);
      $("#score").textContent = `Natija: ${ok} / ${total} (${store.score[id]}%)`;
      $("#state").textContent = status(id);
    };
  }

  showList();
})();
