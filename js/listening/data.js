/* =========================================================
   StepwiseEnglish · Listening data
   Yangi dars qo'shish: LESSONS massiviga bitta obyekt qo'shing.

   {
     id:        "noyob-id",
     level:     "A1" | "A2" | "B1" | "B2" | "C1",
     category:  CATEGORIES ichidagi id,
     topic:     "Daily Life" | "Travel" | "Education" ... (filter uchun)
     type:      "Conversation" | "Dialogue" | "Story" | "Monologue" ...
     title, accent ("British English"),
     duration:  soniyalarda,
     audio:     "audio/fayl.mp3"  (bo'sh yoki topilmasa — brauzer ovozi demo sifatida ishlaydi)
     summary:   Pre-listening kontekst (1-2 gap)
     vocab:     [{ w, uz, ex }]                       5–8 ta
     first:     [savol]  — umumiy tushunish (2 ta)
     second:    [savol]  — batafsil tushunish
     final:     [savol]  — ixtiyoriy; berilmasa first + second ishlatiladi (8–10 ta tavsiya)
     transcript:[{ who, en, uz }]  — en ichida [[iborani]] belgilasangiz ajratib ko'rsatiladi
   }

   Savol turlari:
     { type:"mcq", q, options:[...], answer:indeks, why }
     { type:"tf",  q, answer:true|false, why }
     { type:"gap", q:"The flight leaves at ten ___.", answer:"fifty-five|55", why }
   ========================================================= */
window.LISTENING_DATA = {
    levels: ["A1", "A2", "B1", "B2", "C1"],

    categories: [
        { id: "daily", title: "Daily Conversations", sub: "Everyday English" },
        { id: "stories", title: "Short Stories", sub: "Narrative listening" },
        { id: "real", title: "Real-life Situations", sub: "Practical English" },
        { id: "academic", title: "Academic Listening", sub: "Educational topics" },
        { id: "news", title: "News & Reports", sub: "Information listening" },
        { id: "dialogues", title: "Dialogues", sub: "Two-person conversations" }
    ],

    lessons: [
        {
            id: "a1-introductions", level: "A1", category: "daily", topic: "Introduce", type: "Monologue",
            title: "Introducing a friend", accent: "British English", duration: 60, audio: "audio/a1_audio_01.mp3",
            summary: "A girl introduces her friend. Listen to her name, age and country.",
            vocab: [
                { w: "How are you?", uz: "Yaxshimisiz?", ex: "How are you Pablo?" },
                { w: "Fine", uz: "Yaxshi / zo'r", ex: "I am fine." },
                { w: "Where are you from?", uz: "Qayerdansiz?", ex: "Where are you from Greta?." },
                { w: "I am from...", uz: "Men .. danman / yerlikman", ex: "I am from Germany." },
                { w: "Nice to meet you!", uz: "Ko'rishganimdan hursandman", ex: "Nice to meet you Poter!" }
            ],
            first: [
                { type: "mcq", q: "Where is the Sumi's friend?", options: ["Germany", "Argentina", "England"], answer: 0 },
                { type: "tf", q: "Germany.", answer: true }
            ],
            second: [
                { type: "gap", q: "Where is the Pablo?", answer: "Argentina|argentina" },
                { type: "mcq", q: "What is the Sumi's friend name?", options: ["Hermiona", "Greta", "Clara"], answer: 1 },
                { type: "tf", q: "Greta from the Argentina.", answer: false }
            ],
            transcript: [
                { who: "Sumi", en: "Hi Pablo how are you?. Pablo this is the Greta", uz: "Salom Pablo yaxshimisiz?. Pablo bu Greta." },
                { who: "Pablo", en: "Hi Sumi I am fine thanks. Hi Greta I am Pablo. I am fine thanks. Where are you from Greta? I am from Argentina. Nice to meet you.", uz: "Salom Sumi men yaxshiman rahmat. Siz qayerdansiz Greta? Men Argentinadanman. Siz bilan ko'rishganimdan hursandman." },
                { who: "Greta", en: "Hi how are you?. I am from Germany. Where are you from? Nice to meet you to.", uz: "Salom yahshimisiz? Men Germaniyadanman. Siz qayerdansiz? Siz bilan ko'rishganimdan hursandman." }
            ]
        },
        {
            id: "a2-airport", level: "A2", category: "daily", topic: "Travel", type: "Conversation",
            title: "At the Airport", accent: "British English", duration: 205, audio: "audio/a2-airport.mp3",
            summary: "A passenger checks in for a flight. Listen for times, numbers and what the passenger can take on board.",
            vocab: [
                { w: "check in", uz: "ro'yxatdan o'tish", ex: "I'd like to check in for my flight." },
                { w: "booking reference", uz: "bron raqami", ex: "Here is my booking reference." },
                { w: "delayed", uz: "kechikkan", ex: "The flight is delayed by forty minutes." },
                { w: "on board", uz: "bort(ga), samolyot ichiga", ex: "Can I take this bag on board?" },
                { w: "hold", uz: "yuk bo'limi", ex: "Your suitcase goes in the hold." },
                { w: "boarding", uz: "samolyotga chiqish", ex: "Boarding starts at ten twenty-five." }
            ],
            first: [
                { type: "mcq", q: "What is the conversation mainly about?", options: ["Buying a ticket", "Checking in for a flight", "Losing a suitcase"], answer: 1, why: "The passenger wants to check in." },
                { type: "mcq", q: "Where does the conversation take place?", options: ["At a check-in desk", "On a plane", "In a taxi"], answer: 0, why: "The speakers are a passenger and a check-in agent." }
            ],
            second: [
                { type: "mcq", q: "How late is the flight?", options: ["20 minutes", "40 minutes", "One hour"], answer: 1, why: "The agent says it is delayed by forty minutes." },
                { type: "tf", q: "The passenger wants an aisle seat.", answer: false, why: "The passenger asks for a window seat." },
                { type: "gap", q: "The flight to Manchester now leaves at ten ___.", answer: "fifty-five|55", why: "The new time is ten fifty-five." },
                { type: "gap", q: "The suitcase weighs ___ kilos.", answer: "eighteen|18", why: "The agent says eighteen kilos." },
                { type: "mcq", q: "Which gate does the passenger need?", options: ["Gate 12", "Gate 14", "Gate 16"], answer: 1, why: "The agent says gate fourteen." },
                { type: "tf", q: "The passenger can carry the small bag onto the plane.", answer: true, why: "The agent says it is small enough." }
            ],
            transcript: [
                { who: "Passenger", en: "Good morning. I'd like to [[check in]] for the flight to Manchester, please.", uz: "Xayrli tong. Manchesterga reys uchun ro'yxatdan o'tmoqchiman." },
                { who: "Agent", en: "Of course. Could I see your passport and [[booking reference]]?", uz: "Albatta. Pasport va bron raqamingizni ko'rsata olasizmi?" },
                { who: "Passenger", en: "Here you are. Is the flight on time?", uz: "Marhamat. Reys vaqtidami?" },
                { who: "Agent", en: "Actually, it's [[delayed by forty minutes]]. It will now leave at ten fifty-five.", uz: "Aslida u qirq daqiqaga kechikdi. Endi soat o'n ellik beshda uchadi." },
                { who: "Passenger", en: "That's fine. Can I take this small bag on board?", uz: "Mayli. Mana bu kichik sumkani bortga olsam bo'ladimi?" },
                { who: "Agent", en: "Yes, it's small enough. Your suitcase weighs eighteen kilos, so it can go in the [[hold]].", uz: "Ha, u yetarlicha kichik. Chemodaningiz o'n sakkiz kilo, uni yuk bo'limiga qo'yamiz." },
                { who: "Agent", en: "Would you like a window or an aisle seat?", uz: "Deraza yonidagi o'rindiqni xohlaysizmi yoki yo'lak yonidami?" },
                { who: "Passenger", en: "Window, please.", uz: "Deraza yonidagisini, iltimos." },
                { who: "Agent", en: "Here is your boarding pass. Go to gate fourteen. [[Boarding]] starts at ten twenty-five.", uz: "Mana sizning talon. O'n to'rtinchi darvozaga boring. Chiqish 10:25 da boshlanadi." }
            ]
        },
        {
            id: "a2-new-job", level: "A2", category: "dialogues", topic: "Daily Life", type: "Dialogue",
            title: "A New Job", accent: "American English", duration: 170, audio: "audio/a2-new-job.mp3",
            summary: "Two friends talk about a new job. Listen for the place, the days and the working hours.",
            vocab: [
                { w: "get a job", uz: "ishga kirish", ex: "I got a job at a bookshop." },
                { w: "bookshop", uz: "kitob do'koni", ex: "She works in a small bookshop." },
                { w: "start", uz: "boshlamoq", ex: "I start on Monday." },
                { w: "hours", uz: "ish soatlari", ex: "The hours are nine to five." },
                { w: "commute", uz: "ishga qatnash", ex: "My commute is twenty minutes by bus." }
            ],
            first: [
                { type: "mcq", q: "What is the main topic?", options: ["A holiday", "A new job", "A school exam"], answer: 1 },
                { type: "tf", q: "The speakers are friends.", answer: true, why: "They talk in a friendly way." }
            ],
            second: [
                { type: "mcq", q: "Where will Anna work?", options: ["In a café", "In a bookshop", "In a bank"], answer: 1 },
                { type: "tf", q: "Anna starts on Monday.", answer: true },
                { type: "gap", q: "She finishes work at ___.", answer: "five|5", why: "Hours are nine to five." },
                { type: "mcq", q: "How does Anna get to work?", options: ["By bus", "By car", "On foot"], answer: 0 }
            ],
            transcript: [
                { who: "Tom", en: "Anna, I heard you [[got a job]]! Congratulations!", uz: "Anna, ishga kirganingni eshitdim! Tabriklayman!" },
                { who: "Anna", en: "Thanks, Tom. I'm going to work in a [[bookshop]] in the city centre.", uz: "Rahmat, Tom. Shahar markazidagi kitob do'konida ishlayman." },
                { who: "Tom", en: "That sounds great. When do you start?", uz: "Ajoyib. Qachon boshlaysan?" },
                { who: "Anna", en: "I start on Monday. The [[hours]] are nine to five, Tuesday to Saturday.", uz: "Dushanba kuni boshlayman. Ish soatlari 9 dan 5 gacha, seshanbadan shanbagacha." },
                { who: "Tom", en: "Is it far from your house?", uz: "Uyingdan uzoqmi?" },
                { who: "Anna", en: "No, my [[commute]] is only twenty minutes by bus.", uz: "Yo'q, yo'l avtobusda atigi yigirma daqiqa." }
            ]
        },
        {
            id: "a2-weekend-trip", level: "A2", category: "stories", topic: "Travel", type: "Story",
            title: "A Weekend Trip", accent: "British English", duration: 250, audio: "audio/a2-weekend-trip.mp3",
            summary: "Maria tells a short story about a weekend in Samarkand. Listen for transport, places and the weather.",
            vocab: [
                { w: "weekend", uz: "dam olish kunlari", ex: "We spent the weekend in Samarkand." },
                { w: "by train", uz: "poyezdda", ex: "We travelled by train." },
                { w: "sightseeing", uz: "diqqatga sazovor joylarni ko'rish", ex: "We went sightseeing in the morning." },
                { w: "rain", uz: "yomg'ir", ex: "It rained on Sunday." }
            ],
            first: [
                { type: "mcq", q: "What is the story about?", options: ["A weekend trip", "A job interview", "A birthday party"], answer: 0 },
                { type: "mcq", q: "Who went on the trip?", options: ["Maria and her sister", "Maria and her boss", "Maria alone"], answer: 0 }
            ],
            second: [
                { type: "mcq", q: "How did they travel?", options: ["By bus", "By train", "By plane"], answer: 1 },
                { type: "gap", q: "On Saturday they visited the ___.", answer: "Registan", why: "They visited the Registan." },
                { type: "tf", q: "It rained on Saturday.", answer: false, why: "It rained on Sunday." }
            ],
            transcript: [
                { who: "Maria", en: "Last weekend my sister and I travelled to Samarkand [[by train]].", uz: "O'tgan dam olish kunlari opam va men poyezdda Samarqandga bordik." },
                { who: "Maria", en: "On Saturday we went [[sightseeing]] and visited the Registan.", uz: "Shanba kuni sayr qildik va Registonni ko'rdik." },
                { who: "Maria", en: "On Sunday there was [[rain]], so we stayed in a small café and drank tea.", uz: "Yakshanba kuni yomg'ir yog'di, shuning uchun kichik kafeda choy ichdik." },
                { who: "Maria", en: "It was a lovely weekend, and I want to go again.", uz: "Ajoyib dam olish bo'ldi, yana bormoqchiman." }
            ]
        },
    ]
};
