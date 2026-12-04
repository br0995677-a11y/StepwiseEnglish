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
            id: "a1-introductions", level: "A1", category: "daily", topic: "Introduce", type: "Dialogue",
            title: "Introducing a friend", accent: "British English", duration: 53, audio: "audio/a1_audio_01.mp3",
            summary: "Sumi introduces her friend Greta to Pablo. Listen to where they are from.",
            vocab: [
                { w: "How are you?", uz: "Yaxshimisiz? / Qalaysan?", ex: "Hi Pablo, how are you?" },
                { w: "Fine", uz: "Yaxshi", ex: "I am fine, thanks." },
                { w: "This is...", uz: "Bu ... (tanishtirishda)", ex: "Pablo, this is Greta." },
                { w: "Where are you from?", uz: "Qayerdansiz?", ex: "Where are you from, Greta?" },
                { w: "I am from...", uz: "Men ...danman", ex: "I am from Germany." },
                { w: "Nice to meet you", uz: "Tanishganimdan xursandman", ex: "Nice to meet you, too." }
            ],
            first: [
                { type: "mcq", q: "Where is Sumi's friend from?", options: ["Germany", "Argentina", "England"], answer: 0 },
                { type: "tf", q: "Greta is from Germany.", answer: true }
            ],
            second: [
                { type: "gap", q: "Where is Pablo from? He is from ____.", answer: "Argentina|argentina" },
                { type: "mcq", q: "What is Sumi's friend's name?", options: ["Hermione", "Greta", "Clara"], answer: 1 },
                { type: "tf", q: "Greta is from Argentina.", answer: false }
            ],
            transcript: [
                {
                    who: "Sumi",
                    en: "Hi Pablo, how are you? Pablo, this is Greta.",
                    uz: "Salom Pablo, yaxshimisan? Pablo, bu Greta."
                },
                {
                    who: "Pablo",
                    en: "Hi Sumi, I am fine, thanks. Hi Greta, I am Pablo. I am fine, thanks. Where are you from, Greta? I am from Argentina. Nice to meet you.",
                    uz: "Salom Sumi, men yaxshiman, rahmat. Salom Greta, men Pabloman. Men yaxshiman, rahmat. Qayerdansan, Greta? Men Argentinadanman. Tanishganimdan xursandman."
                },
                {
                    who: "Greta",
                    en: "Hi, how are you? I am from Germany. Where are you from? Nice to meet you, too.",
                    uz: "Salom, yaxshimisan? Men Germaniyadanman. Sen qayerdansan? Men ham tanishganimdan xursandman."
                }
            ]
        },
        {
            id: "a1-idcard", level: "A1", category: "real", topic: "ID card", type: "Dialogue",
            title: "Getting an ID card", accent: "British English", duration: 151, audio: "audio/a1_audio_02.mp3",
            summary: "A student gets an international student ID card. Listen to his personal details, address, and school.",
            vocab: [
                { w: "Have you got...?", uz: "Sizda ... bormi?", ex: "Have you got the form?" },
                { w: "Surname", uz: "Familiya", ex: "Surname: Said." },
                { w: "Address", uz: "Manzil", ex: "What is your address?" },
                { w: "Spell", uz: "Harflab aytmoq", ex: "Can you spell that, please?" },
                { w: "Postcode", uz: "Pochta indeksi", ex: "What is your postcode?" },
                { w: "Nationality", uz: "Millat / Fuqarolik", ex: "What is your nationality?" },
                { w: "Date of birth", uz: "Tug'ilgan sana", ex: "What is your date of birth?" }
            ],
            first: [
                { type: "mcq", q: "What is the student's nationality?", options: ["American", "British", "German"], answer: 1 },
                { type: "tf", q: "The student is 14 years old.", answer: true }
            ],
            second: [
                { type: "gap", q: "What is the student's surname?", answer: "Said|said" },
                { type: "mcq", q: "What is his postcode?", options: ["LE14 2GS", "LE14 2GZ", "LE12 4GZ"], answer: 1 },
                { type: "tf", q: "His date of birth is 2nd June 1998.", answer: true }
            ],
            transcript: [
                {
                    who: "Receptionist",
                    en: "International student ID card? Have you got the form? OK, let's see. Name: Ahmed. Surname: Said. Age: 14. Address — oh, what is your address? 14 Spring Avenue. Can you spell that, please? Aha. What is your postcode? LE14 2GS. OK, 2GZ. And what is your nationality? What is your school? And what is your date of birth? The second of the sixth, nineteen ninety-eight. Have you got a photo? Oh, thank you, one moment please. And here is your card.",
                    uz: "Xalqaro talabalik ID kartasimi? Anketangiz bormi? Xo'sh, qani ko'raylik. Ismi: Ahmad. Familiyasi: Said. Yoshi: 14. Manzili — oh, manzilingiz qayerda? 14-uy, Spring xiyoboni. Shuni harflab ayta olasizmi, iltimos? Aha. Pochta indeksingiz nima? LE14 2GS. Tushunarli, 2GZ. Millatingiz nima? Qaysi maktabda o'qiysiz? Va tug'ilgan sanangiz qachon? Ikkinchi iyun, bir ming to'qqiz yuz to'qson sakkizinchi yil. Rasmingiz bormi? Oh, rahmat, bir daqiqa kutib turing. Mana, kartangiz tayyor."
                },
                {
                    who: "Student",
                    en: "Yes, that is right. Yes, here it is. 14 Spring Avenue. Yes, that's L-E-I-C-E-S-T-E-R. LE14 2GZ. No, 2GZ. I am British. Newtown Secondary School. N-E-W-T-O-W-N. The 2nd of June 1998. Yes, here you are. Thanks, bye.",
                    uz: "Ha, xuddi shunday. Ha, marhamat. 14-uy, Spring xiyoboni. Ha, u L-E-I-C-E-S-T-E-R deb yoziladi. LE14 2GZ. Yo'q, 2GZ. Men britaniyalikman. Newtown o'rta maktabi. N-E-W-T-O-W-N. 1998-yil 2-iyun. Ha, marhamat. Rahmat, xayr."
                }
            ]
        },
    ]
};
