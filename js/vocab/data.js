/*----------------navbar-start---------------*/
const SITE_DATA = {

};

/*--------------------navbar-end---------------------*/
/*--------------------tobic-vocabulary--start----------------------*/
const vocabularyData = [
  {
    id: "a1-family",
    level: "A1",
    icon: "👨‍👩‍👧‍👦",
    title: "The family",
    uzTitle: "Oila va qarindoshlar",
    words: [
      { en: "relatives", uz: "qarindoshlar" },
      { en: "relations", uz: "qarindosh-urug‘lar / yaqinlar" },
      { en: "children", uz: "bolalar / farzandlar" },
      { en: "husband", uz: "er (turmush o‘rtoq)" },
      { en: "father", uz: "ota" },
      { en: "wife", uz: "xotin (turmush o‘rtoq)" },
      { en: "mother", uz: "ona" },
      { en: "parents", uz: "ota-ona" },
      { en: "daughter", uz: "qiz farzand" },
      { en: "son", uz: "o‘g‘il farzand" },
      { en: "sister", uz: "opa / singil" },
      { en: "brother", uz: "aka / uka" },
      { en: "grandfather", uz: "bobo" },
      { en: "grandmother", uz: "buvi" },
      { en: "grandparents", uz: "bobo va buvi" },
      { en: "granddaughter", uz: "qiz nabira" },
      { en: "grandson", uz: "o‘g‘il nabira" },
      { en: "uncle", uz: "amaki / tog‘a" },
      { en: "aunts", uz: "ammalar / xolalar" },
      { en: "niece", uz: "qiz jiyan" },
      { en: "nephew", uz: "o‘g‘il jiyan" },
      { en: "cousins", uz: "amakivachcha / xolavachchalar" }
    ]
  },
  {
    id: "a1-body",
    level: "A1",
    icon: "🧍",
    title: "Parts of the body",
    uzTitle: "Tana a'zolari",
    words: [
      { en: "hair", uz: "soch" },
      { en: "eye", uz: "ko'z" },
      { en: "nose", uz: "burun" },
      { en: "tooth/teeth", uz: "tish/tishlar" },
      { en: "ear", uz: "quloq" },
      { en: "mouth", uz: "og'iz" },
      { en: "lip", uz: "lab" },
      { en: "neck", uz: "bo'yin" },
      { en: "shoulder", uz: "yelka" },
      { en: "nail", uz: "tirnoq" },
      { en: "thumb", uz: "bosh barmoq" },
      { en: "finger", uz: "barmoq (qo'l barmog'i)" },
      { en: "hand", uz: "qo'l (kaft qismi)" },
      { en: "arm", uz: "qo'l (yelkadan kaftgacha)" },
      { en: "leg", uz: "oyoq (son va boldir qismi)" },
      { en: "knee", uz: "tizza" },
      { en: "foot / feet", uz: "oyoq (tovon qismi) / oyoqlar" },
      { en: "toe", uz: "oyoq barmog'i" },
      { en: "skin", uz: "teri" },
      { en: "chest", uz: "ko'krak qafasi" },
      { en: "side", uz: "yonbosh / biqin" },
      { en: "stomach", uz: "oshqozon / qorin" },
      { en: "back", uz: "orqa / bel" },
      { en: "waist", uz: "bel (ingichka qismi)" },
      { en: "hip", uz: "son / bo'ksa" },
      { en: "heart", uz: "yurak" },
      { en: "brain", uz: "miyya" },
      { en: "blood", uz: "qon" }
    ]
  },
  {
    id: "a1-clothes",
    level: "A1",
    icon: "👕",
    title: "Clothes",
    uzTitle: "Kiyimlar",
    words: [
      { en: "hat", uz: "shlyapa / bosh kiyim" },
      { en: "cap", uz: "kepka" },
      { en: "coat", uz: "palto" },
      { en: "jacket", uz: "kurtka / jaket" },
      { en: "scarf", uz: "sharf" },
      { en: "gloves", uz: "qo'lqop" },
      { en: "shoes", uz: "tufli / poyabzal" },
      { en: "trainers", uz: "krossovka" },
      { en: "boots", uz: "etik / botinka" },
      { en: "suit", uz: "kostyum-shim" },
      { en: "socks", uz: "paypoq" },
      { en: "skirt", uz: "yubka" },
      { en: "tie", uz: "galstuk" },
      { en: "T-shirt", uz: "futbolka" },
      { en: "watch", uz: "qo'l soati" },
      { en: "shirt", uz: "ko'ylak (erkaklar ko'ylagi)" },
      { en: "dress", uz: "ko'ylak (ayollar ko'ylagi)" },
      { en: "ring", uz: "uzuk" },
      { en: "belt", uz: "kamar" },
      { en: "sweater / jumper", uz: "sviter / jemfer" },
      { en: "trousers", uz: "shim" },
      { en: "jeans", uz: "jinsi shim" },
      { en: "shorts", uz: "shortik" },
      { en: "tights", uz: "kolgotka" },
      { en: "glasses", uz: "ko'zoynak" },
      { en: "sunglasses", uz: "quyosh ko'zoynagi" },
      { en: "pyjamas", uz: "pijama" },
      { en: "wear", uz: "kiymoq / taqmoq" },
      { en: "carry", uz: "ko'tarib yurmoq / olib yurmoq" },
      { en: "suitcase", uz: "chamadon" },
      { en: "handbag", uz: "ayollar sumkasi" },
      { en: "bag", uz: "sumka" },
      { en: "umbrella", uz: "soyabon" },
      { en: "pocket", uz: "cho'ntak" },
      { en: "get dressed / put on", uz: "kiyinmoq" },
      { en: "get undressed / take off", uz: "yechinmoq" }
    ]
  },
  {
    id: "a1-describing-people",
    level: "A1",
    icon: "👤",
    title: "Describing people",
    uzTitle: "Odamlarni tasvirlash",
    words: [
      { en: "height", uz: "bo'y / balandlik" },
      { en: "weight", uz: "vazn / og'irlik" },
      { en: "tall", uz: "bo'yi baland / uzun" },
      { en: "short", uz: "bo'yi past / kalta" },
      { en: "medium height", uz: "o'rta bo'yli" },
      { en: "slim", uz: "xushbichim / nozik (ozg'in)" },
      { en: "thin", uz: "ozg'in / oriq" },
      { en: "overweight", uz: "ortiqcha vaznli" },
      { en: "fat", uz: "semiz" },
      { en: "dark skin", uz: "qorachadan kelgan teri" },
      { en: "dark hair", uz: "qora / to'q rangli soch" },
      { en: "brown eyes", uz: "jigarrang / qo'y ko'zlar" },
      { en: "blonde / fair hair", uz: "sariq / och rangli soch" },
      { en: "fair skin", uz: "oq / och rangli teri" },
      { en: "blue eyes", uz: "ko'k ko'zlar" },
      { en: "beard", uz: "soqol" },
      { en: "long hair", uz: "uzun soch" },
      { en: "green eyes", uz: "yashil ko'zlar" },
      { en: "moustache", uz: "mo'ylov" },
      { en: "short hair", uz: "kalta soch" },
      { en: "beautiful", uz: "go'zal / chiroyli" },
      { en: "good-looking", uz: "kelishgan / xushro'y" },
      { en: "pretty", uz: "chiroyli / yoqimtoy (ayollar/qizlarga)" },
      { en: "ugly", uz: "xunuk / badbashara" },
      { en: "average-looking", uz: "o'rtacha ko'rinishga ega" },
      { en: "age", uz: "yosh" },
      { en: "old", uz: "qari / keksa" },
      { en: "young", uz: "yosh" },
      { en: "middle-aged", uz: "o'rta yoshli" },
      { en: "elderly", uz: "keksa / yoshi ulug' (muloyim shakli)" },
      { en: "How tall is ...?", uz: "...ning bo'yi qancha?" },
      { en: "How heavy are you? / How much do you weigh?", uz: "Vazningiz qancha?" },
      { en: "weigh", uz: "vaznga ega bo'lmoq / tortmoq" },
      { en: "How old is ...?", uz: "... necha yoshda?" },
      { en: "What does ... look like?", uz: "...ning tashqi ko'rinishi qanday?" }
    ]
  },
  {
    id: "a1-feelings",
    level: "A1",
    icon: "😊",
    title: "Feelings",
    uzTitle: "His-tuyg'ular",
    words: [
      { en: "love", uz: "juda yaxshi ko'rmoq / sevmoq" },
      { en: "like", uz: "yoqtirmoq" },
      { en: "don't like", uz: "yoqtirmaslik" },
      { en: "hate", uz: "yomon ko'rmoq / nafratlanmoq" },
      { en: "happy", uz: "xursand / baxtli" },
      { en: "sad", uz: "xafa / g'amgin" },
      { en: "angry", uz: "jahli chiqqan / g'azablangan" },
      { en: "upset", uz: "ranjigan / ko'ngli og'rigan" },
      { en: "cold", uz: "sovqotgan / sovuq" },
      { en: "hot", uz: "isib ketgan / issiq" },
      { en: "thirsty", uz: "chanqagan" },
      { en: "hungry", uz: "och qolgan" },
      { en: "well", uz: "yaxshi / sog'lom" },
      { en: "ill", uz: "kasal / betob" },
      { en: "tired", uz: "charchagan" },
      { en: "surprised", uz: "hayron qolgan" },
      { en: "hope", uz: "umid qilmoq" },
      { en: "want", uz: "xohlamoq / istamoq" },
      { en: "would like", uz: "xohlar edim (muloyim shakli)" },
      { en: "really like", uz: "juda yoqtirmoq" },
    ]
  },
  {
    id: "a1-greetings-and-wishes",
    level: "A1",
    icon: "👋",
    title: "Conversations 1: Greetings and wishes",
    uzTitle: "Suhbatlar 1: Salomlashish va tilaklar",
    words: [
      { en: "good morning", uz: "xayrli tong" },
      { en: "good afternoon", uz: "xayrli kun" },
      { en: "good evening", uz: "xayrli kech" },
      { en: "Hello", uz: "Salom" },
      { en: "Hi", uz: "Salom (norasmiy)" },
      { en: "How are you?", uz: "Qalaysiz? / Ahvollaringiz qanday?" },
      { en: "Fine, thanks. And you?", uz: "Yaxshi, rahmat. O'zingiz-chi?" },
      { en: "Not too bad, thanks.", uz: "Yomon emas, rahmat." },
      { en: "Goodbye", uz: "Xayr" },
      { en: "See you soon!", uz: "Tez orada ko'rishguncha!" },
      { en: "Goodnight", uz: "Xayrli tun" },
      { en: "Sleep well.", uz: "Yaxshi dam oling / Shirin tushlar ko'ring." },
      { en: "Please", uz: "Iltimos / Marhamat" },
      { en: "Thank you", uz: "Rahmat" },
      { en: "Cheers", uz: "Rahmat (norasmiy) / Sog'liq uchun!" },
      { en: "Excuse me!", uz: "Kechirasiz! (e'tibor tortish yoki o'tib ketish uchun)" },
      { en: "Sorry!", uz: "Uzr! / Kechirasiz! (xato yoki noqulaylik uchun)" },
      { en: "Bless you!", uz: "Sog' bo'ling! (aksirganda aytiladi)" },
      { en: "birthday", uz: "tug'ilgan kun" },
      { en: "Happy Birthday!", uz: "Tug'ilgan kuningiz bilan!" },
      { en: "Happy New Year!", uz: "Yangi yilingiz bilan!" },
      { en: "Good luck!", uz: "Omad! / Omad tilayman!" },
      { en: "Congratulations!", uz: "Tabriklayman!" },
      { en: "Well done!", uz: "Barakalla! / Qoyil!" }
    ]
  },
  {
    id: "a1-food-and-drink",
    level: "A1",
    icon: "🥗",
    title: "Food and drink",
    uzTitle: "Oziq-ovqat va ichimliklar",
    words: [
      { en: "fruits", uz: "mevalar" },
      { en: "apple", uz: "olma" },
      { en: "banana", uz: "banan" },
      { en: "orange", uz: "apelsin" },
      { en: "peach", uz: "shaftoli" },
      { en: "pear", uz: "nok" },
      { en: "melon", uz: "qovun" },
      { en: "watermelon", uz: "tarvuz" },
      { en: "pear", uz: "nok" },
      { en: "grapes", uz: "uzum" },
      { en: "strawberry", uz: "qulupnay" },
      { en: "pineapple", uz: "ananas" },
      { en: "vegetables", uz: "sabzavotlar" },
      { en: "onion", uz: "piyoz" },
      { en: "garlic", uz: "sarimsoqpiyoz" },
      { en: "potato", uz: "kartoshka" },
      { en: "tomato", uz: "pomidor" },
      { en: "cucumber", uz: "bodring" },
      { en: "carrots", uz: "sabzi" },
      { en: "pepper", uz: "qalampir / murch" },
      { en: "mushroom", uz: "qo'ziqorin" },
      { en: "beans", uz: "loviya / dukkaklilar" },
      { en: "peas", uz: "no'xat" },
      { en: "bread", uz: "non" },
      { en: "rice", uz: "guruch" },
      { en: "meat", uz: "go'sht" },
      { en: "pasta", uz: "makaron / pasta" },
      { en: "sugar", uz: "shakar" },
      { en: "salt", uz: "tuz" },
      { en: "fish", uz: "baliq" },
      { en: "fast food", uz: "tez tayyor bo'ladigan taom" },
      { en: "hamburger", uz: "gamburger" },
      { en: "sushi", uz: "sushi" },
      { en: "hot dog", uz: "xot-dog" },
      { en: "pizza", uz: "pitssa" },
      { en: "chips", uz: "kartoshka fri / chips" },
      { en: "drink", uz: "ichimlik" },
      { en: "fruit juice", uz: "meva sharbati" },
      { en: "tea", uz: "choy" },
      { en: "coffee", uz: "qahva" },
      { en: "milk", uz: "sut" },
      { en: "beer", uz: "pivo" },
      { en: "wine", uz: "vino / sharob" },
      { en: "mineral water", uz: "mineral suv" }
    ]
  },
  {
    id: "a1-in-the-kitchen",
    level: "A1",
    icon: "🍳",
    title: "In the kitchen",
    uzTitle: "Oshxonada",
    words: [
      { en: "fridge", uz: "muzlatkich" },
      { en: "freezer", uz: "muzlatkichning muzxona qismi" },
      { en: "tap", uz: "jo'mrak / kran" },
      { en: "sink", uz: "rakovina" },
      { en: "bin", uz: "axlat qutisi" },
      { en: "washing machine", uz: "kir yuvish mashinasi" },
      { en: "microwave", uz: "mikroto'lqinli pech" },
      { en: "cooker", uz: "oshxona plitasi / pech" },
      { en: "cupboard", uz: "shkaf / javon" },
      { en: "dishwasher", uz: "idish yuvish mashinasi" },
      { en: "shelf", uz: "tokcha" },
      { en: "worktop", uz: "ish stoli / yuzasi" },
      { en: "washing-up liquid", uz: "idish yuvish suyuqligi" },
      { en: "tea towel", uz: "idish artish sochig'i" },
      { en: "saucepan", uz: "kastryulka" },
      { en: "frying pan", uz: "tova" },
      { en: "teapot", uz: "choynak" },
      { en: "cloth", uz: "latta / sochiq" },
      { en: "coffee maker", uz: "qahva qaynatgich" },
      { en: "kitchen roll", uz: "oshxona qog'oz sochig'i" },
      { en: "cup", uz: "piyola / finjon" },
      { en: "plate", uz: "likopcha" },
      { en: "bowl", uz: "kosa" },
      { en: "fork", uz: "sanchqi" },
      { en: "knife", uz: "pichoq" },
      { en: "chopsticks", uz: "tayoqchalar (ovqat yeyish uchun)" },
      { en: "spoon", uz: "qoshiq" },
      { en: "mug", uz: "krujka (chashka)" },
      { en: "glass", uz: "stakan / qadah" },
      { en: "washing-up", uz: "idish yuvish" },
      { en: "cooking", uz: "ovqat pishirish" },
      { en: "dry", uz: "quritmoq / artmoq" },
      { en: "cook", uz: "pishirmoq" }
    ]
  },
  {
    id: "a1-daily-routines",
    level: "A1",
    icon: "⏰",
    title: "Basic daily routines",
    uzTitle: "Kundalik asosiy ishlar va kun tartibi",
    words: [
      { en: "wake up", uz: "uyg'onmoq" },
      { en: "get up", uz: "o'rindan turmoq" },
      { en: "go to bed", uz: "uxlashga yotmoq (o'ringa kirmoq)" },
      { en: "go to sleep", uz: "uxlab qolmoq / uyquga ketmoq" },
      { en: "have a shower", uz: "dush qabul qilmoq" },
      { en: "have a bath", uz: "vanna qabul qilmoq" },
      { en: "have a wash", uz: "yuvinmoq (qo'l-yuzni yuvmoq)" },
      { en: "clean one's teeth", uz: "tishlarni tozalamoq / yuvmoq" },
      { en: "get dressed", uz: "kiyinmoq" },
      { en: "have breakfast / lunch / dinner", uz: "nonushta / tushlik / kechki ovqat qilmoq" },
      { en: "go to work / school", uz: "ishga / maktabga bormoq" },
      { en: "come home", uz: "uyga qaytmoq" },
      { en: "watch TV", uz: "televizor ko'rmoq" },
      { en: "go out", uz: "ko'chaga chiqmoq / aylanishga chiqmoq" },
      { en: "once a week", uz: "haftada bir marta" }
    ]
  },
  {
    id: "a1-the-place-where-you-live",
    level: "A1",
    icon: "🏠",
    title: "Basic places to live and parts of a house",
    uzTitle: "Yashash joylari va uy qismlariga oid asosiy so'zlar",
    words: [
      { en: "house", uz: "uy" },
      { en: "flat / apartment", uz: "kvartira (Brit. ing. / Amer. ing.)" },
      { en: "room", uz: "xona" },
      { en: "front door", uz: "kirish eshigi / asosiy eshik" },
      { en: "ground floor", uz: "birinchi qavat / yer sathidagi qavat (Brit. ing.)" },
      { en: "first floor", uz: "ikkinchi qavat (Brit. ing.) / birinchi qavat (Amer. ing.)" },
      { en: "second floor", uz: "uchinchi qavat (Brit. ing.) / ikkinchi qavat (Amer. ing.)" },
      { en: "top floor", uz: "eng yuqori qavat" },
      { en: "downstairs", uz: "pastki qavatda / pastga" },
      { en: "upstairs", uz: "yuqori qavatda / yuqoriga" },
      { en: "balcony", uz: "balkon" },
      { en: "step", uz: "zina pog'onasi / qadam" },
      { en: "live", uz: "yashamoq" },
      { en: "rent", uz: "ijaraga olmoq / ijara haqi" }
    ]
  },
  {
    id: "a1-bedroom-and-bathroom",
    level: "A1",
    icon: "🛏️",
    title: "In the bedroom and bathroom",
    uzTitle: "Yotoqxona va hammomda",
    words: [
      { en: "bed", uz: "karavot / yotoq" },
      { en: "bedside lamp", uz: "tungi chiroq" },
      { en: "alarm clock", uz: "budilnik" },
      { en: "pyjamas", uz: "pijama" },
      { en: "dressing table", uz: "pardoz stoli / tryumo" },
      { en: "chest of drawers", uz: "tortmali shkaf / komod" },
      { en: "mirror", uz: "oyna / ko'zgu" },
      { en: "wardrobe", uz: "kiyim shkafi" },
      { en: "bedside table", uz: "tumbochka" },
      { en: "comb", uz: "taroq" },
      { en: "hairbrush", uz: "soch cho'tkasi" },
      { en: "shower", uz: "dush" },
      { en: "soap", uz: "sovun" },
      { en: "shampoo", uz: "shampun" },
      { en: "shower gel", uz: "dush geli" },
      { en: "toothpaste", uz: "tish pastasi" },
      { en: "razor", uz: "ustara / britva" },
      { en: "toothbrush", uz: "tish cho'tkasi" },
      { en: "toilet", uz: "hojatxona / unitaz" },
      { en: "shelf", uz: "tokcha" },
      { en: "basin", uz: "qo'l yuvish rakovinasi" },
      { en: "towel", uz: "sochiq" },
      { en: "go to bed", uz: "uxlashga yotmoq" },
      { en: "get undressed", uz: "yechinmoq" },
      { en: "get into bed", uz: "karavotga yotmoq" },
      { en: "fall asleep", uz: "uyquga ketmoq" },
      { en: "wake up", uz: "uyg'onmoq" },
      { en: "get up", uz: "o'rindan turmoq" },
      { en: "have a shower", uz: "dush qabul qilmoq" },
      { en: "clean teeth", uz: "tishlarni tozalamoq / yuvmoq" },
      { en: "get dressed", uz: "kiyinmoq" },
    ]
  },
  {
    id: "a1-in-the-living-room",
    level: "A1",
    icon: "🛋️",
    title: "In the living room",
    uzTitle: "Mehmonxonada",
    words: [
      { en: "book", uz: "kitob" },
      { en: "bookshelf", uz: "kitob javoni / tokchasi" },
      { en: "light", uz: "yorug'lik / chiroq" },
      { en: "light switch", uz: "chiroq o'chirgich / tugmasi" },
      { en: "tv", uz: "televizor" },
      { en: "picture", uz: "rasm / surat" },
      { en: "lamp", uz: "chiroq / lampa" },
      { en: "window", uz: "deraza / oyna" },
      { en: "curtain", uz: "parda" },
      { en: "hi fi", uz: "musiqiy markaz / audio tizim" },
      { en: "socket", uz: "rozetka" },
      { en: "phone", uz: "telefon" },
      { en: "armchair", uz: "kreslo" },
      { en: "coffee table", uz: "jurnal stoli" },
      { en: "remote control", uz: "pult" },
      { en: "carpet", uz: "gilam" },
      { en: "rug", uz: "polik / kichik gilamcha" },
      { en: "chair", uz: "stul" },
      { en: "table", uz: "stol" },
      { en: "sofa", uz: "divan" }
    ]
  },
  {
    id: "a1-classroom-language",
    level: "A1",
    icon: "✏️",
    title: "Basic classroom objects and phrases",
    uzTitle: "Sinfxona jihozlari va asosiy iboralar",
    words: [
      { en: "rubber", uz: "o'chirg'ich (Brit. ing.; Amer. ing. da: eraser)" },
      { en: "ruler", uz: "chizg'ich" },
      { en: "pencil sharpener", uz: "qalam o'tkirlagich" },
      { en: "pen", uz: "ruchka" },
      { en: "pencil", uz: "qalam" },
      { en: "notebook", uz: "daftar" },
      { en: "board", uz: "doska" },
      { en: "repeat", uz: "takrorlamoq" },
      { en: "spell", uz: "harflab aytmoq / yozmoq" },
      { en: "use", uz: "foydalanmoq / ishlatmoq" },
      { en: "What does it mean?", uz: "Bu nima degani? / Buning ma'nosi nima?" },
      { en: "listen", uz: "tinglamoq" },
      { en: "write", uz: "yozmoq" },
      { en: "read", uz: "o'qimoq" }
    ]
  },
  {
    id: "a2-holidays",
    level: "A1",
    icon: "✈️",
    title: "Holidays",
    uzTitle: "Ta'til va sayohat",
    words: [
      // Types of holidays (Ta'til va sayohat turlari)
      { en: "holiday", uz: "ta'til / dam olish" },
      { en: "package holiday", uz: "turpaket (yo'l, mehmonxona va ovqat ichiga olgan sayohat)" },
      { en: "winter holiday", uz: "qishki ta'til" },
      { en: "camping", uz: "chodirda dam olish / kemping" },
      { en: "walking holiday", uz: "piyoda sayohat ta'tili" },
      { en: "coach tour", uz: "sayyohlik avtobusida sayohat" },

      // Transport and ways of travelling (Transport va sayohat usullari)
      { en: "flight", uz: "parvoz / aviareys" },
      { en: "fly", uz: "uchmoq (samolyotda)" },
      { en: "ferry", uz: "parom (kemada tashish)" },
      { en: "by plane", uz: "samolyotda" },
      { en: "by train", uz: "poyezdda" },
      { en: "by car", uz: "mashinada" },
      { en: "by coach", uz: "shaharlararo / sayyohlik avtobusida" },
      { en: "by ferry", uz: "paromda" },

      // Travel documents and essentials (Sayohat hujjatlari va kerakli narsalar)
      { en: "passport", uz: "pasport" },
      { en: "visa", uz: "viza" },
      { en: "ticket", uz: "chipta" },
      { en: "currency", uz: "valyuta / pul birligi" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "suitcase", uz: "chamadon" },
      { en: "rucksack", uz: "ryukzak / yelka sumka" },
      { en: "camera", uz: "fotoapparat / kamera" },

      // Holiday activities and accommodation (Ta'tildagi mashg'ulotlar va turar joy)
      { en: "book a hotel / flight", uz: "mehmonxona / reys band qilmoq" },
      { en: "go sightseeing", uz: "diqqatga sazovor joylarni tomosha qilmoq" },
      { en: "try the local food", uz: "mahalliy taomlardan tatib ko'rmoq" },
      { en: "enjoy the nightlife", uz: "tungi hayotdan (ko'ngilochar joylardan) zavqlanmoq" },
      { en: "buy souvenirs", uz: "esdalik sovg'alari sotib olmoq" }
    ]
  },
  {
    id: "a1-countries-and-nationalities",
    level: "A1",
    icon: "🌍",
    title: "Countries and nationalities",
    uzTitle: "Davlatlar va millatlar",
    words: [
      { en: "American", uz: "amerikalik" },
      { en: "Brazilian", uz: "braziliyalik" },
      { en: "Canadian", uz: "kanadalik" },
      { en: "German", uz: "nemis" },
      { en: "Indian", uz: "hind / hindistonlik" },
      { en: "Italian", uz: "italiyalik" },
      { en: "British", uz: "britaniyalik" },
      { en: "English", uz: "ingliz" },
      { en: "Polish", uz: "polyak" },
      { en: "Spanish", uz: "ispaniyalik" },
      { en: "Chinese", uz: "xitoylik" },
      { en: "Japanese", uz: "yapon / yaponiyalik" },
      { en: "Pakistani", uz: "pokistonlik" },
      { en: "Uzbek", uz: "o'zbek" },
      { en: "language", uz: "til" },
      { en: "foreign", uz: "xorijiy / chet" }
    ]
  },
  {
    id: "a1-weather",
    level: "A1",
    icon: "🌤️",
    title: "Weather",
    uzTitle: "Ob-havo",
    words: [
      { en: "sun", uz: "quyosh" },
      { en: "sunny", uz: "quyoshli" },
      { en: "rain", uz: "yomg'ir" },
      { en: "rainy", uz: "yomg'irli" },
      { en: "wind", uz: "shamol" },
      { en: "windy", uz: "shamolli" },
      { en: "cloud", uz: "bulut" },
      { en: "cloudy", uz: "bulutli" },
      { en: "snow", uz: "qor" },
      { en: "snowy", uz: "qorli" },
      { en: "fog", uz: "tuman" },
      { en: "foggy", uz: "tumanli" },
      { en: "thunder", uz: "momaqaldiroq gumburlashi" },
      { en: "thundery", uz: "momaqaldiroqli" },
      { en: "lightning", uz: "chaqmoq" },
      { en: "hot", uz: "issiq" },
      { en: "cold", uz: "sovuq" },
      { en: "wet", uz: "ho'l / nam" },
      { en: "dry", uz: "quruq" },
      { en: "hurricane", uz: "dovul / to'fon" },
      { en: "storm", uz: "bo'ron" },
      { en: "thunderstorm", uz: "chaqmoqli bo'ron / momaqaldiroq" }
    ]
  },
  {
    id: "a1-in-the-town",
    level: "A1",
    icon: "🏙️",
    title: "In the town",
    uzTitle: "Shaharda",
    words: [
      { en: "city", uz: "katta shahar" },
      { en: "town", uz: "shahar / shaharcha" },
      { en: "town centre", uz: "shahar markazi" },
      { en: "quiet", uz: "tinch / sokin" },
      { en: "busy", uz: "gavjum / band" },
      { en: "safe", uz: "xavfsiz" },
      { en: "dangerous", uz: "xavfli" },
      { en: "dirty", uz: "iflos / kir" },
      { en: "clean", uz: "toza" },
      { en: "street", uz: "ko'cha" },
      { en: "train", uz: "poyezd" },
      { en: "road", uz: "yo'l / ko'cha" },
      { en: "square", uz: "maydon" },
      { en: "bridge", uz: "ko'prik" },
      { en: "hospital", uz: "shifoxona" },
      { en: "police station", uz: "politsiya bo'limi" },
      { en: "train station", uz: "temir yo'l vokzali / poyezd bekati" },
      { en: "railway station", uz: "temir yo'l vokzali" },
      { en: "bus", uz: "avtobus" },
      { en: "bus station", uz: "avtovokzal / avtobus bekati" },
      { en: "shop", uz: "do'kon" },
      { en: "shopping centre", uz: "savdo markazi" },
      { en: "tourist information office", uz: "sayyohlik axborot markazi / byurosi" },
      { en: "museum", uz: "muzey" },
      { en: "bank", uz: "bank" },
      { en: "cafe", uz: "kafe" },
      { en: "hotel", uz: "mehmonxona" },
      { en: "a cash machine", uz: "bankomat" },
      { en: "post office", uz: "pochta bo'limi" },
      { en: "market", uz: "bozor" },
      { en: "library", uz: "kutubxona" },
      { en: "town hall", uz: "shahar hokimiyati / meriya binosi" },
      { en: "car park", uz: "avtoturargoh" },
      { en: "pedestrian area", uz: "piyodalar yo'lagi" },
      { en: "traffic light", uz: "svetofor" },
      { en: "airport", uz: "aeroport" },
      { en: "cinema", uz: "kinoteatr" },
      { en: "theatre", uz: "teatr" }
    ]
  },
  {
    id: "a1-animals",
    level: "A1",
    icon: "🐾",
    title: "Animals",
    uzTitle: "Hayvonlar",
    words: [
      { en: "animal", uz: "hayvon" },
      { en: "farm animal", uz: "firma hayvoni" },
      { en: "horse", uz: "ot" },
      { en: "foal", uz: "qulun (ot bolasi)" },
      { en: "hair", uz: "yol / jun (ot jungi)" },
      { en: "meat", uz: "go'sht" },
      { en: "cow", uz: "sigir" },
      { en: "calf", uz: "buzoq" },
      { en: "milk", uz: "sut" },
      { en: "leather", uz: "charma / teri" },
      { en: "beef", uz: "mol go'shti" },
      { en: "sheep", uz: "qo'y" },
      { en: "lamb", uz: "qo'zi / qo'zi go'shti" },
      { en: "wool", uz: "jung / yung" },
      { en: "lamb (meat)", uz: "qo'zi go'shti" },
      { en: "pig", uz: "cho'chqa" },
      { en: "piglet", uz: "cho'chqa bolasi" },
      { en: "pork", uz: "cho'chqa go'shti" },
      { en: "bacon", uz: "bekon (dudlangan cho'chqa go'shti)" },
      { en: "ham", uz: "vetchina (cho'chqa son go'shti)" },
      { en: "chicken / hen", uz: "tovuq" },
      { en: "chick", uz: "jo'ja" },
      { en: "egg", uz: "tuxum" },
      { en: "chicken (meat)", uz: "tovuq go'shti" },
      { en: "goat", uz: "echki" },
      { en: "kid", uz: "uloqcha (echki bolasi)" },
      { en: "goat milk", uz: "echki suti" },
      { en: "goat meat", uz: "echki go'shti" },
      { en: "wild animal", uz: "yovvoyi hayvon" },
      { en: "lion", uz: "sher / arslon" },
      { en: "tiger", uz: "yo'lbars" },
      { en: "elephant", uz: "fil" },
      { en: "giraffe", uz: "jirafa" },
      { en: "monkey", uz: "maymun" },
      { en: "snake", uz: "ilon" },
      { en: "pet", uz: "uy hayvoni" },
      { en: "dog", uz: "it" },
      { en: "cat", uz: "mushuk" },
      { en: "rabbit", uz: "quyon" },
      { en: "parrot", uz: "to'ti" },
      { en: "tortoise", uz: "toshbaqa" },
      { en: "fish", uz: "baliq" }
    ]
  },
  {
    id: "a2-free-time-at-home",
    level: "A1",
    icon: "🏡",
    title: "Free time at home",
    uzTitle: "Uydagi bo'sh vaqt",
    words: [
      // TV, radio, music and film (Televizor, radio, musiqa va film)
      { en: "watch TV", uz: "televizor ko'rmoq" },
      { en: "programme", uz: "teledastur / ko'rsatuv" },
      { en: "watch / see a film", uz: "film ko'rmoq" },
      { en: "watch a DVD", uz: "DVD diskda film ko'rmoq" },
      { en: "listen to music / the radio", uz: "musiqa / radio tinglamoq" },
      { en: "headphones", uz: "quloqchinlar (naushnik)" },

      // Reading (O'qish va mutolaa)
      { en: "read a book", uz: "kitob o'qimoq" },
      { en: "novel", uz: "roman (badiiy asar)" },
      { en: "comic", uz: "komiks / rasmli hikoya jurnali" },
      { en: "magazine", uz: "jurnal" },
      { en: "newspaper", uz: "gazeta" },

      // Home hobbies and digital activities (Uy xobbilari va raqamli mashg'ulotlar)
      { en: "play video games", uz: "videoo'yinlar o'ynamoq" },
      { en: "download from the internet", uz: "internetdan yuklab olmoq (musiqa, film va h.k.)" },
      { en: "chat online", uz: "onlayn suhbatlashmoq / yozishmoq" },
      { en: "cook / cooking", uz: "ovqat pishirmoq / pazandachilik" },
      { en: "garden / gardening", uz: "bog'dorchilik qilmoq / bog'dorchilik" },
      { en: "grow flowers / vegetables", uz: "gul / sabzavot o'stirmoq (yetishtirmoq)" },

      // Guests and socialising at home (Mehmonlar va uydagi muloqot)
      { en: "have friends round", uz: "do'stlarni uyga mehmonga chaqirmoq" },
      { en: "have friends to dinner", uz: "do'stlarni kechki ovqatga taklif qilmoq" },
      { en: "come to stay", uz: "bir necha kunga mehmonga kelmoq (tunab qolishga)" },
      { en: "talk to someone on the phone", uz: "kim bilandir telefonda gaplashmoq" },

      // Resting and relaxing (Dam olish va hordiq chiqarish)
      { en: "do nothing", uz: "hech narsa qilmaslik (shunchaki dam olish)" },
      { en: "have a sleep / nap", uz: "biroz uxlab olmoq / mizg'ib olmoq" },
      { en: "stay in", uz: "uyda qolmoq (ko'chaga chiqmaslik)" }
    ]
  },
  {
    id: "a2-in-the-countryside",
    level: "A1",
    icon: "🏞️",
    title: "In the countryside",
    uzTitle: "Qishloq joylarda va tabiat qo'ynida",
    words: [
      // Landscape and relief (Tabiat manzarasi va relyef: tog'lar, o'rmonlar va suv havzalari)
      { en: "countryside", uz: "qishloq joylar / shahar tashqarisidagi tabiat" },
      { en: "mountain", uz: "tog'" },
      { en: "hill", uz: "tepalik / adir" },
      { en: "forest", uz: "o'rmon (katta)" },
      { en: "wood", uz: "kichik o'rmon / o'rmonzor (ko'pincha ko'plikda: woods)" },
      { en: "river", uz: "daryo" },
      { en: "lake", uz: "ko'l" },
      { en: "field", uz: "dala / ekin maydoni" },

      // Roads, villages and living in the countryside (Yo'llar, qishloq va u yerda yashash)
      { en: "country road", uz: "qishloq yo'li / shahar tashqarisidagi yo'l" },
      { en: "path", uz: "so'qmoq / piyodalar yo'lakchasi" },
      { en: "village", uz: "qishloq" },
      { en: "cottage", uz: "kottej / kichik qishloq uyi" },
      { en: "farm", uz: "ferma / xo'jalik" },
      { en: "on a farm", uz: "fermada (ingliz tilida \"on\" predlogi bilan ishlatiladi)" },
      { en: "farmer", uz: "fermer / dehqon" },

      // Nature and conservation (Tabiat va uni muhofaza qilish)
      { en: "nature", uz: "tabiat" },
      { en: "wildlife", uz: "yovvoyi tabiat (hayvonot va o'simlik dunyosi)" },
      { en: "conservation area", uz: "qo'riqxona / tabiatni muhofaza qilish hududi" },
      { en: "national park", uz: "milliy bog'" },

      // Things to do in the countryside (Tabiat qo'ynidagi mashg'ulotlar)
      { en: "have a picnic", uz: "piknik qilmoq / tabiat qo'ynida ovqatlanmoq" },
      { en: "go walking / hiking", uz: "piyoda sayr qilmoq / tog' yoki tabiat bo'ylab yurmoq" },
      { en: "go skiing", uz: "chang'ida uchmoq" },
      { en: "fresh air", uz: "toza havo" },
      { en: "peaceful / quiet", uz: "tinch / osoyishta" },

      { en: "season", uz: "fasl" },
      { en: "spring", uz: "bahor" },
      { en: "summer", uz: "yoz" },
      { en: "autumn", uz: "kuz" },
      { en: "winter", uz: "qish" },
      { en: "tree", uz: "daraxt" },
      { en: "leaves", uz: "barglar (birlikda: leaf)" },
      { en: "grass", uz: "maysa / o't" },
      { en: "ground", uz: "yer / tuproq / zamin" },
      { en: "plant", uz: "o'simlik (ot) yoki ekmok / o'tqazmoq (fe'l)" },
    ]
  },
  {
    id: "a1-describing-character",
    level: "A1",
    icon: "🎭",
    title: "Describing character",
    uzTitle: "Xarakter va shaxsiyatni tasvirlash",
    words: [
      { en: "nice", uz: "yaxshi / yoqimli (odam)" },
      { en: "friendly", uz: "do'stona / kirishimli / ochiqko'ngil" },
      { en: "kind", uz: "mehribon / rahmdil" },
      { en: "funny", uz: "quvnoq / kulgili / hazilkash" },
      { en: "clever", uz: "aqlli / ziyrak" },
      { en: "lazy", uz: "dangasa / erinchoq" },
      { en: "shy", uz: "uyatchan / tortinchoq" }
    ]
  },
  {
    id: "a1-basic-feelings",
    level: "A1",
    icon: "❤️",
    title: "Basic feelings",
    uzTitle: "Asosiy his-tuyg'ular",
    words: [
      { en: "feeling", uz: "his / tuyg'u" },
      { en: "happy", uz: "xursand / baxtli" },
      { en: "sad", uz: "xafa / g'amgin" },
      { en: "excited", uz: "hayajonlangan / zavqlangan (yaxshi ma'noda)" },
      { en: "scared", uz: "qo'rqqan / cho'chigan" },
      { en: "angry", uz: "jahli chiqqan / g'azablangan" },
      { en: "tired", uz: "charchagan" },
      { en: "bored", uz: "zerikkan" }
    ]
  },
  {
    id: "a1-life-stages-basics",
    level: "A1",
    icon: "👶",
    title: "Basic life stages",
    uzTitle: "Asosiy yosh bosqichlari)",
    words: [
      { en: "baby", uz: "chaqaloq / go'dak" },
      { en: "childhood", uz: "bolalik / bolalik davri" },
      { en: "adult", uz: "katta yoshli odam / voyaga yetgan shaxs" },
      { en: "elderly", uz: "keksa / yoshi ulug' (odamlarga nisbatan hurmatliroq ifoda)" },
      { en: "dead", uz: "vafot etgan / o'lgan" }
    ]
  },
  {
    id: "a1-family-and-wedding-basics",
    level: "A1",
    icon: "❤️",
    title: "Love and wedding basics",
    uzTitle: "Sevgi va to'yga oid asosiy so'zlar",
    words: [
      { en: "love", uz: "sevgi / sevmoq" },
      { en: "boyfriend / girlfriend", uz: "yigit / qiz (sevgan inson)" },
      { en: "wedding", uz: "to'y / nikoh to'yi" },
      { en: "husband / wife", uz: "er / xotin" },
      { en: "married", uz: "uylangan / turmushga chiqqan (oilali)" }
    ]
  },
  {
    id: "a1-basic-money-words",
    level: "A1",
    icon: "🪙",
    title: "Basic money words",
    uzTitle: "Pulga oid eng asosiy so'zlar",
    words: [
      { en: "money", uz: "pul" },
      { en: "dollar", uz: "dollar" },
      { en: "coins", uz: "tangalar (mayda metall pullar)" },
      { en: "price", uz: "narx / baho" },
      { en: "pay", uz: "to'lamoq / haq to'lamoq" },
      { en: "spend", uz: "sarflamoq (pul yoki vaqt)" }
    ]
  },
  {
    id: "a1-basic-health-words",
    level: "A1",
    icon: "🩺",
    title: "Basic health and illness words",
    uzTitle: "Salomatlik va kasallikka oid asosiy so'zlar",
    words: [
      { en: "headache", uz: "bosh og'rig'i" },
      { en: "pain", uz: "og'riq" },
      { en: "hurt", uz: "og'rimoq / og'ritmoq" },
      { en: "illness", uz: "kasallik / betoblik" },
      { en: "medicine", uz: "dori / dori-darmon" },
      { en: "patient", uz: "bemor" },
      { en: "doctor", uz: "shifokor" },
      { en: "hospital", uz: "shifoxona / kasalxona" }
    ]
  },
  {
    id: "a1-basic-clothes-shopping",
    level: "A1",
    icon: "🛒",
    title: "Basic clothes shopping",
    uzTitle: "Kiyim xaridiga oid asosiy so'zlar",
    words: [
      { en: "wear", uz: "kiymoq / kiyib yurmoq" },
      { en: "buy", uz: "sotib olmoq" },
      { en: "size", uz: "o'lcham / razmer" },
      { en: "cheap", uz: "arzon" },
      { en: "expensive", uz: "qimmat" },
      { en: "shop", uz: "do'kon / xarid qilmoq" }
    ]
  },
  {
    id: "a1-shopping-basics",
    level: "A1",
    icon: "🛍️",
    title: "Basic shopping words",
    uzTitle: "Xarid qilishga oid asosiy so'zlar",
    words: [
      { en: "shop / store", uz: "do'kon (Brit. ing. / Amer. ing.)" },
      { en: "supermarket", uz: "supermarket / katta oziq-ovqat do'koni" },
      { en: "market", uz: "bozor" },
      { en: "buy", uz: "sotib olmoq" },
      { en: "sell", uz: "sotmoq" },
      { en: "pay", uz: "to'lamoq (pul to'lamoq)" },
      { en: "price", uz: "narx" },
      { en: "cheap", uz: "arzon" },
      { en: "expensive", uz: "qimmat" },
      { en: "cash", uz: "naqd pul" },
      { en: "card", uz: "plastik karta" },
      { en: "bag", uz: "sumka / xalta (paket)" },
      { en: "basket", uz: "savat (qo'lda ko'tariladigan)" },
      { en: "sweet", uz: "shirinlik / konfet (Brit. ing.; Amer. ing. da: candy)" },
      { en: "fresh", uz: "yangi uzilgan / sarxil / barra" }
    ]
  },
  {
    id: "a1-basic-cooking-and-taste",
    level: "A1",
    icon: "🥧",
    title: "Basic kitchen and taste words",
    uzTitle: "Oshxona va ta'mga oid asosiy so'zlar",
    words: [
      { en: "cook", uz: "ovqat pishirmoq / oshpaz" },
      { en: "cut", uz: "kesmoq / to'g'ramoq" },
      { en: "pie", uz: "pirog" },
      { en: "sweet", uz: "shirin" },
      { en: "salty", uz: "sho'r / tuzli" },
      { en: "hot", uz: "issiq / achchiq" },
      { en: "cold", uz: "sovuq" }
    ]
  },
  {
    id: "a1-basic-transport-words",
    level: "A1",
    icon: "🚲",
    title: "Basic transport words",
    uzTitle: "Transportga oid eng asosiy so'zlar",
    words: [
      { en: "bus", uz: "avtobus" },
      { en: "bicycle", uz: "velosiped" },
      { en: "ride a bike", uz: "velosiped haydamoq" },
      { en: "train", uz: "poyezd" },
      { en: "get the train", uz: "poyezdda bormoq / poyezdga chiqmoq" },
      { en: "taxi driver", uz: "taksi haydovchisi" },
      { en: "airport", uz: "aeroport / havo bandargohi" },
      { en: "fly", uz: "uchmoq / samolyotda uchmoq" }
    ]
  },
  {
    id: "a1-basic-road-words",
    level: "A1",
    icon: "🚦",
    title: "Basic road and traffic words",
    uzTitle: "Yo'l va harakatga oid asosiy so'zlar",
    words: [
      { en: "traffic lights", uz: "svetofor / yo'l chiroqlari" },
      { en: "bridge", uz: "ko'prik" },
      { en: "accident", uz: "baxtsiz hodisa / avariya" },
      { en: "road", uz: "yo'l / avtomobil yo'li" },
      { en: "street", uz: "ko'cha" },
      { en: "cross the road", uz: "yo'ldan o'tmoq / kesib o'tmoq" }
    ]
  },
  {
    id: "a1-basic-signs-and-warnings",
    level: "A1",
    icon: "🚫",
    title: "Basic signs and warnings",
    uzTitle: "Eng asosiy belgi va ogohlantirishlar",
    words: [
      { en: "no parking", uz: "to'xtash yoki mashina qo'yish taqiqlangan" },
      { en: "no entry", uz: "kirish taqiqlangan" },
      { en: "no exit", uz: "chiqish mumkin emas / bu yer chiqish yo'li emas" },
      { en: "out of order", uz: "ishlamayapti / nosoz (apparat, lift, telefon haqida)" },
      { en: "fragile", uz: "mo'rt / sinuvchan (ehtiyotlab olib yurish kerak)" },
      { en: "push / pull", uz: "itaring (push) / torting (pull — eshiklarda)" }
    ]
  },
  {
    id: "a1-basic-school-and-subjects",
    level: "A1",
    icon: "✏️",
    title: "Basic school words and subjects",
    uzTitle: "Maktab va asosiy fanlar",
    words: [
      { en: "pupils", uz: "o'quvchilar (maktab o'quvchilari)" },
      { en: "study", uz: "o'qimoq / o'rganmoq" },
      { en: "wear", uz: "kiymoq (masalan: wear a school uniform)" },
      { en: "dress", uz: "kiyinmoq (masalan: dress smartly)" },

      // A1 school subjects (A1 maktab fanlari)
      { en: "maths", uz: "matematika" },
      { en: "english", uz: "ingliz tili" },
      { en: "science", uz: "tabiiy fanlar" },
      { en: "history", uz: "tarix" },
      { en: "art", uz: "tasviriy san'at / rasm" },
      { en: "music", uz: "musiqa" }
    ]
  },
  {
    id: "a1-basic-study-and-exam-words",
    level: "A1",
    icon: "🔤",
    title: "Basic study and exam words",
    uzTitle: "O'qish va imtihonga oid asosiy so'zlar",
    words: [
      { en: "alphabet", uz: "alifbo" },
      { en: "basic", uz: "asosiy / boshlang'ich" },
      { en: "pass", uz: "imtihondan o'tmoq" },
      { en: "fail", uz: "imtihondan yiqilmoq" },
      { en: "mark", uz: "baho / ball (imtihon yoki vazifa uchun)" },
      { en: "grammar", uz: "grammatika" }
    ]
  },
  {
    id: "a1-basic-university-words",
    level: "A1",
    icon: "📖",
    title: "Basic university and study words",
    uzTitle: "Universitet va o'qishga oid asosiy so'zlar",
    words: [
      { en: "university", uz: "universitet / oliy o'quv yurti" },
      { en: "science", uz: "fan / tabiiy fanlar" },
      { en: "art", uz: "san'at / tasviriy san'at" },
      { en: "library", uz: "kutubxona" },
      { en: "essay", uz: "insho / esse" },
      { en: "student", uz: "talaba / o'quvchi" },
      { en: "professor", uz: "professor" }
    ]
  },
  {
    id: "a1-basic-jobs",
    level: "A1",
    icon: "👮",
    title: "Basic jobs and simple actions",
    uzTitle: "Eng asosiy kasblar va sodda harakatlar",
    words: [
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "pilot", uz: "uchuvchi / pilot" },
      { en: "doctor", uz: "shifokor" },
      { en: "nurse", uz: "hamshira" },
      { en: "teacher", uz: "o'qituvchi" },
      { en: "farmer", uz: "fermer / dehqon" },
      { en: "driver", uz: "haydovchi" },
      { en: "fix", uz: "tuzatmoq / to'g'rilamoq" }
    ]
  },
  {
    id: "a1-basic-work-words",
    level: "A1",
    icon: "🏢",
    title: "Basic work words",
    uzTitle: "Ishga oid eng asosiy so'zlar",
    words: [
      { en: "work", uz: "ish / ishlamoq" },
      { en: "job", uz: "ish / kasb / lavozim" },
      { en: "office", uz: "ofis / idora" },
      { en: "company", uz: "kompaniya / firma" },
      { en: "start", uz: "boshlamoq" },
      { en: "hours", uz: "soatlar (masalan: working hours — ish soatlari)" },
      { en: "holiday", uz: "ta'til / dam olish kuni" }
    ]
  },
  {
    id: "a1-basic-career-and-work-status",
    level: "A1",
    icon: "🗓️",
    title: "Basic work status and career words",
    uzTitle: "Ish holati va karyeraga oid asosiy so'zlar",
    words: [
      { en: "have a job", uz: "ishga ega bo'lmoq / ishlamoq" },
      { en: "full time", uz: "to'liq stavkada / to'liq ish kunida" },
      { en: "part time", uz: "yarim stavkada / to'liq bo'lmagan ish vaqtida" },
      { en: "abroad", uz: "chet elda / xorijda" },
      { en: "unemployed", uz: "ishsiz" },
      { en: "retired", uz: "nafaqaga chiqqan / pensioner" },
      { en: "successful", uz: "muvaffaqiyatli / omadli" }
    ]
  },
  {
    id: "a1-basic-office-words",
    level: "A1",
    icon: "📎",
    title: "Basic office words",
    uzTitle: "Ofisga oid eng asosiy so'zlar",
    words: [
      { en: "diary", uz: "kundalik daftar / reja daftarchasi" },
      { en: "file", uz: "papka / hujjatlar jildi (yoki kompyuter fayli)" },
      { en: "rubbish bin", uz: "axlat qutisi (BrE: rubbish bin, AmE: trash can)" },
      { en: "type", uz: "klaviaturada yozmoq / matn termoq" },
      { en: "desk", uz: "ish stoli / yozuv stoli" },
      { en: "printer", uz: "printer / chop etish qurilmasi" },
      { en: "meeting", uz: "majlis / ish uchrashuvi" }
    ]
  },
  {
    id: "a1-basic-company-words",
    level: "A1",
    icon: "🤝",
    title: "Basic company and business words",
    uzTitle: "Kompaniya va biznesga oid asosiy so'zlar ",
    words: [
      { en: "company", uz: "kompaniya / shirkat" },
      { en: "daily", uz: "har kungi / kundalik" },
      { en: "contact", uz: "bog'lanmoq / aloqaga chiqmoq (yoki aloqa ma'lumoti)" },
      { en: "customer", uz: "xaridor / mijoz" },
      { en: "team", uz: "jamoa / guruh" },
      { en: "sell", uz: "sotmoq" }
    ]
  },
  {
    id: "a1-basic-sales-and-numbers",
    level: "A1",
    icon: "🏷️",
    title: "Basic sales and money movement",
    uzTitle: "Sotuv va narx o'zgarishiga oid asosiy so'zlar",
    words: [
      { en: "sale", uz: "sotuv / savdo (yoki chegirma)" },
      { en: "go up", uz: "ko'tarilmoq / oshmoq" },
      { en: "go down", uz: "tushmoq / pasaymoq" },
      { en: "from ... to", uz: "...dan ...gacha (masalan: from 10 to 15)" },
      { en: "bank", uz: "bank" },
      { en: "price", uz: "narx" }
    ]
  },
  {
    id: "a1-basic-sports-and-actions",
    level: "A1",
    icon: "⚽",
    title: "Basic sports, equipment & actions",
    uzTitle: "Sport, jihozlar va asosiy harakatlar",
    words: [
      { en: "football", uz: "futbol" },
      { en: "footballer", uz: "futbolchi" },
      { en: "swimming", uz: "suzish" },
      { en: "swimmer", uz: "suzuvchi" },
      { en: "swimming costume", uz: "cho'milish kiyimi / suzish kiyimi (BrE)" },
      { en: "basketball", uz: "basketbol" },
      { en: "basketball player", uz: "basketbolchi" },
      { en: "golf", uz: "golf" },
      { en: "golfer", uz: "golfchi" },
      { en: "boxing", uz: "boks" },
      { en: "boxer", uz: "bokschi" },
      { en: "net", uz: "to'r / setka (darvoza yoki tennis to'ri)" },
      { en: "run", uz: "yugurmoq" },
      { en: "jump", uz: "sakramoq" },
      { en: "play", uz: "o'ynamoq (sport yoki o'yin)" },
      { en: "exercise", uz: "jismoniy mashq / mashq qilmoq" }
    ]
  },
  {
    id: "a1-basic-competition-words",
    level: "A1",
    icon: "🎯",
    title: "Basic game and score words",
    uzTitle: "O'yin va hisobga oid asosiy so'zlar",
    words: [
      { en: "win", uz: "yutmoq / g'alaba qozonmoq (o'yin yoki sovrinni)" },
      { en: "lose", uz: "yutqazmoq / mag'lub bo'lmoq" },
      { en: "team", uz: "jamoa / komanda" },
      { en: "score", uz: "hisob / ochko (yoki gol/ochko olmoq)" },
      { en: "winner", uz: "g'olib" },
      { en: "player", uz: "o'yinchi" }
    ]
  },
  {
    id: "a1-basic-books-and-films",
    level: "A1",
    icon: "🍿",
    title: "Basic book and film words",
    uzTitle: "Kitob va filmga oid asosiy so'zlar",
    words: [
      { en: "actor", uz: "aktyor" },
      { en: "star", uz: "kino yoki musiqa yulduzi" },
      { en: "comedy", uz: "komediya / kulgili film yoki spektakl" },
      { en: "story", uz: "hikoya / voqea" },
      { en: "character", uz: "qahramon / personaj (kitob yoki filmda)" },
      { en: "cinema", uz: "kinoteatr" }
    ]
  },
  {
    id: "a1-basic-music-words",
    level: "A1",
    icon: "🎵",
    title: "Basic music words",
    uzTitle: "Musiqaga oid eng asosiy so'zlar",
    words: [
      { en: "pop music", uz: "pop musiqa / ommabop zamonaviy musiqa" },
      { en: "classical music", uz: "klassik / mumtoz musiqa" },
      { en: "piano", uz: "pianino / fortepiano" },
      { en: "guitar", uz: "gitara" },
      { en: "drums", uz: "barabanlar / zarbli cholg'ular (birlikda: drum)" },
      { en: "band", uz: "musiqiy guruh (ayniqsa rok yoki pop guruh)" },
      { en: "group", uz: "guruh / musiqiy jamoa" },
      { en: "singer", uz: "xonanda / qo'shiqchi" },
      { en: "song", uz: "qo'shiq / ashula" }
    ]
  },
  {
    id: "a1-basic-special-event-words",
    level: "A1",
    icon: "🎉",
    title: "Basic festival and holiday words",
    uzTitle: "Bayram va tadbirga oid asosiy so'zlar",
    words: [
      { en: "festival", uz: "festival / bayram sayli" },
      { en: "fireworks", uz: "mushakbozlik / salyut" },
      { en: "popular", uz: "mashhur / ko'pchilikka yoqadigan" },
      { en: "all over", uz: "hamma joyda / butun bo'ylab (masalan: all over the country)" },
      { en: "celebrate", uz: "nishonlamoq / bayram qilmoq" },
      { en: "party", uz: "ziyofat / bayram kechasi" }
    ]
  },
  {
    id: "a1-basic-travel-booking-words",
    level: "A1",
    icon: "🏨",
    title: "Basic hotel and holiday words",
    uzTitle: "Mehmonxona va sayohatga oid asosiy so'zlar",
    words: [
      { en: "hotel", uz: "mehmonxona" },
      { en: "holiday", uz: "ta'til / sayohat" },
      { en: "book", uz: "band qilmoq / oldindan buyurtma bermoq" },
      { en: "single room", uz: "bir kishilik xona" },
      { en: "double room", uz: "ikki kishilik xona" },
      { en: "ticket", uz: "chipta / bilet" },
      { en: "passport", uz: "pasport" }
    ]
  },
  {
    id: "a1-basic-air-travel-words",
    level: "A1",
    icon: "✈️",
    title: "Basic airport and plane words",
    uzTitle: "Aeroport va samolyotga oid asosiy so'zlar",
    words: [
      { en: "aircraft", uz: "samolyot / havo kemasi (plane so'zining rasmiyroq shakli)" },
      { en: "flight", uz: "parvoz / avia reys" },
      { en: "passenger", uz: "yo'lovchi" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "suitcase", uz: "chamadon" },
      { en: "gate", uz: "chiqish darvozasi / samolyotga chiqish eshigi (masalan: Gate 12)" },
      { en: "pay", uz: "to'lamoq / pul to'lamoq" }
    ]
  },
  {
    id: "a1-basic-hotel-and-restaurant-words",
    level: "A1",
    icon: "🏨",
    title: "Basic hotel and restaurant words",
    uzTitle: "Mehmonxona va restoranga oid asosiy so'zlar",
    words: [
      { en: "hotel", uz: "mehmonxona" },
      { en: "restaurant", uz: "restoran" },
      { en: "room", uz: "xona" },
      { en: "table", uz: "stol" },
      { en: "key", uz: "kalit" },
      { en: "breakfast", uz: "nonushta" },
      { en: "dinner", uz: "kechki ovqat" }
    ]
  },
  {
    id: "a1-basic-cafe-words",
    level: "A1",
    icon: "🧁",
    title: "Basic cafe words",
    uzTitle: "Kafega oid eng asosiy so'zlar",
    words: [
      { en: "cafe", uz: "kafe / qahvaxona" },
      { en: "hot chocolate", uz: "issiq shokolad" },
      { en: "milkshake", uz: "sutli kokteyl (muzqaymoq va sutli ichimlik)" },
      { en: "sandwich", uz: "sendvich / buterbrod" },
      { en: "cake", uz: "tort / pirojniy" },
      { en: "napkin", uz: "salfetka / qo'l artadigan qog'oz yoki mato" },
      { en: "tray", uz: "patnis (ovqat va ichimliklarni ko'tarib olib borish uchun)" }
    ]
  },
  {
    id: "a1-basic-sightseeing-words",
    level: "A1",
    icon: "🏰",
    title: "Basic sightseeing and city place words",
    uzTitle: "Sayohat va shahar joylariga oid asosiy so'zlar",
    words: [
      { en: "palace", uz: "saroy / qasr" },
      { en: "castle", uz: "qal'a / qo'rg'on" },
      { en: "mosque", uz: "masjid" },
      { en: "market", uz: "bozor" },
      { en: "place", uz: "joy / maskan" },
      { en: "go out", uz: "aylangani chiqmoq / tashqariga chiqmoq" },
      { en: "take photos", uz: "suratga olmoq / rasmga tushirmoq" }
    ]
  },
  {
    id: "a1-basic-sea-and-beach-words",
    level: "A1",
    icon: "☀️",
    title: "Basic sea and beach words",
    uzTitle: "Dengiz va plyajga oid asosiy so'zlar",
    words: [
      { en: "beach", uz: "plyaj / dengiz bo'yidagi dam olish sohili" },
      { en: "sand", uz: "qum" },
      { en: "wave", uz: "to'lqin" },
      { en: "rock", uz: "tosh / katta qoya toshi" },
      { en: "sunshine", uz: "quyosh nuri / oftobli havo" },
      { en: "spend", uz: "vaqt o'tkazmoq (masalan: spend a week by the sea)" },
      { en: "towel", uz: "sochiq / plyaj sochig'i" }
    ]
  },
  {
    id: "a1-basic-news-and-tv-words",
    level: "A1",
    icon: "📺",
    title: "Basic newspaper and television words",
    uzTitle: "Gazeta va televideniyega oid asosiy so'zlar",
    words: [
      { en: "paper", uz: "gazeta (newspaper so'zining qisqa shakli)" },
      { en: "daily", uz: "har kungi / kundalik (har kuni chiqadigan gazeta)" },
      { en: "weekly", uz: "haftalik / har haftada chiqadigan" },
      { en: "monthly", uz: "oylik / har oyda chiqadigan" },
      { en: "the news", uz: "yangiliklar / axborot dasturi" },
      { en: "channel", uz: "telekanal" },
      { en: "TV programme", uz: "teledastur / ko'rsatuv" }
    ]
  },
  {
    id: "a1-basic-phoning-and-texting-words",
    level: "A1",
    icon: "📱",
    title: "Basic phoning and texting words",
    uzTitle: "Telefon va SMSga oid eng asosiy so'zlar",
    words: [
      { en: "phone", uz: "telefon / qo'ng'iroq qilmoq" },
      { en: "mobile number", uz: "mobil telefon raqami" },
      { en: "home phone number", uz: "uy telefoni raqami" },
      { en: "text", uz: "SMS yozmoq yoki matnli xabar" },
      { en: "texting", uz: "SMS yozish / matnli xabar almashish" },
      { en: "ring", uz: "jiringlamoq yoki telefon qilmoq" },
      { en: "on the phone", uz: "telefonda / telefon orqali gaplashayotgan holatda" }
    ]
  },
  {
    id: "a1-basic-computer-words",
    level: "A1",
    icon: "⌨️",
    title: "Basic computer words",
    uzTitle: "Kompyuterga oid eng asosiy so'zlar",
    words: [
      { en: "PC", uz: "shaxsiy kompyuter" },
      { en: "laptop", uz: "noutbuk / ko'chma kompyuter" },
      { en: "screen", uz: "ekran / monitor" },
      { en: "keyboard", uz: "klaviatura" },
      { en: "mouse", uz: "kompyuter sichqonchasi" },
      { en: "printer", uz: "printer" },
      { en: "file", uz: "fayl" },
      { en: "document", uz: "hujjat" },
      { en: "save", uz: "saqlamoq (faylni xotiraga)" },
      { en: "print", uz: "chop etmoq / qog'ozga chiqarmoq" },
      { en: "switch on", uz: "yoqmoq (kompyuter yoki qurilmani)" },
      { en: "password", uz: "parol / maxfiy kalit so'z" }
    ]
  },
  {
    id: "a1-basic-email-and-internet-words",
    level: "A1",
    icon: "📧",
    title: "Basic email and internet words",
    uzTitle: "Elektron pochta va internetga oid asosiy so'zlar",
    words: [
      { en: "check your email", uz: "elektron pochtani tekshirmoq" },
      { en: "delete", uz: "o'chirmoq / yo'q qilmoq (xat yoki faylni)" },
      { en: "website", uz: "veb-sayt" },
      { en: "link", uz: "havola / boshqa sahifaga o'tkazuvchi bosma manzil" },
      { en: "click", uz: "bosmoq / sichqoncha yoki ekranda bitta bosish" },
      { en: "search", uz: "qidirmoq / qidiruv" },
      { en: "download", uz: "yuklab olmoq (internetdan qurilmaga)" },
      { en: "upload", uz: "yuklamoq / internetga joylamoq (fayl yoki rasmni)" },
      { en: "post", uz: "post qoldirmoq / sayt yoki tarmoqqa yozuv joylamoq" }
    ]
  },
  {
    id: "a1-basic-politics-words",
    level: "A1",
    icon: "⚖️",
    title: "Basic politics and government words",
    uzTitle: "Siyosat va davlat boshqaruviga oid asosiy so'zlar",
    words: [
      { en: "government", uz: "hukumat" },
      { en: "leader", uz: "rahbar / yetakchi" },
      { en: "vote for", uz: "...ga ovoz bermoq (nomzod yoki partiyani qo'llab-quvvatlab)" },
      { en: "believe", uz: "ishonmoq / deb hisoblamoq" },
      { en: "president", uz: "prezident" },
      { en: "law", uz: "qonun" },
      { en: "citizen", uz: "fuqaro" }
    ]
  },
  {
    id: "a1-basic-climate-and-nature-care-words",
    level: "A1",
    icon: "🌱",
    title: "Basic climate change and nature care words",
    uzTitle: "Iqlim o'zgarishi va tabiatni asrashga oid asosiy so'zlar",
    words: [
      { en: "climate change", uz: "iqlim o'zgarishi" },
      { en: "flood", uz: "suv toshqini / sel" },
      { en: "plant trees", uz: "daraxt ekmoq" },
      { en: "switch off", uz: "o'chirmoq (chiroq, televizor yoki elektr jihozni)" },
      { en: "tap", uz: "jo'mrak / suv krani" },
      { en: "throw away", uz: "tashlab yubormoq / axlatga otmoq" }
    ]
  },
  {
    id: "a1-basic-war-and-army-words",
    level: "A1",
    icon: "🪖",
    title: "Basic war and army words",
    uzTitle: "Urush va armiyaga oid asosiy so'zlar",
    words: [
      { en: "war", uz: "urush" },
      { en: "army", uz: "armiya / qurolli kuchlar" },
      { en: "soldier", uz: "askar" },
      { en: "fight", uz: "jang qilmoq / urushmoq" },
      { en: "kill", uz: "o'ldirmoq" },
      { en: "die", uz: "vafot etmoq / halok bo'lmoq" },
      { en: "peace", uz: "tinchlik" }
    ]
  },
  {
    id: "a1-basic-time-words",
    level: "A1",
    icon: "⌚",
    title: "Basic time words and units",
    uzTitle: "Vaqtga oid asosiy so'zlar va birliklar",
    words: [
      { en: "time", uz: "vaqt / payt" },
      { en: "second", uz: "soniya" },
      { en: "minute", uz: "daqiqa / minut" },
      { en: "hour", uz: "soat (60 daqiqa)" },
      { en: "for", uz: "davomida (vaqt miqdori bilan, masalan: for two hours)" },
      { en: "until", uz: "...gacha / qadar (masalan: until 6 o'clock)" },
      { en: "one day", uz: "bir kuni / kelajakda yoki o'tmishda bir kun" }
    ]
  },
  {
    id: "a1-basic-large-numbers-and-dates",
    level: "A1",
    icon: "🔢",
    title: "Large numbers, ordinal numbers & dates",
    uzTitle: "Katta sonlar, tartib sonlar va sanalar",
    words: [
      { en: "hundred", uz: "yuz (100)" },
      { en: "thousand", uz: "ming (1,000)" },
      { en: "ten thousand", uz: "million (10,000)" },
      { en: "million", uz: "million (1,000,000)" },
      { en: "billion", uz: "milliard (1,000,000,000)" },
      { en: "fourth", uz: "to'rtinchi (4th)" },
      { en: "seventh", uz: "yettinchi (7th)" },
      { en: "4 June / June 4th / the fourth of June", uz: "to'rtinchi iyun (sanani yozish va aytish usullari)" },
      { en: "21 May / May 21st", uz: "yigirma birinchi may (sanani yozish usullari)" }
    ]
  },
  {
    id: "a1-basic-size-and-distance-words",
    level: "A1",
    icon: "📦",
    title: "Basic size, thickness and distance words",
    uzTitle: "Hajm, qalinlik va masofaga oid asosiy so'zlar",
    words: [
      { en: "tall", uz: "baland bo'yli / uzun (odam, daraxt yoki bino haqida)" },
      { en: "high", uz: "baland / yuqori (tog', devor yoki narx haqida)" },
      { en: "wide", uz: "keng / enli" },
      { en: "narrow", uz: "tor / ensiz" },
      { en: "thick", uz: "qalin (kitob, devor yoki kiyim haqida)" },
      { en: "thin", uz: "yupqa / ingichka (yoki ozg'in)" },
      { en: "away", uz: "uzoqda / narida (masalan: two miles away)" },
      { en: "nearest", uz: "eng yaqin (masalan: the nearest station)" }
    ]
  },
  {
    id: "a1-basic-materials-shapes-and-colours",
    level: "A1",
    icon: "🔷",
    title: "Basic materials, shapes and colour words",
    uzTitle: "Asosiy materiallar, shakllar va ranglarga oid so'zlar",
    words: [
      { en: "wood", uz: "yog'och / taxta" },
      { en: "paper", uz: "qog'oz" },
      { en: "plastic", uz: "plastmassa / plastik" },
      { en: "metal", uz: "metall / temir" },
      { en: "glass", uz: "shisha / oyna" },
      { en: "circle", uz: "doira / aylana" },
      { en: "square", uz: "kvadrat / to'rtburchak (yoki kvadrat shaklidagi)" },
      { en: "star", uz: "yulduz / yulduzcha shakli" },
      { en: "heart", uz: "yurak / yurakcha shakli" },
      { en: "round", uz: "yumaloq / doira shaklidagi" },
      { en: "toy", uz: "o'yinchoq" },
      { en: "colour", uz: "rang / tus" }
    ]
  },
  {
    id: "a1-basic-containers-and-quantities",
    level: "A1",
    icon: "🛍️",
    title: "Basic containers and quantity phrases",
    uzTitle: "Eng asosiy idishlar va miqdor birikmalari",
    words: [
      { en: "a bag of", uz: "bir xalta / bir paket ... (olma, shakar yoki guruch)" },
      { en: "a bottle of", uz: "bir shisha / bir butilka ... (suv, sut yoki yog')" },
      { en: "a box of", uz: "bir quti ... (shokolad, gugurt yoki o'yinchoq)" },
      { en: "a piece of", uz: "bir bo'lak / bir parcha ... (tort, qog'oz yoki pishloq)" },
      { en: "a pair of", uz: "bir juft ... (oyoq kiyim, paypoq yoki ko'zoynak)" },
      { en: "a cup of", uz: "bir finjon / bir chashka ... (choy yoki qahva)" },
      { en: "a glass of", uz: "bir stakan ... (suv yoki sharbat)" }
    ]
  },
  {
    id: "a1-basic-apologies-and-thanks",
    level: "A1",
    icon: "🤝",
    title: "Basic apologies and thanks phrases",
    uzTitle: "Kechirim so'rash va minnatdorchilikka oid asosiy iboralar",
    words: [
      { en: "sorry", uz: "kechirasiz / afsusdaman" },
      { en: "OK", uz: "yaxshi / ma'qul / hammasi joyida" },
      { en: "all right", uz: "yaxshi / zarari yo'q / hammasi tuzuk" },
      { en: "excuse me", uz: "kechirasiz / bir daqiqaga (o'tib ketishda yoki gap boshlashda)" },
      { en: "do not worry", uz: "xavotir olmang / tashvishlanmang" },
      { en: "thanks", uz: "rahmat / tashakkur" },
      { en: "thank", uz: "minnatdorchilik bildirmoq / rahmat aytmoq" },
      { en: "no problem", uz: "muammo emas / bemalol" }
    ]
  },
  {
    id: "a1-basic-requests-and-suggestions",
    level: "A1",
    icon: "🙋",
    title: "Basic requests and suggestions phrases",
    uzTitle: "Iltimos va taklifga oid eng asosiy iboralar",
    words: [
      { en: "Could you", uz: "...qila olasizmi? (muloyim iltimos)" },
      { en: "sure", uz: "albatta / bemalol" },
      { en: "of course", uz: "albatta / shubhasiz" },
      { en: "shall we", uz: "qilaylikmi? / yurishaylikmi? (birgalikda ish qilishga taklif)" },
      { en: "how about", uz: "...bo'lsa-chi? / ...haqida nima deysiz? (taklif kiritish)" },
      { en: "great idea", uz: "ajoyib g'oya / zo'r fikr" }
    ]
  },
  {
    id: "a1-basic-opinion-phrases",
    level: "A1",
    icon: "💡",
    title: "Basic opinion and agreement words",
    uzTitle: "Fikr bildirishga oid eng asosiy so'z va iboralar",
    words: [
      { en: "What do you think of", uz: "...haqida nima deb o'ylaysiz? / sizga qanday tuyuldi?" },
      { en: "What do you think about", uz: "...to'g'risida fikringiz qanday?" },
      { en: "I think", uz: "menimcha / men o'ylaymanki" },
      { en: "say", uz: "aytmoq / ta'kidlamoq (masalan: The article says...)" },
      { en: "at all", uz: "umuman / sira (inkor gaplarda, masalan: I do not agree at all)" }
    ]
  },
  {
    id: "a1-basic-likes-dislikes-and-preferences",
    level: "A1",
    icon: "❤️",
    title: "Basic likes, dislikes and preference words",
    uzTitle: "Yoqtirish, yoqtirmaslik va afzal ko'rishga oid asosiy so'zlar",
    words: [
      { en: "I love", uz: "men ...ni juda yaxshi ko'raman" },
      { en: "hate", uz: "yomon ko'rmoq / nafratlanmoq" },
      { en: "prefer", uz: "afzal ko'rmoq / ustun qo'ymoq" },
      { en: "interested in", uz: "...ga qiziquvchi / ...ga qiziqmoq" },
      { en: "really", uz: "haqiqatan ham / juda" },
      { en: "at all", uz: "umuman / sira" }
    ]
  },
  {
    id: "a1-basic-greetings-and-farewells",
    level: "A1",
    icon: "👋",
    title: "Basic greetings, farewells and polite words",
    uzTitle: "Salomlashish, xayrlashish va xushmuomalalikka oid asosiy iboralar",
    words: [
      { en: "Hello, nice to meet you", uz: "Salom, tanishganimdan xursandman" },
      { en: "goodbye", uz: "xayr / alvido" },
      { en: "bye", uz: "xayr (qisqa va norasmiy)" },
      { en: "see you", uz: "ko'rishguncha" },
      { en: "good luck", uz: "omad yor bo'lsin / omad tilayman" },
      { en: "excuse me", uz: "kechirasiz / uzr (yo'l so'rash yoki o'tib ketish uchun)" },
      { en: "once", uz: "bir marta" },
      { en: "twice", uz: "ikki marta" }
    ]
  },
  /*---------------------------------------------a-1-end------------------------------------------------*/
  /*---------------------------------------------a-2-start------------------------------------------------*/
  {
    id: "a2-family-and-friends",
    level: "A2",
    icon: "👨‍👩‍👧",
    title: "Family and friends",
    uzTitle: "Oila, qarindoshlar va do'stlar",
    words: [
      { en: "widow", uz: "beva ayol (turmush o'rtog'i vafot etgan ayol)" },
      { en: "remarried", uz: "qayta turmush qurgan / qayta uylangan" },
      { en: "stepfather", uz: "o'gay ota" },
      { en: "stepmother", uz: "o'gay ona" },
      { en: "elder", uz: "katta / yoshi kattaroq (masalan: elder brother/sister)" },
      { en: "twins", uz: "egizaklar" },
      { en: "close family", uz: "yaqin oila a'zolari" },
      { en: "only child", uz: "yakka-yolg'iz farzand (aka-uka, opa-singlisi yo'q)" },
      { en: "altogether", uz: "hammasi birga / jamuljam" },
      { en: "get on well with", uz: "...bilan yaxshi chiqishmoq / ahil bo'lmoq" },
      { en: "get married", uz: "turmush qurmoq / uylanmoq" },
      { en: "sister-in-law", uz: "qaynsingil / kelinoyi / qaynopа / pochcha yoki qayin (turmush o'rtoqning singlisi yoki akaning xotini)" },
      { en: "best friend", uz: "eng yaqin do'st" },
      { en: "old friend", uz: "eski do'st (ko'p yillardan beri tanish bo'lgan do'st)" },
      { en: "get to know each other", uz: "bir-birini yaqindan tanimoq / bilib olmoq" },
      { en: "ever since", uz: "o'sha paytdan beri / o'shandan buyon" },
      { en: "friendship", uz: "do'stlik" },
      { en: "current", uz: "hozirgi / amaldagi" },
      { en: "ex-girlfriend", uz: "sobiq qiz o'rtoq / oldingi sevgan qiz" },
      { en: "brother-in-law", uz: "qayinuka / kuyov / pochcha (turmush o'rtoqning akasi-ukasi yoki singlisining eri)" },
      { en: "relative", uz: "qarindosh" },
      { en: "grow up", uz: "ulg'aymoq / katta bo'lmoq" }
    ]
  },
  {
    id: "a2-daily-routines",
    level: "A2",
    icon: "☕",
    title: "Daily routines, meals and housework",
    uzTitle: "Kun tartibi, ovqatlanish va uy yumushlari",
    words: [
      { en: "straight away", uz: "darhol / shu zahoti" },
      { en: "fall asleep", uz: "uxlab qolmoq" },
      { en: "have a sleep", uz: "biroz uxlab olmoq / mizg'ib olmoq" },
      { en: "have a late night", uz: "kech yotmoq / yarim tungacha uyg'oq o'tirmoq" },
      { en: "have an early night", uz: "ertaroq uxlashga yotmoq" },
      { en: "cereal", uz: "suli yoki makkajo'xori yormasi (nonushta uchun)" },
      { en: "have a light lunch", uz: "yengil tushlik qilmoq" },
      { en: "snack", uz: "yengil tamaddi / qisqa ovqatlanish" },
      { en: "main meal", uz: "asosiy ovqat (kun davomidagi eng to'yimli ovqat)" },
      { en: "takeaway", uz: "olib ketiladigan tayyor ovqat (restoran yoki kafedan)" },
      { en: "feed", uz: "ovqatlantirmoq (bolani yoki uy hayvonini)" },
      { en: "have a shave", uz: "soqol olmoq" },
      { en: "make-up", uz: "pardoz / kosmetika" },
      { en: "put on make-up", uz: "pardoz qilmoq / bo'yanmoq" },
      { en: "fortunately", uz: "baxtga ko'ra / xayriyatki" },
      { en: "cleaner", uz: "farrosh / uy tozalovchi xodim" },
      { en: "housework", uz: "uy yumushlari (tozalash, yuvish va h.k.)" },
      { en: "ironing", uz: "dazmollash (kiyimlarni)" },
      { en: "stay in", uz: "uyda qolmoq (ko'chaga chiqmaslik)" },
      { en: "eat out", uz: "tashqarida (kafe yoki restoranda) ovqatlanmoq" },
      { en: "come round", uz: "mehmonga kelmoq / uyga kirib o'tmoq" },
      { en: "chat", uz: "suhbatlashmoq / gaplashib o'tirmoq" },
      { en: "not bother", uz: "ovora bo'lmaslik / erinmoq (masalan: I don't bother cooking)" },
      { en: "do the washing-up", uz: "idish-tovoqlarni yuvmoq" },
      { en: "hoover / vacuum", uz: "changyutgich bilan tozalamoq" }
    ]
  },
  {
    id: "a2-birth-marriage-and-death",
    level: "A2",
    icon: "🕊️",
    title: "Birth, marriage and death",
    uzTitle: "Tug'ilish, nikoh va o'lim",
    words: [
      { en: "birth", uz: "tug'ilish" },
      { en: "be born", uz: "tug'ilmoq" },
      { en: "birthday", uz: "tug'ilgan kun" },
      { en: "pregnant", uz: "homilador" },
      { en: "give birth", uz: "farzand ko'rmoq / tug'moq" },
      { en: "single", uz: "turmush qurmagan / bo'ydoq" },
      { en: "get engaged / engaged", uz: "unashtirilmoq / unashtirilgan" },
      { en: "marriage", uz: "nikoh / turmush qurish" },
      { en: "get married / married", uz: "turmush qurmoq / turmush qurgan" },
      { en: "wedding", uz: "to'y / nikoh marosimi" },
      { en: "bride", uz: "kelin" },
      { en: "groom", uz: "kuyov" },
      { en: "honeymoon", uz: "asal oyi" },
      { en: "get separated / separated", uz: "alohida yashamoq / ajrashgan (rasmiy emas)" },
      { en: "get divorced / divorced", uz: "ajrashmoq / ajrashgan (rasmiy)" },
      { en: "widowed", uz: "beva qolgan (umr yo'ldoshi vafot etgan)" },
      { en: "widow / widower", uz: "beva ayol / beva erkak" },
      { en: "ill", uz: "kasal / betob" },
      { en: "die", uz: "vafot etmoq / o'lmoq" },
      { en: "death", uz: "o'lim / vafot" },
      { en: "dead", uz: "vafot etgan / o'lgan" },
      { en: "funeral", uz: "dafn marosimi / janoza" },
      { en: "grave / cemetery", uz: "qabr / qabriston" }
    ]
  },
  {
    id: "a2-health-and-illness",
    level: "A2",
    icon: "🩺",
    title: "Health and illness",
    uzTitle: "Salomatlik va kasalliklar",
    words: [
      { en: "headache", uz: "bosh og'rig'i" },
      { en: "toothache", uz: "tish og'rig'i" },
      { en: "backache", uz: "bel og'rig'i" },
      { en: "sore throat", uz: "tomoq og'rig'i / tomoq achishishi" },
      { en: "feel sick", uz: "ko'ngli aynimoq yoki o'zini yomon his qilmoq" },
      { en: "stomach ache", uz: "oshqozon / qorin og'rig'i" },
      { en: "cough", uz: "yo'tal / yo'talmoq" },
      { en: "sneeze", uz: "aksirmoq / aksirish" },
      { en: "cold", uz: "shamollash" },
      { en: "flu", uz: "gripp" },
      { en: "hay fever", uz: "gul changidan allergiya (pollinoz)" },
      { en: "asthma", uz: "astma / nafas qisishi" },
      { en: "malaria", uz: "bezgak (malyariya)" },
      { en: "cholera", uz: "vabo" },
      { en: "cancer", uz: "saraton" },
      { en: "heart attack", uz: "yurak xuruji / infarkt" },
      { en: "doctor", uz: "shifokor" },
      { en: "dentist", uz: "tish shifokori / stomatolog" },
      { en: "hospital", uz: "shifoxona" },
      { en: "medicine", uz: "dori / dori-darmon" },
      { en: "get better / recover", uz: "tuzalmoq / sog'aymoq" },
      { en: "healthy", uz: "sog'lom" },
      { en: "diet", uz: "parhez / ovqatlanish tartibi" },
      { en: "exercise", uz: "jismoniy mashq / mashq qilmoq" },
      { en: "stress", uz: "stress / asabiylashish" },
      { en: "painful", uz: "og'riqli / og'riq beradigan" },
      { en: "relax", uz: "dam olmoq / bo'shashmoq" },
      { en: "rest", uz: "dam olish / hordiq chiqarmoq" },
      { en: "tablet", uz: "tabletka / hapdori" },
      { en: "pill", uz: "dori tabletkasi / hap (ko'proq so'zlashuvda)" },
      { en: "bandage", uz: "bint / bog'lam (jarohatni bog'lash uchun)" },
      { en: "operation", uz: "operatsiya / jarrohlik amaliyoti" }
    ]
  },
  {
    id: "a2-conversations",
    level: "A2",
    icon: "💬",
    title: "Conversations",
    uzTitle: "Suhbatlar",
    words: [
      // Discourse markers and useful words (Nutq bog'lovchilari va foydali so'zlar)
      { en: "actually", uz: "aslida / ochig'ini aytganda" },
      { en: "really", uz: "rostdanmi? / haqiqatan ham" },
      { en: "else", uz: "boshqa / yana (something else, anyone else)" },
      { en: "around", uz: "taxminan / atrofida" },
      { en: "anyway", uz: "har holda / baribir" },

      // Suggestions and preferences (Taklif bildirish va tanlov)
      { en: "why don't we ...?", uz: "... qilsak-chi? / nega ...maymiz?" },
      { en: "let's ...", uz: "keling ... / ...aylik" },
      { en: "how about ...?", uz: "... haqida nima deysiz? / ...chi?" },
      { en: "what about ...?", uz: "...-chi? / ... haqida-chi?" },
      { en: "I don't mind", uz: "menga farqi yo'q / mayli" },
      { en: "It's up to you", uz: "o'zingiz bilasiz / sizga bog'liq" },

      // Reactions: sympathy, comfort and praise (Munosabat: achinish, taskin va maqtov)
      { en: "oh dear", uz: "voy bechora / voy-ey (achinish yoki hayrat)" },
      { en: "what a pity", uz: "qanday achinarli / attang" },
      { en: "it doesn't matter", uz: "hechqisi yo'q / ahamiyati yo'q" },
      { en: "never mind", uz: "hechqisi yo'q / xavotir olmang" },
      { en: "well done", uz: "barakalla / ofarin" },

      // Warnings and urgency (Ogohlantirish va shoshilish)
      { en: "hurry up", uz: "shoshiling / tezroq bo'ling" },
      { en: "look out", uz: "ehtiyot bo'ling / qarang (xavfdan ogohlantirish)" },
      { en: "be careful", uz: "ehtiyot bo'ling / diqqat qiling" },

      // Agreement and disagreement (Rozilik va norozilik)
      { en: "I agree", uz: "qo'shilaman / fikringizga qo'shilaman" },
      { en: "I don't agree", uz: "qo'shilmayman / fikringizga qo'shilmayman" },
      { en: "absolutely", uz: "mutlaqo to'g'ri / albatta" },
      { en: "of course", uz: "albatta / tabiiyki" }
    ]
  },
  {
    id: "a2-jobs",
    level: "A2",
    icon: "💼",
    title: "Jobs",
    uzTitle: "Kasblar",
    words: [
      // Healthcare and education (Tibbiyot va ta'lim)
      { en: "doctor", uz: "shifokor" },
      { en: "nurse", uz: "hamshira" },
      { en: "teacher", uz: "o'qituvchi" },
      { en: "librarian", uz: "kutubxonachi" },

      // Office, finance and technology (Ofis, moliya va texnologiya)
      { en: "engineer", uz: "muhandis" },
      { en: "secretary", uz: "kotib / kotiba" },
      { en: "bank clerk", uz: "bank xodimi" },
      { en: "receptionist", uz: "qabulxona xodimi / administrator" },

      // Service, retail and hospitality (Xizmat ko'rsatish va savdo)
      { en: "shop assistant", uz: "sotuvchi / do'kon maslahatchisi" },
      { en: "hairdresser", uz: "sartarosh" },
      { en: "waiter / waitress", uz: "ofitsiant / ofitsiantka" },
      { en: "chef / cook", uz: "oshpaz" },

      // Public safety and transport (Jamoat xavfsizligi va transport)
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "traffic warden", uz: "yo'l harakati nazoratchisi / parkovka nazoratchisi" },
      { en: "firefighter", uz: "o't o'chiruvchi" },
      { en: "driver", uz: "haydovchi" },

      // Trades and agriculture (Hunarmandchilik va qishloq xo'jaligi)
      { en: "mechanic", uz: "mexanik / avtochilangar" },
      { en: "builder", uz: "quruvchi" },
      { en: "farmer", uz: "fermer / dehqon" },

      // Useful job-related verbs and phrases (Kasbga oid muhim fe'l va iboralar)
      { en: "work as a ...", uz: "... bo'lib ishlamoq" },
      { en: "earn", uz: "pul ishlab topmoq" },
      { en: "unemployed", uz: "ishsiz" }
    ]
  },
  {
    id: "a2-at-school-and-university",
    level: "A2",
    icon: "🎓",
    title: "At school and university",
    uzTitle: "Maktab va universitetda",
    words: [
      // School and university subjects (O'quv fanlari)
      { en: "subject", uz: "o'quv fani" },
      { en: "English", uz: "ingliz tili" },
      { en: "maths", uz: "matematika" },
      { en: "history", uz: "tarix" },
      { en: "geography", uz: "geografiya" },
      { en: "biology", uz: "biologiya" },
      { en: "chemistry", uz: "kimyo" },
      { en: "physics", uz: "fizika" },
      { en: "ICT", uz: "axborot-kommunikatsiya texnologiyalari (informatika)" },
      { en: "modern languages", uz: "zamonaviy chet tillari" },
      { en: "art", uz: "tasviriy san'at" },
      { en: "music", uz: "musiqa" },
      { en: "PE", uz: "jismoniy tarbiya (Physical Education)" },

      // Classroom furniture and display equipment (Sinf jihozlari va doskalar)
      { en: "desk", uz: "parta / stol" },
      { en: "board", uz: "doska" },
      { en: "whiteboard", uz: "oq doska (marker bilan yoziladigan)" },
      { en: "board pen", uz: "doska markeri" },
      { en: "board rubber", uz: "doska o'chirgichi" },
      { en: "noticeboard", uz: "e'lonlar taxtasi" },
      { en: "drawing pin", uz: "knopka (qog'oz qadash uchun)" },
      { en: "OHP", uz: "kodoskop / proyektor (Overhead Projector)" },
      { en: "DVD player", uz: "DVD pleyer" },
      { en: "computer", uz: "kompyuter" },

      // Stationery and study materials (Kanselyariya va o'quv qurollari)
      { en: "pen", uz: "ruchka" },
      { en: "pencil", uz: "qalam" },
      { en: "rubber", uz: "o'chirgich" },
      { en: "ruler", uz: "chizg'ich" },
      { en: "pencil sharpener", uz: "qalam o'tkirlagich" },
      { en: "notebook", uz: "daftar / bloknot" },
      { en: "piece of paper", uz: "bir varaq qog'oz" },
      { en: "textbook", uz: "darslik" },

      // Learning process and academic milestones (O'qish jarayoni va o'quv bosqichlari)
      { en: "learn to read and write", uz: "o'qish va yozishni o'rganmoq" },
      { en: "study maths", uz: "matematikani o'qimoq / o'rganmoq" },
      { en: "teach maths", uz: "matematikadan dars bermoq" },
      { en: "do an English course", uz: "ingliz tili kursida o'qimoq" },
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "pass your exams", uz: "imtihonlardan muvaffaqiyatli o'tmoq" },
      { en: "fail your exams", uz: "imtihondan yiqilmoq / o'ta olmaslik" },
      { en: "go to university", uz: "universitetga o'qishga kirmoq / bormoq" },
      { en: "get a degree", uz: "daraja / diplom olmoq (bakalavr, magistr)" },

      // Useful A2 verbs and nouns for school/university (A2 uchun foydali so'zlar)
      { en: "homework", uz: "uy vazifasi" },
      { en: "lesson / class", uz: "dars" },
      { en: "grade / mark", uz: "baho" },
      { en: "revise", uz: "takrorlamoq (imtihonga tayyorlanishda)" }
    ]
  },
  {
    id: "a2-classroom-language",
    level: "A2",
    icon: "🏫",
    title: "Classroom language and equipment",
    uzTitle: "Sinfdagi muloqot va o'quv jihozlari",
    words: [
      { en: "DVD player", uz: "DVD pleyer (disk o'qish qurilmasi)" },
      { en: "DVD", uz: "DVD disk" },
      { en: "socket", uz: "rozetka (elektr manbaiga ulash joyi)" },
      { en: "highlighter pen", uz: "marker / matnni belgilovchi rangli qalam" },
      { en: "rub something out", uz: "biror narsani o'chirg'ich bilan o'chirmoq" },
      { en: "measure", uz: "o'lchamoq" },
      { en: "sharpen", uz: "o'tkirlamoq / uchlamoq (qalamni)" },
      { en: "highlight", uz: "ajratib ko'rsatmoq / marker bilan belgilamoq" },
      { en: "look up", uz: "lug'atdan yoki manbadan qidirib topmoq" },
      { en: "borrow", uz: "vaqtincha olib turmoq / qarzga olmoq" },
      { en: "lend", uz: "vaqtincha berib turmoq / qarzga bermoq" },
      { en: "plug in", uz: "rozetkaga ulamoq (elektr jihozini)" },
      { en: "turn up", uz: "ovozini balandlatmoq (yoki haroratni oshirmoq)" },
      { en: "turn down", uz: "ovozini pasaytirmoq" },
      { en: "correct", uz: "to'g'rilamoq / xatosini tuzatmoq" },
      { en: "partner", uz: "sherik / juftlikdagi hamkor" },
      { en: "swap places", uz: "joy almashmoq (o'rin almashib o'tirmoq)" },
      { en: "share", uz: "bo'lishmoq / birgalikda foydalanmoq" },
      { en: "pronounce", uz: "talaffuz qilmoq" },
      { en: "explain", uz: "tushuntirmoq / izohlamoq" },
      { en: "difference", uz: "farq / tafovut" }
    ]
  },
  {
    id: "a2-the-place-where-you-live",
    level: "A2",
    icon: "🏡",
    title: "The place where you live",
    uzTitle: "Yashash joyi, uy turlari va qulayliklar",
    words: [
      { en: "on the outskirts of town", uz: "shahar chekkasida / shahar atrofidagi hududda" },
      { en: "location", uz: "joylashuv / manzil / o'rin" },
      { en: "move", uz: "ko'chib o'tmoq (boshqa uy yoki shaharga)" },
      { en: "space", uz: "joy / bo'shliq / kenglik" },
      { en: "view", uz: "manzara / ko'rinish" },
      { en: "block of flats", uz: "ko'p qavatli uy / kvartiralar bloki" },
      { en: "lift", uz: "lift (Brit. ing.; Amer. ing. da: elevator)" },
      { en: "air conditioning", uz: "konditsioner / havo sovutish tizimi" },
      { en: "own", uz: "egalik qilmoq / shaxsiy (masalan: own a flat)" },
      { en: "cottage", uz: "kichik qishloq uyi / kottej" },
      { en: "charming", uz: "yoqimli / jozibali" },
      { en: "dark", uz: "qorong'i / yorug'ligi kam" },
      { en: "light", uz: "yorug' / yorqin" },
      { en: "heat", uz: "isitmoq / issiqlik" },
      { en: "central heating", uz: "markaziy isitish tizimi" },
      { en: "move in / move out", uz: "ko'chib kirmoq / ko'chib chiqmoq" },
      { en: "landlord / landlady", uz: "uy egasi (ijaraga beruvchi erkak / ayol)" },
      { en: "tenant", uz: "ijarachi" },
      { en: "spacious", uz: "keng / fazoli" }
    ]
  },
  {
    id: "a2-communications",
    level: "A2",
    icon: "📱",
    title: "Communications",
    uzTitle: "Aloqa va muloqot vositalari",
    words: [
      // Letters and post (Xatlar va pochta)
      { en: "letter", uz: "xat" },
      { en: "address", uz: "manzil" },
      { en: "date", uz: "sana" },
      { en: "envelope", uz: "konvert" },
      { en: "stamp", uz: "pochta markasi" },
      { en: "post", uz: "pochta / xat jo'natmoq" },
      { en: "letter box", uz: "pochta qutisi" },

      // Email and internet (Elektron pochta va internet)
      { en: "computer", uz: "kompyuter" },
      { en: "laptop", uz: "noutbuk" },
      { en: "screen", uz: "ekran" },
      { en: "keyboard", uz: "klaviatura" },
      { en: "mouse", uz: "kompyuter sichqonchasi" },
      { en: "memory stick", uz: "fleshka / xotira qurilmasi" },
      { en: "online", uz: "onlayn / internetga ulangan" },
      { en: "email", uz: "elektron pochta / elektron xat" },
      { en: "email address", uz: "elektron pochta manzili" },
      { en: "send an email", uz: "elektron xat yubormoq" },

      // Telephones and mobile devices (Telefonlar va mobil qurilmalar)
      { en: "telephone", uz: "telefon" },
      { en: "phone box", uz: "telefon budkasi" },
      { en: "mobile / mobile device", uz: "mobil telefon / mobil qurilma" },
      { en: "phone number", uz: "telefon raqami" },
      { en: "phone call", uz: "telefon qo'ng'irog'i" },
      { en: "call someone", uz: "kimgadir qo'ng'iroq qilmoq" },
      { en: "voicemail", uz: "ovozli pochta / ovozli xabar" },
      { en: "text / text message", uz: "SMS / matnli xabar" },
      { en: "send a text (message)", uz: "SMS / matnli xabar yubormoq" }
    ]
  },
  {
    id: "a2-the-body-and-movement",
    level: "A2",
    icon: "🧍",
    title: "The body and movement",
    uzTitle: "Tana a'zolari va kundalik harakatlar",
    words: [
      { en: "cheek", uz: "yanoq" },
      { en: "lips", uz: "lablar" },
      { en: "forehead", uz: "peshona" },
      { en: "neck", uz: "bo'yin" },
      { en: "chest", uz: "ko'krak qafasi" },
      { en: "elbow", uz: "tirsak" },
      { en: "waist", uz: "bel" },
      { en: "bottom", uz: "dumba / orqa qism" },
      { en: "knee", uz: "tizza" },
      { en: "hip", uz: "son / chanoq" },
      { en: "ankle", uz: "to'piq" },
      { en: "shoulder", uz: "yelka" },
      { en: "chin", uz: "iyak" },
      { en: "wrist", uz: "bilak" },
      { en: "thumb", uz: "bosh barmoq" },
      { en: "heel", uz: "tovon (oyoq yoki poyabzal tovoni)" },
      { en: "toe", uz: "oyoq barmog'i" },
      { en: "breathe", uz: "nafas olmoq" },
      { en: "breathe in / out", uz: "nafas ichga tortmoq / nafas chiqarmoq" },
      { en: "smile", uz: "tabassum qilmoq / jilmaymoq" },
      { en: "smile at", uz: "...ga qarab jilmaymoq / tabassum qilmoq" },
      { en: "laugh at", uz: "...ning ustidan kulmoq / ...ga kulmoq" },
      { en: "cry", uz: "yig'lamoq" },
      { en: "nod one's head", uz: "bosh irg'amoq (ha ma'nosida)" },
      { en: "shake one's head", uz: "bosh chayqamoq (yo'q ma'nosida yoki hayratda)" },
      { en: "yawn", uz: "esnamoq" },
      { en: "movement", uz: "harakat" },
      { en: "shake hands with someone", uz: "biri bilan qo'l berib ko'rishmoq" },
      { en: "fold your arms", uz: "qo'llarni ko'krakda chalishtirib olmoq" },
      { en: "comb your hair", uz: "sochni taramoq" },
      { en: "wave to somebody", uz: "birkimsa tomon qo'l silkimoq" },
      { en: "blow your nose", uz: "burun qoqmoq" },
      { en: "stretch", uz: "kerishmoq / cho'zilmoq" },
      { en: "point at", uz: "...ga barmoq bilan ishora qilmoq / ko'rsatmoq" }
    ]
  },
  {
    id: "a2-your-phone",
    level: "A2",
    icon: "📲",
    title: "Your phone",
    uzTitle: "Telefoningiz",
    words: [
      // Parts of a phone and accessories (Telefon qismlari va aksessuarlar)
      { en: "screen", uz: "ekran" },
      { en: "camera", uz: "kamera" },
      { en: "power button", uz: "quvvat tugmasi / yoqish-o'chirish tugmasi" },
      { en: "volume button", uz: "ovoz balandligi tugmasi" },
      { en: "battery", uz: "batareya / quvvat" },
      { en: "charger", uz: "quvvatlagich / zaryadlovchi" },
      { en: "SIM card", uz: "SIM-karta" },
      { en: "phone case", uz: "telefon g'ilofi / chexol" },
      { en: "memory", uz: "xotira" },

      // Security and screen actions (Xavfsizlik va ekrandagi harakatlar)
      { en: "lock", uz: "qulflamoq / qulf" },
      { en: "PIN", uz: "PIN-kod" },
      { en: "unlock", uz: "qulfdan chiqarmoq" },
      { en: "swipe", uz: "ekranni surmoq / sirg'altirmoq" },
      { en: "tap", uz: "bosmoq / tegmoq (ekranga)" },

      // Apps, camera and messages (Ilovalar, kamera va xabarlar)
      { en: "app", uz: "ilova (dastur)" },
      { en: "download an app", uz: "ilova yuklab olmoq" },
      { en: "selfie", uz: "selfi" },
      { en: "take a selfie", uz: "selfi olmoq / rasmga tushmoq" },
      { en: "leave a voicemail", uz: "ovozli xabar qoldirmoq" },
      { en: "ring", uz: "jiringlamoq" },
      { en: "silent / vibrate", uz: "ovozsiz / vibratsiya rejimi" },

      // Managing data and battery (Ma'lumotlar va quvvat bilan ishlash)
      { en: "save", uz: "saqlamoq" },
      { en: "delete", uz: "o'chirmoq" },
      { en: "charge your phone", uz: "telefonni quvvatlantirmoq" },
      { en: "run out of battery", uz: "quvvati tugab qolmoq" }
    ]
  },
  {
    id: "a2-shops-and-shopping",
    level: "A2",
    icon: "🛍️",
    title: "Shops and shopping",
    uzTitle: "Do'konlar va xarid qilish",
    words: [
      // Types of shops (Do'kon turlari)
      { en: "shop", uz: "do'kon" },
      { en: "supermarket", uz: "supermarket" },
      { en: "department store", uz: "univermag / ko'p bo'limli savdo markazi" },
      { en: "butcher", uz: "qassobxona / go'sht do'koni" },
      { en: "baker", uz: "novvoyxona / non do'koni" },
      { en: "chemist", uz: "dorixona" },
      { en: "bookshop", uz: "kitob do'koni" },
      { en: "newsagent", uz: "gazeta-jurnal va mayda-chuyda do'koni" },
      { en: "gift shop", uz: "sovg'alar do'koni" },
      { en: "post office", uz: "pochta bo'limi" },

      // Floors and departments in a store (Do'kon qavatlari va bo'limlari)
      { en: "basement", uz: "yerto'la / pastki qavat" },
      { en: "ground floor", uz: "birinchi qavat" },
      { en: "floor", uz: "qavat" },
      { en: "food", uz: "oziq-ovqat bo'limi" },
      { en: "men's wear", uz: "erkaklar kiyimlari bo'limi" },
      { en: "women's wear", uz: "ayollar kiyimlari bo'limi" },
      { en: "children's department", uz: "bolalar bo'limi" },
      { en: "toys", uz: "o'yinchoqlar bo'limi" },
      { en: "beauty", uz: "go'zallik va parfyumeriya bo'limi" },
      { en: "electricals", uz: "maishiy texnika va elektr jihozlari bo'limi" },
      { en: "furniture", uz: "mebel bo'limi" },
      { en: "restaurant", uz: "restoran / ovqatlanish joyi" },

      // Fashion and fit (Moda va o'lcham mosligi)
      { en: "fashion", uz: "moda / urf" },
      { en: "fit", uz: "o'lchami to'g'ri kelmoq / loyiq kelmoq" },
      { en: "tight", uz: "tor / siqib turadigan" },
      { en: "loose", uz: "keng / bo'sh turadigan" },

      // Actions in a clothes shop (Kiyim do'konidagi harakatlar)
      { en: "try on", uz: "kiyib ko'rmoq (sotib olishdan oldin)" },
      { en: "changing room", uz: "kiyim kiyib ko'rish xonasi" },
      { en: "receipt", uz: "chek / xarid kvitansiyasi" },

      // Signs in shops (Do'konlardagi yozuvlar va belgilar)
      { en: "open", uz: "ochiq" },
      { en: "closed", uz: "yopiq" },
      { en: "cash desk: please pay here", uz: "kassa: iltimos, shu yerda to'lang" },
      { en: "push", uz: "itaring (eshikka yozilgan belgi)" },
      { en: "pull", uz: "torting (eshikka yozilgan belgi)" },

      // Paying, money and shopping items (To'lov, pul va xarid narsalari)
      { en: "pay", uz: "to'lamoq" },
      { en: "cash", uz: "naqd pul" },
      { en: "note", uz: "kupyura / qog'oz pul" },
      { en: "credit card", uz: "kredit karta / bank kartasi" },
      { en: "cheque", uz: "chek (bank cheki)" },
      { en: "change", uz: "qaytim / mayda pul" },
      { en: "receipt", uz: "kassa cheki / kvitansiya" },
      { en: "(carrier) bag", uz: "paket / xarid sumkasi" },

      // Useful A2 shopping verbs and phrases (A2 uchun foydali xarid fe'l va iboralari)
      { en: "go shopping", uz: "xaridga bormoq / bozorlik qilmoq" },
      { en: "pay by card / in cash", uz: "karta orqali / naqd pulda to'lamoq" },
      { en: "how much does it cost?", uz: "bu qancha turadi?" },
      { en: "try on", uz: "kiyib ko'rmoq (o'lchamini tekshirmoq)" }
    ]
  },
  {
    id: "a2-shopping",
    level: "A2",
    icon: "🛒",
    title: "Shopping, supermarkets and markets",
    uzTitle: "Xarid qilish, supermarketlar va bozorlar",
    words: [
      { en: "trolley", uz: "aravacha (supermarket aravachasi; Amer. ing. da: shopping cart)" },
      { en: "checkout", uz: "kassa (supermarketda pul to'lanadigan joy)" },
      { en: "shelf", uz: "javon / tokcha (ko'plikda: shelves)" },
      { en: "entrance", uz: "kirish joyi / kirish eshigi" },
      { en: "exit", uz: "chiqish joyi" },
      { en: "queue", uz: "navbat (Brit. ing.; Amer. ing. da: line)" },
      { en: "item", uz: "mahsulot / buyum / narsa" },
      { en: "likely", uz: "ehtimol / katta ehtimol bilan (masalan: be likely to)" },
      { en: "special offer", uz: "maxsus taklif / chegirmali aksiya" },
      { en: "throw away", uz: "tashlab yubormoq / axlatga otmoq" },
      { en: "shopping centre", uz: "savdo markazi (Brit. ing.; Amer. ing. da: shopping mall)" },
      { en: "under one roof", uz: "bir tom ostida (hamma narsa bir joyda)" },
      { en: "wide range", uz: "keng turdagi / xilma-xil tanlov (masalan: a wide range of goods)" },
      { en: "replace", uz: "almashtirmoq / o'rnini bosmoq" },
      { en: "street market", uz: "ko'cha bozori / ochiq osmon ostidagi bozor" },
      { en: "stall", uz: "rasta / kichik do'koncha (bozordagi savdo o'rni)" },
      { en: "atmosphere", uz: "muhit / kayfiyat (joyning umumiy ruhi)" },
      { en: "haggle", uz: "savdolashmoq (narxni tushirish uchun tortishmoq)" },
      { en: "receipt", uz: "chek / kvitansiya (to'lov qog'ozi)" },
      { en: "customer", uz: "xaridor / mijoz" },
      { en: "shop assistant", uz: "sotuvchi / do'kon maslahatchisi" }
    ]
  },
  {
    id: "a2-online-shopping",
    level: "A2",
    icon: "🛒",
    title: "Online shopping",
    uzTitle: "Onlayn xarid",
    words: [
      // Browsing and product options (Mahsulot qidirish va tanlash)
      { en: "shop online", uz: "onlayn xarid qilmoq" },
      { en: "shop by product", uz: "mahsulot turi bo'yicha qidirmoq" },
      { en: "reviews / online reviews", uz: "sharhlar / onlayn fikr-mulohazalar" },
      { en: "colour", uz: "rang" },
      { en: "size", uz: "o'lcham" },
      { en: "price", uz: "narx" },
      { en: "in stock / out of stock", uz: "sotuvda bor / sotuvda tugagan" },

      // Basket and checkout (Savat va buyurtmani rasmiylashtirish)
      { en: "add to basket", uz: "savatga qo'shmoq" },
      { en: "item", uz: "mahsulot / buyum" },
      { en: "total", uz: "umumiy summa / jami" },
      { en: "checkout", uz: "to'lov sahifasi / buyurtmani rasmiylashtirish" },
      { en: "place an order", uz: "buyurtma bermoq" },

      // Order details and delivery options (Buyurtma ma'lumotlari va yetkazib berish)
      { en: "your order", uz: "sizning buyurtmangiz" },
      { en: "order number", uz: "buyurtma raqami" },
      { en: "today's date", uz: "bugungi sana" },
      { en: "delivery", uz: "yetkazib berish" },
      { en: "free delivery", uz: "bepul yetkazib berish" },
      { en: "next day delivery", uz: "ertasi kuni yetkazib berish" },

      // Delivery address and contact details (Yetkazib berish manzili va aloqa ma'lumotlari)
      { en: "delivery address", uz: "yetkazib berish manzili" },
      { en: "name", uz: "ism-familiya" },
      { en: "house number", uz: "uy raqami" },
      { en: "street", uz: "ko'cha" },
      { en: "city", uz: "shahar" },
      { en: "post code (zip code)", uz: "pochta indeksi" },
      { en: "country", uz: "davlat / mamlakat" },
      { en: "phone number", uz: "telefon raqami" },
      { en: "email", uz: "elektron pochta" },

      // After-sales actions (Buyurtmadan keyingi jarayonlar)
      { en: "track an order", uz: "buyurtmani kuzatib bormoq" },
      { en: "return", uz: "qaytarib bermoq (mahsulotni)" }
    ]
  },
  {
    id: "a2-in-a-hotel",
    level: "A2",
    icon: "🏨",
    title: "In a hotel",
    uzTitle: "Mehmonxonada",
    words: [
      // Arrival, reception and booking (Mehmonxonaga kelish, qabulxona va band qilish)
      { en: "reception", uz: "qabulxona / resepshn" },
      { en: "reservation", uz: "oldindan band qilish / bron" },
      { en: "book a room", uz: "xona band qilmoq" },
      { en: "check in", uz: "mehmonxonaga ro'yxatdan o'tib joylashmoq" },
      { en: "single room", uz: "bir kishilik xona" },
      { en: "double room", uz: "ikki kishilik xona" },
      { en: "room with a view", uz: "chiroyli manzarali xona" },
      { en: "form", uz: "anketa / blanka" },
      { en: "fill in this form", uz: "ushbu anketani to'ldiring" },
      { en: "sign", uz: "imzo chekmoq / qo'l qo'ymoq" },
      { en: "key / key card", uz: "kalit / elektron kalit karta" },
      { en: "luggage", uz: "yuk / bagaj" },

      // Moving around the hotel (Mehmonxona ichida harakatlanish)
      { en: "first floor", uz: "ikkinchi qavat (Britaniya inglizchasida; AQSHda — birinchi qavat)" },
      { en: "lift", uz: "lift" },
      { en: "take the lift", uz: "liftga chiqmoq / liftdan foydalanmoq" },
      { en: "over there", uz: "ana u yerda / u tomonda" },

      // In the hotel room (Mehmonxona xonasida)
      { en: "bathroom", uz: "hammom / yuvinish xonasi" },
      { en: "shower", uz: "dush" },
      { en: "hairdryer", uz: "soch quritgich / fen" },
      { en: "TV", uz: "televizor" },
      { en: "phone", uz: "telefon" },
      { en: "mini-bar", uz: "mini-bar (xonadagi kichik muzlatkich)" },
      { en: "air conditioning", uz: "konditsioner" },
      { en: "Wi-Fi password", uz: "Wi-Fi paroli" },

      // Hotel services and phone calls (Mehmonxona xizmatlari va qo'ng'iroqlar)
      { en: "room service", uz: "xonaga xizmat ko'rsatish (ovqat yoki ichimlik buyurtma qilish)" },
      { en: "get an outside line", uz: "tashqi liniyaga ulanmoq (shahar/xalqaro raqamga qo'ng'iroq qilish uchun)" },
      { en: "code", uz: "kod / shahar yoki mamlakat kodi" },
      { en: "exchange some money", uz: "pul almashtirmoq" },
      { en: "breakfast included", uz: "nonushta narx ichiga kiritilgan" },

      // Checking out and payment (Chiqib ketish va to'lov)
      { en: "bill", uz: "hisob / to'lov varaqasi" },
      { en: "check your bill", uz: "hisobingizni tekshirmoq" },
      { en: "check out", uz: "hisob-kitob qilib mehmonxonadan chiqmoq" }
    ]
  },
  {
    id: "a2-eating-out",
    level: "A2",
    icon: "🍽️",
    title: "Eating out",
    uzTitle: "Ko'chada / restoranda ovqatlanish",
    words: [
      // Places to eat and drink (Ovqatlanish va ichimlik joylari)
      { en: "cafe", uz: "kafe" },
      { en: "restaurant", uz: "restoran" },
      { en: "fast food restaurant", uz: "tez ovqatlanish restorani (fast-fud)" },
      { en: "bar / pub", uz: "bar / pab" },
      { en: "takeaway", uz: "olib ketishga ovqat (restorandan uyda yeyish uchun)" },

      // Menu sections and courses (Menyu bo'limlari va taomlar ketma-ketligi)
      { en: "menu", uz: "menyu / taomnoma" },
      { en: "starter", uz: "birinchi yengil taom / salat (asosiy ovqatdan oldin)" },
      { en: "main course", uz: "asosiy taom" },
      { en: "dessert", uz: "shirinlik / desert" },
      { en: "snack", uz: "yengil tamaddi / gazak" },

      // Drinks (Ichimliklar)
      { en: "cup of tea / coffee", uz: "bir finjon choy / qahva" },
      { en: "soft drink", uz: "alkogolsiz salqin ichimlik (kola, sharbat va h.k.)" },
      { en: "alcohol", uz: "alkogol / spirtli ichimlik" },

      // Ordering and cooking preferences (Buyurtma berish va pishirish darajasi)
      { en: "book a table", uz: "stol band qilmoq" },
      { en: "order", uz: "buyurtma bermoq / buyurtma" },
      { en: "Are you ready to order?", uz: "Buyurtma berishga tayyormisiz?" },
      { en: "What would you like to drink?", uz: "Nima ichishni xohlaysiz?" },
      { en: "rare", uz: "kam pishirilgan / chala qovurilgan (go'sht / steyk haqida)" },
      { en: "medium", uz: "o'rtacha pishirilgan (go'sht haqida)" },
      { en: "well-done", uz: "yaxshi pishirilgan / to'liq qovurilgan (go'sht haqida)" },

      // Describing food and paying (Taomga baho berish va hisob-kitob)
      { en: "all right", uz: "yaxshi / bo'ladi / joyida" },
      { en: "delicious", uz: "juda mazali" },
      { en: "bill", uz: "hisob / chek" },
      { en: "tip", uz: "choychaqa (ofitsiantga beriladigan qo'shimcha pul)" }
    ]
  },
  {
    id: "a2-sports",
    level: "A2",
    icon: "⚽",
    title: "Sports",
    uzTitle: "Sport turlari",
    words: [
      // Ball sports (To'p bilan o'ynaladigan sport turlari — odatda "play" fe'li bilan)
      { en: "football", uz: "futbol" },
      { en: "rugby", uz: "regbi" },
      { en: "American football", uz: "amerika futboli" },
      { en: "basketball", uz: "basketbol" },
      { en: "volleyball", uz: "voleybol" },
      { en: "baseball", uz: "beysbol" },
      { en: "tennis", uz: "tennis" },
      { en: "table tennis", uz: "stol tennisi" },
      { en: "badminton", uz: "badminton" },

      // Individual, water and winter sports (Yakka tartibdagi, suv va qishki sportlar — odatda "go + -ing" bilan)
      { en: "running", uz: "yugurish" },
      { en: "swimming", uz: "suzish" },
      { en: "sailing", uz: "yelkanli kema sporti" },
      { en: "kayaking", uz: "baydarkada eshkak eshish" },
      { en: "skiing", uz: "chang'i uchish" },
      { en: "snowboarding", uz: "snoubordda uchish" },

      // Racing and martial arts (Poyga va yakkakurash sport turlari)
      { en: "motor racing", uz: "avtopoyga" },
      { en: "horse racing", uz: "ot poygasi" },
      { en: "judo / karate", uz: "dzyudo / karate (odatda \"do\" fe'li bilan)" },

      // Sports places (Sport maydonlari va inshootlari)
      { en: "sports centre", uz: "sport majmuasi / sport markazi" },
      { en: "football / rugby pitch", uz: "futbol / regbi maydoni" },
      { en: "tennis / badminton / volleyball / basketball court", uz: "tennis / badminton / voleybol / basketbol korti (maydonchasi)" },
      { en: "swimming pool", uz: "suzish havzasi / basseyn" },

      // Useful A2 verbs and people (A2 uchun foydali fe'l va shaxslar)
      { en: "play / go / do (sport)", uz: "sport bilan shug'ullanmoq (play football, go swimming, do karate)" },
      { en: "win / lose", uz: "yutmoq / yutqazmoq" },
      { en: "team", uz: "jamoa" },
      { en: "player", uz: "o'yinchi" },
      { en: "match / game", uz: "o'yin / musobaqa" }
    ]
  },
  {
    id: "a2-keeping-a-vocabulary-notebook",
    level: "A2",
    icon: "📓",
    title: "Keeping a vocabulary notebook",
    uzTitle: "Lug'at daftari yuritish",
    words: [
      { en: "write down", uz: "yozib qo'ymoq (daftarga yoki qog'ozga)" },
      { en: "note down", uz: "qisqacha yozib olmoq / qayd etmoq" },
      { en: "make a note of", uz: "biror narsani yodda tutish uchun yozib qo'ymoq" },
      { en: "translation", uz: "tarjima" },
      { en: "translate", uz: "tarjima qilmoq" },
      { en: "into", uz: "...ga / ...tildan boshqa tilga (masalan: translate into English)" },
      { en: "mess", uz: "tartibsizlik / chalkashlik" },
      { en: "draw", uz: "chizmoq (rasm yoki sxema)" },
      { en: "forget", uz: "unutmoq / esdan chiqarmoq" },
      { en: "topic", uz: "mavzu" },
      { en: "explanation", uz: "tushuntirish / izoh" },
      { en: "tip", uz: "foydali maslahat / tavsiya" },
      { en: "mix up", uz: "aralashtirib yubormoq / chalkashtirmoq" },
      { en: "date", uz: "sana (kun, oy, yil)" },
      { en: "necessary", uz: "zarur / kerakli" },
      { en: "unnecessary", uz: "ortiqcha / keraksiz" },
      { en: "awful", uz: "juda yomon / dahshatli" },
      { en: "dreadful", uz: "juda yomon / qo'rqinchli darajada yomon" },
      { en: "enjoy", uz: "rohatlanmoq / zavq olmoq / yoqtirmoq" },
      { en: "spend", uz: "sarflamoq (vaqt yoki pul)" },
      { en: "example sentence", uz: "misol gap" },
      { en: "meaning", uz: "ma'no" },
      { en: "page", uz: "sahifa" },
      { en: "review", uz: "takrorlamoq / ko'rib chiqmoq" }
    ]
  },
  {
    id: "a2-cinema",
    level: "A2",
    icon: "🎬",
    title: "Cinema",
    uzTitle: "Kinoteatr va filmlar",
    words: [
      // Types of films (Film janrlari)
      { en: "comedy", uz: "komediya (kulgili film)" },
      { en: "romantic comedy", uz: "romantik komediya (sevgi va hazil uyg'unligi)" },
      { en: "romantic film", uz: "romantik film (sevgi haqidagi film)" },
      { en: "action film", uz: "jangari film (ko'p harakat, quvish va jang sahnalari)" },
      { en: "thriller", uz: "triller (hayajonli, keskin syujetli film)" },
      { en: "horror film", uz: "qo'rqinchli film (uyg'otuvchi qo'rquv/vahima)" },
      { en: "science fiction film (sci-fi)", uz: "ilmiy-fantastik film (kelajak, kosmos, texnologiya)" },
      { en: "western", uz: "vestern (Yovvoyi G'arb / kovboylar haqidagi film)" },
      { en: "musical", uz: "myuzikl (qo'shiq va raqslar ko'p bo'lgan film)" },
      { en: "cartoon", uz: "multfilm / animatsion film" },

      // People and roles in films (Filmdagi shaxslar va rollar)
      { en: "director", uz: "rejissyor (filmni boshqaruvchi va suratga oluvchi shaxs)" },
      { en: "film star", uz: "kino yulduzi (juda mashhur aktyor yoki aktrisa)" },
      { en: "actor / actress", uz: "aktyor / aktrisa" },
      { en: "play a part / role", uz: "rol o'ynamoq" },

      // Watching and cinema places (Ko'rish jarayoni va joylar)
      { en: "cinema", uz: "kinoteatr" },
      { en: "watch a film", uz: "film ko'rmoq" },
      { en: "see a film", uz: "film ko'rmoq (odatda kinoteatrda yoki yaqinda)" },
      { en: "on TV", uz: "televizorda" },
      { en: "subtitles", uz: "taglavhalar / subtitrlar" },

      // Opinions and reactions (Film haqida fikr va taassurotlar)
      { en: "love / enjoy a film", uz: "filmni juda yoqtirmoq / undan zavqlanmoq" },
      { en: "boring", uz: "zerikarli" },
      { en: "exciting", uz: "qiziqarli / hayajonli" },
      { en: "funny", uz: "kulgili / hazilomuz" }
    ]
  },
  {
    id: "a2-music",
    level: "A2",
    icon: "🎵",
    title: "Music",
    uzTitle: "Musiqa",
    words: [
      // Core music words (Musiqaga oid asosiy so'zlar)
      { en: "music", uz: "musiqa" },
      { en: "musical", uz: "musiqiy (sifat) / myuzikl (ot)" },
      { en: "musician", uz: "musiqachi" },
      { en: "musical instrument", uz: "musiqa asbobi" },

      // Musical instruments (Musiqa asboblari — guruhlar bo'yicha)
      { en: "piano", uz: "pianino / fortepiano" },
      { en: "guitar", uz: "gitara" },
      { en: "violin", uz: "skripka" },
      { en: "cello", uz: "violonchel (katta skripkasimon cholg'u)" },
      { en: "flute", uz: "fleyta (nayga o'xshash puflama cholg'u)" },
      { en: "clarinet", uz: "klarnet (puflama cholg'u)" },
      { en: "trumpet", uz: "truba / karnay (mis puflama cholg'u)" },
      { en: "drums", uz: "barabanlar / do'mbira to'plami" },

      // Playing instruments and musicians (Cholg'u chalish va ijrochilar)
      { en: "play a musical instrument", uz: "musiqa asbobini chalmoq" },
      { en: "play the clarinet / drums", uz: "klarnet / baraban chalmoq (ingliz tilida cholg'u oldidan \"the\" qo'yiladi)" },
      { en: "learn the guitar", uz: "gitara chalishni o'rganmoq" },
      { en: "have piano lessons", uz: "pianino darslariga qatnamoq / o'rganmoq" },
      { en: "pianist", uz: "pianinochi" },
      { en: "guitarist / violinist", uz: "gitarachi / skripkachi" },
      { en: "flute-player", uz: "fleytachi (fleyta chaluvchi)" },
      { en: "trumpet-player", uz: "trubachi (truba chaluvchi)" },
      { en: "orchestra", uz: "orkestr" },
      { en: "play in an orchestra", uz: "orkestrda chalmoq" },

      // Music genres (Musiqa janrlari)
      { en: "classical music", uz: "klassik (mumtoz) musiqa" },
      { en: "opera", uz: "opera" },
      { en: "folk music", uz: "xalq musiqasi / milliy qo'shiqlar" },
      { en: "jazz", uz: "jaz" },
      { en: "pop", uz: "pop musiqa" },
      { en: "rock", uz: "rok musiqa" },

      // Listening, songs and live performances (Musiqa tinglash, qo'shiqlar va konsertlar)
      { en: "song", uz: "qo'shiq" },
      { en: "singer", uz: "qo'shiqchi / xonanda" },
      { en: "band", uz: "musiqiy guruh" },
      { en: "concert", uz: "konsert" },
      { en: "download some new songs", uz: "yangi qo'shiqlarni yuklab olmoq" },
      { en: "listen to music", uz: "musiqa tinglamoq" }
    ]
  },
  {
    id: "a2-travelling",
    level: "A2",
    icon: "🚆",
    title: "Travelling",
    uzTitle: "Sayohat va transport",
    words: [
      // Types of transport (Transport turlari — yer usti, yer osti, suv va havo)
      { en: "car", uz: "yengil avtomobil / mashina" },
      { en: "taxi", uz: "taksi" },
      { en: "bus", uz: "avtobus" },
      { en: "train", uz: "poyezd" },
      { en: "underground", uz: "metro (Britaniya inglizchasida; AQSHda — subway)" },
      { en: "bicycle / bike", uz: "velosiped" },
      { en: "motorbike / motorcycle", uz: "mototsikl" },
      { en: "boat", uz: "qayiq / kichik kema" },
      { en: "ship", uz: "katta kema" },
      { en: "(aero)plane", uz: "samolyot (AQSHda — airplane)" },
      { en: "helicopter", uz: "vertolyot" },

      // General travel preparation and tickets (Sayohatga tayyorgarlik va chiptalar)
      { en: "map", uz: "xarita" },
      { en: "timetable", uz: "qatnov jadvali" },
      { en: "passport", uz: "pasport" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "single / return ticket", uz: "bir tomonlama / borish-kelish chiptasi" },
      { en: "book / reserve a seat in advance", uz: "oldindan joy band qilmoq" },

      // Travelling by train (Poyezdda sayohat qilish — ketma-ketlikda)
      { en: "railway station", uz: "temir yo'l vokzali" },
      { en: "platform", uz: "perron / platforma" },
      { en: "depart / leave from", uz: "...dan jo'namoq (poyezd yoki samolyot)" },
      { en: "direct train", uz: "to'g'ridan-to'g'ri poyezd (boshqa poyezdga o'tmasdan)" },
      { en: "change trains", uz: "boshqa poyezdga o'tmoq (peresadka qilmoq)" },
      { en: "restaurant car", uz: "vagon-restoran" },
      { en: "arrive at / in", uz: "...ga yetib kelmoq (stansiyaga — at, shaharga — in)" },

      // Travelling by plane (Samolyotda sayohat qilish — aeroport jarayoni ketma-ketligida)
      { en: "airport", uz: "aeroport" },
      { en: "check in", uz: "ro'yxatdan o'tmoq (aeroportda)" },
      { en: "online check-in", uz: "onlayn ro'yxatdan o'tish" },
      { en: "boarding card / pass", uz: "samolyotga chiqish taloni" },
      { en: "flight", uz: "parvoz / aviareys" },
      { en: "flight attendant", uz: "styuardessa / bortkuzatuvchi" },
      { en: "take off", uz: "havoga ko'tarilmoq / uchib ketmoq (samolyot)" },
      { en: "land", uz: "qo'nmoq / yerga tushmoq (samolyot)" },
      { en: "customs", uz: "bojxona" },
      { en: "go through customs", uz: "bojxona nazoratidan o'tmoq" },

      // Travelling by car (Avtomobilda sayohat qilish)
      { en: "hire / rent a car", uz: "mashina ijaraga olmoq" },
      { en: "fill up with petrol", uz: "benzin quyib to'ldirmoq (AQSHda petrol = gas)" },
      { en: "give someone a lift", uz: "kimnidir mashinada eltib qo'ymoq (yo'l-yo'lakay)" },
      { en: "traffic jam", uz: "tirbandlik (yo'ldagi probka)" }
    ]
  },
  {
    id: "a2-animals-and-insects",
    level: "A2",
    icon: "🐾",
    title: "Animals and insects",
    uzTitle: "Hayvonlar, hasharotlar va dengiz jonivorlari",
    words: [
      { en: "keep a pet", uz: "uy hayvoni boqmoq / saqlamoq" },
      { en: "parrot", uz: "to'tiqush" },
      { en: "cage", uz: "qafas" },
      { en: "mouse", uz: "sichqon" },
      { en: "rabbit", uz: "quyon" },
      { en: "frog", uz: "baqa" },
      { en: "snake", uz: "ilon" },
      { en: "donkey", uz: "eshak" },
      { en: "bull", uz: "buqa" },
      { en: "goat", uz: "echki" },
      { en: "spider", uz: "o'rgimchak" },
      { en: "wild animal", uz: "yovvoyi hayvon" },
      { en: "in the wild", uz: "tabiat qo'ynida / yovvoyi tabiatda" },
      { en: "rare", uz: "noyob / kam uchraydigan" },
      { en: "zoo", uz: "hayvonot bog'i" },
      { en: "protect", uz: "himoya qilmoq / asramoq" },
      { en: "endangered animal", uz: "yo'qolib borayotgan hayvon" },
      { en: "monkey", uz: "maymun" },
      { en: "camel", uz: "tuya" },
      { en: "tiger", uz: "yo'lbars" },
      { en: "giraffe", uz: "jirafa" },
      { en: "lion", uz: "sher" },
      { en: "leopard", uz: "qoplon" },
      { en: "bear", uz: "ayiq" },
      { en: "elephant", uz: "fil" },
      { en: "trunk", uz: "xartum (filning burni)" },
      { en: "insect", uz: "hasharot" },
      { en: "bee", uz: "ari / asalari" },
      { en: "ant", uz: "chumoli" },
      { en: "mosquito", uz: "chivin" },
      { en: "fly", uz: "pashsha" },
      { en: "butterfly", uz: "kapalak" },
      { en: "wing", uz: "qanot" },
      { en: "creature", uz: "jonivor / mavjudot" },
      { en: "sea creature", uz: "dengiz jonivori" },
      { en: "whale", uz: "kit" },
      { en: "dolphin", uz: "delfin" },
      { en: "shark", uz: "akula" },
      { en: "octopus", uz: "sakkizoyoq" },
      { en: "wolf", uz: "bo'ri" },
      { en: "fox", uz: "tulki" },
      { en: "deer", uz: "kiyik / bug'u" }
    ]
  },
  {
    id: "a2-uk-culture",
    level: "A2",
    icon: "🇬🇧",
    title: "UK culture",
    uzTitle: "Buyuk Britaniya madaniyati",
    words: [
      // Special days and celebrations in a calendar year (Yil davomidagi maxsus kunlar va bayramlar)
      { en: "New Year's Eve / Hogmanay", uz: "Yangi yil arafasi / Shotlandiyada Yangi yil kechasi (Hogmanay)" },
      { en: "New Year's Day", uz: "Yangi yil kuni (1-yanvar)" },
      { en: "Valentine's Day", uz: "Sevishganlar kuni (14-fevral)" },
      { en: "Easter", uz: "Pasxa bayrami (bahorgi bayram)" },
      { en: "Easter egg", uz: "Pasxa tuxumi (odatda shokoladdan yasalgan)" },
      { en: "bank holiday", uz: "davlat dam olish kuni (ko'pchilik ishxona va banklar yopiq bo'ladi)" },
      { en: "Halloween", uz: "Xellouin (31-oktabr kechasi)" },
      { en: "Bonfire Night", uz: "Gulxan kechasi (5-noyabr, mushakbozlik va gulxan bayrami)" },
      { en: "bonfire", uz: "katta gulxan" },
      { en: "firework", uz: "mushak / salyut" },
      { en: "Christmas", uz: "Rojdestvo bayrami (25-dekabr)" },
      { en: "Christmas tree", uz: "Rojdestvo archasi" },
      { en: "Boxing Day", uz: "Boks-dey / Sovg'alar kuni (26-dekabr)" },

      // Traditional and popular UK food (An'anaviy va mashhur Britaniya taomlari)
      { en: "fish and chips", uz: "qovurilgan baliq va kartoshka fri (eng mashhur taom)" },
      { en: "roast beef and roast potatoes", uz: "dimlangan/qovurilgan mol go'shti va qovurilgan kartoshka (yakshanba tushligida)" },
      { en: "Yorkshire pudding", uz: "Yorkshir pudingi (xamirdan pishirilgan an'anaviy garnir; shirin emas)" },
      { en: "chicken tikka masala", uz: "tovuq tikka masala (Britaniyada juda mashhur ziravorli taom)" },
      { en: "curry", uz: "karri (ziravorli sousli taom)" },
      { en: "afternoon tea", uz: "tushdan keyingi choy (choy, sendvich va shirinliklar)" },

      // Education system in the UK (Buyuk Britaniyadagi ta'lim tizimi — yosh ketma-ketligida)
      { en: "nursery school", uz: "bog'cha / maktabgacha ta'lim (3–4 yosh)" },
      { en: "primary school", uz: "boshlang'ich maktab (5–11 yosh)" },
      { en: "secondary school", uz: "o'rta maktab (11–16 yoki 18 yosh)" },
      { en: "state school", uz: "davlat maktabi (bepul ta'lim)" },
      { en: "private school", uz: "xususiy maktab (pulli ta'lim)" },

      // Politics and the monarchy (Siyosat va monarxiya)
      { en: "royal family", uz: "qirollik oilasi" },
      { en: "King or Queen", uz: "Qirol yoki Qirolicha (davlat boshlig'i)" },
      { en: "Houses of Parliament", uz: "Parlament binolari (Britaniya qonun chiqaruvchi organi)" },
      { en: "prime minister", uz: "bosh vazir (hukumat rahbari)" },
      { en: "election", uz: "saylov" }
    ]
  },
  {
    id: "a2-crime",
    level: "A2",
    icon: "⚖️",
    title: "Crime and law",
    uzTitle: "Jinoyat va huquq",
    words: [
      // Core crime vocabulary (Jinoyat va huquqqa oid asosiy so'zlar)
      { en: "crime", uz: "jinoyat" },
      { en: "criminal", uz: "jinoyatchi (umumiy so'z)" },
      { en: "victim", uz: "jabrlanuvchi / jabrdiyda" },
      { en: "witness", uz: "guvoh" },

      // Crimes and criminals — property & violence (Jinoyatlar va jinoyatchilar — mulk va zo'ravonlik)
      { en: "burglary", uz: "o'g'irlikka kirish / uyni tunash (odatda binoga noqonuniy kirib)" },
      { en: "burglar", uz: "uyni tunovchi o'g'ri" },
      { en: "break into a house / building", uz: "uyga / binoga noqonuniy bostirib kirish (o'g'irlash maqsadida)" },
      { en: "robbery", uz: "bosqinchilik / talonchilik (kuch ishlatib yoki tahdid qilib tortib olish)" },
      { en: "robber", uz: "bosqinchi / talonchi" },
      { en: "rob somebody", uz: "birovni tunash / birovga bosqinchilik qilish" },
      { en: "mugging", uz: "ko'chada talonchilik / hujum qilib narsa tortib olish" },
      { en: "mugger", uz: "ko'chada hujum qilib narsa tortib oluvchi shaxs" },
      { en: "mug somebody", uz: "ko'chada birovga hujum qilib narsasini tortib olish" },
      { en: "shoplifting", uz: "do'kondan o'g'irlik qilish" },
      { en: "shoplifter", uz: "do'kon o'g'risi" },
      { en: "steal", uz: "o'g'irlash (biror narsani)" },
      { en: "car theft", uz: "mashina o'g'irlash" },
      { en: "car thief", uz: "mashina o'g'risi" },
      { en: "steal a car", uz: "mashina o'g'irlash" },
      { en: "murder", uz: "qotillik / odam o'ldirish" },
      { en: "murderer", uz: "qotil" },
      { en: "murder somebody", uz: "birovni qasddan o'ldirish" },
      { en: "attack", uz: "hujum qilish / hujum" },

      // Serious & organized crimes (Og'ir va uyushgan jinoyatlar)
      { en: "drug dealing", uz: "giyohvand moddalar savdosi" },
      { en: "drug dealer", uz: "giyohvand moddalar sotuvchisi" },
      { en: "sell drugs", uz: "giyohvand modda sotish" },
      { en: "terrorism", uz: "terrorizm" },
      { en: "terrorist", uz: "terrorchi" },

      // The law, police, and court process (Qonun, politsiya va sud jarayoni)
      { en: "the police", uz: "politsiya" },
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "investigate", uz: "tergov qilish / surishtirish" },
      { en: "arrest somebody for ...", uz: "birovni ... (biror ayb) bilan hibsga olish" },
      { en: "charge somebody with ...", uz: "birovga ... ayblov qo'yish" },
      { en: "go to court", uz: "sudga borish / sudlanish" },
      { en: "trial", uz: "sud jarayoni" },
      { en: "judge", uz: "sudya" },
      { en: "guilty", uz: "aybdor" },
      { en: "innocent", uz: "aybsiz / begunoh" },
      { en: "punishment", uz: "jazo" },
      { en: "sentence", uz: "sud hukmi / jazo muddati" },
      { en: "pay a fine", uz: "jarima to'lash" },
      { en: "go to prison", uz: "qamoqqa tushish / qamalish" },

      // Public disorder & damage (Jamoat tartibini buzish va mol-mulkka zarar yetkazish)
      { en: "vandalism", uz: "vandallik (jamoat yoki birovning mulkini ataylab buzish)" },
      { en: "vandal", uz: "vandal (mulkni ataylab buzuvchi shaxs)" },
      { en: "football hooliganism", uz: "futbol muxlislarining ommaviy tartibsizligi / mushtlashuvi" }
    ]
  },
  {
    id: "a2-politics-and-elections",
    level: "A2",
    icon: "🗳️",
    title: "Politics and elections",
    uzTitle: "Siyosat, hukumat va saylovlarga oid asosiy so'zlar",
    words: [
      { en: "politics", uz: "siyosat (davlat boshqaruvi va siyosiy faoliyat)" },
      { en: "politician", uz: "siyosatchi" },
      { en: "political", uz: "siyosiy" },
      { en: "government", uz: "hukumat" },
      { en: "leader", uz: "yetakchi / rahbar" },
      { en: "prime minister", uz: "bosh vazir" },
      { en: "president", uz: "prezident" },
      { en: "political party", uz: "siyosiy partiya" },
      { en: "election", uz: "saylov" },
      { en: "general election", uz: "umumxalq saylovi (mamlakat miqyosidagi asosiy saylov)" },
      { en: "vote (for)", uz: "ovoz bermoq (kimnidir yoki biror partiyani qo'llab)" },
      { en: "elect", uz: "saylamoq (ovoz berish yo'li bilan lavozimga qo'ymoq)" },
      { en: "hold (held)", uz: "o'tkazmoq / tashkil etmoq (masalan: hold an election)" },
      { en: "in power", uz: "hokimiyat tepasida / boshqaruvda" },
      { en: "provide", uz: "ta'minlamoq / yetkazib bermoq" },
      { en: "unfair", uz: "adolatsiz / nohaq" },
      { en: "fair", uz: "adolatli / halol" },
      { en: "equally", uz: "teng ravishda / baravar" },
      { en: "reduce", uz: "kamaytirmoq / qisqartirmoq" },
      { en: "reduction", uz: "kamayish / qisqarish" }
    ]
  },
  {
    id: "b1-the-media",
    level: "A2",
    icon: "📺",
    title: "The media",
    uzTitle: "Ommaviy axborot vositalari (OAV)",
    words: [
      // Core media concepts (OAVga oid asosiy tushunchalar)
      { en: "the media", uz: "ommaviy axborot vositalari (gazeta, TV, radio, internet)" },
      { en: "radio", uz: "radio" },
      { en: "television / TV", uz: "televideniye / televizor" },
      { en: "channel", uz: "telekanal / kanal" },
      { en: "programme", uz: "teledastur / radio dastur" },

      // Radio and TV programmes (Radio va televideniye dasturlari)
      { en: "the news", uz: "yangiliklar (axborot dasturi)" },
      { en: "soap opera / soap", uz: "serial / teleserial (odatda kundalik yoki maishiy mavzuda)" },
      { en: "nature programme", uz: "tabiat haqidagi ko'rsatuv" },
      { en: "documentary", uz: "hujjatli film" },
      { en: "talk show", uz: "tok-shou (mehmonlar bilan suhbat ko'rsatuvi)" },
      { en: "cartoon", uz: "multfilm" },
      { en: "reality TV", uz: "realiti-shou (oddiy odamlar hayoti yoki sinovlari haqida)" },
      { en: "sports programme", uz: "sport ko'rsatuvi / dasturi" },

      // Newspapers and magazines (Gazetalar va jurnallar)
      { en: "newspaper / paper", uz: "gazeta" },
      { en: "morning paper", uz: "ertalabki gazeta" },
      { en: "evening paper", uz: "kechki gazeta" },
      { en: "magazine", uz: "jurnal" },
      { en: "women's magazine", uz: "ayollar jurnali" },
      { en: "news magazine", uz: "yangiliklar jurnali" },
      { en: "sports magazine", uz: "sport jurnali" },
      { en: "computer magazine", uz: "kompyuter va texnologiya jurnali" },
      { en: "teenage magazine", uz: "o'smirlar jurnali" },
      { en: "advertisement / advert", uz: "reklama / e'lon" },
      { en: "article", uz: "maqola (gazeta yoki jurnalda)" },
      { en: "headline", uz: "sarlavha (gazeta maqolasining katta sarlavhasi)" },

      // People and the media (OAV xodimlari va jarayonlar)
      { en: "journalist", uz: "jurnalist" },
      { en: "reporter", uz: "muxbir / reportyor" },
      { en: "editor", uz: "muharrir" },
      { en: "interview", uz: "intervyu / suhbat olish" },
      { en: "podcast", uz: "podkast (audio yoki video dastur)" },

      // Useful expressions with TV and media (TV va media bilan bog'liq foydali iboralar)
      { en: "favourite TV programme", uz: "sevimli teledastur" },
      { en: "watch TV online", uz: "televizorni onlayn ko'rish" },
      { en: "change the channel", uz: "kanalni almashtirish" },
      { en: "turn on / turn off the TV", uz: "televizorni yoqish / o'chirish" }
    ]
  },
  {
    id: "b1-problems-at-home-and-work",
    level: "A2",
    icon: "🛠️",
    title: "Problems at home and work",
    uzTitle: "Uydagi va ishdagi muammolar",
    words: [
      // Broken things and repairs at home (Uyda buzilgan narsalar va ta'mirlash)
      { en: "broken", uz: "singan / buzilgan" },
      { en: "not working", uz: "ishlamayapti (jihoz yoki qurilma haqida)" },
      { en: "repair", uz: "ta'mirlash / tuzatish (rasmiyroq yoki murakkabroq narsani)" },
      { en: "mend", uz: "tuzatish / yamash (kiyim, poyabzal yoki oddiyroq narsani)" },
      { en: "the plants are dying", uz: "o'simliklar so'liyapti / qurib boryapti" },

      // Tidiness and losing things at home (Tartibsizlik va uyda narsa yo'qotish)
      { en: "untidy", uz: "tartibsiz (xona, stol yoki kiyim)" },
      { en: "messy", uz: "iflos / pala-partish / tartibsiz" },
      { en: "tidy / tidy up", uz: "tartibga keltirish / yig'ishtirish" },
      { en: "lose a key", uz: "kalitni yo'qotish" },
      { en: "look for", uz: "qidirmoq / izlamoq" },
      { en: "forget", uz: "unutmoq / esdan chiqarmoq" },

      // Minor injuries and arguments at home (Kichik jarohatlar va uydagi kelishmovchiliklar)
      { en: "cut yourself", uz: "o'zini kesib olish (masalan, barmoq yoki qo'lni)" },
      { en: "put on a plaster", uz: "leykoplastir yopishtirish (kichik kesilgan joyga)" },
      { en: "have a row", uz: "janjallashmoq / qattiq tortishmoq (oilada yoki yaqinlar bilan)" },
      { en: "apologise", uz: "kechirim so'ramoq / uzr so'ramoq" },

      // Bad days, delays, and workload at work (Ishda yomon kun, kechikish va ish ko'pligi)
      { en: "have a bad day", uz: "kuni yaxshi o'tmaslik / omadsiz kun bo'lishi" },
      { en: "be in a bad mood", uz: "kayfiyati yomon bo'lishi / asabiylashgan bo'lishi" },
      { en: "be late for work", uz: "ishga kechikish" },
      { en: "miss the bus / train", uz: "avtobusga / poyezdga kechikib qolish" },
      { en: "too much work", uz: "haddan tashqari ko'p ish" },

      // Equipment and office problems at work (Ishda texnika va jihozlar bilan bog'liq muammolar)
      { en: "the computer crashed", uz: "kompyuter o'chib qoldi / tizimi ishlamay qoldi (kutilmaganda)" },
      { en: "out of order", uz: "ishdan chiqqan / nosoz (lift, printer, avtomat haqida)" }
    ]
  },
  {
    id: "a2-describing-appearance",
    level: "A2",
    icon: "🧑",
    title: "Describing appearance",
    uzTitle: "Tashqi ko'rinishni tasvirlash",
    words: [
      // General appearance and impression (Umumiy ko'rinish va taassurot)
      { en: "appearance", uz: "tashqi ko'rinish" },
      { en: "beauty", uz: "go'zallik / husn" },
      { en: "attractive", uz: "jozibali / o'ziga tortuvchi (erkak va ayolga)" },
      { en: "good-looking", uz: "ko'rkam / chiroyli ko'rinishli" },
      { en: "pretty", uz: "yoqimtoy / chiroyli (odatda ayollar, qizlar yoki bolalarga)" },
      { en: "gorgeous", uz: "juda chiroyli / maftunkor (kuchli maqtov)" },
      { en: "handsome", uz: "kelishgan / ko'rkam (odatda erkaklarga)" },
      { en: "ordinary", uz: "oddiy / o'rtacha ko'rinishli (ko'zga uncha tashlanmaydigan)" },
      { en: "ugly", uz: "xunuk / yoqimsiz ko'rinishli (qo'polroq so'z, ehtiyotkorlik bilan ishlatiladi)" },

      // Height, weight, and approximate figures (Bo'y, vazn va taxminiy ko'rsatkichlar)
      { en: "medium height", uz: "o'rta bo'yli" },
      { en: "overweight", uz: "ortiqcha vaznli / to'laroq (neytralroq ifoda)" },
      { en: "average", uz: "o'rtacha / me'yoriy" },
      { en: "roughly", uz: "taxminan / chamasi (so'zlashuvda ko'p ishlatiladi)" },
      { en: "approximately", uz: "taxminan / qariyb (biroz rasmiyroq)" },

      // Build and body shape (Tana tuzilishi va gavda)
      { en: "broad", uz: "keng / barzangi (masalan: broad shoulders — keng yelka)" },
      { en: "narrow", uz: "tor / ingichka (masalan: a narrow face — ingichka yuz)" },
      { en: "athletic", uz: "kelishgan / sportcha gavdali (baquvvat va epchil)" },
      { en: "smart", uz: "ozoda / saranjom / didli kiyingan (ko'rinishga nisbatan)" },

      // Hair type, length, and color (Soch turi, uzunligi va rangi)
      { en: "longish", uz: "biroz uzunchoq / o'rtachadan uzunroq (masalan: longish hair)" },
      { en: "straight", uz: "tekis / silliq (soch)" },
      { en: "wavy", uz: "to'lqinsimon (soch)" },
      { en: "curly", uz: "jingalak (soch)" },
      { en: "blonde", uz: "malla / och sariq (soch)" },
      { en: "fair", uz: "och rangli (soch yoki teri)" },
      { en: "brown", uz: "jigarrang / qo'ng'ir" },
      { en: "dark", uz: "to'q / qoramtir (soch yoki ko'z)" },
      { en: "black", uz: "qora" }
    ]
  },
  {
    id: "a2-describing-character",
    level: "A2",
    icon: "🎭",
    title: "Describing character (Everyday traits)",
    uzTitle: "Xarakterni tasvirlash (Kundalik sifatlar)",
    words: [
      // Effort and patience (Mehnatsevarlik va sabr)
      { en: "hard-working", uz: "mehnatsevar / tirishqoq" },
      { en: "patient", uz: "sabrli / toqatli" },
      { en: "impatient", uz: "sabrsiz / shoshqaloq" },

      // Honesty and kindness (Halollik va mehribonlik)
      { en: "honest", uz: "halol / rostgo'y" },
      { en: "unkind", uz: "mehribon bo'lmagan / beshafqat / ko'ngil og'ritadigan" },
      { en: "unfriendly", uz: "do'stona bo'lmagan / sovuqqon" },

      // Mood and calmness (Kayfiyat va bosiqlik)
      { en: "serious", uz: "jiddiy / kam kuladigan" },
      { en: "calm", uz: "bosiq / xotirjam" },
      { en: "nervous", uz: "asabiy / hayajonlangan / cho'chib turadigan" },

      // Creativity and intellect (Ijodkorlik va aql)
      { en: "creative", uz: "ijodkor / yangilik yaratuvchi" },
      { en: "talented", uz: "iste'dodli / qobiliyatli" },
      { en: "silly", uz: "ahmoqona / yengiltak / kulgili darajada sodda" },
      { en: "stupid", uz: "ahmoq / kaltafahm (qo'polroq so'z)" }
    ]
  },
  {
    id: "a2-feelings-and-moods",
    level: "A2",
    icon: "🎭",
    title: "Moods and everyday feelings",
    uzTitle: "Kayfiyat va kundalik tuyg'ular",
    words: [
      // Mood and positive reactions (Kayfiyat va ijobiy holatlar)
      { en: "mood", uz: "kayfiyat (masalan: in a good / bad mood)" },
      { en: "proud", uz: "faxrlangan / g'ururlangan (masalan: proud of you)" },
      { en: "relaxed", uz: "xotirjam / dam olgan / bo'shashgan (qo'shimcha A2)" },
      { en: "surprised", uz: "hayron qolgan / ajablangan (qo'shimcha A2)" },

      // Upset, confusion, and disappointment (Xafalik, sarosima va hafsalasi pir bo'lish)
      { en: "upset", uz: "xafa / ko'ngli og'rigan / bezovta" },
      { en: "disappointed", uz: "hafsalasi pir bo'lgan / umidi uzilgan" },
      { en: "confused", uz: "dovdirab qolgan / tushunmay qolgan / chalkashib ketgan" },
      { en: "worried", uz: "xavotir olgan / tashvishlangan (qo'shimcha A2)" }
    ]
  },
  {
    id: "a2-growing-up",
    level: "A2",
    icon: "🌱",
    title: "Growing up and stages of life",
    uzTitle: "Ulg'ayish va hayot bosqichlari",
    words: [
      { en: "birth", uz: "tug'ilish" },
      { en: "toddler", uz: "endigina yurishni boshlagan go'dak (1–3 yosh)" },
      { en: "childhood", uz: "bolalik davri" },
      { en: "teenager", uz: "o'smir (13–19 yosh)" },
      { en: "in your teens", uz: "o'smirlik yoshida (13 dan 19 yoshgacha)" },
      { en: "adult", uz: "voyaga yetgan shaxs / katta odam" },
      { en: "middle-aged", uz: "o'rta yoshli (taxminan 45–60 yosh)" },
      { en: "retirement", uz: "nafaqaga chiqish / pensiya davri" },
      { en: "retired", uz: "nafaqadagi / pensiyaga chiqqan" },
      { en: "elderly", uz: "keksa / yoshi ulug'" },
      { en: "early twenties", uz: "yigirma yoshlarning boshi (20–23 yosh)" },
      { en: "in their mid-fifties", uz: "ellik yoshlarning o'rtasida (54–56 yosh)" },
      { en: "in her late seventies", uz: "yetmish yoshlarning oxirida (77–79 yosh)" },
      { en: "nearly / almost eighty", uz: "deyarli sakson yoshda" },
      { en: "approximately / roughly", uz: "taxminan / qariyb" },
      { en: "alive", uz: "tirik / hayot" },
      { en: "dead", uz: "vafot etgan / o'lik" },
      { en: "bring up (brought up)", uz: "tarbiyalamoq / o'stirmoq" },
      { en: "strict", uz: "qattiqqo'l / talabchan" },
      { en: "allow", uz: "ruxsat bermoq / imkon bermoq" },
      { en: "be allowed to", uz: "...ga ruxsat berilgan bo'lmoq (masalan: was allowed to)" },
      { en: "let", uz: "ruxsat bermoq / qo'yib bermoq (masalan: let me go)" },
      { en: "stay out late", uz: "kechgacha ko'chada (tashqarida) yurmoq / qolmoq" },
      { en: "at first", uz: "avvaliga / boshida" },
      { en: "in the end", uz: "oxir-oqibat / nihoyat" },
      { en: "manage", uz: "uddalamoq / eplamoq (qiyinchilik bilan)" }
    ]
  },
  {
    id: "a2-love-wedding-and-family",
    level: "A2",
    icon: "💐",
    title: "Love, weddings and family events",
    uzTitle: "Sevgi, to'y va oilaviy marosimlar",
    words: [
      // Dating and falling in love (Tanishuv va sevgi)
      { en: "fall in love", uz: "sevib qolmoq (qo'shimcha A2)" },
      { en: "couple", uz: "juftlik / er-xotin (qo'shimcha A2)" },

      // Wedding and celebration (To'y va bayram qilish)
      { en: "get married", uz: "turmush qurmoq / uylanmoq / erga tegmoq" },
      { en: "celebrate", uz: "nishonlamoq / bayram qilmoq (fe'l)" },
      { en: "celebration", uz: "bayram / tantana / nishonlash (ot)" },

      // Having a baby and divorce basics (Farzand kutish va ajrashish)
      { en: "pregnant", uz: "homilador (sifat)" },
      { en: "get pregnant", uz: "homilador bo'lmoq" },
      { en: "get divorced", uz: "ajrashmoq (rasmiy nikohni bekor qilmoq)" }
    ]
  },
  {
    id: "a2-money-and-everyday-finance",
    level: "A2",
    icon: "🏧",
    title: "Money, bank & everyday spending",
    uzTitle: "Pul, bank va kundalik moliyaviy ishlar",
    words: [
      // Currencies and bank access (Valyuta va bank xizmatlari)
      { en: "the euro", uz: "yevro (Yevropa ittifoqi valyutasi)" },
      { en: "bank account", uz: "bank hisobvarag'i / hisob raqami" },
      { en: "cashpoint", uz: "bankomat (ATM — naqd pul yechish apparati, Britaniyacha)" },

      // Saving and repaying (Jamg'arish va qarzni qaytarish)
      { en: "save up", uz: "pul yig'moq / jamg'armoq (biror maqsad uchun)" },
      { en: "pay back", uz: "qarzni qaytarib bermoq / to'lamoq" },

      // Renting and hiring basics (Ijara asoslari)
      { en: "rent", uz: "ijara haqi (ot) yoki ijaraga olmoq / bermoq (fe'l: uy-joy, xona)" },
      { en: "borrow ", uz: "qarz olmoq" },
      { en: "lend", uz: "qarz bermoq" }
    ]
  },
  {
    id: "a2-cooking-and-taste-basics",
    level: "A2",
    icon: "🥘",
    title: "Cooking, kitchen & taste",
    uzTitle: "Ovqat pishirish, oshxona va ta'mlar",
    words: [
      // Basic cooking methods and appliances (Asosiy pishirish usullari va jihozlar)
      { en: "boil", uz: "qaynatmoq / suvda pishirmoq" },
      { en: "fry", uz: "yog'da qovurmoq" },
      { en: "grill", uz: "panjarada yoki grilda pishirmoq" },
      { en: "bake", uz: "duxovkada pishirmoq (non, pirog, pishiriq)" },
      { en: "oven", uz: "duxovka / pech" },
      { en: "barbecue", uz: "barbekyu / ochiq olovda kabob pishirish" },

      // People and recipes (Oshpaz va retsept)
      { en: "chef", uz: "bosh oshpaz / professional oshpaz" },
      { en: "recipe", uz: "retsept (taom tayyorlash yo'riqnomasi)" },

      // Taste and food quality (Ta'm va taom sifati)
      { en: "taste", uz: "ta'm / tatib ko'rmoq" },
      { en: "tasty", uz: "mazali / shirintam" },
      { en: "delicious", uz: "juda mazali / og'izda eriydigan" },
      { en: "horrible", uz: "juda yomon / bemaza / yoqimsiz" },
      { en: "spicy", uz: "achchiq / ziravorlarga boy" }
    ]
  },
  {
    id: "a2-city-transport-and-environment",
    level: "A2",
    icon: "🚦",
    title: "City transport, crowds & environment",
    uzTitle: "Shahar transporti, gavjumlik va muhit",
    words: [
      // Movement and traffic (Harakat va tirbandlik)
      { en: "hurry", uz: "shoshilmoq (fe'l) / shoshilish (ot: in a hurry)" },
      { en: "traffic jams", uz: "yo'l tirbandliklari / probkalar" },
      { en: "car park", uz: "avtoturargoh / parkovka (BrE: car park, AmE: parking lot)" },
      { en: "public transport", uz: "jamoat transporti (avtobus, metro, tramvay)" },

      // Crowds, culture, and pollution (Odamlar gavjumligi, madaniyat va ifloslanish)
      { en: "crowd", uz: "olomon / ko'p odamlar to'plami" },
      { en: "culture", uz: "madaniyat" },
      { en: "pollution", uz: "ifloslanish (havo yoki atrof-muhit ifloslanishi)" },
      { en: "noisy", uz: "shovqinli / sershovqin" }
    ]
  },
  {
    id: "a2-countryside-and-farming",
    level: "A2",
    icon: "🌾",
    title: "Countryside, farming & daily nature",
    uzTitle: "Qishloq joy, dehqonchilik va tabiat",
    words: [
      // Countryside and farming (Qishloq joy va dehqonchilik)
      { en: "countryside", uz: "qishloq joy / shahardan tashqari tabiat qo'yni" },
      { en: "farming", uz: "dehqonchilik / qishloq xo'jaligi" },
      { en: "farm", uz: "ferma / xo'jalik" },

      // Owning, keeping, and branches (Egalik qilish, boqish va shoxlar)
      { en: "own", uz: "egalik qilmoq / o'zining bo'lmoq (yer, uy yoki mol-mulk)" },
      { en: "keep", uz: "boqmoq / saqlamoq (masalan: keep animals / keep bees)" },
      { en: "branches", uz: "shoxlar (daraxt shoxlari)" },

      // Time of day in nature (Tabiatda vaqt holati)
      { en: "sunset", uz: "quyosh botishi / shom" },
      { en: "sunrise", uz: "quyosh chiqishi / tong otishi" }
    ]
  },
  {
    id: "a2-everyday-transport-and-fares",
    level: "A2",
    icon: "🚌",
    title: "Everyday transport, stops & fares",
    uzTitle: "Kundalik transport, bekatlar va yo'l haqi",
    words: [
      // Vehicles and cycling (Transport vositalari va velosipedda yurish)
      { en: "lorry / truck", uz: "yuk mashinasi / fura" },
      { en: "van", uz: "furgon / kichik yuk yoki yo'lovchi mashinasi" },
      { en: "motorbike", uz: "mototsikl (so'zlashuvda ko'p ishlatiladi)" },
      { en: "go by bike", uz: "velosipedda bormoq / velosipedda yurmoq" },

      // Boarding, stops, and journeys (Chiqish/tushish, bekatlar va safar)
      { en: "get on / off", uz: "avtobus, poyezd yoki samolyotga chiqmoq (get on) / tushmoq (get off)" },
      { en: "bus stop / bus station", uz: "avtobus bekati (bus stop) / avtovokzal (bus station)" },
      { en: "platform", uz: "platforma / perron (poyezd kutish joyi)" },
      { en: "journey", uz: "safar / yo'l yurish jarayoni" },
      { en: "flight", uz: "parvoz / samolyot reysi" },

      // Fares and taking transport (Yo'l haqi va transportdan foydalanish)
      { en: "fare", uz: "yo'l haqi / transport chiptasi narxi" },
      { en: "bus fare", uz: "avtobus yo'l haqi" },
      { en: "train fare", uz: "poyezd chiptasi narxi" },
      { en: "get / take", uz: "transportga minmoq / foydalanmoq (masalan: take a taxi, get the train)" }
    ]
  },
  {
    id: "a2-road-signs-junctions-and-pavements",
    level: "A2",
    icon: "🚸",
    title: "Road signs, junctions & crossings",
    uzTitle: "Yo'l belgilari, chorrahalar va o'tish joylari",
    words: [
      // Junctions, crossings, and walkways (Chorraha, o'tish joyi va yo'lak)
      { en: "(road) junction", uz: "yo'l chorrahasi / tutashgan joy" },
      { en: "pedestrian crossing", uz: "piyodalar o'tish joyi" },
      { en: "pavement", uz: "piyodalar yo'lagi / trotuar" },

      // Signs, speed limits, and directions (Yo'l belgilari, tezlik va yo'l)
      { en: "road signs", uz: "yo'l belgilari" },
      { en: "speed limit", uz: "tezlik chegarasi" },
      { en: "sign", uz: "belgi / ishora (yoki imzo qo'ymoq)" },
      { en: "way", uz: "yo'l / yo'nalish / usul" },

      // Condition after an incident (Hodisadan keyingi holat)
      { en: "damaged", uz: "shikastlangan / buzilgan (transport yoki mulk haqida)" }
    ]
  },
  {
    id: "a2-public-notices-and-requests",
    level: "A2",
    icon: "📢",
    title: "Public notices, signs & polite requests",
    uzTitle: "Jamoat joylaridagi e'lonlar va so'rovlar",
    words: [
      // Availability and admission notices (Bo'sh joy, chipta va kirish haqida)
      { en: "no vacancies", uz: "bo'sh xona yoki bo'sh o'rin yo'q (mehmonxona yoki ish haqida)" },
      { en: "sold out", uz: "barcha chiptalar yoki mahsulotlar sotilib bo'lgan" },
      { en: "museum free admission", uz: "muzeyga kirish bepul" },

      // Courtesy, parks, and queues (Odob-axloq, bog'lar va navbat e'lonlari)
      { en: "please do not disturb", uz: "iltimos, bezovta qilmang" },
      { en: "please do not feed the animals", uz: "iltimos, hayvonlarga yemish bermang" },
      { en: "keep off the grass", uz: "maysazorga kirmang / o't ustida yurmang" },
      { en: "please queue other side", uz: "iltimos, boshqa tomondan navbatga turing" }
    ]
  },
  {
    id: "a2-school-life-exams-and-subjects",
    level: "A2",
    icon: "📚",
    title: "School life, exams & core subjects",
    uzTitle: "Maktab hayoti, imtihonlar va asosiy fanlar",
    words: [
      // School levels and paths (Maktab bosqichlari va yo'llar)
      { en: "primary school", uz: "boshlang'ich maktab (odatda 5–11 yosh)" },
      { en: "secondary school", uz: "o'rta maktab (odatda 11–16 yoki 18 yosh)" },
      { en: "stay at school", uz: "maktabda o'qishni davom ettirmoq" },
      { en: "leave school", uz: "maktabni bitirmoq yoki maktabdan ketmoq" },
      { en: "get a job", uz: "ishga kirmoq / ish topmoq" },

      // Attending, exams, and returning (Davomat, imtihon va o'qishga qaytish)
      { en: "attend", uz: "qatnashmoq / bormoq (darsga yoki maktabga)" },
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "go back", uz: "qaytib bormoq (ta'tildan keyin maktabga)" },

      // A2 school subjects (A2 maktab fanlari)
      { en: "subjects", uz: "o'quv fanlari" },
      { en: "geography", uz: "geografiya" },
      { en: "information technology (IT)", uz: "axborot texnologiyalari / informatika" },
      { en: "physical education (PE)", uz: "jismoniy tarbiya" },
      { en: "foreign languages", uz: "chet tillari" }
    ]
  },
  {
    id: "a2-english-study-and-exams",
    level: "A2",
    icon: "📝",
    title: "Language study, effort & exams",
    uzTitle: "Til o'rganish, harakat va imtihon jarayoni",
    words: [
      // Pronunciation, growth, and study habits (Talaffuz, o'sish va o'qish odatlari)
      { en: "accent", uz: "talaffuz / aksent (masalan: American yoki British accent)" },
      { en: "pronunciation", uz: "talaffuz qilish tarzi" },
      { en: "increase", uz: "oshirmoq / ko'paytirmoq (masalan: increase your vocabulary)" },
      { en: "work on", uz: "ustida ishlash / biror ko'nikmani rivojlantirish" },
      { en: "try your best", uz: "qo'lidan kelganicha harakat qilmoq / bor kuchini bermoq" },
      { en: "get things wrong", uz: "xato qilmoq / noto'g'ri bajarmoq" },

      // Taking exams, essays, and grades (Imtihon topshirish, insho va baholar)
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "do / write an essay", uz: "insho yozmoq" },
      { en: "grade", uz: "baho / daraja (masalan: A, B, C yoki imtihon natijasi)" },
      { en: "do well", uz: "yaxshi natija ko'rsatmoq / muvaffaqiyatli bajarmoq" }
    ]
  },
  {
    id: "a2-university-courses-lectures-and-results",
    level: "A2",
    icon: "🏛️",
    title: "University courses, lectures & results",
    uzTitle: "Universitet yo'nalishlari, ma'ruzalar va natijalar",
    words: [
      // Business, law, and degrees (Biznes, huquq va daraja)
      { en: "business studies", uz: "biznes boshqaruvi / tadbirkorlik fani" },
      { en: "businessman", uz: "tadbirkor / biznesmen" },
      { en: "go into business", uz: "biznesga kirishmoq / o'z ishini boshlamoq" },
      { en: "law", uz: "huquq / yurisprudensiya" },
      { en: "degree", uz: "oliy ta'lim darajasi / bakalavr diplomi" },
      { en: "certificate", uz: "sertifikat / guvohnoma" },

      // Lectures, grades, and success (Ma'ruzalar, baholar va muvaffaqiyat)
      { en: "lecture", uz: "ma'ruza (universitet darsi)" },
      { en: "grade", uz: "baho / daraja" },
      { en: "success", uz: "muvaffaqiyat / yutuq" },
      { en: "succeed", uz: "muvaffaqiyat qozonmoq / maqsadga erishmoq" }
    ]
  },
  {
    id: "a2-jobs-services-healthcare-and-repairs",
    level: "A2",
    icon: "🩺",
    title: "Everyday jobs, healthcare & repairs",
    uzTitle: "Kundalik kasblar, tibbiyot va ta'mirlash",
    words: [
      // Building and repairing (Qurilish va ta'mirlash)
      { en: "builder", uz: "quruvchi / bino quruvchi usta" },
      { en: "brick", uz: "g'isht" },
      { en: "mechanic", uz: "mexanik / avtochilangar" },
      { en: "repair", uz: "ta'mirlamoq / tuzatmoq (mashina, jihoz, yo'l)" },
      { en: "mend", uz: "yamoq / tuzatmoq (ko'proq kiyim, paypoq yoki kichik buyum)" },

      // Healthcare and animals (Tibbiyot va veterinariya)
      { en: "dentist", uz: "tish shifokori / stomatolog" },
      { en: "vet", uz: "veterinar / hayvonlar shifokori" },
      { en: "treat", uz: "davolamoq / muolaja qilmoq (bemor yoki hayvonni)" },

      // Uniformed, service, and office roles (Harbiy/xavfsizlik, xizmat va boshqaruv)
      { en: "soldier", uz: "askar / harbiy xizmatchi" },
      { en: "sailor", uz: "dengizchi / matros" },
      { en: "fireman / firefighter", uz: "o't o'chiruvchi" },
      { en: "waiter / waitress", uz: "ofitsiant (erkak / ayol)" },
      { en: "shop assistant", uz: "do'kon sotuvchisi / maslahatchi" },
      { en: "cleaner", uz: "farrosh / tozalovchi" },
      { en: "manager", uz: "menejer / boshqaruvchi" }
    ]
  },
  {
    id: "a2-everyday-work-pay-and-schedule",
    level: "A2",
    icon: "📋",
    title: "Everyday work, pay & schedule",
    uzTitle: "Kundalik ish, maosh va ish tartibi",
    words: [
      // Jobs, starting a business, and running work (Kasblar, ish boshlash va yuritish)
      { en: "hairdresser", uz: "sartarosh (soch kesadigan va turmaklaydigan usta)" },
      { en: "set up", uz: "tashkil qilmoq / ish boshlamoq (masalan: set up a business)" },
      { en: "run", uz: "boshqarmoq / yuritmoq (kompaniya, do'kon yoki loyihani)" },
      { en: "secretary", uz: "kotib / kotiba (ish yuritish va uchrashuvlarga yordam beruvchi xodim)" },

      // Earning and making money (Pul topish)
      { en: "earn", uz: "mehnat qilib pul topmoq (maosh yoki daromad olmoq)" },
      { en: "make", uz: "pul topmoq / ishlab topmoq (masalan: make money)" },

      // Hours and time away from work (Ish soatlari va dam olish)
      { en: "fixed hours", uz: "belgilangan aniq ish soatlari" },
      { en: "extra time", uz: "qo'shimcha vaqt" },
      { en: "paid holiday", uz: "haq to'lanadigan ta'til" }
    ]
  },
  {
    id: "a2-applying-for-jobs-and-work-changes",
    level: "A2",
    icon: "📝",
    title: "Applying for jobs, pay rises & leaving work",
    uzTitle: "Ishga kirish, maosh oshishi va ish o'zgarishlari",
    words: [
      // Job applications, interviews, and people (Ariza, suhbat va xodim)
      { en: "apply for", uz: "ishga yoki o'ringa ariza topshirmoq (masalan: apply for a job)" },
      { en: "application", uz: "ariza / murojaat (ishga kirish arizasi)" },
      { en: "interview", uz: "suhbat / ishga kirish intervyusi" },
      { en: "employee", uz: "xodim / ishchi (kompaniyada ishlovchi odam)" },
      { en: "employer", uz: "ish beruvchi (odamlarni ishga oluvchi shaxs yoki kompaniya)" },

      // Experience, pay rise, and success (Tajriba, maosh oshishi va muvaffaqiyat)
      { en: "experience", uz: "ish tajribasi yoki hayotiy tajriba" },
      { en: "pay rise", uz: "maoshning oshirilishi (BrE: pay rise, AmE: raise)" },
      { en: "owner", uz: "ega / xo'jayin (biznes yoki mulk egasi)" },
      { en: "succeed", uz: "muvaffaqiyatga erishmoq / maqsadiga yetmoq" },

      // Quitting and being out of work (Ishdan ketish va ishsiz qolish)
      { en: "quit a job", uz: "ishni tashlamoq / ishdan ketmoq" },
      { en: "out of work", uz: "ishsiz / vaqtincha ishsiz yurgan" }
    ]
  },
  {
    id: "a2-office-equipment-colleagues-and-tasks",
    level: "A2",
    icon: "🖨️",
    title: "Office equipment, colleagues & daily tasks",
    uzTitle: "Ofis texnikasi, hamkasblar va kundalik vazifalar",
    words: [
      // Office machines and boards (Ofis texnikasi va e'lon taxtasi)
      { en: "noticeboard", uz: "e'lonlar taxtasi (devorga osiladigan)" },
      { en: "photocopier", uz: "nusxa ko'chirish apparati / kseroks" },
      { en: "calculator", uz: "kalkulyator / hisoblagich" },

      // People and attendance (Hamkasblar va davomat)
      { en: "colleagues", uz: "hamkasblar / birga ishlaydigan odamlar" },
      { en: "absent", uz: "kelmagan / ishda yoki darsda yo'q" },

      // Organising work, appointments, and paperwork (Ishni tashkil qilish va hujjatlar)
      { en: "arrange", uz: "rejalashtirmoq / kelishib qo'ymoq (uchrashuv yoki tadbirni)" },
      { en: "make appointments", uz: "uchrashuv yoki qabul vaqtini belgilamoq" },
      { en: "attend", uz: "qatnashmoq / ishtirok etmoq (majlis yoki tadbirda)" },
      { en: "organise", uz: "tashkil qilmoq / tartibga solmoq" },
      { en: "paperwork", uz: "qog'ozbozlik / hujjatlar bilan ishlash (sanalmaydigan ot)" },
      { en: "loads of", uz: "juda ko'p / bir talay (norasmiy: loads of work / emails)" }
    ]
  },
  {
    id: "a2-company-operations-clients-and-goals",
    level: "A2",
    icon: "🏢",
    title: "Company operations, staff & clients",
    uzTitle: "Kompaniya faoliyati, xodimlar va mijozlar",
    words: [
      // Setting up and staff (Tashkil etish va mutaxassislar)
      { en: "firm", uz: "firma / kompaniya (ko'proq huquq, moliya yoki xizmat sohasida)" },
      { en: "set up", uz: "tashkil etmoq / asos solmoq (kompaniya yoki biznesni)" },
      { en: "employee", uz: "xodim / ishchi" },
      { en: "accountants", uz: "buxgalterlar / hisobchilar" },
      { en: "experts", uz: "mutaxassislar / ekspertlar" },

      // Quality, delivery, and clients (Sifat, yetkazib berish va mijozlar)
      { en: "quality", uz: "sifat" },
      { en: "deliver", uz: "yetkazib bermoq (tovar yoki xizmatni mijozga)" },
      { en: "client", uz: "mijoz (xizmat ko'rsatiladigan shaxs yoki tashkilot)" },

      // Aims, achievements, and attention (Maqsad, erishish va e'tibor)
      { en: "aim", uz: "maqsad (ot) / maqsad qilib qo'ymoq (fe'l)" },
      { en: "achieve", uz: "erishmoq / qo'lga kiritmoq (maqsad yoki natijaga)" },
      { en: "attention", uz: "e'tibor / diqqat (masalan: attract attention — e'tiborni tortmoq)" }
    ]
  },
  {
    id: "a2-business-numbers-profit-and-loss",
    level: "A2",
    icon: "💰",
    title: "Sales changes, profit & loss",
    uzTitle: "Sotuv o'zgarishlari, foyda va zarar",
    words: [
      // Rising, falling, and staying steady (O'sish, pasayish va o'zgarmaslik)
      { en: "rise", uz: "ko'tarilmoq / oshmoq (yoki o'sish)" },
      { en: "increase", uz: "oshmoq / ko'paytirmoq (yoki o'sish)" },
      { en: "fall", uz: "tushmoq / pasaymoq (yoki pasayish)" },
      { en: "decrease", uz: "kamaymoq / kamaytirmoq (yoki kamayish)" },
      { en: "stay the same", uz: "o'zgarmay qolmoq / bir xil darajada turmoq" },
      { en: "by", uz: "...ga (farq miqdorini ko'rsatadi: rose by 5%)" },

      // Profit, loss, and payments (Foyda, zarar va to'lovlar)
      { en: "profit", uz: "foyda / sof daromad" },
      { en: "make a profit", uz: "foyda ko'rmoq / daromad qilmoq" },
      { en: "make a loss", uz: "zarar ko'rmoq / foydadan kam pul topmoq" },
      { en: "percentage", uz: "foiz / ulush" },
      { en: "charge", uz: "haq olmoq / narx belgilamoq (xizmat yoki kredit uchun)" },
      { en: "pay back", uz: "qarzni qaytarmoq / to'lab bermoq" }
    ]
  },
  {
    id: "a2-skiing-sailing-and-fitness",
    level: "A2",
    icon: "⛷️",
    title: "Skiing, sailing, fitness & outdoor leisure",
    uzTitle: "Chang'i, yelkanli sport, fitnes va tabiatda dam olish",
    words: [
      // Skiing and sailing (Chang'i uchish va yelkanli suzish)
      { en: "skiing", uz: "chang'i sporti / chang'ida uchish" },
      { en: "skier", uz: "chang'ichi" },
      { en: "skis", uz: "chang'ilar (birlikda: ski)" },
      { en: "ski slopes", uz: "chang'i trassalari / tog' nishablari" },
      { en: "sailing", uz: "yelkanli qayiqda suzish / yelkanli sport" },
      { en: "sailor", uz: "dengizchi / yelkanli qayiq boshqaruvchisi" },
      { en: "sail", uz: "yelkanli qayiqda suzmoq" },

      // Leisure, gym, and staying fit (Faol hordiq, zal va jismoniy shakl)
      { en: "jogging", uz: "sekin yugurish / yugurib mashq qilish" },
      { en: "camping", uz: "chodirda yashash / tabiatda lager qurib dam olish" },
      { en: "tent", uz: "chodir / palatka" },
      { en: "going to the gym", uz: "sport zaliga borish" },
      { en: "work out", uz: "sport bilan shug'ullanmoq / zalda mashq qilmoq" },
      { en: "keep fit", uz: "jismoniy formada bo'lmoq / sog'lom va tetik yurmoq" },
      { en: "yoga", uz: "yoga" },

      // Match roles (O'yin rollari)
      { en: "goalkeeper", uz: "darvozabon" },
      { en: "match", uz: "o'yin / musobaqa" }
    ]
  },
  {
    id: "a2-competitions-matches-and-results",
    level: "A2",
    icon: "🏅",
    title: "Competitions, matches & results",
    uzTitle: "Musobaqalar, uchrashuvlar va natijalar",
    words: [
      // Participating and competing (Qatnashish va bellashish)
      { en: "competition", uz: "musobaqa / bellashuv" },
      { en: "individual", uz: "yakka tartibdagi / shaxsiy (masalan: individual sport)" },
      { en: "take part in", uz: "qatnashmoq / ishtirok etmoq (musobaqa yoki tadbirda)" },
      { en: "play against", uz: "qarshi o'ynamoq (raqib jamoa yoki o'yinchiga)" },

      // Results, trophies, and roles (Natijalar, kubok va rollar)
      { en: "beat", uz: "yutmoq / ustun kelmoq (raqibni: beat the other team)" },
      { en: "result", uz: "natija / o'yin yakuni" },
      { en: "cup", uz: "kubok (g'olibga beriladigan sovrin yoki musobaqa)" },
      { en: "final", uz: "final / hal qiluvchi oxirgi o'yin" },
      { en: "captain", uz: "sardor / jamoa kapitani" },
      { en: "champion", uz: "chempion / musobaqa g'olibi" },
      { en: "loser", uz: "mag'lub / yutqazgan tomon" },
      { en: "goal", uz: "gol / darvozaga kiritilgan to'p" }
    ]
  },
  {
    id: "a2-books-films-creators-and-genres",
    level: "A2",
    icon: "📚",
    title: "Books, films, creators & genres",
    uzTitle: "Kitoblar, filmlar, ijodkorlar va janrlar",
    words: [
      // Creators, poetry, and history (Muallif, rejissyor, she'riyat va davr)
      { en: "author", uz: "muallif / yozuvchi" },
      { en: "film director", uz: "kinorejissyor / filmni suratga oluvchi bosh rahbar" },
      { en: "novel", uz: "roman (uzun badiiy kitob)" },
      { en: "poet", uz: "shoir" },
      { en: "poem", uz: "she'r" },
      { en: "century", uz: "asr / yuz yillik davr (masalan: 19th century)" },

      // Film genres, entertainment, and preferences (Kino janrlari, hordiq va istak)
      { en: "horror film", uz: "qo'rqinchli film / dahshatli kino" },
      { en: "romantic comedy", uz: "romantik komediya (ham kulgili, ham sevgi haqidagi film)" },
      { en: "entertainment", uz: "ko'ngilochar mashg'ulot / o'yin-kulgi va tomosha" },
      { en: "fancy", uz: "xohlamoq / ko'ngli tusamoq (norasmiy: Do you fancy watching a film?)" },
      { en: "main character", uz: "bosh qahramon" }
    ]
  },
  {
    id: "a2-music-tastes-players-and-releases",
    level: "A2",
    icon: "🎸",
    title: "Music tastes, players, stage arts & albums",
    uzTitle: "Musiqa didi, sozandalar, sahna san'ati va albomlar",
    words: [
      // Taste and genres (Musiqiy did va janrlar)
      { en: "taste in", uz: "...borasidagi did (masalan: taste in music — musiqiy did)" },
      { en: "folk music", uz: "xalq musiqasi / milliy an'anaviy musiqa" },

      // Everyday players and instruments (Kundalik sozandalar va cholg'ular)
      { en: "pianist", uz: "pianinochi" },
      { en: "guitarist", uz: "gitarachi" },
      { en: "drummer", uz: "barabanchi / nog'orachi" },
      { en: "keyboard", uz: "sintezator / elektron klavishli cholg'u" },
      { en: "keyboard player", uz: "sintezatorchi / klavishchi" },
      { en: "violin", uz: "skripka" },
      { en: "violinist", uz: "skripkachi" },

      // Opera and ballet (Opera va balet)
      { en: "opera", uz: "opera (musiqali teatr asari)" },
      { en: "opera singer", uz: "opera xonandasi" },
      { en: "ballet", uz: "balet (klassik raqs san'ati)" },
      { en: "ballet dancer", uz: "balet raqqosi / balerina" },

      // Releases and digital music (Albomlar va raqamli musiqa)
      { en: "album", uz: "albom (bir nechta qo'shiqlardan iborat to'plam)" },
      { en: "single", uz: "singl / alohida chiqarilgan bitta qo'shiq" },
      { en: "track", uz: "trek / albomdagi alohida musiqa yoki qo'shiq" },
      { en: "download", uz: "yuklab olmoq (internetdan musiqa yoki faylni)" },
      { en: "concert", uz: "konsert" }
    ]
  },
  {
    id: "a2-parades-displays-and-dressing-up",
    level: "A2",
    icon: "🎭",
    title: "Parades, displays & festive traditions",
    uzTitle: "Paradlar, namoyishlar va bayramona odatlar",
    words: [
      // Public shows, locations, and scale (Namoyishlar, joy va ko'lam)
      { en: "display", uz: "namoyish / tomosha (masalan: a fireworks display — mushakbozlik tomoshasi)" },
      { en: "parade", uz: "parad / ko'cha bo'ylab tantanali yurish" },
      { en: "harbour", uz: "bandargoh / port (kemalar to'xtaydigan ko'rfaz)" },
      { en: "up to", uz: "...gacha (son yoki miqdor chegarasi: up to 10,000 people)" },
      { en: "crowd", uz: "olomon / ko'p sonli odamlar to'plami" },

      // Traditions, outfits, and good luck (An'ana, maxsus kiyim va omad)
      { en: "traditional", uz: "an'anaviy / milliy" },
      { en: "dress up", uz: "bayramona yoki maxsus libos kiymoq / yasanmoq" },
      { en: "costume", uz: "maxsus libos / milliy yoki bayram kiyimi" },
      { en: "bring luck", uz: "omad keltirmoq (masalan: bring them luck — ularga omad keltirmoq)" }
    ]
  },
  {
    id: "a2-holiday-types-online-booking-and-facilities",
    level: "A2",
    icon: "🏖️",
    title: "Holiday types, online booking & hotel facilities",
    uzTitle: "Ta'til turlari, onlayn band qilish va mehmonxona qulayliklari",
    words: [
      // Holiday types (Ta'til va hordiq turlari)
      { en: "family holiday", uz: "oilaviy ta'til / oila bilan dam olish" },
      { en: "beach holiday", uz: "sohilbo'yi ta'tili / dengiz bo'yida dam olish" },
      { en: "skiing holiday", uz: "chang'i ta'tili / tog'da chang'i uchish safari" },
      { en: "adventure holiday", uz: "sarguzashtli ta'til (tog'ga chiqish, rafting va faol sayohat)" },
      { en: "weekend break", uz: "dam olish kunlaridagi qisqa sayohat" },

      // Online booking, reviews, and hotel stay (Onlayn bron, sharhlar va mehmonxona)
      { en: "book online", uz: "internet orqali band qilmoq / bron qilmoq" },
      { en: "reviews", uz: "sharhlar / avvalgi mehmonlarning fikr va baholari" },
      { en: "central heating", uz: "markaziy isitish tizimi" },
      { en: "air conditioning", uz: "konditsioner / havo sovutish tizimi" },
      { en: "reception", uz: "qabulxona / mehmonxonada ro'yxatga olish joyi" },
      { en: "check in", uz: "mehmonxonaga joylashmoq / ro'yxatdan o'tmoq" },
      { en: "check out", uz: "mehmonxonadan chiqib ketmoq / kalitni topshirib hisob-kitob qilmoq" },
      { en: "guest", uz: "mehmon (mehmonxonada yashovchi mijoz)" }
    ]
  },
  {
    id: "a2-airport-check-in-boarding-and-flight",
    level: "A2",
    icon: "🛂",
    title: "Airport check-in, boarding & flight process",
    uzTitle: "Aeroportda ro'yxatdan o'tish, chiqish va parvoz jarayoni",
    words: [
      // Departures, check-in, and luggage (Jo'nash jadvali, ro'yxatdan o'tish va yuk)
      { en: "departures board", uz: "jo'nashlar tablosi / reyslar jadvali ekrani" },
      { en: "flight number", uz: "reys raqami (masalan: HY 101)" },
      { en: "destination", uz: "boriladigan manzil / parvoz nuqtasi" },
      { en: "check-in / check-in desk", uz: "ro'yxatdan o'tish / yo'lovchi va yukni ro'yxatga olish peshtaxtasi" },
      { en: "weigh", uz: "tarozida tortmoq / og'irligini o'lchamoq (yukni)" },
      { en: "hand luggage", uz: "qo'l yuki (samolyot saloniga olib chiqiladigan kichik sumka)" },
      { en: "trolley", uz: "yuk aravachasi (aeroport yoki supermarket aravachasi)" },

      // Security, boarding, and flight stages (Nazorat, samolyotga chiqish va parvoz)
      { en: "boarding card", uz: "samolyotga chiqish taloni" },
      { en: "passport control", uz: "pasport nazorati" },
      { en: "check your passport", uz: "pasportingizni tekshirmoq" },
      { en: "duty free", uz: "bojsiz savdo do'koni (aeroportdagi soliqsiz do'kon)" },
      { en: "board the plane", uz: "samolyotga chiqmoq / bortga ko'tarilmoq" },
      { en: "announcement", uz: "e'lon / aeroport yoki samolyotdagi ovozli xabar" },
      { en: "delays", uz: "kechikishlar (reysning belgilangan vaqtdan kech qolishi)" },
      { en: "take off", uz: "havoga ko'tarilmoq / uchib ketmoq (samolyot haqida)" },
      { en: "land", uz: "yerga qo'nmoq (samolyot haqida)" }
    ]
  },
  {
    id: "a2-hotels-check-in-and-restaurant-orders",
    level: "A2",
    icon: "🛎️",
    title: "Hotels, check-in & restaurant dining",
    uzTitle: "Mehmonxonalar, ro'yxatdan o'tish va restoranda ovqatlanish",
    words: [
      // Hotel amenities and rooms (Mehmonxona sharoitlari va xonalar)
      { en: "internet access", uz: "internetga ulanish imkoniyati / Wi-Fi" },
      { en: "parking", uz: "avtoturargoh / mashina qo'yish joyi" },
      { en: "single", uz: "bir kishilik xona (single room)" },
      { en: "double", uz: "ikki kishilik bitta katta karavotli xona (double room)" },
      { en: "available", uz: "bo'sh / mavjud (foydalanish uchun tayyor)" },

      // Reception, check-in, and stay (Qabulxona, joylashish va qolish)
      { en: "at reception", uz: "qabulxonada / mehmonxonada ro'yxatga olish joyida" },
      { en: "check in", uz: "mehmonxonaga kelib joylashmoq / ro'yxatdan o'tmoq" },
      { en: "stay", uz: "mehmonxonada qolmoq / yashamoq" },
      { en: "check out", uz: "mehmonxonadan ketishda hisob-kitob qilib kalitni topshirmoq" },
      { en: "buffet", uz: "shved stoli / o'z-o'ziga xizmat ko'rsatish dasturxoni" },

      // Restaurants and ordering (Restoran va buyurtma berish)
      { en: "book a table", uz: "restorandan stol band qilmoq" },
      { en: "menu", uz: "taomnoma / menyu" },
      { en: "order", uz: "buyurtma bermoq (taom yoki ichimlik)" },
      { en: "bill", uz: "hisob varaqasi / to'lov cheki" }
    ]
  },
  {
    id: "a2-cafes-drinks-pastries-and-sizes",
    level: "A2",
    icon: "☕",
    title: "Cafes: drinks, pastries & serving options",
    uzTitle: "Kafelar: ichimliklar, shirinliklar va buyurtma turlari",
    words: [
      // Popular cafe drinks (Ommabop kafe ichimliklari)
      { en: "cappuccino", uz: "kapuchino (ustida ko'pikli sut bo'lgan qahva)" },
      { en: "latte", uz: "latte (ko'p sutli yumshoq qahva)" },
      { en: "black coffee", uz: "qora qahva (sutsiz va qaymoqsiz)" },
      { en: "smoothie", uz: "smuzi (meva va sut yoki yogurt bilan tayyorlangan quyuq ichimlik)" },

      // Snacks and sweet treats (Yengil tamaddilar va shirinliklar)
      { en: "crisps", uz: "chips / qarsildoq kartoshka bo'laklari" },
      { en: "muffin", uz: "maffin (yumshoq kichik keks)" },
      { en: "cupcake", uz: "kapkeyk (usti kremli kichik pirojniy)" },
      { en: "croissant", uz: "kruassan (yarim oy shaklidagi qatlama fransuz bulochkasi)" },

      // Sizes, dietary options, and eating in/out (Hajm, parhez va buyurtma usuli)
      { en: "regular", uz: "o'rtacha hajmdagi (ichimlik yoki porsiya o'lchami)" },
      { en: "large", uz: "katta hajmdagi" },
      { en: "take away", uz: "o'zi bilan olib ketish (kafeda o'tirmasdan)" },
      { en: "to have in", uz: "kafening o'zida o'tirib yeyish yoki ichish uchun" },
      { en: "vegetarian", uz: "vegetarian / go'shtsiz (faqat o'simlik va sut mahsulotlaridan)" },
      { en: "counter", uz: "peshtaxta / buyurtma beriladigan va to'lanadigan joy" }
    ]
  },
  {
    id: "a2-sightseeing-places-and-activities",
    level: "A2",
    icon: "🗺️",
    title: "Sightseeing, landmarks & holiday activities",
    uzTitle: "Diqqatga sazovor joylar va sayohat mashg'ulotlari",
    words: [
      // Landmarks, guidebooks, and souvenirs (Obidalar, yo'lko'rsatkich va esdaliklar)
      { en: "sightseeing", uz: "diqqatga sazovor joylarni tomosha qilish / shahar aylanish" },
      { en: "fountain", uz: "favvora / fontan" },
      { en: "statue", uz: "haykal / monument" },
      { en: "guidebook", uz: "sayyohlar uchun yo'lko'rsatkich kitob" },
      { en: "souvenir", uz: "esdalik sovg'asi / suvenir (sayohatdan olinadigan)" },

      // Exploring and enjoying the trip (Kezish va ta'tildan zavqlanish)
      { en: "explore", uz: "o'rganmoq / yangi joylarni aylanib kashf qilmoq" },
      { en: "have a look round", uz: "atrofni aylanib ko'zdan kechirmoq / tomosha qilmoq" },
      { en: "get lost", uz: "adashib qolmoq / yo'lni yo'qotib qo'ymoq" },
      { en: "have a lovely time", uz: "vaqtni juda maroqli va ajoyib o'tkazmoq" },
      { en: "tourist", uz: "sayyoh / turist" }
    ]
  },
  {
    id: "a2-seaside-resorts-activities-and-sunbathing",
    level: "A2",
    icon: "🏖️",
    title: "Seaside resorts, beach activities & sunbathing",
    uzTitle: "Dengiz kurortlari, sohil o'yinlari va quyoshda toblanish",
    words: [
      // Seaside places and beaches (Sohilbo'yi joylari)
      { en: "coast", uz: "dengiz qirg'og'i / sohilbo'yi hududi" },
      { en: "seaside resort", uz: "dengiz bo'yidagi dam olish maskani / kurort shaharcha" },
      { en: "sandy", uz: "qumli / qum bilan qoplangan (masalan: a sandy beach)" },

      // Water sports and beach activities (Suv sporti va plyaj mashg'ulotlari)
      { en: "surfing", uz: "serfing (maxsus taxtada katta to'lqinlar ustida uchish)" },
      { en: "diving", uz: "suv ostiga sho'ng'ish / dayving" },
      { en: "play volleyball", uz: "voleybol o'ynamoq (masalan: beach volleyball)" },
      { en: "go for a swim", uz: "cho'milgani bormoq / bir oz suzib kelmoq" },

      // Sunbathing and essentials (Quyoshda toblanish va kerakli buyumlar)
      { en: "sunbathe", uz: "quyoshda toblanmoq / oftobda yotmoq" },
      { en: "sunbathing", uz: "quyoshda toblanish jarayoni" },
      { en: "suntan", uz: "quyoshda qorayish / badanga tushgan qoramtir rang" },
      { en: "sun cream", uz: "quyoshdan saqlovchi krem" },
      { en: "sunglasses", uz: "quyoshdan saqlovchi ko'zoynak" }
    ]
  },
  {
    id: "a2-press-articles-and-tv-programmes",
    level: "A2",
    icon: "📰",
    title: "Press, articles, reporters & TV programmes",
    uzTitle: "Matbuot, maqolalar, muxbirlar va teledasturlar",
    words: [
      // Newspapers, articles, and journalists (Gazetalar, maqolalar va jurnalistlar)
      { en: "article", uz: "maqola (gazeta, jurnal yoki saytdagi yozma material)" },
      { en: "headline", uz: "sarlavha (gazeta maqolasining katta harflar bilan yozilgan nomi)" },
      { en: "reporter", uz: "muxbir / voqea joyidan xabar tayyorlovchi jurnalist" },
      { en: "journalist", uz: "jurnalist / matbuot, TV yoki radio uchun yangilik yozuvchi mutaxassis" },
      { en: "advert", uz: "reklama / qisqa e'lon" },

      // TV programmes, channels, and celebrities (Teledasturlar, kanallar va mashhurlar)
      { en: "the weather forecast", uz: "ob-havo ma'lumoti / ob-havo bashorati" },
      { en: "documentary", uz: "hujjatli film / haqiqiy voqealar, tabiat yoki tarix haqidagi ko'rsatuv" },
      { en: "a series", uz: "serial / bir necha qismdan iborat teledastur yoki kino" },
      { en: "celebrity", uz: "mashhur shaxs / kino, sport yoki musiqa yulduzi" },
      { en: "well-known", uz: "taniqli / ko'pchilikka yaxshi ma'lum" },
      { en: "station", uz: "radiostansiya yoki telekanal" },
      { en: "podcast", uz: "podkast / internetdan tinglanadigan audio dastur yoki suhbat" },
      { en: "interview", uz: "intervyu / savol-javob tarzidagi suhbat" }
    ]
  },
  {
    id: "a2-phoning-etiquette-availability-and-opinions",
    level: "A2",
    icon: "📲",
    title: "Phone conversations, availability & opinions",
    uzTitle: "Telefon suhbati, mavjudlik va fikr bildirish",
    words: [
      // Starting and identifying a call (Qo'ng'iroqni boshlash va o'zini tanishtirish)
      { en: "could I speak to", uz: "...bilan gaplashsam maylimi? (muloyim murojaat)" },
      { en: "who's calling", uz: "kim qo'ng'iroq qilyapti? / kim bilan gaplashyapman?" },
      { en: "my name is", uz: "mening ismim ... (o'zini tanishtirish)" },
      { en: "is that ...", uz: "bu ...mi? (telefonda suhbatdoshni aniqlash)" },
      { en: "it's ...", uz: "bu menman / bu ... (telefonda o'zini aytish)" },

      // Returning calls, busy lines, and numbers (Qayta qo'ng'iroq, bandlik va raqamlar)
      { en: "phone back", uz: "qaytib qo'ng'iroq qilmoq" },
      { en: "engaged", uz: "band / liniya boshqa suhbat bilan band" },
      { en: "out", uz: "uyda yoki joyida yo'q / tashqariga chiqib ketgan" },
      { en: "emergency number", uz: "favqulodda yordam raqami (tez yordam, o't o'chirish, politsiya)" },

      // Frequency and stating opinions (Takroriylik va fikr bildirish)
      { en: "mostly", uz: "ko'pincha / asosan" },
      { en: "mainly", uz: "asosan / eng ko'p darajada" },
      { en: "in my opinion", uz: "mening fikrimcha / menimcha" }
    ]
  },
  {
    id: "a2-computer-actions-keys-and-peripherals",
    level: "A2",
    icon: "🖱️",
    title: "Computer keys, actions, menus & accessories",
    uzTitle: "Klaviatura tugmalari, kompyuter amallari, menyu va qurilmalar",
    words: [
      // Logging in and out (Tizimga kirish va chiqish)
      { en: "username", uz: "foydalanuvchi nomi / login" },
      { en: "log in / on", uz: "tizimga kirmoq / akkauntga kirish" },
      { en: "log out / off", uz: "tizimdan chiqmoq / akkauntdan chiqish" },
      { en: "exit", uz: "dastur yoki oynadan chiqmoq" },

      // Keys, mouse, and interface (Tugmalar, sichqoncha va interfeys)
      { en: "enter", uz: "Enter tugmasi / buyruqni tasdiqlash yoki yangi qatorga o'tish" },
      { en: "escape key", uz: "Escape (Esc) tugmasi / amalni bekor qilish tugmasi" },
      { en: "spacebar", uz: "probel tugmasi / so'zlar orasida bo'sh joy qoldiruvchi tugma" },
      { en: "mouse mat", uz: "sichqoncha gilamchasi / tagligi" },
      { en: "double-click", uz: "ikki marta bosmoq (sichqoncha tugmasini tez ikki marta bosish)" },
      { en: "icon", uz: "belgi / ekrandagi kichik rasm-yorliq" },
      { en: "file menu", uz: "Fayl menyusi" },

      // Editing files and devices (Fayllarni tahrirlash va qo'shimcha qurilmalar)
      { en: "create", uz: "yaratmoq / yangi fayl yoki papka ochmoq" },
      { en: "cut", uz: "kesib olmoq (matn yoki faylni boshqa joyga ko'chirish uchun)" },
      { en: "copy", uz: "nusxa olmoq" },
      { en: "paste", uz: "joylashtirmoq / qo'ymoq (nusxa olingan yoki kesilgan narsani)" },
      { en: "memory stick", uz: "fleshka / USB xotira qurilmasi" },
      { en: "webcam", uz: "veb-kamera / videoaloqa kamerasi" },
      { en: "microphone", uz: "mikrofon" }
    ]
  },
  {
    id: "a2-email-browsing-online-shopping-and-blogs",
    level: "A2",
    icon: "🛒",
    title: "Email replies, browsing, online shopping & blogs",
    uzTitle: "Xatlarga javob berish, saytlar, onlayn xarid va bloglar",
    words: [
      // Email habits and attachments (Pochta odatlari va biriktirilgan fayllar)
      { en: "reply to", uz: "javob bermoq / javob yozmoq (xat yoki xabarga)" },
      { en: "regularly", uz: "muntazam ravishda / doimiy" },
      { en: "attachment", uz: "biriktirilgan fayl (elektron xatga qo'shib yuboriladigan hujjat yoki rasm)" },
      { en: "dot", uz: "nuqta (veb-manzil yoki elektron pochtada, masalan: .com)" },

      // Going online, searching, and media (Internetga chiqish, qidiruv va media)
      { en: "on the internet", uz: "internetda / internet tarmog'ida" },
      { en: "go online", uz: "internetga kirmoq / tarmoqqa ulanmoq" },
      { en: "browser", uz: "brauzer (saytlarni ochuvchi dastur, masalan: Chrome, Safari)" },
      { en: "do an internet search", uz: "internetda qidiruv o'tkazmoq / biror narsani qidirib topmoq" },
      { en: "video clip", uz: "videorolik / qisqa video" },

      // Online shopping and blogging (Onlayn savdo va blog yuritish)
      { en: "item", uz: "mahsulot / buyum (sayt yoki savatdagi alohida narsa)" },
      { en: "add to basket / bag", uz: "savatga qo'shmoq (onlayn do'konda)" },
      { en: "checkout", uz: "to'lov va buyurtmani rasmiylashtirish bo'limi" },
      { en: "blog", uz: "blog / shaxsiy yoki mavzuli onlayn kundalik sayt" },
      { en: "blogger", uz: "bloger / blog yurituvchi muallif" }
    ]
  },
  {
    id: "a2-politics-parties-leaders-and-government-actions",
    level: "A2",
    icon: "🗳️",
    title: "Political parties, leaders & government actions",
    uzTitle: "Siyosiy partiyalar, rahbarlar va hukumat faoliyati",
    words: [
      // Elections, parties, and leadership (Saylov, partiya va boshqaruv)
      { en: "general election", uz: "umumxalq saylovi (butun mamlakat bo'ylab o'tkaziladigan saylov)" },
      { en: "elect", uz: "saylamoq / ovoz berib tanlamoq" },
      { en: "political party", uz: "siyosiy partiya" },
      { en: "Prime Minister", uz: "Bosh vazir / hukumat rahbari" },
      { en: "power", uz: "hokimiyat / siyosiy kuch va vakolat" },
      { en: "powerful", uz: "kuchli / katta ta'sir va hokimiyatga ega" },
      { en: "in power", uz: "hokimiyat tepasida / davlatni boshqarayotgan holatda" },

      // Beliefs, public services, and fairness (Qarashlar, ta'minot va adolat)
      { en: "believe in", uz: "...ga ishonmoq / biror g'oya yoki qadriyat tarafdori bo'lmoq" },
      { en: "provide", uz: "ta'minlamoq / yetkazib bermoq (ta'lim, tibbiyot yoki yordam bilan)" },
      { en: "unfair", uz: "adolatsiz / nohaq" },
      { en: "cut", uz: "qisqartirmoq / kamaytirmoq (byudjet, xarajat yoki soliqlarni)" },
      { en: "equally", uz: "teng ravishda / bir xilda va adolatli tarzda" }
    ]
  },
  {
    id: "a2-global-warming-drought-and-energy-saving",
    level: "A2",
    icon: "♻️",
    title: "Global warming, drought, recycling & saving energy",
    uzTitle: "Global isish, qurg'oqchilik, qayta ishlash va energiyani tejash",
    words: [
      // Warming, drought, and environment (Isish, qurg'oqchilik va atrof-muhit)
      { en: "global warming", uz: "global isish (yer yuzida o'rtacha haroratning ko'tarilishi)" },
      { en: "drought", uz: "qurg'oqchilik (uzoq muddat yog'ingarchilik bo'lmasligi va suv tanqisligi)" },
      { en: "environment", uz: "atrof-muhit / tabiat" },
      { en: "pollution", uz: "ifloslanish (havo, suv yoki tuproqning ifloslanishi)" },

      // Recycling, waste, and energy efficiency (Qayta ishlash, chiqindi va energiya tejamkorligi)
      { en: "recycle", uz: "qayta ishlamoq (qog'oz, shisha, plastmassa kabi chiqindilarni)" },
      { en: "waste", uz: "isrof qilmoq yoki chiqindi (suv, energiya yoki ortiqcha narsalar)" },
      { en: "save energy", uz: "energiyani tejamoq (elektr yoki issiqlikni kamroq sarflamoq)" },
      { en: "light bulb", uz: "lampochka / yoritish chirog'i" },
      { en: "energy-efficient", uz: "energiya tejaydigan / kam energiya sarflaydigan" }
    ]
  },
  {
    id: "a2-the-physical-world",
    level: "A2",
    icon: "🏔️",
    title: "The physical world",
    uzTitle: "Tabiiy geografiya va yer yuzasi",
    words: [
      { en: "surface", uz: "sirt / yuza" },
      { en: "earth", uz: "yer / yer shari / tuproq" },
      { en: "cover", uz: "qoplamoq / ustini yopmoq" },
      { en: "covered in", uz: "...bilan qoplangan (masalan: covered in snow/ice)" },
      { en: "covering", uz: "qoplama / ustki qatlam" },
      { en: "temperature", uz: "harorat / temperatura" },
      { en: "degree / degrees", uz: "daraja (harorat birligi, masalan: 20 degrees)" },
      { en: "minus", uz: "minus / noldan past (masalan: minus five degrees)" },
      { en: "plus", uz: "plyus / noldan yuqori" },
      { en: "cave", uz: "g'or" },
      { en: "over", uz: "ustidan / bo'ylab / ...dan ortiq" },
      { en: "canal", uz: "kanal (sun'iy suv yo'li)" },
      { en: "waterfall", uz: "sharshara" },
      { en: "rainforest", uz: "tropik yomg'irli o'rmon" },
      { en: "ocean", uz: "okean" },
      { en: "sea", uz: "dengiz" },
      { en: "distance", uz: "masofa" },
      { en: "north", uz: "shimol / shimoliy" },
      { en: "south", uz: "janub / janubiy" },
      { en: "east", uz: "sharq / sharqiy" },
      { en: "west", uz: "g'arb / g'arbiy" },
      { en: "north-west", uz: "shimoli-g'arb" },
      { en: "north-east", uz: "shimoli-sharq" },
      { en: "south-west", uz: "janubi-g'arb" },
      { en: "south-east", uz: "janubi-sharq" },
      { en: "in the south / west", uz: "janubda / g'arbda (hudud ichida)" },
      { en: "valley", uz: "vodiy" },
      { en: "mountain range", uz: "tog' tizmasi" },
      { en: "desert", uz: "cho'l" }
    ]
  },
  {
    id: "a2-conflict-attack-defence-and-escape",
    level: "A2",
    icon: "🛡️",
    title: "Conflict: attack, defence, weapons & escape",
    uzTitle: "To'qnashuv: hujum, mudofaa, qurollar va qochish",
    words: [
      // Attack, defence, and enemies (Hujum, himoya va dushman)
      { en: "attack", uz: "hujum qilmoq / hamla qilmoq (yoki hujum)" },
      { en: "defend", uz: "mudofaa qilmoq / hujumdan himoya qilmoq" },
      { en: "protect", uz: "himoya qilmoq / xavf-xatardan asramoq" },
      { en: "enemy", uz: "dushman / qarshi tomondagi raqib kuchlar" },

      // Weapons, shooting, and hiding (Qurol, otishma va yashirinish)
      { en: "carry a gun", uz: "qurol ko'tarib yurmoq / qurollangan bo'lmoq" },
      { en: "bomb", uz: "bomba / portlovchi qurilma" },
      { en: "shoot", uz: "o'q uzmoq / otmoq (quroldan)" },
      { en: "hide", uz: "yashirinmoq / berkinmoq" },
      { en: "escape", uz: "qochmoq / asirlik yoki xavfdan qutulib chiqmoq" },
      { en: "search", uz: "qidirmoq / tintuv qilmoq (odam yoki binoni tekshirmoq)" }
    ]
  },
  {
    id: "a2-time-prepositions-duration-and-punctuality",
    level: "A2",
    icon: "🕰️",
    title: "Time prepositions, duration & being on time",
    uzTitle: "Vaqt predloglari, davomiylik va o'z vaqtida bo'lish",
    words: [
      // Being on time and time expressions (O'z vaqtida bo'lish va vaqt iboralari)
      { en: "on time", uz: "o'z vaqtida / belgilangan aniq daqiqada (kechikmasdan)" },
      { en: "in time", uz: "vaqtida / kech qolmasdan, ulgurib (masalan: in time for the train)" },
      { en: "have time for", uz: "...uchun vaqti bo'lmoq" },
      { en: "the next time", uz: "keyingi safar / kelasi gal" },
      { en: "the last time", uz: "oxirgi marta / so'nggi safar" },
      { en: "at the same time", uz: "bir vaqtning o'zida / ayni paytda" },

      // Time prepositions and duration (Vaqt predloglari va davomiylik)
      { en: "since", uz: "...dan beri (ma'lum bir vaqt nuqtasidan boshlab, masalan: since 2020)" },
      { en: "during", uz: "davomida / mobaynida (masalan: during the lesson)" },
      { en: "by", uz: "...gacha / ko'pi bilan o'sha vaqtgacha (masalan: by Friday)" },
      { en: "take", uz: "vaqt olmoq / ketmoq (masalan: It takes us 20 minutes)" },
      { en: "last", uz: "davom etmoq (masalan: The film lasts for two hours)" },
      { en: "last long", uz: "uzoq davom etmoq / ko'pga cho'zilmoq" },

      // Past, present, and century (O'tgan, hozirgi va asr)
      { en: "recently", uz: "yaqinda / yaqin orada" },
      { en: "nowadays", uz: "hozirgi kunda / bugungi zamonda" },
      { en: "century", uz: "asr / yuz yillik davr" }
    ]
  },
  {
    id: "a2-fractions-percentages-zero-and-arithmetic",
    level: "A2",
    icon: "➗",
    title: "Fractions, percentages, zero & basic arithmetic",
    uzTitle: "Kasrlar, foizlar, nol va asosiy arifmetik amallar",
    words: [
      // Zero, negative numbers, and repeating digits (Nol, manfiy sonlar va juft raqam)
      { en: "zero", uz: "nol (harorat, hisob va matematikada)" },
      { en: "oh", uz: "nol (telefon raqamlari va xona raqamlarini aytishda)" },
      { en: "nought", uz: "nol (o'nlik kasrlarda, masalan: nought point five — 0.5)" },
      { en: "minus", uz: "minus / manfiy (harorat yoki ayirishda, masalan: minus five)" },
      { en: "double", uz: "ikki barobar / raqam aytishda ikkita bir xil raqam (masalan: double seven)" },

      // Fractions, decimals, and percentages (Kasrlar, o'nlik kasr va foiz)
      { en: "a half", uz: "yarim / ikkidan bir qism (1/2)" },
      { en: "quarter", uz: "chorak / to'rtdan bir qism (1/4)" },
      { en: "three quarters", uz: "to'rtdan uch qism (3/4)" },
      { en: "point", uz: "butun / o'nlik kasrlardagi nuqta (masalan: three point five — 3.5)" },
      { en: "per cent", uz: "foiz (yuzdan bir ulush, %)" },

      // Spoken arithmetic and calculator (Og'zaki arifmetika va kalkulyator)
      { en: "plus / and", uz: "qo'shuv / plyus (masalan: four plus two)" },
      { en: "equals / is", uz: "teng / bo'ladi (masalan: four plus two equals six)" },
      { en: "multiplied by / times", uz: "ko'paytirilgan (masalan: three times four)" },
      { en: "divided by", uz: "bo'lingan (masalan: ten divided by two)" },
      { en: "calculator", uz: "kalkulyator / hisoblagich" }
    ]
  },
  {
    id: "a2-distance-expressions-units-and-extreme-sizes",
    level: "A2",
    icon: "📏",
    title: "Distance phrases, units & extreme sizes",
    uzTitle: "Masofa iboralari, birliklar va juda katta/kichik hajmlar",
    words: [
      // Units of distance and length (Masofa va uzunlik birliklari)
      { en: "mile", uz: "milya (taxminan 1.6 kilometrga teng masofa birligi)" },
      { en: "foot", uz: "fut (taxminan 30.5 santimetrga teng uzunlik birligi)" },
      { en: "inch", uz: "dyuym (taxminan 2.54 santimetrga teng uzunlik birligi)" },

      // Everyday distance and direction expressions (Kundalik masofa va yo'nalish iboralari)
      { en: "ten minutes' walk", uz: "o'n daqiqalik piyoda yo'l" },
      { en: "just around the corner", uz: "juda yaqin joyda / burilishning shundoq orqasida" },
      { en: "(quite) a long way", uz: "ancha uzoq yo'l / olis masofa" },
      { en: "up / down", uz: "ko'cha yoki yo'l bo'ylab yuqoriga yoki pastga (masalan: just up the road)" },

      // Extreme size adjectives (Juda katta va juda kichik hajm sifatlari)
      { en: "huge", uz: "bahaybat / juda katta" },
      { en: "enormous", uz: "ulkan / nihoyatda katta" },
      { en: "giant", uz: "gigant / ulkan hajmdagi" },
      { en: "tiny", uz: "mitti / juda kichkina" }
    ]
  },
  {
    id: "a2-materials-patterns-and-object-descriptions",
    level: "A2",
    icon: "🧣",
    title: "Materials, patterns, styles & object descriptions",
    uzTitle: "Materiallar, chiziqlar, uslub va buyumlarni tasvirlash",
    words: [
      // Fabrics, metals, and derived adjectives (Matolar, metallar va yasama sifatlar)
      { en: "cotton", uz: "paxta / paxta matosi" },
      { en: "leather", uz: "charm / teri (sumka, poyabzal yoki kurtka materiali)" },
      { en: "wooden", uz: "yog'ochdan yasalgan / taxta" },
      { en: "gold", uz: "oltin / tilla (yoki tillarang)" },
      { en: "silver", uz: "kumush (yoki kumushrang)" },

      // Patterns, style, and authenticity (Naqsh, uslub va haqiqiylik)
      { en: "stripes", uz: "yo'l-yo'l chiziqlar (kiyim yoki matodagi)" },
      { en: "stylish", uz: "zamonaviy va didli / bejirim" },
      { en: "real", uz: "haqiqiy / sun'iy yoki o'yinchoq bo'lmagan (masalan: real leather)" },
      { en: "national", uz: "milliy (masalan: national dress / national flag)" },

      // Additional shapes and colour shades (Qo'shimcha shakl va rang tuslari)
      { en: "triangle", uz: "uchburchak" },
      { en: "light", uz: "och (rang haqida, masalan: light blue)" },
      { en: "dark", uz: "to'q (rang haqida, masalan: dark green)" }
    ]
  },
  {
    id: "a2-containers-packaging-slices-and-quantities",
    level: "A2",
    icon: "🥫",
    title: "Packaging, slices, bunches & everyday quantities",
    uzTitle: "Qadoqlar, bo'laklar, dasta va kundalik miqdorlar",
    words: [
      // Food packaging and containers (Oziq-ovqat qadoqlari va idishlar)
      { en: "a jar of", uz: "bir banka ... (murabbo, asal yoki qahva)" },
      { en: "a bowl of", uz: "bir kosa / bir piyola ... (sho'rva, guruch yoki salat)" },
      { en: "a packet of", uz: "bir pachka / bir o'ram ... (pechenye, choy yoki chips)" },
      { en: "a can of", uz: "bir tunuka banka ... (gazli ichimlik yoki pivo)" },
      { en: "a carton of", uz: "bir quti ... (sharbat yoki sut uchun karton qadoq)" },
      { en: "a tin of", uz: "bir konserva banka ... (baliq, loviya yoki pomidor)" },
      { en: "a bar of", uz: "bir plitka yoki bir bo'lak ... (shokolad yoki sovun)" },

      // Slices, bunches, and small/indefinite quantities (Bo'laklar, dasta va noaniq miqdor)
      { en: "a slice of", uz: "bir tilim / bir bo'lak ... (non, pishloq, tort yoki pitsa)" },
      { en: "a bunch of", uz: "bir dasta / bir shingil ... (gul, uzum, banan yoki kalit)" },
      { en: "a bit of", uz: "bir oz / bir chimdim ... (maslahat, vaqt yoki ovqat)" },
      { en: "a couple of", uz: "bir-ikkita / bir juft (taxminan ikkita)" },
      { en: "several", uz: "bir nechta (uch-to'rtta yoki undan ko'proq)" }
    ]
  },
  {
    id: "a2-excuses-cancelling-and-warm-thanks",
    level: "A2",
    icon: "🙏",
    title: "Excuses, cancelling, oversleeping & warm thanks",
    uzTitle: "Uzr keltirish, bekor qilish, uxlab qolish va samimiy minnatdorchilik",
    words: [
      // Excuses, cancelling, and oversleeping (Uzr, bekor qilish va uxlab qolish)
      { en: "excuse", uz: "uzr / bahona (kechikish yoki kelmaslik sababi)" },
      { en: "cancel", uz: "bekor qilmoq (uchrashuv, reja yoki buyurtmani)" },
      { en: "overslept", uz: "uyqudan kech turib qolgan / uxlab qolgan (kechikish sababi)" },

      // Responding to thanks and informal thanks (Minnatdorchilikka javob va norasmiy rahmat)
      { en: "not at all", uz: "hechqisi yo'q / arzimaydi (minnatdorchilikka muloyim javob)" },
      { en: "cheers", uz: "rahmat / tashakkur (do'stona va norasmiy shaklda)" },
      { en: "that is very kind of you", uz: "bu sizning juda olijanobligingiz / juda mehribonsiz" }
    ]
  },
  {
    id: "a2-granting-permission-accepting-and-preferences",
    level: "A2",
    icon: "💬",
    title: "Asking/granting permission, responding to ideas & preferences",
    uzTitle: "Ruxsat so'rash/berish, taklifga munosabat va afzal ko'rish",
    words: [
      // Permission and welcoming someone (Ruxsat va bemalollik bildirish)
      { en: "May / could I", uz: "...mumkinmi? (ruxsat so'rash)" },
      { en: "go ahead", uz: "marhamat / davom etavering / bemalol boshlang" },
      { en: "help yourself", uz: "bemalol oling / tortinmang (ovqat, ichimlik yoki narsaga nisbatan)" },

      // Suggestions, agreement, and preference (Taklif, qo'shilish va afzal ko'rish)
      { en: "we could", uz: "biz ... qilishimiz mumkin (yumshoq taklif)" },
      { en: "sounds good", uz: "yaxshi eshitilyapti / zo'r fikr (taklifga ijobiy javob)" },
      { en: "If you like", uz: "xohlasangiz / agar sizga ma'qul bo'lsa" },
      { en: "I do not mind", uz: "farqi yo'q / menga baribir (ixtiyorni suhbatdoshga qoldirish)" },
      { en: "I would rather", uz: "men ...ni afzal ko'raman / ...ganim yaxshiroq" }
    ]
  },
  {
    id: "a2-expressing-opinions-agreeing-and-countering",
    level: "A2",
    icon: "💭",
    title: "Giving opinions, agreeing & polite counter-arguments",
    uzTitle: "Fikr bildirish, rozi bo'lish va muloyim e'tiroz",
    words: [
      // Asking and stating personal opinions (Fikr so'rash va shaxsiy fikr aytish)
      { en: "How do you feel about", uz: "...ga munosabatingiz qanday? / ...haqida qanday fikrdasiz?" },
      { en: "I feel", uz: "menimcha / men shunday his qilamanki..." },
      { en: "in my opinion", uz: "mening fikrimcha / menimcha" },
      { en: "personally", uz: "shaxsan o'zim / menga kelsak" },
      { en: "I do not think it is", uz: "menimcha unday emas / bu to'g'ri deb o'ylamayman" },
      { en: "according to", uz: "...ga ko'ra / ...ning fikricha" },

      // Agreeing and polite disagreement (Rozi bo'lish va muloyim qarshi fikr)
      { en: "I totally agree (with you)", uz: "men (sizga) to'liq qo'shilaman / yuz foiz fikringizga qo'shilaman" },
      { en: "that is true, but", uz: "bu to'g'ri, lekin... (muloyim e'tiroz boshlash)" },
      { en: "I see what you mean", uz: "nima demoqchi ekanligingizni tushunib turibman" },
      { en: "absolutely right / wrong", uz: "mutlaqo haq / mutlaqo noto'g'ri" }
    ]
  },
  {
    id: "a2-preferences-agreement-responses-and-past-habits",
    level: "A2",
    icon: "⚖️",
    title: "Preferences, agreeing/disagreeing responses, interests & used to",
    uzTitle: "Afzal ko'rish, qo'shilish/qo'shilmaslik javoblari, qiziqishlar va o'tgan odat",
    words: [
      // Preferences and neutrality (Afzal ko'rish va befarqlik)
      { en: "would you prefer", uz: "...ni afzal ko'rasizmi? / qaysi birini ma'qul ko'rasiz?" },
      { en: "I would prefer to", uz: "men ...ni afzal ko'raman / ...ganim ma'qulroq" },
      { en: "I would rather", uz: "men ...ni ma'qul ko'raman / ...ganim yaxshiroq" },
      { en: "I do not mind", uz: "farqi yo'q / menga baribir" },

      // Short agreement and disagreement responses (Qisqa qo'shilish va qarshi javoblar)
      { en: "me too", uz: "men ham shunday / menga ham" },
      { en: "so do I", uz: "men ham (oddiy fe'llar bilan ijobiy javob)" },
      { en: "so am I", uz: "men ham (to be yoki davomiy shakllar bilan ijobiy javob)" },
      { en: "me neither", uz: "men ham yo'q / menga ham yo'q (inkor javob)" },
      { en: "neither am I", uz: "men ham emasman (to be bilan inkor javob)" },
      { en: "neither can I", uz: "men ham qila olmayman (can bilan inkor javob)" },

      // Interests and past habits (Qiziqishlar va o'tmishdagi odat)
      { en: "interests", uz: "qiziqishlar / mashg'ulotlar" },
      { en: "used to", uz: "ilgari ... qilardi / avvalgi odat yoki holat" }
    ]
  },
  {
    id: "a2-informal-greetings-farewells-and-special-phrases",
    level: "A2",
    icon: "🙌",
    title: "Informal greetings, farewells & everyday special expressions",
    uzTitle: "Norasmiy salom-alik, xayrlashuv va maxsus tabrik iboralari",
    words: [
      // Informal greetings and responses (Norasmiy hol-ahvol so'rash va javoblar)
      { en: "How is it going?", uz: "Ishlar qalay? / Ahvollar yaxshimi? (norasmiy)" },
      { en: "How are things?", uz: "Ishlar qanday ketyapti? / Nima gaplar?" },
      { en: "not (so) bad", uz: "yomon emas / tuzuk / bo'ladi" },
      { en: "How about you?", uz: "O'zingizda-chi? / Sizda ahvollar qalay?" },

      // Farewells and polite replies (Xayrlashish va javob qaytarish)
      { en: "take care", uz: "o'zingizni ehtiyot qiling / sog' bo'ling (xayrlashganda)" },
      { en: "cheers", uz: "xayr / rahmat (norasmiy xayrlashuv yoki minnatdorlik)" },
      { en: "same to you", uz: "sizga ham shunday / o'zingizga ham (tilak yoki tabrikka javoban)" },

      // Special occasion phrases and general terms (Maxsus vaziyat iboralari va umumiy so'zlar)
      { en: "congratulations", uz: "tabriklayman! / muborak bo'lsin!" },
      { en: "bless you", uz: "sog' bo'ling! / salomat bo'ling! (kimdir aksirganda aytiladi)" },
      { en: "stranger", uz: "notanish odam / begona kishi" },
      { en: "male", uz: "erkak / erkak jinsiga mansub" },
      { en: "female", uz: "ayol / ayol jinsiga mansub" }
    ]
  },
  {
    id: "a2-global-problems",
    level: "A2",
    icon: "🌍",
    title: "Global problems",
    uzTitle: "Global muammolar va tabiiy ofatlar",
    words: [
      { en: "natural disaster", uz: "tabiiy ofat" },
      { en: "hurricane", uz: "bo'ron / dovul" },
      { en: "snowstorm", uz: "qor bo'roni" },
      { en: "forest fire", uz: "o'rmon yong'ini" },
      { en: "earthquake", uz: "zilzila" },
      { en: "flood", uz: "suv toshqini / toshmoq" },
      { en: "crowded", uz: "gavjum / odam ko'p" },
      { en: "poor", uz: "kambag'al / nochor" },
      { en: "hungry", uz: "och / ochlikdan qiynalayotgan" },
      { en: "homeless", uz: "uysiz / boshpanasiz" },
      { en: "unemployed", uz: "ishsiz" },
      { en: "pollution", uz: "ifloslanish (havo, suv yoki yer)" },
      { en: "polluted", uz: "ifloslangan" },
      { en: "air pollution", uz: "havoning ifloslanishi" },
      { en: "war", uz: "urush" },
      { en: "on strike", uz: "ish tashlashda (norozilik sifatida)" },
      { en: "car crash", uz: "avtohalokat / mashina to'qnashuvi" },
      { en: "traffic jam", uz: "yo'l tirbandligi" },
      { en: "rush hour", uz: "tig'iz vaqt (ishga borish va qaytish payti)" }
    ]
  },
  /*---------------------------------------------a-2-end------------------------------------------------*/
  /*---------------------------------------------b-1-start------------------------------------------------*/
  {
    id: "b1-family-and-friends",
    level: "B1",
    icon: "🤝",
    title: "Relationships, family ties and social bonds",
    uzTitle: "Munosabatlar, oilaviy rishtalar va do'stona aloqalar",
    words: [
      { en: "widower", uz: "beva erkak (rafiqasi vafot etgan erkak)" },
      { en: "stepbrother / stepsister", uz: "o'gay aka-uka / o'gay opa-singil" },
      { en: "half-brother / half-sister", uz: "bir ota yoki bir onadan bo'lgan aka-uka / opa-singil" },
      { en: "extended family", uz: "keng oila (buva-buvi, amaki-tog', xola-ammalar bilan birga)" },
      { en: "in-laws", uz: "quda-andalar / qayin-bo'yinlar" },
      { en: "sibling", uz: "aka-uka yoki opa-singil (umumiy atama)" },
      { en: "divorced", uz: "ajrashgan (nikohdan)" },
      { en: "engaged", uz: "unashtirilgan" },
      { en: "bring up / raise", uz: "tarbiyalamoq / voyaga yetkazmoq" },
      { en: "drift apart", uz: "vaqt o'tishi bilan uzoqlashib ketmoq (do'stlar yoki yaqinlar haqida)" },
      { en: "fall out with", uz: "...bilan arazlashib qolmoq / kelishmovchilikka bormoq" },
      { en: "make up with", uz: "...bilan yarashib olmoq" },
      { en: "rely on / count on", uz: "...ga tayanmoq / ishonmoq" },
      { en: "supportive", uz: "qo'llab-quvvatlovchi / madad beruvchi" },
      { en: "bond", uz: "mustahkam bog'liqlik / rishta" },
      { en: "acquaintance", uz: "tanish (yaqin do'st emas, shunchaki tanish odam)" },
      { en: "companion", uz: "hamroh / sherik" },
      { en: "trust", uz: "ishonch / ishonmoq" }
    ]
  },
  {
    id: "b1-relationships",
    level: "B1",
    icon: "🤝",
    title: "Relationships, social media and everyday interactions",
    uzTitle: "Munosabatlar, ijtimoiy tarmoqlar va kundalik aloqalar",
    words: [
      { en: "good friend / best friend", uz: "yaxshi do'st / eng yaqin do'st" },
      { en: "casual acquaintance", uz: "odatiy / yuzaki tanish" },
      { en: "colleague", uz: "hamkasb (ishxona yoki kasbiy muhitda)" },
      { en: "classmate / roommate", uz: "sinfdosh / xonadosh" },
      { en: "partner", uz: "juft / sherik (turmush o'rtog'i yoki biznes sherigi)" },
      { en: "parents-in-law", uz: "qaynota-qaynona" },
      { en: "make friends", uz: "do'st orttirmoq" },
      { en: "get on well (with someone)", uz: "(kimdir bilan) yaxshi chiqishmoq / ahil bo'lmoq" },
      { en: "fall out (with someone)", uz: "(kimdir bilan) arazlashib qolmoq / janjallashmoq" },
      { en: "date", uz: "uchrashmoq / ishqiy munosabatda bo'lmoq" },
      { en: "get together", uz: "birga yig'ilmoq / ishqiy munosabat boshlamoq" },
      { en: "contact", uz: "aloqa / kontakt (ijtimoiy tarmoq yoki telefon ro'yxatida)" },
      { en: "accept / invite", uz: "qabul qilmoq / taklif qilmoq (do'stlik so'rovini)" },
      { en: "tag", uz: "rasm yoki postda belgilamoq (tag qilish)" },
      { en: "admire", uz: "qoyil qolmoq / hurmat va havas bilan qaramoq" }
    ]
  },
  {
    id: "b1-describing-character",
    level: "B1",
    icon: "🎭",
    title: "Describing character",
    uzTitle: "Xarakter va shaxsiyatni tasvirlash",
    words: [
      // General attitude and outlook (Umumiy qarash va munosabat)
      { en: "positive", uz: "ijobiy / nekbin (yaxshi narsalarga e'tibor qaratadigan)" },
      { en: "negative", uz: "salbiy / tushkun (ko'proq yomon tomonini ko'radigan)" },
      { en: "pleasant", uz: "yoqimli / xushmuomala (muloqotda huzur bag'ishlaydigan)" },
      { en: "unpleasant", uz: "yoqimsiz / qo'pol (odamga xush kelmaydigan)" },

      // Reliability and trust (Ishonchlilik va halollik)
      { en: "reliable", uz: "ishonchli / so'zida turadigan" },
      { en: "unreliable", uz: "ishonchsiz / beqaror (va'dasini bajarmaydigan)" },
      { en: "trust", uz: "ishonmoq / ishonch (masalan: I trust him completely)" },
      { en: "dishonest", uz: "vijdonsiz / yolg'onchi / halol bo'lmagan" },

      // Confidence, stress, and emotional balance (O'ziga ishonch va hissiy holat)
      { en: "confident", uz: "o'ziga ishongan / dadil" },
      { en: "anxious", uz: "xavotirli / bezovta / ich-etini yeydigan" },
      { en: "sense of humour", uz: "hazil-mutoyiba hissi (hazilni tushunish va kuldira olish)" },

      // Judgment and intelligence (Aql-idrok va mulohazakorlik)
      { en: "sensible", uz: "mulohazali / aqli raso / oqilona ish tutadigan" },
      { en: "intelligent", uz: "zakovatli / o'tkir zehnli / bilimli" },

      // Generosity and selfishness (Saxiylik va xudbinlik — qo'shimcha)
      { en: "generous", uz: "saxiy / qo'li ochiq / bag'rikeng" },
      { en: "mean", uz: "xasis / qizg'anchiq (yoki bag'ritosh)" }
    ]
  },
  {
    id: "b1-feelings-and-emotions",
    level: "B1",
    icon: "💭",
    title: "Feelings and emotions",
    uzTitle: "His-tuyg'ular va hissiy holatlar",
    words: [
      // Core concept (Asosiy tushuncha)
      { en: "emotion", uz: "hissiyot / emotsiya (kuchli ichki kechinma)" },

      // Positive and forward-looking feelings (Ijobiy va umidbaxsh tuyg'ular)
      { en: "cheerful", uz: "quvnoq / xushchaqchaq / ko'tarinki kayfiyatdagi" },
      { en: "hopeful", uz: "umidvor / yaxshilikdan umid qilayotgan" },
      { en: "curious", uz: "qiziquvchan / bilishga ishtiyoqmand" },
      { en: "relieved", uz: "yengil tortgan / xavotiri arigan (qo'shimcha B1)" },

      // Worry, jealousy, and social discomfort (Xavotir, hasad va noqulaylik)
      { en: "anxious", uz: "xavotirlangan / bezovta (biror voqea oldidan)" },
      { en: "jealous", uz: "hasadgo'y / rashkchi / ichi qora" },
      { en: "embarrassed", uz: "uyalib qolgan / xijolat tortgan (qo'shimcha B1)" },
      { en: "guilty", uz: "aybdorlik hissini tuyayotgan (qo'shimcha B1)" },

      // Deep sadness and anger (Chuqur tushkunlik va kuchli g'azab)
      { en: "miserable", uz: "juda baxtsiz / ezilgan / abgor ahvoldagi" },
      { en: "depressed", uz: "tushkunlikka tushgan / ruhan ezilgan (depressiyada)" },
      { en: "furious", uz: "nihoyatda g'azablangan / jahli chiqqan (qo'shimcha B1)" }
    ]
  },
  {
    id: "b1-daily-routines",
    level: "B1",
    icon: "🗓️",
    title: "Lifestyle, habits and daily schedules",
    uzTitle: "Turmush tarzi, odatlar va kunlik jadval",
    words: [
      { en: "oversleep", uz: "uxlab qolmoq (belgilangan vaqtdan o'tib ketmoq)" },
      { en: "set an alarm", uz: "budilnik qo'ymoq" },
      { en: "lie in", uz: "ertalab o'rinda uzoqroq yotmoq (dam olish kunlari)" },
      { en: "nap / take a nap", uz: "kunduzi qisqa uxlab olmoq / mizg'imoq" },
      { en: "insomnia", uz: "uyqusizlik" },
      { en: "commute", uz: "ishga yoki o'qishga qatnamoq (har kuni)" },
      { en: "run errands", uz: "mayda-chuyda yumushlar bilan ko'chaga chiqmoq (do'kon, bank va h.k.)" },
      { en: "household chores", uz: "uy-ro'zg'or yumushlari" },
      { en: "do the laundry", uz: "kir yuvmoq" },
      { en: "tidy up", uz: "tartibga keltirmoq / yig'ishtirmoq" },
      { en: "skip a meal", uz: "ovqatlanishni o'tkazib yubormoq (masalan: skip breakfast)" },
      { en: "grab a bite", uz: "tezda biror narsa yeb olmoq / tamaddi qilmoq" },
      { en: "unwind / relax", uz: "charchoqni chiqarmoq / dam olmoq (ishdan keyin)" },
      { en: "socialize", uz: "odamlar bilan muloqot qilmoq / vaqt o'tkazmoq" },
      { en: "hectic", uz: "juda tig'iz / shoshilinch (masalan: a hectic schedule)" },
      { en: "productive", uz: "unumli / samarali" },
      { en: "stick to a routine", uz: "kun tartibiga qat'iy rioya qilmoq" }
    ]
  },
  {
    id: "b1-the-place-where-you-live",
    level: "B1",
    icon: "🏙️",
    title: "Housing, neighbourhoods and living conditions",
    uzTitle: "Uy-joy, mahalla va yashash sharoitlari",
    words: [
      { en: "suburb", uz: "shahar atrofi / chekka turar-joy dahasi" },
      { en: "neighbourhood", uz: "mahalla / atrof-muhit / yaqin hudud" },
      { en: "property", uz: "mulk / ko'chmas mulk / uy-joy" },
      { en: "terraced house", uz: "boshqa uylar bilan bir qatorda tutash qurilgan uy" },
      { en: "detached house", uz: "boshqa uylardan alohida turgan yakka uy" },
      { en: "semi-detached house", uz: "faqat bir tomonidan boshqa uyga tutashgan uy" },
      { en: "furnished / unfurnished", uz: "mebelli / mebelsiz" },
      { en: "deposit", uz: "garov puli / oldindan to'lanadigan depozit (ijara uchun)" },
      { en: "utility bill", uz: "kommunal to'lov (gaz, suv, elektr, isitish)" },
      { en: "cosy", uz: "shinam / iliq va qulay" },
      { en: "cramped", uz: "tor / siqilib qolgan (joy yetishmasligi)" },
      { en: "draughty", uz: "yelvizak / sovuq havo kiradigan" },
      { en: "overlook", uz: "...ga qaragan bo'lmoq / ...tomonga qaramoq (masalan: overlook a park)" },
      { en: "renovate / do up", uz: "ta'mirlamoq / yangilamoq" },
      { en: "settle in", uz: "yangi joyga ko'nikib ketmoq / joylashib olmoq" }
    ]
  },
  {
    id: "b1-romance-marriage-and-divorce",
    level: "B1",
    icon: "💍",
    title: "Romance, marriage and divorce",
    uzTitle: "Romantika, nikoh va ajrashish",
    words: [
      // Romance and relationship stages (Romantika va munosabat bosqichlari)
      { en: "relationship", uz: "munosabat / sevgi-muhabbat aloqasi (qo'shimcha B1)" },
      { en: "propose", uz: "turmush qurishni taklif qilmoq (qo'shimcha B1)" },
      { en: "engaged", uz: "unashtirilgan (sifat: get engaged — unashtirilmoq)" },
      { en: "engagement", uz: "unashtiruv / unashtirilganlik davri (ot)" },

      // Wedding ceremony and celebrations (To'y marosimi va tantanalar)
      { en: "ceremony", uz: "marosim / tantana (masalan: wedding ceremony — nikoh marosimi)" },
      { en: "reception", uz: "to'y ziyofati / mehmonlarni kutib olish bazmi" },
      { en: "honeymoon", uz: "asal oyi (to'ydan keyingi sayohat)" },
      { en: "anniversary", uz: "yillik / yubiley (masalan: wedding anniversary — to'y yubileyi)" },

      // Marriage and family nouns vs. verbs (Nikoh va oila: ot va fe'l shakllari)
      { en: "marry", uz: "uylanmoq / turmushga chiqmoq (fe'l: marry someone — 'with' ishlatilmaydi)" },
      { en: "marriage", uz: "nikoh / turmush (ot)" },
      { en: "pregnancy", uz: "homiladorlik (ot)" },

      // Separation and divorce (Ajralish va ajrashish — mavzu to'liqligi uchun)
      { en: "break up", uz: "munosabatlarni tugatmoq / ajralishmoq (qo'shimcha B1)" },
      { en: "separate", uz: "alohida yashay boshlamoq / ajralmoq (qo'shimcha B1)" },
      { en: "divorce", uz: "ajrashish (ot) / ajrashmoq (fe'l: get divorced)" }
    ]
  },
  {
    id: "b1-money-banking-and-renting",
    level: "B1",
    icon: "💷",
    title: "Money, currency, banking & renting",
    uzTitle: "Pul, valyuta, bank amaliyotlari va ijara",
    words: [
      // Currency and specific denominations (Valyuta va aniq pul birliklari)
      { en: "currency", uz: "valyuta / pul birligi (masalan: local currency — mahalliy valyuta)" },
      { en: "sterling", uz: "funt sterling (Buyuk Britaniya rasmiy valyutasi)" },
      { en: "a ten-pound note", uz: "10 funtlik banknota / qog'oz pul (chiziqcha '-'- bilan yoziladi)" },
      { en: "a twenty-euro note", uz: "20 yevrolik banknota / qog'oz pul" },
      { en: "a fifty-pence piece", uz: "50 penslik tanga (Britaniya tangasi)" },
      { en: "a one-pound coin", uz: "1 funtlik tanga" },

      // Banking, loans, and debts (Bank, kredit va qarz)
      { en: "loan / borrow money", uz: "qarz yoki kredit / pul qarz olmoq" },
      { en: "raise money", uz: "pul yig'moq yoki topmoq (muayyan maqsad yoki safar uchun)" },
      { en: "payment", uz: "to'lov (biror narsa uchun pul to'lash jarayoni yoki summasi)" },
      { en: "credit", uz: "kredit / qarzga olish imkoniyati / hisobdagi mablag'" },
      { en: "check", uz: "tekshirmoq (masalan: check your balance) yoki chek (bank/hisob-kitob)" },
      { en: "student loan", uz: "talabalik krediti / o'qish uchun olingan qarz" },
      { en: "owe", uz: "qarz bo'lmoq (birovga pul yoki minnatdorlikdan qarzdor bo'lish)" },
      { en: "online banking / cash machine", uz: "onlayn banking / bankomat" },

      // Earning, spending, and amounts (Daromad, sarflash va miqdorlar)
      { en: "income / expenses", uz: "daromad / xarajatlar (narsalarga sarflanadigan pul)" },
      { en: "earn", uz: "mehnat qilib pul topmoq / maosh olmoq" },
      { en: "waste money", uz: "pulni behuda sarflamoq / ko'kka sovurmoq" },
      { en: "reasonable amount", uz: "maqbul / o'rtacha / o'rinli miqdor (qimmat ham, arzonga ham ketmaydigan)" },
      { en: "a large amount", uz: "katta miqdor (masalan: a large amount of money)" },
      { en: "savings account", uz: "jamg'arma hisobvarag'i (darhol ishlatilmaydigan pul saqlanadigan hisob)" },
      { en: "taxes / income tax", uz: "soliqlar / daromad solig'i (ish haqi va daromaddan olinadigan soliq)" },
      { en: "duty-free", uz: "boj olinmaydigan / soliqsiz (masalan: aeroportdagi do'konlar)" },

      // Renting, deposits, value, and charges (Ijara, depozit, qiymat va to'lov olish)
      { en: "renting", uz: "ijaraga olish / ijara jarayoni (odatda uy, kvartira yoki ofis)" },
      { en: "deposit", uz: "depozit / garov puli yoki bankka qo'yilgan omonat" },
      { en: "good value for money", uz: "narxiga yarasha yaxshi / pulga arziydigan (sifat va narx mutanosibligi)" },
      { en: "charging", uz: "haq olmoq / narx belgilamoq (masalan: How much are they charging?)" },
      { en: "hire", uz: "ijaraga olmoq / yollamoq (Britaniya inglizchasida ko'proq mashina, kostyum, uskuna uchun)" }
    ]
  },
  {
    id: "b1-health-illnesses-and-medical-care",
    level: "B1",
    icon: "🏥",
    title: "Health, serious conditions & medical care",
    uzTitle: "Salomatlik, jiddiy kasalliklar va tibbiy yordam",
    words: [
      // Bleeding and deeper pain nuances (Qon ketishi va og'riqning nozik jihatlari)
      { en: "bleeding", uz: "qon ketishi / qon oqishi (masalan: jarrohlikda)" },
      { en: "ache", uz: "sanchib og'rimoq" },
      { en: "symptom", uz: "belgi / alomat (kasallik alomati)" },
      { en: "injury", uz: "jarohat / shikastlanish" },

      // Serious medical conditions and diseases (Jiddiy kasalliklar va tibbiy atamalar)
      { en: "disease", uz: "kasallik" },
      { en: "heart attack", uz: "yurak xuruji / infarkt" },
      { en: "lung cancer", uz: "o'pka saratoni" },

      // Surgeons and recovery (Jarrohlar va sog'ayish jarayoni)
      { en: "surgeons", uz: "jarrohlar" },
      { en: "prescription", uz: "retsept / shifokor yozib bergan dori buyurmasi" },
      { en: "recover", uz: "tuzalmoq / sog'aymoq / o'ziga kelmoq" }
    ]
  },
  {
    id: "b1-the-body-and-movement",
    level: "B1",
    icon: "🤸",
    title: "Body language, gestures and physical actions",
    uzTitle: "Tana tili, imo-ishoralar va jismoniy harakatlar",
    words: [
      { en: "gesture", uz: "imo-ishora / qo'l-tana harakati" },
      { en: "facial expression", uz: "yuz ifodasi" },
      { en: "frown", uz: "qosh chimirmoq / xo'mraymoq" },
      { en: "gasp", uz: "hayratdan yoki qo'rquvdan nafasni ichga tortmoq" },
      { en: "sigh", uz: "chuqur xo'rsinmoq" },
      { en: "shrug one's shoulders", uz: "yelka qismoq (bilmaslik yoki befarqlik belgisi)" },
      { en: "wink", uz: "ko'z qismoq (hazil yoki sir ma'nosida)" },
      { en: "blink", uz: "ko'z pirpiratmoq / yumib-ochmoq" },
      { en: "stare at", uz: "...ga tikilib qaramoq" },
      { en: "glance at", uz: "...ga bir zum ko'z tashlamoq" },
      { en: "hug / embrace", uz: "quchoqlamoq" },
      { en: "pat", uz: "asta shapatilamoq / silamoq (masalan: pat on the back)" },
      { en: "tap", uz: "barmoq yoki oyoq bilan yengil taqillatmoq" },
      { en: "lean", uz: "egilmoq / suyanmoq (masalan: lean against a wall)" },
      { en: "kneel", uz: "tiz cho'kmoq" },
      { en: "crouch / squat", uz: "cho'kkalab o'tirmoq / bukilmoq" },
      { en: "posture", uz: "qomat / gavda tutish" },
      { en: "grip", uz: "mahkam ushlamoq / qisib ushlamoq" },
      { en: "release", uz: "qo'yib yubormoq / bo'shatmoq" },
      { en: "sweat", uz: "terlamoq / ter" }
    ]
  },
  {
    id: "b1-clothes-details-and-accessories",
    level: "B1",
    icon: "🧥",
    title: "Clothes: details, parts & accessories",
    uzTitle: "Kiyim qismlari, detallari va aksessuarlar",
    words: [
      // Parts and fastenings of clothes (Kiyim qismlari va furnitura)
      { en: "collar", uz: "yoqa (ko'ylak, kurtka yoki palto yoqasi)" },
      { en: "sleeve", uz: "yeng" },
      { en: "zip", uz: "zamok" },
      { en: "button", uz: "tugma" },
      { en: "hood", uz: "kapyushon (kurtka yoki xudining bosh kiyim qismi)" },

      // Jewellery and fine accessories (Zargarlik buyumlari va mayda aksessuarlar)
      { en: "earring", uz: "sirg'a (ko'plikda: earrings)" },
      { en: "necklace", uz: "marjon / zanjir" },
      { en: "bracelet", uz: "bilaguzuk / braslet" },

      // Style and fitting verbs/adjectives (Uslub va kiyim yarashishi — qo'shimcha B1)
      { en: "fit", uz: "o'lchami to'g'ri kelmoq / loyiq kelmoq" },
      { en: "match", uz: "mos tushmoq / rangi yoki uslubi uyg'unlashmoq" },
      { en: "casual", uz: "kundalik / erkin uslubdagi kiyim" }
    ]
  },
  {
    id: "b1-clothes",
    level: "B1",
    icon: "👕",
    title: "Clothes: items, parts, patterns and everyday dressing verbs",
    uzTitle: "Kiyim-kechak: kiyim turlari, qismlari, naqshlar va kundalik fe'llar",
    words: [
      { en: "pyjamas", uz: "pijama (uyqu kiyimi)" },
      { en: "collar / sleeve / hood", uz: "yoqa / yeng / kapyushon" },
      { en: "zip", uz: "zamok (kiyimdagi fermuar)" },
      { en: "belt", uz: "kamar / belbog'" },
      { en: "helmet", uz: "shlem / dubulg'a" },
      { en: "slippers", uz: "uy shippagi / tapochka" },
      { en: "a pair of trousers / jeans / shorts", uz: "bir dona shim / jinsi shim / shortik (faqat ko'plikda qo'llanadigan kiyimlar)" },
      { en: "try on", uz: "kiyib ko'rmoq / o'lchab ko'rmoq (do'konda)" },
      { en: "dress up", uz: "chiroyli yoki tantanavor kiyinib olmoq (ziyofat yoki maxsus tadbir uchun)" },
      { en: "suit (someone)", uz: "yarashmoq / kimgadir chiroyli ko'rinish bermoq (rang yoki uslub haqida)" },
      { en: "match", uz: "mos tushmoq / bir-biriga uyg'un kelmoq (masalan: sumka va tufli)" },
      { en: "fit (someone)", uz: "o'lchami to'g'ri kelmoq / kimgadir sig'moq" },
      { en: "grow out of", uz: "kichkina bo'lib qolmoq (bolaning o'sishi sababli kiyim yoki poyabzal)" },
      { en: "denim / woollen", uz: "jinsi matosi / jun matodan tikilgan" },
      { en: "striped / checked / plain", uz: "yo'l-yo'l / katak-katak / oddiy (naqshsiz, bir rangli)" },
      { en: "dressed casually / national costume", uz: "oddiy kundalik kiyimda / milliy libos" },
      { en: "inside out", uz: "teskari kiyilgan / ichki tomoni tashqariga qaratib kiyilgan" }
    ]
  },
  {
    id: "b1-fashion-and-buying-clothes",
    level: "B1",
    icon: "🛍️",
    title: "Fashion and buying clothes",
    uzTitle: "Moda va kiyim xarid qilish",
    words: [
      // Fashion, style, and brands (Moda, uslub va brendlar)
      { en: "fashionable", uz: "modadagi / urf bo'lgan / zamonaviy" },
      { en: "out of fashion", uz: "modadan qolgan / eski uslubdagi" },
      { en: "designer labels", uz: "mashhur brend kiyimlar / dizaynerlik liboslari" },
      { en: "wardrobe", uz: "kiyim shkafi yoki kishining barcha kiyimlari to'plami" },

      // How clothes look and price value (Kiyimning yarashishi va maqbul narx)
      { en: "suit me", uz: "menga yarashmoq (rangi yoki uslubi)" },
      { en: "reasonable", uz: "maqbul / o'rtacha / hamyonbop (narx haqida)" },
      { en: "smart-casual", uz: "ham ozoda, ham erkin uslub (juda rasmiy ham, sportcha ham emas)" },

      // Returning or changing items (Kiyimni almashtirish yoki qaytarish)
      { en: "exchange", uz: "almashtirmoq (boshqa o'lcham yoki rangga)" },
      { en: "refund", uz: "pulni qaytarib berish (tovar qaytarilganda)" }
    ]
  },
  {
    id: "b1-shopping",
    level: "B1",
    icon: "💳",
    title: "Consumer habits, discounts and retail",
    uzTitle: "Xarid odatlari, chegirmalar va chakana savdo",
    words: [
      { en: "bargain", uz: "arzon-garovga tushgan foydali xarid / kelishuv" },
      { en: "discount", uz: "chegirma" },
      { en: "refund", uz: "pulni qaytarib berish (tovar qaytarilganda)" },
      { en: "exchange", uz: "almashtirib bermoq (boshqa o'lcham yoki rangga)" },
      { en: "out of stock", uz: "sotuvda qolmagan / tugab qolgan" },
      { en: "in stock", uz: "sotuvda mavjud / omborda bor" },
      { en: "aisle", uz: "do'kon javonlari orasidagi yo'lak" },
      { en: "browse", uz: "shunchaki ko'zdan kechirmoq / tomosha qilib yurmoq (sotib olish niyatisiz)" },
      { en: "window shopping", uz: "do'kon vitrinalarini tomosha qilib aylanish" },
      { en: "impulse buy", uz: "o'ylamasdan, birdaniga qilingan xarid" },
      { en: "afford", uz: "qurbi yetmoq (moliyaviy jihatdan sotib ola olmoq)" },
      { en: "overpriced", uz: "haddan tashqari qimmat (asl qiymatidan baland narxda)" },
      { en: "reasonable", uz: "maqbul / o'rtacha / hamyonbop (narx haqida)" },
      { en: "consumer", uz: "iste'molchi" },
      { en: "retail", uz: "chakana savdo" },
      { en: "brand", uz: "brend / savdo belgisi" }
    ]
  },
  {
    id: "b1-food-seafood-and-specific-ingredients",
    level: "B1",
    icon: "🦐",
    title: "Food: vegetables, meat types & seafood",
    uzTitle: "Oziq-ovqat: maxsus sabzavotlar, go'sht turlari va dengiz mahsulotlari",
    words: [
      // Specific vegetables, greens, and fruits (Maxsus sabzavot, ko'kat va mevalar)
      { en: "courgette", uz: "qovoqcha / kabachki" },
      { en: "peas", uz: "yashil no'xat" },
      { en: "spinach", uz: "ismaloq" },
      { en: "lettuce", uz: "salat bargi" },
      { en: "olives", uz: "zaytun mevalari" },
      { en: "bunch of grapes", uz: "bir shingil uzum" },
      { en: "coconut", uz: "kokos yong'og'i" },

      // Animals vs. meat distinctions (Hayvon va go'sht nomlari farqi)
      { en: "calf", uz: "buzoq (yosh sigir)" },
      { en: "veal", uz: "buzoq go'shti" },
      { en: "pig", uz: "cho'chqa (hayvon)" },
      { en: "pork", uz: "cho'chqa go'shti" },

      // Fish and seafood (Baliq turlari va dengiz mahsulotlari)
      { en: "seafood", uz: "dengiz mahsulotlari" },
      { en: "salmon", uz: "losos / qizil baliq" },
      { en: "prawns", uz: "qisqichbaqa / krevetka" },
      { en: "mussels", uz: "midiya (chig'anoqli dengiz mahsuloti)" },
      { en: "crab", uz: "krab / dengiz qisqichbaqasi" }
    ]
  },
  {
    id: "b1-food",
    level: "B1",
    icon: "🍽️",
    title: "Food: tastes, diet, eating out and hospitality",
    uzTitle: "Ovqatlanish: ta'mlar, parhez, restoranda va uyda mehmonnavozlik",
    words: [
      { en: "hot / spicy", uz: "achchiq / ziravorli (masalan: karri)" },
      { en: "mild", uz: "achchiq bo'lmagan / yumshoq ta'mli" },
      { en: "salty / sugary", uz: "sho'r / shakarli (haddan tashqari shirin)" },
      { en: "sour / bitter", uz: "nordon / taxir (achchiq-taxir)" },
      { en: "tasty / tasteless", uz: "mazali / bemaza (ta'msiz)" },
      { en: "ripe / unripe", uz: "pishgan / xom (meva yoki sabzavot haqida)" },
      { en: "in season", uz: "mavsumiy / ayni pishib yetilgan vaqti" },
      { en: "go off", uz: "aynimoq / buzilib qolmoq (oziq-ovqat haqida)" },
      { en: "light / heavy (food)", uz: "yengil / og'ir hazm bo'ladigan ovqat" },
      { en: "organic", uz: "organik / sun'iy kimyoviy moddalarsiz yetishtirilgan" },
      { en: "balanced diet", uz: "muvozanatli ovqatlanish tartibi" },
      { en: "junk food", uz: "zararli tez tayyorlanadigan ovqat (fast-fud va shirinliklar)" },
      { en: "book a table / make a reservation", uz: "stol band qilmoq / buyurtma qilib qo'ymoq" },
      { en: "starter / main course / dessert", uz: "salat yoki yengil tamaddi / asosiy taom / shirinlik" },
      { en: "side dish", uz: "garnir / asosiy taom yonida beriladigan qo'shimcha taom" },
      { en: "vegetarian / vegan", uz: "vegetarian (go'sht yemaydigan) / vegan (hech qanday hayvon mahsulotini iste'mol qilmaydigan)" },
      { en: "help yourself", uz: "bemalol oling / o'zingizga o'zingiz suzib oling" }
    ]
  },
  {
    id: "b1-cooking-methods-and-flavours",
    level: "B1",
    icon: "🍳",
    title: "Cooking: methods, preparation & flavours",
    uzTitle: "Pishirish usullari, tayyorlash va ta'm xususiyatlari",
    words: [
      // Cooking equipment and methods (Oshxona idishlari va pishirish usullari)
      { en: "saucepan", uz: "kastryulka / chuqur qozoncha" },
      { en: "frying pan", uz: "tova (qovurish uchun)" },
      { en: "roast", uz: "duxovkada yoki olovda qizartirib pishirmoq (go'sht, kartoshka)" },
      { en: "raw", uz: "xom / pishmagan" },

      // Food preparation actions (Masalliqlarni tayyorlash harakatlari)
      { en: "peel", uz: "po'stini archmoq (kartoshka, meva)" },
      { en: "chop", uz: "maydalab to'g'ramoq (piyoz, sabzavot)" },
      { en: "stir", uz: "aralashtirmoq / kovlamoq (qoshiq bilan)" },
      { en: "ingredient", uz: "masalliq / tarkibiy qism (taom tayyorlash uchun)" },

      // Flavour and texture descriptions (Ta'm va tuzilish sifatlari)
      { en: "flavour", uz: "ta'm / maza / hid (ovqatning o'ziga xos mazasi)" },
      { en: "sour", uz: "nordon / achchiq (limon yoki qatiq kabi)" },
      { en: "bitter", uz: "taxir / achchiq (achchiq shokolad yoki qahva kabi)" },
      { en: "smooth", uz: "silliq / bir tekis / mayin (qumoqsiz krem yoki sous)" },
      { en: "crunchy", uz: "qarsildoq / tishlaganda qirsillaydigan" }
    ]
  },
  {
    id: "b1-city-life-and-urban-living",
    level: "B1",
    icon: "🏙️",
    title: "City life: energy, crowds & challenges",
    uzTitle: "Shahar hayoti: jo'shqinlik, tirbandlik va muammolar",
    words: [
      // Traffic, rush, and fatigue (Tirbandlik, shoshilish va charchoq)
      { en: "get stuck", uz: "tiqilib qolmoq / turib qolmoq (masalan: get stuck in traffic)" },
      { en: "rush hour", uz: "tig'iz vaqt (ertalab va kechqurun yo'llar eng gavjum payt)" },
      { en: "stressful", uz: "asabiy / zo'riqtiruvchi / stressli" },
      { en: "exhausted", uz: "holdan toygan / nihoyatda charchagan" },

      // Energy, culture, and social life (Jo'shqinlik, madaniyat va tungi hayot)
      { en: "lively", uz: "jo'shqin / gavjum / hayot qaynagan (ko'cha, shahar yoki kafe)" },
      { en: "dull", uz: "zerikarli / jonli emas / xira ('lively'ning aksi)" },
      { en: "cultural activities", uz: "madaniy tadbirlar (teatr, ko'rgazma, konsertlar)" },
      { en: "nightlife", uz: "tungi hayot (kechki ko'ngilochar joylar, kafe va tadbirlar)" },
      { en: "mix", uz: "aralashma / xilma-xillik (turli madaniyat yoki uslublar uyg'unligi)" },

      // Safety, crime, and living costs (Xavfsizlik, jinoyatchilik va xarajatlar)
      { en: "crime rate", uz: "jinoyatchilik darajasi" },
      { en: "good value for money", uz: "narxiga yarasha arziydigan / pulga munosib" }
    ]
  },
  {
    id: "b1-towns",
    level: "B1",
    icon: "🏙️",
    title: "Towns and cities: facilities, traffic and everyday places",
    uzTitle: "Shahar va qishloqlar: infratuzilma, tirbandlik va kundalik joylar",
    words: [
      { en: "population", uz: "aholi soni (muayyan shahar yoki hududdagi)" },
      { en: "suburb", uz: "shahar chekkasi / shahar atrofidagi turar joy tumani" },
      { en: "one-way traffic system", uz: "bir tomonlama harakatlanish tizimi" },
      { en: "cathedral", uz: "kafedral sobor (katta va muhim cherkov)" },
      { en: "harbour", uz: "port / bandargoh (kemalar to'xtaydigan himoyalangan suv havzasi)" },
      { en: "swimming pool / sports centre", uz: "suzish havzasi / sport markazi" },
      { en: "tennis courts / football pitch", uz: "tennis kortlari / futbol maydoni" },
      { en: "theatre / opera house / concert hall", uz: "teatr / opera teatri / konsert zali" },
      { en: "museum / library", uz: "muzey / kutubxona" },
      { en: "hotel / B&B (bed and breakfast)", uz: "mehmonxona / nonushtali mehmonxona (uy mehmonxonasi)" },
      { en: "police station / health centre", uz: "politsiya bo'limi / sog'liqni saqlash markazi (poliklinika)" },
      { en: "traffic jams / rush hour", uz: "tirbandliklar / tig'iz vaqt (ertalab va kechqurun ishga-uyga qatnaydigan payt)" },
      { en: "historic / lively / crowded", uz: "tarixiy / jonli va serqaynab / gavjum" },
      { en: "open spaces", uz: "ochiq maydonlar / shahar markazidagi keng bo'sh joylar" }
    ]
  },
  {
    id: "b1-countryside-nature-and-landscape",
    level: "B1",
    icon: "🌲",
    title: "Life in the country: landscape & nature",
    uzTitle: "Qishloq hayoti: tabiat manzarasi, o'simliklar va ekinlar",
    words: [
      // Landscape, air, and surroundings (Manzara, toza havo va atrof-muhit)
      { en: "scenery", uz: "tabiat manzarasi / ko'rinishi" },
      { en: "open spaces", uz: "keng ochiq joylar / bo'shliqlar" },
      { en: "fresh air", uz: "toza havo / musaffo havo" },
      { en: "surrounded", uz: "o'ralgan / qurshalgan" },
      { en: "banks", uz: "qirg'oqlar / sohillar (river banks — daryo qirg'oqlari)" },
      { en: "wood", uz: "o'rmoncha / kichik o'rmon" },

      // Plant structure and crops (O'simlik qismlari va ekinlar)
      { en: "roots", uz: "ildizlar (daraxt yoki o'simlik ildizi)" },
      { en: "crop", uz: "ekin / hosil (bug'doy, paxta yoki sabzavot ekini)" },
      { en: "harvest", uz: "hosil yig'ish / o'rim-terim (yoki yig'ilgan hosil)" },
      { en: "field", uz: "dala / ekin maydoni" }
    ]
  },
  {
    id: "b1-transport-tickets-stations-and-travel",
    level: "B1",
    icon: "🚆",
    title: "Transport: coaches, tickets, stations & getting around",
    uzTitle: "Transport: shaharlararo avtobus, chiptalar, bekatlar va harakatlanish",
    words: [
      // Long-distance road transport and cycling (Shaharlararo transport va velosport)
      { en: "coach", uz: "shaharlararo yoki sayyohlik qulay avtobusi" },
      { en: "cyclist", uz: "velosipedchi / velosiped haydaydigan odam" },
      { en: "cycle", uz: "velosiped uchmoq / velosipedda yurmoq" },

      // Getting into and out of cars/taxis (Yengil mashina yoki taksiga kirish va chiqish)
      { en: "get in / out (of)", uz: "mashinaga kirmoq (get in) / mashinadan tushmoq (get out of)" },
      { en: "taxi rank", uz: "taksilar to'xtab turadigan maxsus bekat / turargoh" },

      // Fares, tickets, and queues (Yo'l haqi, abonement chiptasi va navbat)
      { en: "airfare", uz: "samolyot chiptasi narxi / aviachipta haqi" },
      { en: "season ticket", uz: "muddatli abonement chiptasi (bir oy yoki yilga mo'ljallangan)" },
      { en: "wait in a queue", uz: "navbatda kutmoq" },
      { en: "miss a train / bus", uz: "poyezd yoki avtobusga kechikib qolmoq" }
    ]
  },
  {
    id: "b1-on-the-road-lanes-and-driving",
    level: "B1",
    icon: "🛣️",
    title: "On the road: lanes, signs & driving actions",
    uzTitle: "Yo'lda: yo'l polosalari, belgilar va haydash harakatlari",
    words: [
      // Road layout, bends, and lanes (Yo'l burilishlari, magistrallar va polosa turlari)
      { en: "a bend in the road", uz: "yo'ldagi burilish / egri joy" },
      { en: "motorway", uz: "avtomagistral / tezkor katta yo'l" },
      { en: "inside / slow lane", uz: "ichki / sekin yurish polosasi" },
      { en: "outside / fast lane", uz: "tashqi / tez yurish (quvib o'tish) polosasi" },
      { en: "no overtaking", uz: "quvib o'tish taqiqlangan (boshqa mashinani oldindan o'tib ketish mumkin emas)" },

      // Route and direction words (Yo'nalish va yo'l ko'rsatish)
      { en: "via", uz: "orqali / ...dan o'tib (masalan: travel via Tashkent)" },
      { en: "direct", uz: "to'g'ridan-to'g'ri / to'g'ri yo'naltirmoq" },

      // Driving reactions and collisions (Haydovchi harakatlari va to'qnashuv)
      { en: "brake", uz: "tormoz bosmoq / sekinlasmoq" },
      { en: "swerve", uz: "keskin chetga burilmoq / to'qnashuvdan qochib yon tomonga burilmoq" },
      { en: "crash into", uz: "urilmoq / to'qnashmoq" }
    ]
  },
  {
    id: "b1-notices-warnings-and-safety",
    level: "B1",
    icon: "⚠️",
    title: "Notices and warnings: safety, rules & directions",
    uzTitle: "E'lonlar va ogohlantirishlar: xavfsizlik, tartib va ko'rsatmalar",
    words: [
      // Personal safety and movement warnings (Xavfsizlik va ehtiyotkorlik ogohlantirishlari)
      { en: "mind your head", uz: "boshingizni ehtiyot qiling / past shift yoki to'singa urilmang" },
      { en: "mind the step", uz: "zinapoya yoki pog'onaga ehtiyot bo'ling" },
      { en: "do not lean out of the window", uz: "derazadan tashqariga egilib qaramang" },

      // Security and quiet rules (Xavfsizlik va sukunat qoidalari)
      { en: "please do not leave bags unattended", uz: "iltimos, sumkalarni qarovsiz qoldirmang" },
      { en: "silence examination in progress", uz: "sukunat saqlang, imtihon ketmoqda" },

      // Direction and lane instructions (Yo'nalish ko'rsatmalari)
      { en: "keep right", uz: "o'ng tomondan yuring / o'ngda turing" }
    ]
  },
  {
    id: "b1-keeping-a-vocabulary-notebook",
    level: "B1",
    icon: "✍️",
    title: "Keeping a vocabulary notebook and study habits",
    uzTitle: "Lug'at yuritish va o'rganish odatlari",
    words: [
      { en: "record", uz: "qayd etib bormoq / yozib qo'ymoq" },
      { en: "definition", uz: "ta'rif / aniq ma'no izohi" },
      { en: "pronunciation", uz: "talaffuz" },
      { en: "part of speech", uz: "so'z turkumi (ot, fe'l, sifat va h.k.)" },
      { en: "collocation", uz: "birga qo'llanadigan so'z birikmasi" },
      { en: "synonym", uz: "sinonim (ma'nodosh so'z)" },
      { en: "antonym", uz: "antonim (zid ma'noli so'z)" },
      { en: "context", uz: "kontekst / matn muhiti" },
      { en: "confuse", uz: "chalkashtirmoq / adashtirmoq" },
      { en: "memorize", uz: "yodlamoq / xotirada saqlamoq" },
      { en: "retake / revise", uz: "qayta ko'rib chiqmoq / takrorlamoq (Brit. ing.)" },
      { en: "organize", uz: "tartibga solmoq / tashkil etmoq" },
      { en: "neat", uz: "ozoda / tartibli" },
      { en: "cluttered", uz: "tartibsiz / narsalarga to'lib ketgan" },
      { en: "essential", uz: "o'ta muhim / zaruriy" },
      { en: "effective", uz: "samarali" },
      { en: "habit", uz: "odat" },
      { en: "progress", uz: "rivojlanish / siljish / muvaffaqiyat" }
    ]
  },
  {
    id: "b1-classroom-language",
    level: "B1",
    icon: "🎓",
    title: "Classroom interaction and study skills",
    uzTitle: "Dars jarayonidagi muloqot va o'quv ko'nikmalari",
    words: [
      { en: "hand in / submit", uz: "topshirmoq (uy vazifasi yoki ishni o'qituvchiga)" },
      { en: "hand out", uz: "tarqatmoq (varaqalar yoki topshiriqlarni)" },
      { en: "cross out", uz: "ustidan chizib o'chirmoq (xato yozilgan so'zni)" },
      { en: "fill in", uz: "to'ldirmoq (bo'sh joylarni yoki anketani)" },
      { en: "take turns", uz: "navbatma-navbat bajarmoq (masalan: savol-javobda)" },
      { en: "discuss", uz: "muhokama qilmoq" },
      { en: "summarize", uz: "qisqacha xulosa qilmoq / mazmunini aytmoq" },
      { en: "clarify", uz: "oydinlashtirmoq / aniqlik kiritmoq" },
      { en: "projector", uz: "proyektor" },
      { en: "whiteboard", uz: "oq doska (marker bilan yoziladigan)" },
      { en: "stationery", uz: "kanselyariya mollari (ruchka, daftar, chizg'ich va h.k.)" },
      { en: "attend", uz: "qatnashmoq / darsga kelmoq" },
      { en: "absent", uz: "darsda yo'q / kelmagan" },
      { en: "concentrate", uz: "diqqatni jamlamoq" },
      { en: "participate", uz: "faol ishtirok etmoq" }
    ]
  },
  {
    id: "b1-school-education-system-and-atmosphere",
    level: "B1",
    icon: "🎓",
    title: "School education: stages, rules, subjects & atmosphere",
    uzTitle: "Maktab ta'limi: bosqichlar, qoidalar, fanlar va muhit",
    words: [
      // School stages and structure (Ta'lim bosqichlari va tuzilmasi)
      { en: "nursery school", uz: "maktabgacha ta'lim / bog'cha (3–5 yosh)" },
      { en: "vocational training", uz: "kasb-hunar ta'limi / amaliy tayyorgarlik" },
      { en: "divided into", uz: "ga bo'lingan (masalan: classes divided into groups)" },

      // Study flow, rules, and dress code (O'qish jarayoni, qoidalar va tashqi ko'rinish)
      { en: "terms", uz: "o'quv choraklari / semestrlar" },
      { en: "break up", uz: "ta'tilga chiqmoq (maktab o'quv yili yoki choragi tugashi)" },
      { en: "break the rules", uz: "qoidalarni buzmoq" },
      { en: "punish", uz: "jazolamoq (intizomni buzgani uchun)" },
      { en: "get into trouble", uz: "ko'ngilsizlikka yoki muammoga tushmoq" },
      { en: "smart", uz: "ozoda / tartibli / ko'rkam kiyingan" },
      { en: "strict", uz: "qattiqqo'l / talabchan (o'qituvchi yoki qoida)" },
      { en: "relaxed", uz: "erkin / samimiy / ortiqcha zo'riqishsiz" },
      { en: "atmosphere", uz: "muhit / kayfiyat (sinf yoki maktabdagi muhit)" },

      // B1 school subjects (B1 maktab fanlari)
      { en: "literature", uz: "adabiyot" },
      { en: "biology", uz: "biologiya" },
      { en: "chemistry", uz: "kimyo" },
      { en: "physics", uz: "fizika" },
      { en: "citizenship", uz: "fuqarolik / huquq va jamiyatshunoslik" }
    ]
  },
  {
    id: "b1-studying-english-and-exams",
    level: "B1",
    icon: "🎯",
    title: "Studying English and taking exams: fluency & exam results",
    uzTitle: "Ingliz tilini o'rganish va imtihonlar: ravonlik, tayyorgarlik va natija",
    words: [
      // Vocabulary, pronunciation, and language aptitude (Lug'at boyligi, talaffuz va til qobiliyati)
      { en: "wide vocabulary", uz: "keng so'z boyligi" },
      { en: "accurately", uz: "aniq / xatosiz / to'g'ri (gapirish yoki yozish haqida)" },
      { en: "fluent", uz: "ravon (tilni qiynalmay, erkin gapiradigan)" },
      { en: "consonants", uz: "undosh tovushlar" },
      { en: "vowels", uz: "unli tovushlar (a, e, i, o, u va boshqalar)" },
      { en: "have a good ear for language", uz: "tilni tez ilg'ab oladigan / tovushlarni yaxshi ajrata oladigan qobiliyatga ega bo'lmoq" },

      // Attitude and learning strategies (Yondashuv va o'rganish usullari)
      { en: "willing to", uz: "biror ishga tayyor / rozi bo'lgan (masalan: willing to practise)" },
      { en: "experiment", uz: "sinab ko'rmoq / tajriba qilmoq (yangi usul yoki so'zlarni)" },

      // Revision, preparation, and exam outcomes (Takrorlash, tayyorgarlik va imtihon natijalari)
      { en: "revise for", uz: "imtihonga tayyorlanib takrorlamoq" },
      { en: "revision", uz: "takrorlash / imtihonga tayyorgarlik ko'rish" },
      { en: "exam preparation", uz: "imtihonga tayyorgarlik" },
      { en: "retake", uz: "imtihonni qayta topshirmoq (yoki qayta topshirish)" },
      { en: "get through", uz: "imtihondan muvaffaqiyatli o'tmoq / yiqilmay o'tmoq" },
      { en: "candidate", uz: "nomzod / imtihon topshiruvchi shaxs" }
    ]
  },
  {
    id: "b1-university-subjects-degrees-and-research",
    level: "B1",
    icon: "🎓",
    title: "University education: majors, degrees & research",
    uzTitle: "Universitet ta'limi: mutaxassisliklar, ilmiy darajalar va tadqiqot",
    words: [
      // Academic disciplines and modern majors (Mutaxassisliklar va zamonaviy yo'nalishlar)
      { en: "major", uz: "asosiy mutaxassislik / ixtisoslik yo'nalishi" },
      { en: "computer science", uz: "kompyuter fanlari / dasturlash va axborot texnologiyalari" },
      { en: "software engineering", uz: "dasturiy injiniring / dasturiy ta'minot muhandisligi" },
      { en: "bioengineering", uz: "biomuhanislik / bioinjiniring" },
      { en: "biotechnology", uz: "biotexnologiya" },
      { en: "engineering", uz: "muhandislik" },
      { en: "medicine", uz: "tibbiyot / shifokorlik ishi" },
      { en: "economics", uz: "iqtisodiyot (fan sifatida)" },
      { en: "economist", uz: "iqtisodchi" },
      { en: "architecture", uz: "arxitektura / me'morchilik" },
      { en: "architect", uz: "arxitektor / me'mor" },
      { en: "psychology", uz: "psixologiya" },
      { en: "psychologist", uz: "psixolog" },
      { en: "law", uz: "huquqshunoslik / yurisprudensiya" },
      { en: "business administration", uz: "biznes boshqaruvi" },

      // Admission, degree programmes, and academic levels (O'qishga kirish, bosqichlar va darajalar)
      { en: "get a place", uz: "universitetga o'qishga kirmoq / o'rin olmoq" },
      { en: "admission", uz: "o'qishga qabul qilish" },
      { en: "scholarship / grant", uz: "stipendiya / o'qish uchun moliyaviy grant" },
      { en: "tuition fees", uz: "o'qish to'lovi (kontrakt puli)" },
      { en: "study for / do a degree", uz: "bakalavr yoki ilmiy daraja uchun o'qimoq" },
      { en: "bachelor's degree", uz: "bakalavr darajasi (oliy ta'limning birinchi bosqichi)" },
      { en: "undergraduate", uz: "bakalavriat talabasi (hali birinchi darajani olmagan talaba)" },
      { en: "graduate", uz: "bitiruvchi / universitetni tamomlamoq" },
      { en: "postgraduate", uz: "magistratura yoki doktorantura bosqichi / tinglovchisi" },
      { en: "master's degree", uz: "magistratura darajasi (bakalavrdan keyingi bosqich)" },
      { en: "PhD (Doctor of Philosophy)", uz: "doktorantura / falsafa doktori ilmiy darajasi" },
      { en: "last", uz: "davom etmoq (masalan: The course lasts four years)" },

      // University life, teaching, and research (O'quv jarayoni, professorlar va ilmiy tadqiqot)
      { en: "campus", uz: "universitet shaharchasi / o'quv binolari hududi" },
      { en: "faculty / department", uz: "fakultet / kafedra" },
      { en: "lecture", uz: "ma'ruza (katta auditoriyada o'tiladigan nazariy dars)" },
      { en: "seminar", uz: "seminar (kichik guruhda muhokama tarzida o'tiladigan dars)" },
      { en: "lecturer", uz: "o'qituvchi / ma'ruzachi (universitetda)" },
      { en: "professor", uz: "professor (universitetdagi eng yuqori ilmiy unvon)" },
      { en: "teaching", uz: "o'qitish / dars berish jarayoni" },
      { en: "laboratory", uz: "laboratoriya (tajriba va tadqiqot xonasi)" },
      { en: "do research", uz: "ilmiy tadqiqot olib bormoq" },
      { en: "thesis / dissertation", uz: "ilmiy ish / magistrlik yoki doktorlik dissertatsiyasi" },
      { en: "assignment", uz: "yozma yoki amaliy o'quv topshirig'i" },
      { en: "qualification", uz: "malaka / diplom yoki rasmiy mutaxassislik hujjati" },
      { en: "qualify", uz: "mutaxassis sifatida tayyorlanmoq / malaka olmoq" },
      { en: "qualified", uz: "malakali / tegishli diplom yoki ruxsatga ega" },
      { en: "successfully", uz: "muvaffaqiyatli / yaxshi natija bilan" }
    ]
  },
  {
    id: "b1-jobs-skilled-trades-and-professions",
    level: "B1",
    icon: "🛠️",
    title: "Jobs: skilled trades, specialists & professions",
    uzTitle: "Kasblar: maxsus hunarlar, mutaxassislar va kasbiy sohalar",
    words: [
      // Skilled trades and technical tools (Ustachilik, texnik kasblar va vositalar)
      { en: "carpenter", uz: "duradgor (yog'ochdan mebel, eshik va boshqa buyum yasovchi usta)" },
      { en: "wood", uz: "yog'och / taxta (duradgorlik materiali)" },
      { en: "plumber", uz: "santexnik (suv va isitish quvurlarini o'rnatuvchi usta)" },
      { en: "pipes", uz: "quvurlar / trubalar" },
      { en: "electrician", uz: "elektrik (elektr simlari va jihozlarini ulovchi usta)" },
      { en: "socket", uz: "rozetka (elektr toki ulanadigan joy)" },

      // Medicine, law, finance, and academia (Tibbiyot, huquq, moliya va oliy ta'lim)
      { en: "surgeon", uz: "jarroh (operatsiya qiluvchi shifokor)" },
      { en: "surgery", uz: "jarrohlik operatsiyasi yoki shifokor qabulxonasi" },
      { en: "lawyer", uz: "advokat / huquqshunos / yurist" },
      { en: "accountant", uz: "buxgalter / hisobchi" },
      { en: "engineer", uz: "muhandis" },
      { en: "architect", uz: "arxitektor / me'mor" },
      { en: "university lecturer", uz: "universitet o'qituvchisi / lektor" },

      // Media, tech, and office professions (OAV, IT va boshqa keng tarqalgan kasblar)
      { en: "journalist", uz: "jurnalist / muxbir" },
      { en: "software developer", uz: "dasturchi / dasturiy ta'minot ishlab chiquvchi" },
      { en: "designer", uz: "dizayner" },
      { en: "pharmacist", uz: "farmatsevt / dorixona mutaxassisi" },
      { en: "receptionist", uz: "qabulxona xodimi / administrator" }
    ]
  },
  {
    id: "b1-talking-about-work-duties-pay-and-conditions",
    level: "B1",
    icon: "💼",
    title: "Talking about your work: duties, pay & conditions",
    uzTitle: "Ish haqida gapirish: vazifalar, maosh va ish sharoiti",
    words: [
      // Asking about jobs and describing duties (Kasb haqida so'rash va vazifalarni aytish)
      { en: "what do you do for a living?", uz: "tirikchilik uchun nima ish qilasiz? / kasbingiz nima?" },
      { en: "involve", uz: "o'z ichiga olmoq / talab qilmoq (masalan: My job involves travel)" },
      { en: "business consultant", uz: "biznes maslahatchisi" },
      { en: "advise", uz: "maslahat bermoq (fe'l; ot shakli: advice)" },
      { en: "deal with", uz: "bilan shug'ullanmoq / hal qilmoq (masalan: deal with marketing)" },
      { en: "be responsible for", uz: "uchun javobgar bo'lmoq / boshqarmoq" },
      { en: "in charge of", uz: "boshqaruvida bo'lmoq / mas'ul bo'lmoq" },
      { en: "products", uz: "mahsulotlar (ishlab chiqariladigan yoki sotiladigan narsalar)" },
      { en: "day-to-day", uz: "kundalik / har kungi (masalan: day-to-day work)" },
      { en: "admin", uz: "ma'muriy ishlar / hujjat va tashkiliy yumushlar" },
      { en: "complaints", uz: "shikoyatlar / noroziliklar" },

      // Pay, wages, salary, and taxes (Maosh, ish haqi, daromad va soliq)
      { en: "salary", uz: "oylik maosh (odatda har oy bank hisobiga tushadigan doimiy maosh)" },
      { en: "wages", uz: "ish haqi (odatda soat, kun yoki hafta hisobida to'lanadigan haq)" },
      { en: "income", uz: "daromad (yillik yoki oylik umumiy tushum)" },
      { en: "income tax", uz: "daromad solig'i" },
      { en: "minimum wage", uz: "eng kam ish haqi (qonun bilan belgilangan eng past haq)" },

      // Working conditions and hours (Ish sharoiti va ish vaqti)
      { en: "working conditions", uz: "ish sharoiti (xona, jihoz, ta'til va qulayliklar)" },
      { en: "nine-to-five job", uz: "odatiy kunduzgi ish (taxminan ertalab 9 dan kechki 5 gacha)" },
      { en: "do / work overtime", uz: "qo'shimcha soat ishlash / ishdan tashqari ishlash" },
      { en: "time off", uz: "ishdan bo'sh vaqt / ruxsat yoki dam olish kuni" }
    ]
  },
  {
    id: "b1-making-a-career-growth-and-leaving-work",
    level: "B1",
    icon: "📈",
    title: "Making a career: CV, training, promotion & leaving a job",
    uzTitle: "Karyera qurish: rezyume, o'qish, lavozim o'sishi va ishdan ketish",
    words: [
      // CV, training, and career path (Rezyume, malaka oshirish va karyera yo'li)
      { en: "career", uz: "karyera / kasbiy rivojlanish yo'li" },
      { en: "CV / resume", uz: "rezyume / tarjimai hol" },
      { en: "training", uz: "kasbiy tayyorgarlik / malaka oshirish" },
      { en: "go on / do a training course", uz: "malaka oshirish kursiga qatnashmoq yoki o'qimoq" },

      // Promotion and employment status (Lavozim ko'tarilishi va ish holati)
      { en: "get promoted", uz: "lavozimi ko'tarilmoq (yuqoriroq vazifaga o'tmoq)" },
      { en: "promotion", uz: "lavozimning ko'tarilishi" },
      { en: "self-employed", uz: "o'ziga o'zi ishlovchi / yakka tartibdagi tadbirkor" },

      // Resigning and being dismissed (O'z xohishi bilan ketish va ishdan bo'shatish)
      { en: "resign", uz: "iste'foga chiqmoq / o'z arizasi bilan ishdan ketmoq" },
      { en: "sack / fire", uz: "ishdan bo'shatmoq / haydamoq (so'zlashuvda ko'p ishlatiladi)" },
      { en: "redundancy", uz: "shtat qisqarishi sababli ishdan bo'shash" }
    ]
  },
  {
    id: "b1-working-in-an-office-operations-and-word-building",
    level: "B1",
    icon: "🗂️",
    title: "Working in an office: equipment, operations & word families",
    uzTitle: "Ofisda ishlash: jihozlar, jarayonlar va so'z yasalishi",
    words: [
      // Office furniture and supplies (Ofis mebeli va ta'minoti)
      { en: "filing cabinet", uz: "hujjatlar saqlanadigan maxsus tortmali shkaf" },
      { en: "run out of", uz: "tugab qolmoq / qolmaslik (masalan: run out of paper)" },
      { en: "deadline", uz: "oxirgi muddat / ishni topshirish chegarasi" },
      { en: "schedule", uz: "ish jadvali / kun tartibi" },

      // Operations and production (Ishlab chiqarish va jarayonlar)
      { en: "produce", uz: "ishlab chiqarmoq / yaratmoq" },
      { en: "production", uz: "ishlab chiqarish / mahsulot tayyorlash jarayoni" },
      { en: "involve", uz: "o'z ichiga olmoq / talab qilmoq" },

      // Verb-to-noun word families in office work (Ofis ishiga oid fe'l va ot juftliklari)
      { en: "arrangement", uz: "kelishuv / tayyorgarlik / rejalashtirish (arrange fe'lidan)" },
      { en: "organisation", uz: "tashkilot yoki tashkillashtirish (organise fe'lidan)" },
      { en: "attendance", uz: "davomat / qatnashish (attend fe'lidan)" }
    ]
  },
  {
    id: "b1-running-a-company-growth-and-strategy",
    level: "B1",
    icon: "📊",
    title: "Running a company: growth, structure & strategy",
    uzTitle: "Kompaniyani boshqarish: o'sish, tuzilma va strategiya",
    words: [
      // Company structure, history, and timeline (Kompaniya tuzilmasi, tarixi va vaqt)
      { en: "headquarters", uz: "bosh qarorgoh / markaziy ofis" },
      { en: "branch", uz: "filial / mahalliy bo'lim (bank, do'kon yoki kompaniya bo'limi)" },
      { en: "currently", uz: "hozirgi vaqtda / ayni paytda" },
      { en: "former", uz: "sobiq / avvalgi (masalan: a former manager)" },
      { en: "formerly", uz: "ilgari / avvallari" },
      { en: "generation", uz: "avlod / nasl (masalan: third-generation family business)" },

      // Market demand, expansion, and workload (Bozor talabi, kengayish va ish hajmi)
      { en: "variety", uz: "xilma-xillik / turli-tumanlik (mahsulot yoki xizmat turlari)" },
      { en: "growing demand", uz: "o'sib borayotgan talab / ehtiyoj" },
      { en: "expand", uz: "kengaymoq / kengaytirmoq (biznesni yangi hudud yoki bozorga)" },
      { en: "take up", uz: "vaqt yoki joyni egallamoq (yoki yangi ish boshlamoq)" },
      { en: "a great deal", uz: "juda ko'p / katta miqdorda (sanalmaydigan otlar bilan)" },

      // Success, customers, and business goals (Yutuq, mijozlarni jalb qilish va maqsad)
      { en: "achievement", uz: "yutuq / erishilgan katta natija" },
      { en: "attract", uz: "jalb qilmoq / o'ziga tortmoq (masalan: attract new clients)" },
      { en: "ambition", uz: "katta maqsad / intilish / orzu-havas" },
      { en: "profit", uz: "foyda / sof daromad (xarajatlardan tashqari qolgan pul)" },
      { en: "competitors", uz: "raqobatchilar (bir xil bozorda ishlaydigan boshqa kompaniyalar)" }
    ]
  },
  {
    id: "b1-business-and-finance-trends-and-economy",
    level: "B1",
    icon: "📉",
    title: "Business and finance: trends, economy & banking",
    uzTitle: "Biznes va moliya: tendensiyalar, iqtisodiyot va bank ishi",
    words: [
      // Trends and adverbs of degree (Tendensiyalar va o'zgarish darajalari)
      { en: "trend", uz: "tendensiya / umumiy yo'nalish (o'sish yoki pasayish moyilligi)" },
      { en: "slightly", uz: "biroz / ozgina (o'zgarish haqida)" },
      { en: "gradually", uz: "asta-sekin / bosqichma-bosqich" },
      { en: "sharply", uz: "keskin / tez sur'atda" },

      // Noun + preposition collocations for charts (Grafik va hisobot iboralari)
      { en: "gradual rise in", uz: "...da asta-sekin o'sish (masalan: a gradual rise in prices)" },
      { en: "sharp fall in sales", uz: "sotuvlarning keskin pasayishi" },
      { en: "slight increase in profit", uz: "foydaning biroz oshishi" },
      { en: "decrease of", uz: "...ga kamayish (aniq son yoki foiz bilan: a decrease of 10%)" },

      // Economy, inflation, and banking (Iqtisodiyot, inflyatsiya va bank tizimi)
      { en: "inflation", uz: "inflyatsiya (narxlarning umumiy oshishi va pul qadrsizlanishi)" },
      { en: "interest rate", uz: "foiz stavkasi (kredit yoki omonat foizi)" },
      { en: "value of", uz: "...ning qiymati / qadri (pul, uy yoki kompaniya qiymati)" },
      { en: "quarter", uz: "chorak (yilning uch oylik moliyaviy davri)" },
      { en: "raise", uz: "oshirmoq / ko'tarmoq (narx, soliq yoki foiz stavkasini)" },
      { en: "in a row", uz: "ketma-ket / uzluksiz (masalan: three quarters in a row)" },
      { en: "recession", uz: "iqtisodiy pasayish / turg'unlik davri" },
      { en: "growing fear", uz: "ortib borayotgan xavotir / qo'rquv" },
      { en: "loan", uz: "kredit / qarz pul" }
    ]
  },
  {
    id: "b1-business",
    level: "B1",
    icon: "📊",
    title: "Business basics: starting up, customers, profit and markets",
    uzTitle: "Biznes asoslari: ish boshlash, mijozlar, foyda va bozor",
    words: [
      { en: "business plan", uz: "biznes-reja (biznes qanday ishlashini belgilovchi reja)" },
      { en: "launch (a business / product)", uz: "ishga tushirmoq / bozorga chiqarmoq (biznes yoki yangi mahsulot)" },
      { en: "firm", uz: "firma / kompaniya" },
      { en: "manufacture", uz: "ishlab chiqarmoq (odatda zavodda katta hajmda)" },
      { en: "customer care", uz: "mijozlarga xizmat ko'rsatish / mijozlar ehtiyojini qondirish" },
      { en: "priority", uz: "ustuvor vazifa / eng muhim birinchi masala" },
      { en: "market research", uz: "bozor tadqiqoti (mijozlar ehtiyoji va talabini oldindan o'rganish)" },
      { en: "potential customers", uz: "potensial mijozlar (kelajakda mahsulot yoki xizmatni sotib olishi mumkin bo'lganlar)" },
      { en: "risk", uz: "tavakkalchilik / xavf" },
      { en: "expand", uz: "kengaytirmoq / kattalashtirmoq" },
      { en: "CEO (Chief Executive Officer)", uz: "bosh ijrochi direktor" },
      { en: "corporation", uz: "korporatsiya (yagona boshqaruv ostidagi yirik kompaniya yoki kompaniyalar guruhi)" },
      { en: "make a profit", uz: "foyda ko'rmoq / daromad olmoq" },
      { en: "feedback", uz: "fikr-mulohaza / mijoz yoki xodimlarning bahosi" }
    ]
  },
  {
    id: "b1-growing-up",
    level: "B1",
    icon: "⏳",
    title: "Life stages, upbringing and independence",
    uzTitle: "Hayot davrlari, tarbiya va mustaqillik",
    words: [
      { en: "adolescence", uz: "o'smirlik davri / balog'atga yetish davri" },
      { en: "adulthood", uz: "voyaga yetganlik / balog'at davri" },
      { en: "old age", uz: "keksalik davri" },
      { en: "upbringing", uz: "tarbiya (bolalikda olingan tarbiya)" },
      { en: "generation", uz: "avlod" },
      { en: "generation gap", uz: "avlodlar o'rtasidagi tushunmovchilik / farq" },
      { en: "mature", uz: "yetuk / aqli raso / ulg'aygan" },
      { en: "immature", uz: "yosh boladek / hali yetilmagan" },
      { en: "independent", uz: "mustaqil" },
      { en: "rebellious", uz: "quloqsiz / qoidalarga qarshi chiquvchi" },
      { en: "lenient", uz: "yumshoq ko'ngil / qattiqqo'l bo'lmagan (strict ning aksi)" },
      { en: "discipline", uz: "intizom / tartibga solish" },
      { en: "permission", uz: "ruxsat / ijozat" },
      { en: "settle down", uz: "o'rnashib qolmoq / oila qurib tinch hayot boshlamoq" },
      { en: "pass away", uz: "vafot etmoq / olamdan o'tmoq (die so'zining muloyim shakli)" },
      { en: "look back on", uz: "o'tmishni eslamoq / xotirlamoq" },
      { en: "overcome", uz: "yengib o'tmoq (qiyinchiliklarni)" }
    ]
  },
  {
    id: "b1-animals-and-insects",
    level: "B1",
    icon: "🦅",
    title: "Wildlife, habitats and animal characteristics",
    uzTitle: "Yovvoyi tabiat, yashash muhiti va hayvonlar xususiyatlari",
    words: [
      { en: "habitat", uz: "tabiiy yashash muhiti" },
      { en: "wildlife", uz: "yovvoyi tabiat / yovvoyi hayvonot dunyosi" },
      { en: "predator", uz: "yirtqich hayvon" },
      { en: "prey", uz: "o'lja (yirtqichga yem bo'ladigan jonivor)" },
      { en: "species", uz: "tur / biologik tur" },
      { en: "extinct", uz: "butunlay qirilib ketgan / yo'q bo'lib ketgan" },
      { en: "conservation", uz: "tabiatni va hayvonot dunyosini muhofaza qilish" },
      { en: "hunt", uz: "ovlamoq / ov qilmoq" },
      { en: "poach", uz: "noqonuniy ovlamoq (brakonerlik qilmoq)" },
      { en: "breed", uz: "ko'paytirmoq / zot / nasl" },
      { en: "fur", uz: "mo'yna / jun (hayvon terisidagi)" },
      { en: "feather", uz: "pat / par" },
      { en: "scale", uz: "tangacha (baliq yoki sudralib yuruvchilarda)" },
      { en: "claw", uz: "panja / tirnoq (hayvon yoki qushniki)" },
      { en: "paw", uz: "panja (mushuk, it, ayiq kabi hayvonlarda)" },
      { en: "hoof", uz: "tuyoq (ot, sigir, echki kabi hayvonlarda)" },
      { en: "horn", uz: "shox" },
      { en: "tail", uz: "dum" },
      { en: "bite", uz: "tishlamoq / chaqmoq" },
      { en: "sting", uz: "chaqmoq (ari, chivin, chayon kabi hasharotlar)" },
      { en: "crawl", uz: "emaklamoq / o'rmalamoq" },
      { en: "migrate", uz: "migratsiya qilmoq / mavsumiy ko'chib yurmoq" },
      { en: "domestic / tamed", uz: "qo'lga o'rgatilgan / xonakilashtirilgan" }
    ]
  },
  {
    id: "b1-the-natural-world",
    level: "B1",
    icon: "🌿",
    title: "The natural world: animals, birds, plants and nature verbs",
    uzTitle: "Tabiat olami: hayvonlar, qushlar, o'simliklar va tabiatga oid fe'llar",
    words: [
      { en: "wing / feather / beak", uz: "qanot / pat / tumshuq" },
      { en: "nest / eggs", uz: "uya / tuxumlar" },
      { en: "fur / tail / paw / claws", uz: "mo'yna / dum / panja / tirnoqlar" },
      { en: "horns", uz: "shoxlar" },
      { en: "leaf (leaves) / branch / roots", uz: "barg (barglar) / shox / ildizlar" },
      { en: "frog / whale / shark", uz: "baqa / kit / akula" },
      { en: "bat / worm / deer", uz: "ko'rshapalak / chuvalchang / kiyik yoki bug'u (birlik va ko'plikda bir xil)" },
      { en: "owl / fox / pigeon", uz: "boyqush / tulki / kaptar" },
      { en: "flower / blossom", uz: "gullamoq / kurtak yozib gullamoq" },
      { en: "pick flowers / fruit", uz: "gul yoki meva uzmoq (yiqilgan narsani olish uchun 'pick up' ishlatiladi)" },
      { en: "lay eggs", uz: "tuxum qo'ymoq (qushlar yoki sudraluvchilar haqida)" },
      { en: "grow (flowers / crops)", uz: "o'smoq / o'stirmoq yoki yetishtirmoq (o'simliklar)" }
    ]
  },
  {
    id: "b1-sport-venues-equipment-and-competitions",
    level: "B1",
    icon: "🏆",
    title: "Sport and leisure: venues, equipment & competitions",
    uzTitle: "Sport va bo'sh vaqt: maydonlar, jihozlar va musobaqalar",
    words: [
      // Track, motor racing, and ice hockey (Yengil atletika, avtopoyga va xokkey)
      { en: "athletics", uz: "yengil atletika (yugurish, sakrash va uloqtirish turlari)" },
      { en: "athlete", uz: "yengil atletikachi / sportchi" },
      { en: "track", uz: "yugurish yo'lakchasi (stadionda) yoki poyga trassasi" },
      { en: "throw", uz: "uloqtirmoq / otmoq (nayza, disk yoki yadro kabi)" },
      { en: "motor racing", uz: "avtopoyga / avtomobil sporti" },
      { en: "racing driver", uz: "poygachi / avtopoygachi" },
      { en: "ice hockey", uz: "muz xokkeyi" },
      { en: "ice hockey player", uz: "xokkeychi" },
      { en: "hockey stick", uz: "xokkey klyushkasi (shoxli tayoq)" },
      { en: "ice hockey rink", uz: "xokkey maydonchasi / muz maydoni" },

      // Pitches, courses, courts, and rings (Sport maydonlari va ringlar)
      { en: "pitch", uz: "futbol yoki regbi maydoni (stadionda)" },
      { en: "golf course", uz: "golf maydoni" },
      { en: "basketball court", uz: "basketbol maydonchasi" },
      { en: "boxing ring", uz: "boks ringi" },

      // Outdoor adventure and competition results (Sarguzasht sporti va natijalar)
      { en: "rock climbing", uz: "qoyaga chiqish / alpinizm" },
      { en: "champion", uz: "chempion / g'olib" },
      { en: "win / lose", uz: "yutmoq / g'alaba qozonmoq (win) — yutqazmoq (lose)" }
    ]
  },
  {
    id: "b1-sport",
    level: "B1",
    icon: "🏅",
    title: "Sport: sports types, gear, athletics and competition basics",
    uzTitle: "Sport: sport turlari, anjomlar, yengil atletika va musobaqa asoslari",
    words: [
      { en: "bowling", uz: "bouling (maxsus sharlar bilan keglarni yiqitish o'yini)" },
      { en: "windsurfing", uz: "vindserfing (yelkanli taxtada suvda suzish)" },
      { en: "snowboarding", uz: "snoubord sporti" },
      { en: "scuba diving", uz: "akvalang bilan suv ostiga sho'ng'ish" },
      { en: "motor racing", uz: "avtopoyga" },
      { en: "club", uz: "klyushka (golfda maxsus tayoq)" },
      { en: "racket", uz: "raketka (tennis, badminton yoki skvoshda)" },
      { en: "bat", uz: "raketka yoki bita (stol tennisi, kriket yoki beysbolda)" },
      { en: "stick", uz: "klyushka (xokkeyda)" },
      { en: "fishing rod / line", uz: "qarmoq / qarmoq ipi" },
      { en: "high jump / long jump", uz: "balandlikka sakrash / uzunlikka sakrash" },
      { en: "gymnastics", uz: "gimnastika" },
      { en: "marathon", uz: "marafon (uzoq masofali yugurish poygasi)" },
      { en: "set a record / hold the record", uz: "rekord o'rnatmoq / rekordni saqlab turmoq" },
      { en: "qualify (for)", uz: "saralashdan o'tib musobaqaga yo'llanma olmoq" },
      { en: "semi-final", uz: "yarim final" },
      { en: "competitive", uz: "raqobatbardosh / g'alabaga intiluvchan" },
      { en: "trophy", uz: "kubok / sovrin (g'alaba ramzi)" },
      { en: "referee", uz: "hakam / referi (o'yin qoidalarini nazorat qiluvchi)" },
      { en: "fan / spectator", uz: "muxlis / tomoshabin (stadion yoki zalda)" }
    ]
  },
  {
    id: "b1-competitive-sport-tournaments-and-outcomes",
    level: "B1",
    icon: "🥇",
    title: "Competitive sport: tournaments, outcomes & performance",
    uzTitle: "Musobaqa sporti: turnirlar, natijalar va o'yin mahorati",
    words: [
      // Tournaments, leagues, and rivals (Turnirlar, ligalar va raqiblar)
      { en: "competitive sport", uz: "raqobatli sport / professional musobaqa sporti" },
      { en: "tournament", uz: "turnir (bir nechta bosqichdan iborat musobaqa)" },
      { en: "league", uz: "liga / chempionat jadvali (mavsum davomidagi musobaqa)" },
      { en: "opponent", uz: "raqib / qarshi tomondagi o'yinchi yoki jamoa" },
      { en: "referee", uz: "hakam / sudya (sport o'yinini boshqaruvchi)" },
      { en: "spectator", uz: "tomoshabin (stadionda o'yinni kuzatuvchi odam)" },

      // Defeating, drawing, leading, and giving up (Yengish, durang, ustunlik va taslim bo'lish)
      { en: "defeat", uz: "mag'lub etmoq / yengmoq" },
      { en: "draw", uz: "durang o'ynamoq / teng natija qayd etmoq (o'tgan zamoni: drew)" },
      { en: "lead", uz: "oldinda bormoq / hisobda ustunlik qilmoq (yoki yetakchilik)" },
      { en: "give up", uz: "taslim bo'lmoq / kurashni to'xtatmoq" },

      // Praising top performance (Ajoyib o'yinni baholash)
      { en: "superb", uz: "ajoyib / benuqson / juda yuqori darajadagi" },
      { en: "incredible", uz: "aql bovar qilmaydigan / hayratlanarli darajada zo'r" }
    ]
  },
  {
    id: "b1-books-and-films-genres-reviews-and-craft",
    level: "B1",
    icon: "🎬",
    title: "Books and films: genres, plot, reviews & word families",
    uzTitle: "Kitoblar va filmlar: janrlar, syujet, taqrizlar va so'z yasalishi",
    words: [
      // Literary and film genres (Adabiyot va kino janrlari)
      { en: "literature", uz: "adabiyot / badiiy asarlar" },
      { en: "fiction", uz: "badiiy adabiyot / to'qima hikoya va romanlar (non-fiction aksinchasi)" },
      { en: "thriller", uz: "triller / hayajonli va keskin syujetli kitob yoki film" },
      { en: "science fiction", uz: "ilmiy fantastika (kosmos, kelajak yoki texnologiya haqida)" },
      { en: "biography", uz: "tarjimai hol / mashhur odamlar hayoti haqidagi kitob" },

      // Plot, reviews, and film elements (Syujet, taqriz va kino unsurlari)
      { en: "complicated", uz: "murakkab / tushunish qiyin yoki chigal (syujet haqida)" },
      { en: "plot", uz: "syujet / asar yoki filmning asosiy voqealar rivoji" },
      { en: "review", uz: "taqriz / kitob, film yoki spektakl haqidagi tanqidiy baho" },
      { en: "special effect", uz: "maxsus effekt (kinodagi kompyuter va vizual sahnalar)" },
      { en: "subtitle", uz: "subtitr (ekran ostidagi tarjima yoki matn)" },

      // Word families: craft and people (Ijod jarayoni va kasb egalari)
      { en: "acting", uz: "aktyorlik mahorati / rol ijro etish" },
      { en: "directing", uz: "rejissyorlik / film yoki sahnani boshqarish" },
      { en: "entertainer", uz: "tomoshabinlarni xursand qiluvchi artist (xonanda, qiziqchi)" },
      { en: "reviewer", uz: "taqrizchi / kitob va filmlarga baho beruvchi tanqidchi" }
    ]
  },
  {
    id: "b1-music-instruments-orchestra-and-recording",
    level: "B1",
    icon: "🎼",
    title: "Music: instruments, orchestra, performance & studio",
    uzTitle: "Musiqa: cholg'ular, orkestr, jonli ijro va studiya yozuvi",
    words: [
      // Orchestral, wind, and bass instruments + musicians (Cholg'u asboblari va ijrochilar)
      { en: "cello", uz: "violonchel (katta torli cholg'u asbobi)" },
      { en: "cellist", uz: "violonchelchi" },
      { en: "saxophone", uz: "saksofon" },
      { en: "saxophonist", uz: "saksofonchi" },
      { en: "trumpet", uz: "truba / karnay (mis puflama cholg'u)" },
      { en: "trumpeter", uz: "trubachi / karnaychi" },
      { en: "flute", uz: "fleyta / nay" },
      { en: "flautist", uz: "fleytachi / naychi" },
      { en: "bass guitar", uz: "bas-gitara (past tovushli gitara)" },
      { en: "bass guitarist", uz: "bas-gitarachi" },

      // Composers, orchestra, and live performance (Kompozitor, orkestr va sahna ijrosi)
      { en: "composer", uz: "kompozitor / bastakor (ayniqsa klassik musiqa muallifi)" },
      { en: "songwriter", uz: "qo'shiq muallifi (ham musiqasi, ham matnini yozuvchi)" },
      { en: "orchestra", uz: "orkestr (ko'p musiqachilardan iborat katta jamoa)" },
      { en: "conduct", uz: "dirijyorlik qilmoq / orkestrni boshqarmoq" },
      { en: "conductor", uz: "dirijyor" },
      { en: "solo artist", uz: "yakka ijrochi / guruhsiz ijod qiluvchi xonanda" },
      { en: "perform", uz: "ijro etmoq / sahnada chiqish qilmoq" },
      { en: "live performance", uz: "jonli ijro (yozuv emas, to'g'ridan-to'g'ri sahnada)" },
      { en: "tune", uz: "kuy / ohang / melodiya" },
      { en: "lyrics", uz: "qo'shiq matni / so'zlari" },
      { en: "soundtrack", uz: "saundtrek / film yoki teleserial uchun yozilgan musiqa" },

      // Recording, releases, and promotion (Ovoz yozish va reklama)
      { en: "record", uz: "ovoz yoki qo'shiq yozmoq (fe'l) / plastinka yoki yozuv (ot)" },
      { en: "make music", uz: "musiqa yaratmoq yoki ijro etmoq" },
      { en: "download / stream (music)", uz: "yuklab olmoq / internet orqali real vaqtda tinglamoq (musiqani)" },
      { en: "recording studio", uz: "ovoz yozish studiyasi" },
      { en: "advertise", uz: "reklama qilmoq / targ'ib qilmoq" },
      { en: "advert", uz: "reklama / e'lon" }
    ]
  },
  {
    id: "b1-special-events-festivals-and-traditions",
    level: "B1",
    icon: "🎆",
    title: "Special events: festivals, customs & celebrations",
    uzTitle: "Maxsus tadbirlar: festivallar, urf-odatlar va tantanalar",
    words: [
      // Organising, timing, and participation (Tadbir o'tkazish, davriylik va ishtirok)
      { en: "hold", uz: "o'tkazmoq / tashkil qilmoq (tadbir yoki festivalni)" },
      { en: "take place", uz: "bo'lib o'tmoq / sodir bo'lmoq (rejalashtirilgan tadbir haqida)" },
      { en: "annual", uz: "yillik / har yili o'tkaziladigan (masalan: an annual festival)" },
      { en: "gather", uz: "yig'ilmoq / to'planmoq (ko'p odamlarning bir joyga yig'ilishi)" },
      { en: "involved", uz: "jalb qilingan / ishtirok etayotgan (tadbir yoki ishda)" },
      { en: "consists of", uz: "...dan iborat bo'lmoq (tarkibiy qismlarni sanashda)" },
      { en: "celebration", uz: "bayram / tantana / nishonlash marosimi" },

      // Spectacular atmosphere and customs (Ta'sirchan manzara va urf-odatlar)
      { en: "spectacular", uz: "ajoyib / hayratlanarli / juda tomoshabop" },
      { en: "custom", uz: "urf-odat / an'ana (jamiyat yoki hududga xos odat)" },
      { en: "tradition", uz: "an'ana / avloddan avlodga o'tib kelayotgan odat" },
      { en: "customary", uz: "odat tusiga kirgan / an'anaviy (rasmiy yoki odatiy)" }
    ]
  },
  {
    id: "b1-travel-bookings-packages-and-accommodation",
    level: "B1",
    icon: "🧳",
    title: "Travel bookings: destinations, packages & accommodation",
    uzTitle: "Sayohat band qilish: manzillar, turpaketlar va turar joy turlari",
    words: [
      // Destinations and specialist holidays (Manzil va maxsus sayohat turlari)
      { en: "destination", uz: "boriladigan manzil / sayohat nuqtasi" },
      { en: "package holiday", uz: "turpaket / parvoz, mehmonxona va transferni o'z ichiga olgan tayyor sayohat" },
      { en: "city break", uz: "boshqa shaharga qisqa muddatli sayohat (odatda 2–4 kunlik)" },
      { en: "go on a cruise", uz: "kruizga chiqmoq / katta kemada dengiz sayohatiga bormoq" },
      { en: "brochure", uz: "sayohat bukleti / turistik katalog" },

      // Accommodation types and meal plans (Turar joy va ovqatlanish turlari)
      { en: "accommodation", uz: "turar joy / yashash joyi (mehmonxona, kvartira)" },
      { en: "B&B (bed and breakfast)", uz: "tunash va nonushtani o'z ichiga olgan kichik mehmonxona yoki uy" },
      { en: "youth hostel", uz: "yoshlar xosteli / sayohatchilar uchun arzon umumiy yotoqxona" },
      { en: "self-catering", uz: "o'zi ovqat tayyorlaydigan turar joy (oshxonasi bor kvartira yoki kottej)" },
      { en: "all-inclusive", uz: "hamma narsa ichida (turar joy, barcha ovqatlar va ichimliklar narxga kirgan)" },
      { en: "half board", uz: "yarim pansion (narxga faqat nonushta va kechki ovqat kiradi)" },
      { en: "full board", uz: "to'liq pansion (nonushta, tushlik va kechki ovqat narxga kiradi)" },

      // Booking conditions, payments, and availability (Band qilish shartlari va to'lov)
      { en: "reservation", uz: "oldindan band qilish / bron (xona, stol yoki chipta uchun)" },
      { en: "in advance", uz: "oldindan / vaqtliroq (masalan: book a flight in advance)" },
      { en: "deposit", uz: "oldindan to'lanadigan garov puli / boshlang'ich to'lov" },
      { en: "cancellation", uz: "bekor qilish (band qilingan joy yoki safarni)" },
      { en: "fully booked", uz: "to'liq band qilingan / bo'sh xona yoki joy qolmagan" }
    ]
  },
  {
    id: "b1-travel",
    level: "B1",
    icon: "✈️",
    title: "Travel: transport types, journeys, flights and everyday terms",
    uzTitle: "Sayohat: transport turlari, safarlar, parvozlar va kundalik atamalar",
    words: [
      { en: "coach / tram / van / lorry", uz: "shaharlararo avtobus / tramvay / furgon / yuk mashinasi" },
      { en: "steering wheel / boot", uz: "rul (chambaragi) / mashina yukxonasi (bagajxona)" },
      { en: "petrol station / break down", uz: "yoqilg'i quyish shoxobchasi / buzilib qolmoq (transport haqida)" },
      { en: "high-speed train / platform", uz: "tezyurar poyezd / perron (poyezd platformasi)" },
      { en: "helicopter / wings", uz: "vertolyot / qanotlar" },
      { en: "terminal / runway / security", uz: "aeroport terminali / uchish-qo'nish yo'lagi / xavfsizlik nazorati" },
      { en: "journey / trip / travel", uz: "safar yoki sayohat (journey — odatda uzoqroq; trip — qisqaroq; travel — umumiy sayohat/sayohat qilmoq)" },
      { en: "business trip / go on a trip", uz: "xizmat safari / sayohatga chiqmoq" },
      { en: "flight / delayed / cancelled", uz: "parvoz / kechiktirilgan / bekor qilingan" },
      { en: "on time", uz: "o'z vaqtida / aniq belgilangan soatda (punktual)" },
      { en: "bumpy landing", uz: "notekis / silkinishli qo'nish" },
      { en: "get seasick / get airsick", uz: "dengiz kasalligiga chalinmoq / samolyotda ko'ngil aynimoq" }
    ]
  },
  {
    id: "b1-air-travel-cabin-crew-runway-and-customs",
    level: "B1",
    icon: "🛫",
    title: "Air travel: cabin safety, crew, runway & customs",
    uzTitle: "Havo transporti: samolyot saloni, ekipaj, uchish yo'lagi va bojxona",
    words: [
      // Terminal, excess luggage, and seating (Terminal, ortiqcha yuk va o'rindiqlar)
      { en: "terminal building", uz: "aeroport terminali / yo'lovchilar binosi" },
      { en: "excess baggage", uz: "ortiqcha yuk (ruxsat etilgan og'irlikdan oshgan bagaj)" },
      { en: "window seat", uz: "oyna oldidagi o'rindiq" },
      { en: "aisle seat", uz: "yo'lak tomondagi o'rindiq (o'tish yo'lagi cheti)" },

      // On board: cabin, crew, and runway (Samolyot bortida, ekipaj va uchish yo'lagi)
      { en: "overhead locker", uz: "tepadagi yuk javoni (qo'l yuki qo'yiladigan yopiq javon)" },
      { en: "fasten your seat belt", uz: "xavfsizlik kamarini taqmoq / mahkamlamoq" },
      { en: "cabin crew", uz: "bort kuzatuvchilari / styuard va styuardessalar jamoasi" },
      { en: "runway", uz: "uchish-qo'nish yo'lagi (samolyot tezlanib uchadigan va qo'nadigan yo'l)" },
      { en: "turbulence", uz: "turbulentlik / havo oqimi sababli samolyotning silkinishi" },

      // Arrival, luggage claim, and customs (Qo'nish, yukni olish va bojxona)
      { en: "baggage reclaim", uz: "bagaj olish bo'limi (qo'ngandan keyin yuklar chiqadigan lenta)" },
      { en: "go through customs", uz: "bojxona nazoratidan o'tmoq (yuklarni tekshirtirmoq)" }
    ]
  },
  {
    id: "b1-hotels-and-restaurants-facilities-and-dining",
    level: "B1",
    icon: "🍽️",
    title: "Hotels and restaurants: facilities, reservations & dining",
    uzTitle: "Mehmonxonalar va restoranlar: qulayliklar, band qilish va ovqatlanish",
    words: [
      // Hotel location, rooms, and facilities (Mehmonxona joylashuvi, xonalar va qulayliklar)
      { en: "heart", uz: "markaz / shaharning qoq o'rtasi (masalan: in the heart of the city)" },
      { en: "facilities", uz: "qulayliklar / xizmatlar va sharoitlar (basseyn, sport zali va boshqalar)" },
      { en: "twin", uz: "ikki kishilik alohida karavotli xona (twin room)" },
      { en: "satellite TV", uz: "sun'iy yo'ldosh televideniyesi" },
      { en: "mini bar", uz: "mini-bar (xona ichidagi kichik muzlatkich va ichimliklar)" },
      { en: "safe", uz: "seyf (qimmatbaho buyumlar saqlanadigan qulf quti)" },
      { en: "room service", uz: "xonaga ovqat va ichimlik yetkazib berish xizmati" },
      { en: "housekeeping", uz: "xonalarni tozalash va tartibga keltirish xizmati" },

      // Booking and availability (Band qilish va bo'sh joylar)
      { en: "book a room in advance", uz: "xonani oldindan band qilmoq" },
      { en: "reserve", uz: "band qilmoq / bron qilmoq (xona yoki stolni)" },
      { en: "fully booked", uz: "to'liq band qilingan / bo'sh xona yoki joy qolmagan" },
      { en: "make a reservation", uz: "oldindan joy band qilmoq" },

      // Restaurant courses, tips, and bills (Restoran taomlari, choychaqa va hisob)
      { en: "three-course meal", uz: "uch taomli tushlik yoki kechki ovqat (salat, asosiy taom va shirinlik)" },
      { en: "starter", uz: "birinchi yengil taom / ishtaha ochuvchi taom (salat yoki sho'rva)" },
      { en: "main course", uz: "asosiy taom" },
      { en: "dessert", uz: "desert / shirinlik (ovqatdan keyin yeyiladigan)" },
      { en: "include", uz: "o'z ichiga olmoq (masalan: Service is included — xizmat haqi narxga kiritilgan)" },
      { en: "tip", uz: "choychaqa (ofitsiant yoki xodimga beriladigan qo'shimcha pul)" },
      { en: "service charge", uz: "xizmat ko'rsatish haqi (hisobga qo'shiladigan foiz)" }
    ]
  },
  {
    id: "b1-cafes-specialist-drinks-and-snacks",
    level: "B1",
    icon: "🥐",
    title: "Cafes: specialist coffees, bakery items & ordering",
    uzTitle: "Kafelar: maxsus ichimliklar, pishiriqlar va buyurtma jarayoni",
    words: [
      // Specialist hot drinks (Maxsus issiq ichimliklar)
      { en: "herbal tea", uz: "o'tli choy / dorivor giyohlardan tayyorlangan choy" },
      { en: "decaf tea / coffee", uz: "kofeinsiz choy yoki qahva" },
      { en: "espresso", uz: "espresso (juda achchiq va quyuq kichik qahva)" },

      // Cafe sandwiches, breads, and pastries (Kafe sendvichlari, nonlar va pishiriqlar)
      { en: "waffle", uz: "vafli (katak-katak naqshli yumshoq yoki qarsildoq pishiriq)" },
      { en: "toastie", uz: "tosterda qizdirilgan pishloqli yoki nachinkali issiq sendvich" },
      { en: "panini", uz: "panini (grilda bosib qizdirilgan italyan sendvichi)" },
      { en: "bagel", uz: "beygl (o'rtasi teshik yumshoq bulochka yoki sendvich)" },
      { en: "wrap", uz: "lavashga o'ralgan yengil taom / rulet-sendvich" },
      { en: "baguette", uz: "baget (uzunchoq va qarsildoq fransuz noni)" },

      // Cafe actions and extras (Kafedagi harakatlar va qo'shimchalar)
      { en: "heat up", uz: "isitib bermoq / qizdirmoq (ovqat yoki pishiriqni)" },
      { en: "loyalty card", uz: "sodiqlik kartasi (har bir xaridga muhr bosilib bepul ichimlik beradigan karta)" }
    ]
  },
  {
    id: "b1-sightseeing-monuments-atmosphere-and-recommendations",
    level: "B1",
    icon: "🏛️",
    title: "Sightseeing holidays: monuments, atmosphere & reviews",
    uzTitle: "Sayohat ta'tillari: tarixiy obidalar, muhit va tavsiyalar",
    words: [
      // Religious and historic landmarks (Diniy va tarixiy obidalar)
      { en: "cathedral", uz: "sobor / bosh cherkov (shahardagi eng katta va asosiy cherkov)" },
      { en: "temple", uz: "ibodatxona / ma'bad (turli dinlarga oid tarixiy yoki diniy bino)" },
      { en: "historic monument", uz: "tarixiy yodgorlik / obida" },
      { en: "attraction", uz: "diqqatga sazovor joy / sayyohlarni jalb qiluvchi maskan" },
      { en: "ancient", uz: "qadimiy / juda ko'hna" },

      // Describing places and atmosphere (Joylarni va muhitni tasvirlash)
      { en: "magnificent", uz: "muhtasham / nihoyatda chiroyli va hayratlanarli" },
      { en: "packed", uz: "odamlar bilan liq to'la / juda gavjum" },
      { en: "lively", uz: "jonli / quvnoq va harakatga boy (ko'cha, bozor yoki shahar haqida)" },
      { en: "plenty", uz: "mo'l-ko'l / yetarlicha ko'p (masalan: plenty of things to see)" },

      // Recommendations and travel experiences (Tavsiyalar va sayohat tajribasi)
      { en: "worth", uz: "arziydigan / ko'rishga loyiq (masalan: It's well worth visiting)" },
      { en: "guided tour", uz: "gid hamrohligidagi ekskursiya" }
    ]
  },
  {
    id: "b1-holidays-by-the-sea-coastline-and-sun-safety",
    level: "B1",
    icon: "🌊",
    title: "Holidays by the sea: coastline, water sports & sun safety",
    uzTitle: "Dengiz bo'yida ta'til: qirg'oq relyefi, suv sporti va quyoshdan himoya",
    words: [
      // Coastline features, weather, and sea conditions (Qirg'oq tuzilishi, havo va dengiz holati)
      { en: "cliff", uz: "tik qoya / dengiz bo'yidagi baland jarlik" },
      { en: "shore", uz: "qirg'oq / dengiz yoki ko'lning suv bilan tutashgan cheti" },
      { en: "breeze", uz: "shabada / mayin va salqin dengiz shamoli" },
      { en: "rough", uz: "to'lqinli / notinch va shamolli (dengiz haqida)" },
      { en: "tide", uz: "dengiz suvining ko'tarilishi va pasayishi" },

      // Strolling and windsurfing (Sayr va vindserfing)
      { en: "stroll", uz: "sayr / shoshilmasdan aylanib yurish (yoki sayr qilmoq)" },
      { en: "windsurfing", uz: "vindserfing (yelkanli taxtada suv ustida uchish sporti)" },

      // Sun protection, risks, and advice (Quyoshdan himoyalanish, xavf va tavsiya)
      { en: "shade", uz: "soya / salqin joy (quyosh nuri tushmaydigan joy)" },
      { en: "sunscreen", uz: "quyoshdan himoyalovchi krem yoki losyon" },
      { en: "sunblock", uz: "quyosh nurlarini to'suvchi kuchli himoya kremi" },
      { en: "protection", uz: "himoya / saqlanish (masalan: sun protection)" },
      { en: "sunburn", uz: "quyoshda kuyish (terining qizarib achishishi)" },
      { en: "at risk of", uz: "...xavfi ostida bo'lmoq (masalan: at risk of skin cancer)" },
      { en: "recommend", uz: "tavsiya qilmoq / maslahat bermoq" }
    ]
  },
  {
    id: "b1-holidays",
    level: "B1",
    icon: "🏖️",
    title: "Holidays: accommodation, holiday types, trips and descriptions",
    uzTitle: "Ta'til va sayohatlar: turar joy, ta'til turlari va tavsif sifatlari",
    words: [
      { en: "campsite / pitch a tent", uz: "lager / kemping maydonchasi / chodir o'rnatmoq" },
      { en: "guesthouse / youth hostel", uz: "mehmon uy / yoshlar yotoqxonasi (xostel)" },
      { en: "package holiday", uz: "paketli sayohat (yo'l, yashash va ovqatlanish oldindan birga to'lanadigan ta'til)" },
      { en: "cruise / sightseeing", uz: "dengiz kruizi / diqqatga sazovor joylarni tomosha qilish" },
      { en: "adventure holiday", uz: "sarguzashtli sayohat (hayajonli va noodatiy mashg'ulotlarga boy ta'til)" },
      { en: "get away", uz: "dam olish uchun boshqa joyga chiqib ketmoq / kundalik tashvishlardan uzoqlashmoq" },
      { en: "surrounding countryside", uz: "atrofdagi qishloq joylar yoki tabiat manzarasi" },
      { en: "memorable holiday", uz: "unutilmas / xotirada qoladigan ta'til" },
      { en: "fascinating / impressive", uz: "maftunkor / juda qiziqarli / hayratlanarli (mahobatli)" },
      { en: "delightful / exceptional", uz: "yoqimli va maftunkor / a'lo darajadagi (g'oyat yaxshi)" },
      { en: "luxurious", uz: "hashamatli / juda qulay" },
      { en: "unique opportunity", uz: "noyob imkoniyat" }
    ]
  },
  {
    id: "b1-the-physical-world",
    level: "B1",
    icon: "🧭",
    title: "The physical world, climate and geography",
    uzTitle: "Geografik hududlar, iqlim va tabiiy ko'rinish",
    words: [
      { en: "consist of", uz: "...dan tashkil topgan bo'lmoq / iborat bo'lmoq" },
      { en: "region", uz: "mintaqa / hudud / o'lka" },
      { en: "contrast", uz: "farq / qarama-qarshilik / taqqoslash" },
      { en: "climate", uz: "iqlim" },
      { en: "landscape", uz: "landshaft / tabiiy manzara / ko'rinish" },
      { en: "altitude", uz: "balandlik (dengiz sathidan)" },
      { en: "coastline", uz: "qirg'oq chizig'i" },
      { en: "border", uz: "chegara" },
      { en: "terrain", uz: "yer relyefi / hudud yuzasi" },
      { en: "temperate", uz: "mo'tadil (iqlim haqida)" },
      { en: "arid / dry", uz: "qurg'oqchil / quruq" },
      { en: "humid", uz: "nam / rutubatli" },
      { en: "freezing point", uz: "muz nuqtasi (0°C)" },
      { en: "stretch", uz: "cho'zilmoq / yoyilmoq (masalan: mountains stretch for miles)" },
      { en: "surround", uz: "o'rab olmoq / qurshab turmoq" },
      { en: "located / situated", uz: "joylashgan" },
      { en: "remote", uz: "olis / chekka / odam kam boradigan" }
    ]
  },
  {
    id: "b1-newspaper-and-television-publishing-and-broadcasting",
    level: "B1",
    icon: "📡",
    title: "Newspaper and television: publishing, TV genres & digital media",
    uzTitle: "Gazeta va televideniye: nashriyot, teledastur janrlari va raqamli media",
    words: [
      // Publishing, editions, and reach (Nashr etish, nashr turlari va qamrov)
      { en: "come out", uz: "nashrdan chiqmoq / sotuvga chiqmoq (gazeta, jurnal yoki kitob haqida)" },
      { en: "publish", uz: "nashr etmoq / chop etmoq (gazeta, maqola yoki kitobni)" },
      { en: "national", uz: "umummilliy / butun mamlakat bo'ylab tarqaladigan" },
      { en: "regional", uz: "mintaqaviy / ma'lum bir viloyat yoki hududga oid" },
      { en: "e-paper", uz: "elektron gazeta / gazetaning internetdagi raqamli nusxasi" },
      { en: "mobile edition", uz: "mobil nashr / telefon va planshetlar uchun moslashtirilgan son" },

      // Journalism, reports, and sources (Jurnalistika, hisobotlar va manbalar)
      { en: "report", uz: "reportaj / yangiliklar xabari yoki rasmiy hisobot (yoki xabar bermoq)" },
      { en: "review", uz: "taqriz / film, kitob yoki ko'rsatuv haqidagi tanqidiy sharh" },
      { en: "advertisement", uz: "reklama / e'lon (advert so'zining to'liq rasmiy shakli)" },
      { en: "according to", uz: "...ga ko'ra / ...ning ma'lumotiga qaraganda" },

      // Specialist TV genres, broadcasting, and forums (Maxsus telejanrlar, efir va forum)
      { en: "chat show", uz: "tok-shou / boshlovchi mashhur mehmonlar bilan suhbatlashadigan ko'rsatuv" },
      { en: "soap opera", uz: "teleserial / kundalik hayot va oilaviy voqealar haqidagi ko'p qismli serial" },
      { en: "reality TV show", uz: "realiti-shou / oddiy odamlarning haqiqiy hayoti va bellashuvi ko'rsatiladigan dastur" },
      { en: "forum", uz: "internet forumi / foydalanuvchilar fikr almashadigan onlayn muhokama maydoni" },
      { en: "broadcast", uz: "efirga uzatmoq / televideniye yoki radio orqali namoyish qilmoq" }
    ]
  },
  {
    id: "b1-phoning-and-texting-connections-codes-and-messages",
    level: "B1",
    icon: "☎️",
    title: "Phoning and texting: connections, codes & messages",
    uzTitle: "Telefon va SMS: ulanish, kodlar va xabar qoldirish",
    words: [
      // Dialling, getting through, and transferring calls (Raqam terish, ulanish va o'tkazish)
      { en: "dial", uz: "raqam termoq (telefon tugmalari yoki ekranida raqam bosmoq)" },
      { en: "the wrong number", uz: "noto'g'ri raqam (boshqa odamga tushib qolish holati)" },
      { en: "get through", uz: "bog'lana olmoq / liniyaga tushmoq" },
      { en: "I'm putting you through", uz: "sizni ulab beryapman / kerakli odamga o'tkazyapman" },
      { en: "hang up", uz: "go'shakni qo'ymoq / qo'ng'iroqni yakunlamoq" },

      // Voicemails, landlines, and dialling codes (Ovozli xabar, statsionar telefon va kodlar)
      { en: "leave a message", uz: "xabar qoldirmoq (og'zaki yoki yozma)" },
      { en: "answerphone", uz: "avtojavob beruvchi / ovozli xabar qoldirish xizmati" },
      { en: "landline", uz: "statsionar telefon / simli uy yoki ofis telefoni" },
      { en: "dialling code", uz: "shahar yoki hudud telefon kodi" },

      // Texting shorthand (Matn xabarlaridagi qisqartmalar)
      { en: "abbreviation", uz: "qisqartma (SMS yoki yozishmalardagi qisqa yozuv)" }
    ]
  },
  {
    id: "b1-computers-software-system-backups-and-issues",
    level: "B1",
    icon: "💻",
    title: "Computers: software, operating systems, backups & issues",
    uzTitle: "Kompyuterlar: dasturlar, operatsion tizim, zaxira va nosozliklar",
    words: [
      // Software, operating system, and storage hardware (Dasturlar, tizim va xotira)
      { en: "software", uz: "dasturiy ta'minot / kompyuter dasturlari to'plami" },
      { en: "application", uz: "ilova / amaliy dastur" },
      { en: "operating system", uz: "operatsion tizim (masalan: macOS, Windows, Linux)" },
      { en: "hard drive", uz: "qattiq disk / asosiy ichki xotira diski" },
      { en: "cd-rom", uz: "optik disk yurituvchi / CD-ROM diski" },

      // Installing, running, and backing up data (O'rnatish, ishga tushirish va zaxiralash)
      { en: "install", uz: "o'rnatmoq / kompyuterga dastur yoki tizimni yuklab o'rnatmoq" },
      { en: "running", uz: "ishlab turgan / faol holatda bo'lgan (dastur yoki jarayon)" },
      { en: "store", uz: "saqlamoq / xotirada tutmoq (ma'lumot yoki fayllarni)" },
      { en: "back up", uz: "zaxira nusxa olmoq / ma'lumotlarni xavfsiz joyga ko'chirib qo'ymoq" },
      { en: "make a backup", uz: "zaxira nusxa yaratmoq" },

      // Printouts, crashes, and protection (Chop etilgan nusxa, qotib qolish va himoya)
      { en: "hard copy", uz: "qog'oz nusxa / chop etilgan hujjat" },
      { en: "a printout", uz: "printerdan chiqarilgan qog'oz nusxa" },
      { en: "crash", uz: "ishdan chiqmoq / keskin qotib qolib o'chib ketmoq (tizim yoki dastur)" },
      { en: "anti-virus", uz: "antivirus / zararli dasturlardan himoya vositasi" },
      { en: "out", uz: "ishlamayotgan / vaqtincha yaroqsiz (masalan: The printer is out)" }
    ]
  },
  {
    id: "b1-email-and-the-internet-access-security-and-social-media",
    level: "B1",
    icon: "🌐",
    title: "Email and the internet: access, security, blogs & social media",
    uzTitle: "Elektron pochta va internet: kirish, xavfsizlik, bloglar va ijtimoiy tarmoqlar",
    words: [
      // Access, connection, and browsing (Kirish, ulanish va ko'rib chiqish)
      { en: "essential", uz: "zarur / juda muhim (kundalik hayot yoki ish uchun)" },
      { en: "immediately", uz: "darhol / zudlik bilan" },
      { en: "access", uz: "kirish / foydalanish imkoniyati (yoki sayt/tizimga kirmoq)" },
      { en: "ISP", uz: "internet-provayder (internet xizmatini taqdim etuvchi kompaniya)" },
      { en: "connect", uz: "ulanmoq / internet yoki tarmoqqa bog'lanmoq" },
      { en: "browse", uz: "ko'rib chiqmoq / sayt yoki kataloglarni varaqlamoq" },
      { en: "load", uz: "yuklanmoq / ochilmoq (sahifa yoki fayl haqida)" },
      { en: "surfing the web", uz: "internetda sayr qilish / saytlarni ketma-ket ko'rish" },

      // Security, spam, and social platforms (Xavfsizlik, spam va ijtimoiy aloqa)
      { en: "spam", uz: "spam / keraksiz ommaviy elektron xabarlar" },
      { en: "junk mail", uz: "keraksiz pochta / reklama va shubhali xatlar" },
      { en: "anti-virus software", uz: "antivirus dasturi" },
      { en: "social networking site", uz: "ijtimoiy tarmoq sayti" },
      { en: "instant messaging", uz: "tezkor xabar almashish / chat orqali yozishish" }
    ]
  },
  {
    id: "b1-politics-and-government",
    level: "B1",
    icon: "🏛️",
    title: "Politics, parliament and public policies",
    uzTitle: "Siyosat, parlament va davlat siyosati",
    words: [
      { en: "policy", uz: "siyosat / yo'nalish / dastur (ko'plikda: policies — hukumat yoki tashkilot rejasi)" },
      { en: "secret ballot", uz: "yashirin ovoz berish" },
      { en: "constituency", uz: "saylov okrugi (ma'lum bir hududdagi saylovchilar guruhi)" },
      { en: "MP (Member of Parliament)", uz: "parlament deputati / parlament a'zosi" },
      { en: "parliament", uz: "parlament (qonun chiqaruvchi oliy organ)" },
      { en: "democracy", uz: "demokratiya / xalq hokimiyati" },
      { en: "candidate", uz: "nomzod (saylovda qatnashayotgan shaxs)" },
      { en: "campaign", uz: "saylovoldi kampaniyasi / targ'ibot" },
      { en: "opposition", uz: "muxolifat (hukumatga qarshi siyosiy kuch yoki partiya)" },
      { en: "majority", uz: "ko'pchilik (ovozlarning katta qismi)" },
      { en: "coalition", uz: "koalitsiya (bir nechta partiyalarning ittifoqi)" },
      { en: "minister", uz: "vazir" },
      { en: "law / legislation", uz: "qonun / qonunchilik" },
      { en: "pass a law", uz: "qonun qabul qilmoq" },
      { en: "reform", uz: "islohot / isloh qilmoq" },
      { en: "tax", uz: "soliq" },
      { en: "citizen", uz: "fuqaro" }
    ]
  },
  {
    id: "b1-climate-change-greenhouse-effect-and-action",
    level: "B1",
    icon: "🌍",
    title: "Climate change: greenhouse effect, causes, impacts & action",
    uzTitle: "Iqlim o'zgarishi: issiqxona effekti, sabablar, oqibatlar va harakat",
    words: [
      // Greenhouse gases, fuel, and causes (Issiqxona gazlari, yoqilg'i va sabablar)
      { en: "greenhouse gases", uz: "issiqxona gazlari (yer atmosferasida issiqlikni ushlab qoluvchi gazlar)" },
      { en: "the greenhouse effect", uz: "issiqxona effekti (gazlar tufayli sayyoraning isib ketish jarayoni)" },
      { en: "fossil fuel", uz: "qazib olinadigan yoqilg'i (ko'mir, neft va tabiiy gaz)" },
      { en: "excessive", uz: "haddan tashqari ko'p / me'yordan ortiq" },
      { en: "exist", uz: "mavjud bo'lmoq / bor bo'lmoq" },
      { en: "create", uz: "yaratmoq / vujudga keltirmoq" },
      { en: "support", uz: "qo'llab-quvvatlamoq / dalil yoki ma'lumot bilan tasdiqlamoq" },

      // Results, records, suffering, and taking action (Natijalar, qaydlar, azob va chora ko'rish)
      { en: "result", uz: "natija / oqibat (yoki biror narsaga olib kelmoq)" },
      { en: "record", uz: "qayd etmoq / ro'yxatga olmoq (masalan: record temperatures)" },
      { en: "occur", uz: "sodir bo'lmoq / yuz bermoq" },
      { en: "suffering", uz: "azoblanish / qiyinchilik va og'riq chekish" },
      { en: "reduce", uz: "kamaytirmoq / qisqartirmoq" },
      { en: "take action", uz: "chora ko'rmoq / amaliy harakatga o'tmoq" },
      { en: "act", uz: "harakat qilmoq / chora ko'rmoq" }
    ]
  },
  {
    id: "b1-war-and-violence-battles-destruction-and-casualties",
    level: "B1",
    icon: "⚔️",
    title: "War and violence: battles, destruction & casualties",
    uzTitle: "Urush va zo'ravonlik: janglar, vayronagarchilik va talafotlar",
    words: [
      // Battles, violence, and explosions (Janglar, zo'ravonlik va portlashlar)
      { en: "battle", uz: "jang / urush davomidagi yirik qurolli to'qnashuv" },
      { en: "violence", uz: "zo'ravonlik / kuch ishlatish va shafqatsizlik" },
      { en: "violent", uz: "zo'ravon / shafqatsiz va kuch ishlatishga asoslangan" },
      { en: "explode", uz: "portlamoq (bomba, snaryad yoki gaz haqida)" },
      { en: "destroy", uz: "vayron qilmoq / butunlay yakson qilmoq" },
      { en: "the heart of", uz: "...ning qoq markazi (masalan: in the heart of the city)" },
      { en: "take place", uz: "sodir bo'lmoq / bo'lib o'tmoq (jang yoki hujum haqida)" },

      // Fleeing, losses, and outcomes (Qochish, yo'qotishlar va oqibatlar)
      { en: "get away", uz: "qochib qutulmoq / xavfli joydan chiqib ketmoq" },
      { en: "missing", uz: "bedarak yo'qolgan (tirik yoki o'likligi noma'lum bo'lgan odam)" },
      { en: "death", uz: "o'lim / halok bo'lish holati" },
      { en: "civilian", uz: "tinch aholi vakili (harbiy bo'lmagan oddiy fuqaro)" },
      { en: "ceasefire", uz: "o't ochishni to'xtatish / vaqtinchalik sulh" }
    ]
  },
  {
    id: "b1-time-units-and-idiomatic-expressions",
    level: "B1",
    icon: "⏳",
    title: "Time: larger time units & idiomatic time expressions",
    uzTitle: "Vaqt: yirik vaqt birliklari va tabiiy vaqt iboralari",
    words: [
      // Larger units of time (Yirik vaqt o'lchovlari)
      { en: "fortnight", uz: "ikki hafta / o'n to'rt kunlik muddat" },
      { en: "decade", uz: "o'n yillik / o'n yil davom etadigan davr" },

      // Natural time phrases and idioms (Tabiiy vaqt iboralari)
      { en: "it is time (for / to)", uz: "...vaqti keldi / biror ishni qilish payti bo'ldi" },
      { en: "for ages", uz: "anchadan beri / juda uzoq vaqtdan beri" },
      { en: "ages ago", uz: "ancha oldin / ko'p vaqt muqaddam" },
      { en: "lately", uz: "so'nggi paytlarda / oxirgi kunlarda" },
      { en: "the other day", uz: "shu kunlarda / bir necha kun oldin" },
      { en: "these days", uz: "hozirgi kunlarda / shu davrda" },
      { en: "for the time being", uz: "hozircha / vaqtinchalik (vaziyat o'zgargunicha)" }
    ]
  },
  {
    id: "b1-numbers-calculations-and-proportions",
    level: "B1",
    icon: "📊",
    title: "Numbers: calculations, math operations & majority/minority",
    uzTitle: "Sonlar: hisob-kitoblar, matematik amallar va ko'pchilik/ozchilik",
    words: [
      // Mathematical operations and solving (Matematik amallar va hisoblash)
      { en: "addition", uz: "qo'shish amali" },
      { en: "subtraction", uz: "ayirish amali" },
      { en: "multiplication", uz: "ko'paytirish amali" },
      { en: "division", uz: "bo'lish amali" },
      { en: "calculate", uz: "hisoblamoq / hisob-kitob qilmoq" },
      { en: "work out", uz: "yechmoq / hisoblab topmoq (masala yoki javobni)" },
      { en: "add up", uz: "qo'shib chiqmoq / jami summani hisoblamoq" },
      { en: "get stuck", uz: "qiynalib to'xtab qolmoq / yechimini topa olmay qolmoq" },

      // Proportions, majority, and minority (Ulushlar, ko'pchilik va ozchilik)
      { en: "majority of", uz: "...ning ko'pchiligi / katta qismi" },
      { en: "vast majority", uz: "mutlaq ko'pchilik / juda katta qismi" },
      { en: "minority", uz: "ozchilik / kichik qism" },
      { en: "small minority", uz: "juda ozchilik / nihoyatda kichik guruh yoki ulush" },
      { en: "figure", uz: "raqam / statistik ko'rsatkich" }
    ]
  },
  {
    id: "b1-distance-dimensions-and-measurements",
    level: "B1",
    icon: "📐",
    title: "Distance, dimensions & size: measurements & depth",
    uzTitle: "Masofa, o'lchamlar va hajm: aniq o'lchov otlari va chuqurlik",
    words: [
      // Dimension nouns and imperial unit (O'lcham otlari va o'lchov birligi)
      { en: "length", uz: "uzunlik (narsaning bir uchidan ikkinchi uchigacha bo'lgan o'lchov)" },
      { en: "width", uz: "kenglik / eni" },
      { en: "height", uz: "balandlik / bo'y" },
      { en: "depth", uz: "chuqurlik" },
      { en: "yard", uz: "yard (taxminan 91 santimetrga teng uzunlik birligi)" },

      // Pool depth and measuring (Chuqurlik va o'lchash)
      { en: "deep / shallow", uz: "chuqur / sayoz (masalan, hovuzning chuqur va sayoz qismlari)" },
      { en: "shallow end", uz: "sayoz qism (basseynning suvi uncha chuqur bo'lmagan tomoni)" },
      { en: "deep end", uz: "chuqur qism (basseynning suvi chuqur bo'lgan tomoni)" },
      { en: "distance", uz: "masofa / ikki nuqta orasidagi uzoqlik" },
      { en: "dimension", uz: "o'lcham / parametr (uzunlik, kenglik va balandlik)" },
      { en: "measure", uz: "o'lchamoq (uzunlik, og'irlik yoki hajmni)" },
      { en: "lower / raise", uz: "pasaytirmoq, tushirmoq ('lower' — masalan, mikrofonni) / ko'tarmoq ('raise'ning zidi)" },
      { en: "shortcut", uz: "qisqa yo'l (manzilga tezroq boradigan yo'l)" },
      { en: "wide / tall / high", uz: "keng (yo'l, xona, bog') / baland bo'yli yoki ingichka baland (odam, bino, daraxt) / baland (tog', narsa)" }
    ]
  },
  {
    id: "b1-physical-geography",
    level: "B1",
    icon: "🗺️",
    title: "Physical geography: landscapes, coasts, rivers and mountains",
    uzTitle: "Tabiiy geografiya: landshaftlar, sohillar, daryolar va tog'lar",
    words: [
      { en: "mountain chain", uz: "tog' tizmasi (masalan: the Himalayas)" },
      { en: "island / group of islands", uz: "orol / orollar guruhi (arxipelag)" },
      { en: "ocean / sea / lake", uz: "okean / dengiz / ko'l" },
      { en: "bay / gulf", uz: "ko'rfaz / qo'ltiq" },
      { en: "landscape", uz: "landshaft / yer yuzasi ko'rinishi" },
      { en: "active volcano", uz: "harakatdagi (faol) vulqon" },
      { en: "crops", uz: "qishloq xo'jaligi ekinlari / hosil" },
      { en: "coast / shore / beach", uz: "qirg'oq / sohil / plyaj" },
      { en: "valley", uz: "vodiy (tog'lar orasidagi pasttekislik)" },
      { en: "stream", uz: "irmoq / kichik soy" },
      { en: "waterfall", uz: "sharshara" },
      { en: "peak / summit", uz: "cho'qqi / tog'ning eng baland nuqtasi" },
      { en: "cliff", uz: "tik qoya / jarlik" }
    ]
  },
  {
    id: "b1-objects-materials-shapes-and-antiques",
    level: "B1",
    icon: "🏺",
    title: "Objects, materials & shapes: specialist fabrics, forms & antiques",
    uzTitle: "Buyumlar, materiallar va shakllar: maxsus matolar, geometrik shakllar va antikvariat",
    words: [
      // Specialist materials and fabrics (Maxsus materiallar va matolar)
      { en: "fur", uz: "mo'yna (hayvon terisi va juni, masalan: sun'iy yoki tabiiy mo'yna)" },
      { en: "rubber", uz: "rezina / kauchuk (koptok, shina yoki etik materiali)" },
      { en: "cloth", uz: "mato / gazlama (yoki latta)" },
      { en: "silk", uz: "ipak / shoyi mato" },
      { en: "material", uz: "material / xomashyo" },

      // Geometric shapes, antiques, and patterns (Geometrik shakllar, qadimiy buyumlar va naqsh)
      { en: "semi-circle", uz: "yarim doira" },
      { en: "pointed", uz: "uchli / uchi o'tkir va ingichka (masalan: pointed shoes)" },
      { en: "antique", uz: "antikvar / juda qadimiy va qimmatbaho buyum" },
      { en: "pattern", uz: "naqsh / gul (mato yoki buyum yuzasidagi bezak)" }
    ]
  },
  {
    id: "b1-containers-and-quantities-specialist-and-amounts",
    level: "B1",
    icon: "🧪",
    title: "Containers and quantities: specialist vessels & precise amounts",
    uzTitle: "Idishlar va miqdorlar: maxsus idishlar va aniq miqdor iboralari",
    words: [
      // Specialist containers and sheets (Maxsus idishlar va varaqlar)
      { en: "a jug of", uz: "bir ko'za / bir grafin ... (suv, sut yoki sharbat)" },
      { en: "a tube of", uz: "bir tyubik ... (tish pastasi, krem yoki bo'yoq)" },
      { en: "a vase of", uz: "bir vaza / bir guldonda ... (gullar)" },
      { en: "a sheet of", uz: "bir varaq / bir list ... (qog'oz yoki metall)" },

      // Small measurements, dozens, and large amounts (Kichik o'lchovlar, dyujina va katta miqdor)
      { en: "a drop of", uz: "bir tomchi ... (suv, yomg'ir yoki dori)" },
      { en: "a spoonful of", uz: "bir qoshiq ... (shakar, tuz yoki asal)" },
      { en: "dozen", uz: "o'n ikkita / bir dyujina (12 dona)" },
      { en: "half a dozen", uz: "oltita / yarim dyujina (6 dona)" },
      { en: "plenty of", uz: "mo'l-ko'l / yetarlicha ko'p" },
      { en: "in large quantities", uz: "katta miqdorda / ko'p hajmda" }
    ]
  },
  {
    id: "b1-apologies-excuses-and-thanks-formal-and-delays",
    level: "B1",
    icon: "⏱️",
    title: "Apologies, excuses & thanks: formal apologies, interrupting & delays",
    uzTitle: "Uzr so'rash, bahonalar va minnatdorchilik: rasmiy uzr, gap bo'lish va kechikishlar",
    words: [
      // Formal apologies and interrupting (Rasmiy uzr so'rash va gap bo'lish)
      { en: "I must apologise for", uz: "...uchun uzr so'rashim kerak (biroz rasmiyroq va samimiy uzr)" },
      { en: "interrupt", uz: "gapini bo'lmoq / suhbatga aralashmoq" },

      // Delays and hold-ups (Kechikish va ushlanib qolish)
      { en: "delay / hold-up", uz: "kechikish / to'xtalish (transport, uchrashuv yoki ishda)" }
    ]
  },
  {
    id: "b1-requests-permission-and-suggestions-nuance-and-refusal",
    level: "B1",
    icon: "🎩",
    title: "Requests, permission & suggestions: nuance, informality & refusal",
    uzTitle: "Iltimos, ruxsat va takliflar: nozik ifoda, norasmiy taklif va rad etish",
    words: [
      // Polite requests, hesitations, and subtle permission (Muloyim iltimos, mulohaza va ruxsat)
      { en: "I wonder if you could", uz: "...qila olarmidingiz? (juda muloyim va ehtiyotkor iltimos)" },
      { en: "I am afraid", uz: "afsuski / uzr, lekin ... (rad etish yoki noxush xabarni yumshoq aytish)" },
      { en: "polite", uz: "muloyim / odobli" },
      { en: "Could I possibly", uz: "...mumkinmi? / iloji bormikin? (ehtiyotkor ruxsat so'rash)" },

      // Informal suggestions and declining politely (Norasmiy taklif va xohlamaslikni bildirish)
      { en: "Why do not we", uz: "nega biz ... qilmaymiz? / keling ... qilaylik (taklif kiritish)" },
      { en: "do you fancy", uz: "...xohlaysizmi? / ko'nglingiz tusayaptimi? (norasmiy taklif)" },
      { en: "I do not fancy that", uz: "bu menga uncha ma'qul emas / buni uncha xohlamayman" }
    ]
  },
  {
    id: "b1-opinions-partial-agreement-and-strong-views",
    level: "B1",
    icon: "🗣️",
    title: "Opinions: nuanced views, partial agreement & strong disagreement",
    uzTitle: "Fikrlar: nuqtai nazar, qisman rozi bo'lish va keskin e'tiroz",
    words: [
      // Expressing perspective and partial agreement (Nuqtai nazar va qisman rozi bo'lish)
      { en: "my view / feeling is", uz: "mening nuqtai nazarim / qarashim shuki..." },
      { en: "I partly agree (with you)", uz: "men (sizga) qisman qo'shilaman" },
      { en: "I agree (with you) to a certain extent", uz: "men (sizga) ma'lum darajada qo'shilaman" },
      { en: "I agree to some extent, but", uz: "ma'lum ma'noda qo'shilaman, lekin..." },
      { en: "point", uz: "fikr / asosiy dalil yoki muhim jihat" },
      { en: "I take your point", uz: "fikringizni tushundim va inobatga olaman (lekin o'z qarashim bor)" },

      // Strong opinions and complete disagreement (Qat'iy fikr va mutlaq rozi bo'lmaslik)
      { en: "I feel very strongly about", uz: "men bu masala bo'yicha juda qat'iy fikrdaman / menga bu juda muhim" },
      { en: "disagree completely", uz: "mutlaqo qo'shilmaslik / butunlay qarshi fikrda bo'lmoq" }
    ]
  },
  {
    id: "b1-likes-dislikes-attitudes-and-getting-used-to",
    level: "B1",
    icon: "🎯",
    title: "Likes, dislikes, attitudes, common ground & getting used to",
    uzTitle: "Yoqtirish/yoqtirmaslik, munosabat, o'xshash jihatlar va odatlanish",
    words: [
      // Expressing stronger likes and dislikes (Kuchliroq yoqtirish va yoqtirmaslik)
      { en: "I'm really into", uz: "men ...ga juda qiziqaman / ...ni juda yaxshi ko'raman (norasmiy)" },
      { en: "I quite like / enjoy", uz: "men ...ni ancha yoqtiraman / xush ko'raman" },
      { en: "not very keen on", uz: "...ga uncha ishtiyoqi yo'q / uncha yoqtirmaslik" },
      { en: "can not stand", uz: "umuman chiday olmaslik / juda yomon ko'rmoq" },

      // Attitudes, interest, common ground, and adapting (Munosabat, qiziqish, umumiy jihat va ko'nikish)
      { en: "attitude to", uz: "...ga nisbatan munosabat yoki qarash" },
      { en: "do not interest", uz: "qiziqtirmaslik / e'tiborini tortmaslik" },
      { en: "have a lot in common", uz: "umumiy jihatlari juda ko'p bo'lmoq (qiziqish, fikr yoki xarakterda)" },
      { en: "have nothing in common", uz: "umumiy jihati bo'lmaslik / umuman o'xshamaslik" },
      { en: "get used to", uz: "odatlanmoq / ko'nikmoq (yangi sharoit yoki odatga)" }
    ]
  },
  {
    id: "b1-greetings-customs-and-special-exclamations",
    level: "B1",
    icon: "🥂",
    title: "Greetings, farewells & special expressions: customs & reactions",
    uzTitle: "Salomlashish, xayrlashish va maxsus iboralar: odob-axloq va hissiy iboralar",
    words: [
      // Introductions, greeting customs, and situations (Tanishtirish, ko'rishish odobi va vaziyatlar)
      { en: "introduce (someone) to", uz: "...bilan tanishtirmoq (bir odamni ikkinchi odamga)" },
      { en: "greet", uz: "salomlashmoq / qarshi olmoq" },
      { en: "situation", uz: "vaziyat / holat (rasmiy yoki norasmiy sharoit)" },
      { en: "cheek", uz: "yonoq (masalan: kiss on the cheek — yonoqdan o'pib ko'rishmoq)" },
      { en: "get past", uz: "yonidan o'tib ketmoq (tor joyda odamlardan uzr so'rab o'tish)" },

      // Special expressions of relief (Yengil tortish va shukronalik iboralari)
      { en: "thank goodness", uz: "xayriyat / ming shukur (xavotir yoki muammo bartaraf bo'lganda)" },
      { en: "thank God", uz: "Xudoga shukur / xayriyat (norasmiy yengil tortish ifodasi)" }
    ]
  },
  {
    id: "b1-global-problems",
    level: "B1",
    icon: "🌪️",
    title: "Global problems and environmental issues",
    uzTitle: "Global muammolar va ekologik masalalar",
    words: [
      { en: "climate change", uz: "iqlim o'zgarishi" },
      { en: "global warming", uz: "global isish" },
      { en: "drought", uz: "qurg'oqchilik" },
      { en: "famine", uz: "ocharchilik / qahatchilik" },
      { en: "poverty", uz: "qashshoqlik / kambag'allik" },
      { en: "unemployment", uz: "ishsizlik" },
      { en: "overpopulation", uz: "aholining haddan tashqari ko'payishi" },
      { en: "deforestation", uz: "o'rmonlarning kesilishi" },
      { en: "greenhouse gases", uz: "issiqxona gazlari" },
      { en: "carbon emissions", uz: "karbonat angidrid chiqindilari" },
      { en: "renewable energy", uz: "qayta tiklanuvchi energiya" },
      { en: "endangered species", uz: "yo'qolib ketish xavfi ostidagi turlar" },
      { en: "refugee", uz: "qochoq (urush yoki ofat tufayli uyini tark etgan shaxs)" },
      { en: "protest", uz: "norozilik namoyishi / e'tiroz bildirmoq" },
      { en: "crisis", uz: "inqiroz" },
      { en: "shortage", uz: "tanqislik / yetishmovchilik (masalan: water shortage)" },
      { en: "toxic waste", uz: "zaharli chiqindilar" },
      { en: "destroy", uz: "vayron qilmoq / yo'q qilmoq" },
      { en: "survive", uz: "omon qolmoq / tirik qolmoq" }
    ]
  },
  {
    id: "b1-environmental-problems",
    level: "B1",
    icon: "🌱",
    title: "Environmental problems, climate change and green actions",
    uzTitle: "Ekologik muammolar, iqlim o'zgarishi va atrof-muhitni asrash",
    words: [
      { en: "environment / environmental", uz: "atrof-muhit / ekologik" },
      { en: "pollution / pollute", uz: "ifloslanish / ifloslantirmoq" },
      { en: "air pollution / water pollution", uz: "havo ifloslanishi / suv ifloslanishi" },
      { en: "global warming", uz: "global isish (Yer yuzasi haroratining ko'tarilishi)" },
      { en: "climate change", uz: "iqlim o'zgarishi" },
      { en: "endangered species", uz: "yo'qolib borish xavfi ostidagi turlar (hayvon va o'simliklar)" },
      { en: "extinct", uz: "qirilib bitgan / butunlay yo'q bo'lib ketgan" },
      { en: "protect the environment", uz: "atrof-muhitni muhofaza qilmoq" },
      { en: "nature reserve", uz: "qo'riqxona / o'simlik va hayvonot dunyosi himoya qilinadigan hudud" },
      { en: "recycle / recycling", uz: "qayta ishlamoq / qayta ishlash" },
      { en: "fossil fuels", uz: "qazilma yoqilg'ilar (ko'mir, neft va tabiiy gaz)" },
      { en: "destroy / destruction", uz: "yo'q qilmoq / vayron qilmoq / vayronagarchilik" },
      { en: "reduce / reduction", uz: "kamaytirmoq / qisqartirmoq / kamayish" }
    ]
  },
  {
    id: "b1-global-problems",
    level: "B1",
    icon: "🌍",
    title: "Global problems: natural disasters, war and diseases",
    uzTitle: "Global muammolar: tabiiy ofatlar, urush va kasalliklar",
    words: [
      { en: "earthquake", uz: "zilzila / yer qimirlashi" },
      { en: "flood", uz: "suv toshqini" },
      { en: "drought", uz: "qurg'oqchilik" },
      { en: "volcano", uz: "vulqon" },
      { en: "famine", uz: "ocharchilik / oziq-ovqat tanqisligi" },
      { en: "hurricane / tornado", uz: "dovul / tornado (shiddatli bo'ron)" },
      { en: "war / civil war", uz: "urush / fuqarolar urushi" },
      { en: "natural disaster", uz: "tabiiy ofat (inson omilisiz yuz beruvchi falokat)" },
      { en: "injure", uz: "tan jarohati yetkazmoq / yaralamoq (odamlarga nisbatan)" },
      { en: "damage", uz: "zarar / shikast yetkazmoq (narsa yoki binolarga nisbatan)" },
      { en: "starve", uz: "ochlikdan qiynalmoq yoki o'lmoq" },
      { en: "victim", uz: "jabrlanuvchi / qurbon" },
      { en: "refugee", uz: "qochoq / boshpana izlovchi (urush yoki ofat tufayli vatanini tark etgan)" },
      { en: "migrant", uz: "muhojir / boshqa davlatga ishlash yoki yashash uchun ko'chuvchi" },
      { en: "malaria", uz: "bezgak (chivin chaqishi orqali yuqadigan kasallik)" }
    ]
  },
  {
    id: "b1-countries-nationalities-and-languages",
    level: "B1",
    icon: "🌐",
    title: "Countries, nationalities and languages",
    uzTitle: "Mamlakatlar, millatlar va tillar",
    words: [
      { en: "the Netherlands", uz: "Niderlandiya (Gollandiya)" },
      { en: "the Philippines", uz: "Filippin" },
      { en: "the United Arab Emirates (the UAE)", uz: "Birlashgan Arab Amirliklari (BAA)" },
      { en: "the European Union (the EU)", uz: "Yevropa Ittifoqi" },
      { en: "Dutch", uz: "golland / niderland (til yoki millat)" },
      { en: "Swiss", uz: "shveytsariyalik / Shveytsariyaga oid" },
      { en: "Greek", uz: "grek / yunon" },
      { en: "Polish", uz: "polyak / Polshaga oid" },
      { en: "Danish", uz: "daniyalik / dan tili" },
      { en: "Swedish", uz: "shved / Shvetsiyaga oid" },
      { en: "Portuguese", uz: "portugal / Portugaliyaga oid" },
      { en: "Vietnamese", uz: "vyetnamlik / vyetnam tili" },
      { en: "native language / mother tongue", uz: "ona tili / birinchi til" },
      { en: "first language", uz: "birinchi til (ona tili)" },
      { en: "second language", uz: "ikkinchi til (chet tili)" },
      { en: "foreign language", uz: "chet tili" },
      { en: "citizen", uz: "fuqaro" },
      { en: "population", uz: "aholi" }
    ]
  },
  {
    id: "b1-the-weather",
    level: "B1",
    icon: "🌦️",
    title: "The weather: temperature, rain and wind",
    uzTitle: "Ob-havo: harorat, yog'ingarchilik va shamol",
    words: [
      { en: "daytime", uz: "kunduzgi vaqt (kun davomida)" },
      { en: "mild", uz: "iliq / mo'tadil (qishda unchalik sovuq bo'lmagan ob-havo)" },
      { en: "misty", uz: "tumanli / yengil tuman tushgan" },
      { en: "foggy", uz: "quyuq tumanli" },
      { en: "frost", uz: "qirov / ayoz (yuzalarni qoplagan yupqa oq muz qatlami)" },
      { en: "freeze", uz: "muzlamoq / sovuq qotmoq" },
      { en: "melt", uz: "erimoq (muz yoki qor haqida)" },
      { en: "tropical", uz: "tropik (ekvatorga yaqin, juda issiq iqlim)" },
      { en: "humid", uz: "nam / rutubatli (issiq va terlatadigan)" },
      { en: "boiling (hot)", uz: "jazirama / haddan tashqari issiq" },
      { en: "heatwave", uz: "jazirama issiq to'lqini (bir necha kun davom etadigan quruq issiq)" },
      { en: "shower", uz: "qisqa muddatli yomg'ir" },
      { en: "heavy rain", uz: "kuchli yomg'ir" },
      { en: "flood", uz: "suv toshqini / suv bosmoq" },
      { en: "drought", uz: "qurg'oqchilik" },
      { en: "gentle breeze", uz: "mayin shabada / salqin shamol" },
      { en: "strong / high wind", uz: "kuchli shamol" },
      { en: "hurricane", uz: "dovul / bo'ron (o'ta xavfli kuchli shamol)" },
      { en: "weather forecast", uz: "ob-havo ma'lumoti / bashorati" }
    ]
  },
  {
    id: "b1-describing-people-appearance",
    level: "B1",
    icon: "👤",
    title: "Describing people: hair, build and general appearance",
    uzTitle: "Tashqi ko'rinishni tasvirlash: soch, tana tuzilishi va umumiy qiyofa",
    words: [
      { en: "straight hair", uz: "silliq / tekis soch" },
      { en: "wavy hair", uz: "to'lqinsimon soch" },
      { en: "curly hair", uz: "jingalak soch" },
      { en: "bald", uz: "kal (boshida sochi yo'q)" },
      { en: "beard", uz: "soqol" },
      { en: "moustache", uz: "mo'ylov" },
      { en: "blonde / fair", uz: "och sariq / malla (soch yoki teri rangiga nisbatan)" },
      { en: "ginger-haired / red-haired", uz: "malla / qizg'ish sochli" },
      { en: "overweight", uz: "ortiqcha vaznli / biroz to'la" },
      { en: "slim", uz: "xushbichim / ozg'in (ijobiy ma'noda)" },
      { en: "skinny", uz: "o'ta ozg'in / suyakka teri qoplangan (salbiyroq ma'noda)" },
      { en: "well-dressed", uz: "yaxshi kiyingan / did bilan kiyingan" },
      { en: "good-looking", uz: "ko'rinishi chiroyli / kelishgan" },
      { en: "attractive", uz: "jozibali / ko'rkam" },
      { en: "unattractive", uz: "jozibasiz / ko'rimsiz" },
      { en: "handsome", uz: "kelishgan (asosan erkaklarga nisbatan)" },
      { en: "beautiful", uz: "go'zal / chiroyli (asosan ayollarga nisbatan)" },
      { en: "tallish", uz: "bo'yi ancha baland / bo'ydorroq (-ish qo'shimchasi bilan)" },
      { en: "first impression", uz: "ilk taassurot" }
    ]
  },
  {
    id: "b1-describing-people-personality",
    level: "B1",
    icon: "🧠",
    title: "Describing people: core personality traits",
    uzTitle: "Shaxsiyat va xarakterni tasvirlovchi asosiy sifatlar",
    words: [
      { en: "intelligent / bright / clever", uz: "aqlli / zehni o'tkir" },
      { en: "talented / gifted", uz: "iste'dodli / qobiliyatli" },
      { en: "stupid / foolish / silly", uz: "ahmoq / tentak / bema'ni" },
      { en: "optimistic", uz: "optimist / hayotga yaxshi umid bilan qarovchi" },
      { en: "pessimistic", uz: "pessimist / tushkun kayfiyatli / yomonini kutuvchi" },
      { en: "relaxed", uz: "xotirjam / bo'shashgan / asabiylashmaydigan" },
      { en: "sensible", uz: "aqli raso / mulohazali / amaliy fikrlovchi" },
      { en: "sensitive", uz: "ta'sirchan / ko'ngli nozik (tanqidni og'ir oladigan)" },
      { en: "sociable", uz: "kirishimli / odamlar bilan muloqotni yoqtiradigan" },
      { en: "cruel", uz: "shafqatsiz / berahm" },
      { en: "easy-going", uz: "xushfe'l / hech narsadan muammo yasamaydigan / yengil tabiat" },
      { en: "impolite / rude", uz: "odobsiz / qo'pol" },
      { en: "honest", uz: "halol / rostgo'y" },
      { en: "reliable", uz: "ishonchli / so'zida turadigan" },
      { en: "jealous", uz: "rashkchi / hasadgo'y" },
      { en: "determined", uz: "qat'iyatli / maqsadidan qaytmaydigan" },
      { en: "confident", uz: "o'ziga ishongan" },
      { en: "generous", uz: "saxiy / qo'li ochiq" },
      { en: "ambitious", uz: "shijoatli / katta maqsadlarni ko'zlovchi" },
      { en: "stubborn", uz: "o'jar / qaysar" },
      { en: "mean", uz: "xasis / ziqna (yoki yomon niyatli)" },
      { en: "arrogant", uz: "takabbur / kibrli" },
      { en: "weird / odd", uz: "g'alati / o'zgacha" },
      { en: "bossy", uz: "buyruqboz / hammaga xo'jayinchilik qilishni yoqtiradigan" }
    ]
  },
  {
    id: "b1-at-home",
    level: "B1",
    icon: "🏡",
    title: "Types of homes, rooms and everyday household items",
    uzTitle: "Uy-joy turlari, uy ichidagi joylar va kundalik buyumlar",
    words: [
      { en: "detached house", uz: "boshqa uylardan alohida turgan yakka uy" },
      { en: "semi-detached house", uz: "faqat bir tomonidan boshqa uyga tutashgan uy" },
      { en: "terraced house", uz: "boshqa uylar bilan bir qatorda tutash qurilgan uy" },
      { en: "cottage", uz: "kichik qishloq uyi / kottej" },
      { en: "villa", uz: "katta va hashamatli uy / villa (ko'pincha bog'li yoki dam olish maskanida)" },
      { en: "basement", uz: "yerto'la / yarim yerto'la (derazali va yashash yoki ishlashga mos)" },
      { en: "hall / hallway", uz: "dahliz / kirish yo'lagi" },
      { en: "balcony / patio", uz: "balkon / uy yonidagi ochiq dam olish maydonchasi" },
      { en: "remote (control)", uz: "pult (masofadan boshqarish pulti)" },
      { en: "phone charger", uz: "telefon zaryadlagichi" },
      { en: "socket", uz: "rozetka" },
      { en: "(coat) hanger", uz: "kiyim ilgich (vыshalka)" },
      { en: "ironing board", uz: "dazmol taxtasi" },
      { en: "do housework", uz: "uy yumushlarini bajarmoq" },
      { en: "do the ironing / do the washing-up", uz: "kiyim dazmollamoq / idish-tovoq yuvmoq" }
    ]
  },
  {
    id: "b1-everyday-minor-problems",
    level: "B1",
    icon: "🔧",
    title: "Everyday minor problems and accidents",
    uzTitle: "Kundalik kichik muammolar va ko'ngilsiz hodisalar",
    words: [
      { en: "leak", uz: "oqmoq / sizib chiqmoq (quvur yoki idishdan)" },
      { en: "smash", uz: "chil-chil sinmoq / qattiq urib sindirmoq" },
      { en: "crack", uz: "darz ketmoq / yorilmoq (yoki yoriq)" },
      { en: "run out (of)", uz: "tugab qolmoq / quvvati tugamoq (batareya haqida)" },
      { en: "dead (battery)", uz: "o'tirib qolgan / quvvati tugagan (batareya)" },
      { en: "power cut", uz: "elektr energiyasining uzilishi / svet o'chishi" },
      { en: "break down", uz: "buzilib qolmoq / ishdan chiqmoq (texnika yoki mashina)" },
      { en: "crash", uz: "qotib qolmoq / ishdan chiqmoq (kompyuter dasturi)" },
      { en: "twist one's ankle", uz: "oyoq to'pig'ini qayirib olmoq" },
      { en: "trip (over)", uz: "qoqilib ketmoq (biror narsaga)" },
      { en: "fall down", uz: "yiqilib tushmoq" },
      { en: "spill (spilt / spilled)", uz: "to'kib yubormoq / to'kilmoq (suyuqlik)" },
      { en: "stain", uz: "dog' / dog' qoldirmoq" },
      { en: "stop working", uz: "ishlamay qolmoq" },
      { en: "lock oneself out", uz: "kalitni ichkarida qoldirib eshikni qulflab qo'ymoq (tashqarida qolib ketmoq)" },
      { en: "won't start", uz: "o't olmayapti / ishga tushmayapti (masalan: The car won't start)" }
    ]
  },
  {
    id: "b1-work",
    level: "B1",
    icon: "💼",
    title: "Work: jobs, professions, hours and everyday career phrases",
    uzTitle: "Ish va kasblar: lavozimlar, ish vaqti va kundalik iboralar",
    words: [
      { en: "director", uz: "direktor (kompaniya boshqaruvi a'zosi yoki rahbari)" },
      { en: "receptionist", uz: "qabulxona xodimi / administrator" },
      { en: "researcher", uz: "tadqiqotchi / izlanuvchi" },
      { en: "scientist", uz: "olim / fan xodimi" },
      { en: "economist", uz: "iqtisodchi" },
      { en: "banker", uz: "bankir / bank sohasidagi mutaxassis" },
      { en: "firefighter", uz: "o't o'chiruvchi" },
      { en: "carpenter", uz: "duradgor (yog'och ustasi)" },
      { en: "plumber", uz: "santexnik (suv quvurlari ustasi)" },
      { en: "get / find work", uz: "ish topmoq / ishga kirmoq" },
      { en: "what do you do for a living?", uz: "nima ish bilan shug'ullanasiz? / kasbingiz nima?" },
      { en: "make a living", uz: "tirikchilik qilmoq / yashash uchun yetarli daromad topmoq" },
      { en: "apply for a job", uz: "ishga ariza topshirmoq" },
      { en: "work nine-to-five", uz: "doimiy kunduzgi jadvalda (odatda 9:00 dan 17:00 gacha) ishlamoq" },
      { en: "be on / take sick leave", uz: "kasallik ta'tilida bo'lmoq / olmoq" },
      { en: "take early retirement", uz: "erta nafaqaga chiqmoq" },
      { en: "be promoted", uz: "lavozimi ko'tarilmoq" }
    ]
  },
  {
    id: "b1-art-and-literature",
    level: "B1",
    icon: "🎨",
    title: "Art and literature: genres, artists, paintings and books",
    uzTitle: "San'at va adabiyot: janrlar, ijodkorlar, rasmlar va kitoblar",
    words: [
      { en: "novel / novelist", uz: "roman / romannavis (badiiy uzun asar yoki uni yozuvchi)" },
      { en: "short story", uz: "hikoya / qisqa badiiy asar" },
      { en: "biography", uz: "biografiya / tarjimai hol asari" },
      { en: "poetry", uz: "she'riyat / nazm" },
      { en: "theatre / drama", uz: "teatr / drama" },
      { en: "cinema / ballet / opera", uz: "kinematografiya / balet / opera" },
      { en: "sculpture / statue", uz: "haykaltaroshlik / haykal" },
      { en: "painting", uz: "rassomchilik / rasm" },
      { en: "architecture / architect", uz: "me'morchilik / me'mor" },
      { en: "artistic", uz: "badiiy / ijodiy didga ega / san'atga moyil" },
      { en: "work of art", uz: "san'at asari (ko'plikda: works of art)" },
      { en: "portrait", uz: "portret (odamning rasmi)" },
      { en: "landscape", uz: "manzara (tabiat yoki qishloq ko'rinishi tasvirlangan rasm)" },
      { en: "bestseller", uz: "bestseller (juda ko'p nusxada sotilayotgan mashhur kitob)" },
      { en: "character", uz: "qahramon / personaj (kitob yoki filmdagi obraz)" },
      { en: "ebook", uz: "elektron kitob" }
    ]
  },
  {
    id: "b1-theatre-and-cinema",
    level: "B1",
    icon: "🎬",
    title: "Theatre and cinema: performances, stage, scenes and scripts",
    uzTitle: "Teatr va kino: sahnalashtirish, sahna, lavhalar va ssenariy",
    words: [
      { en: "costume", uz: "sahna libosi / kostyum (aktyorlar kiyadigan maxsus kiyim)" },
      { en: "cast", uz: "aktyorlar tarkibi / spektakl yoki filmda o'ynaydigan barcha aktyorlar" },
      { en: "direction", uz: "rejissura / spektakl yoki filmni sahnalashtirish ishi" },
      { en: "give a performance", uz: "ijro etmoq / rol o'ynab chiqish qilmoq" },
      { en: "comedian", uz: "komik aktyor / hazillar bilan tomoshabinni kuldiruvchi ijodkor" },
      { en: "audience", uz: "tomoshabinlar (teatr, zal yoki konsertdagi odamlar; viewer - TV uchun)" },
      { en: "opening scene", uz: "boshlang'ich sahna / film yoki pyesaning kirish lavhasi" },
      { en: "be set (in)", uz: "voqealari (biror joy yoki davrda) bo'lib o'tmoq (film yoki asar haqida)" },
      { en: "script", uz: "ssenariy / pyesa yoki film matni" },
      { en: "dialogue", uz: "dialog / qahramonlar o'rtasidagi suhbat" },
      { en: "director", uz: "rejissyor (film yoki spektaklni boshqaruvchi shaxs)" },
      { en: "stage", uz: "sahna (aktyorlar chiqish qiladigan baland maydon)" },
      { en: "what's on?", uz: "nimalar namoyish etilyapti? / kino yoki teatrda nima bor?" },
      { en: "appear in", uz: "rol ijro etmoq / spektakl yoki filmda ko'rinish bermoq" }
    ]
  },
  {
    id: "b1-medicine-and-technology",
    level: "B1",
    icon: "🩺",
    title: "Medicine and technology: devices, vision, operations and check-ups",
    uzTitle: "Tibbiyot va texnologiya: asboblar, ko'rish, operatsiyalar va ko'rik",
    words: [
      { en: "crutches", uz: "qo'ltiq tayoqlar / kastillar (yurishga yordam beruvchi)" },
      { en: "wheelchair", uz: "nogironlar aravachasi / kolyaskasi" },
      { en: "X-ray", uz: "rentgen / rentgen nuri yoki tasviri (suyak va ichki a'zolarni ko'rsatuvchi)" },
      { en: "contact lenses", uz: "kontakt linzalar (ko'rishni yaxshilash uchun ko'zga taqiladigan)" },
      { en: "hearing aid", uz: "eshitish apparati (eshitishi qiyin odamlar uchun)" },
      { en: "blood pressure", uz: "qon bosimi" },
      { en: "thermometer", uz: "termometr / harorat o'lchagich" },
      { en: "diagnose (an illness)", uz: "tashxis qo'ymoq / kasallikni aniqlamoq" },
      { en: "symptom", uz: "simptom / kasallik belgisi" },
      { en: "treat (a disease)", uz: "davolamoq (kasallik yoki muammoni)" },
      { en: "operate (on someone)", uz: "operatsiya qilmoq / jarrohlik amaliyoti o'tkazmoq" },
      { en: "at an early stage", uz: "ilk bosqichda / kasallik endi boshlangan paytda" }
    ]
  },
  {
    id: "b1-health-and-lifestyle",
    level: "B1",
    icon: "🥗",
    title: "Health and lifestyle: diet, fitness, stress and healthy habits",
    uzTitle: "Salomatlik va turmush tarzi: ovqatlanish, jismoniy holat, stress va odatlar",
    words: [
      { en: "long-term health problems", uz: "uzoq muddatli salomatlik muammolari" },
      { en: "sugary foods / fizzy drinks", uz: "shakarli oziq-ovqatlar / gazlangan ichimliklar" },
      { en: "high fat / high salt content", uz: "yuqori yog' miqdori / yuqori tuz miqdori" },
      { en: "vitamin C / vitamin A", uz: "C vitamini / A vitamini" },
      { en: "immune system", uz: "immunitet tizimi" },
      { en: "heart disease / heart attack", uz: "yurak kasalligi / yurak xuruji" },
      { en: "keep fit / level of fitness", uz: "jismoniy formani saqlamoq / jismoniy tayyorgarlik darajasi" },
      { en: "daily exercise", uz: "kundalik jismoniy mashqlar" },
      { en: "stressful / stress", uz: "stressli (asabiy zo'riqishli) / stress" },
      { en: "depression", uz: "depressiya (uzoq davom etadigan ruhiy tushkunlik va xavotir holati)" },
      { en: "harm / harmful", uz: "zarar yoki ziyon yetkazmoq / zararli" },
      { en: "alcohol / tobacco", uz: "alkogol / tamaki" }
    ]
  },
  {
    id: "b1-science-and-technology",
    level: "B1",
    icon: "🔬",
    title: "Science and technology: core sciences, devices and tech actions",
    uzTitle: "Fan va texnologiya: asosiy fanlar, qurilmalar va texnik jarayonlar",
    words: [
      { en: "chemistry / physics", uz: "kimyo / fizika" },
      { en: "botany / zoology", uz: "botanika (o'simlikshunoslik) / zoologiya (hayvonotshunoslik)" },
      { en: "cloning", uz: "klonlash (asl organizm bilan bir xil genlarga ega aniq nusxa yaratish)" },
      { en: "smartphone / tablet", uz: "smartfon / planshet" },
      { en: "satnav / GPS", uz: "navigator / GPS (sun'iy yo'ldosh orqali joylashuvni aniqlash tizimi)" },
      { en: "experiment (with)", uz: "tajriba o'tkazmoq / sinab ko'rmoq" },
      { en: "press a button", uz: "tugmani bosmoq" },
      { en: "react (with)", uz: "reaksiyaga kirishmoq / ta'sirlanmoq" },
      { en: "analyse", uz: "tahlil qilmoq" },
      { en: "install / download (software)", uz: "o'rnatmoq (dasturni) / yuklab olmoq" }
    ]
  },
  {
    id: "b1-computers",
    level: "B1",
    icon: "💻",
    title: "Computers: devices, memory, software and everyday actions",
    uzTitle: "Kompyuterlar: qurilmalar, xotira, dasturlar va kundalik amallar",
    words: [
      { en: "personal computer / PC / desktop computer", uz: "shaxsiy kompyuter / stol kompyuteri" },
      { en: "laptop", uz: "noutbuk / ko'chma kompyuter" },
      { en: "tablet", uz: "planshet (sensorli ekranli ko'chma kompyuter)" },
      { en: "hard disk", uz: "qattiq disk / vinchester (katta hajmdagi ma'lumotlarni saqlovchi ichki qurilma)" },
      { en: "memory stick", uz: "fleshka / xotira qurilmasi (ma'lumotlarni ko'chirib olib yurish uchun kichik qurilma)" },
      { en: "network", uz: "tarmoq (ma'lumot almashish uchun o'zaro ulangan kompyuterlar tizimi)" },
      { en: "application / app", uz: "ilova / amaliy dastur (muayyan vazifa uchun yaratilgan dastur)" },
      { en: "database", uz: "ma'lumotlar bazasi (qulay ko'rish va o'zgartirish uchun tizimli saqlangan axborot)" },
      { en: "virus", uz: "kompyuter virusi (ma'lumotlarni yo'q qilish yoki zarar yetkazish uchun yashirin dastur)" },
      { en: "icon / cursor / click on", uz: "belgi (ikonka) / kursor / ustiga bosmoq (ochish uchun)" },
      { en: "store / delete (files)", uz: "saqlamoq / o'chirib tashlamoq (fayllarni)" },
      { en: "upgrade / download", uz: "yangilamoq (tizim yoki qurilmani kuchliroq/zamonaviyroq versiyaga) / yuklab olmoq" }
    ]
  },
  {
    id: "b1-communications-and-the-internet",
    level: "B1",
    icon: "🌐",
    title: "Communications and the internet: browsing, accounts, email and social media",
    uzTitle: "Aloqa va internet: qidiruv, akkauntlar, elektron pochta va ijtimoiy tarmoqlar",
    words: [
      { en: "the Internet / the net / the Web", uz: "Internet / tarmoq / Butunjahon o'rgimchak to'ri" },
      { en: "wi-fi / wireless network", uz: "wi-fi / simsiz tarmoq" },
      { en: "browse / browser", uz: "internetda ma'lumot qidirmoq yoki ko'rmoq / brauzer (veb-brauzer dasturi)" },
      { en: "search engine / google", uz: "qidiruv tizimi / internetda qidirmoq (norasmiy)" },
      { en: "website / home page / link", uz: "veb-sayt / bosh sahifa / havola (ssilka)" },
      { en: "username / password", uz: "foydalanuvchi nomi (login) / parol" },
      { en: "log on / log off / log in / log out", uz: "tizimga kirmoq / tizimdan chiqmoq (akkaunt yoki kompyuter tizimi)" },
      { en: "email / attachment", uz: "elektron pochta / biriktirilgan fayl (xatga ilova qilingan hujjat yoki rasm)" },
      { en: "contact list / online", uz: "kontaktlar ro'yxati / tarmoqda (onlayn)" },
      { en: "webcam", uz: "veb-kamera (videoaloqa uchun kamera)" },
      { en: "social networking sites / blog", uz: "ijtimoiy tarmoq saytlari / blog (onlayn kundalik)" },
      { en: "online gaming", uz: "onlayn o'yinlar (internet orqali boshqalar bilan o'ynash)" }
    ]
  },
  {
    id: "b1-the-press-and-the-media",
    level: "B1",
    icon: "📺",
    title: "The press and the media: TV shows, news, newspapers and broadcasts",
    uzTitle: "Matbuot va ommaviy axborot vositalari: TV ko'rsatuvlar, yangiliklar, gazetalar va efir",
    words: [
      { en: "talk show / game show", uz: "tok-shou (mashhur mehmonlar bilan suhbat ko'rsatuvi) / teleo'yin (sovrinlar uchun musobaqa)" },
      { en: "cartoons / documentary", uz: "multfilmlar / hujjatli film" },
      { en: "news and weather forecast", uz: "yangiliklar va ob-havo ma'lumoti (sanalmaydigan ot, birlik fe'l bilan ishlatiladi)" },
      { en: "sports programme / presenter", uz: "sport dasturi / teleboshlovchi (ko'rsatuvni tanishtiruvchi va olib boruvchi)" },
      { en: "episode", uz: "qism / seriya (hikoya yoki serialning alohida qismi)" },
      { en: "subtitles / dubbed", uz: "taglavhalar (subtitrlar) / dublyaj qilingan (boshqa tilda ovozlashtirilgan)" },
      { en: "commercial", uz: "televideniye yoki radiodagi reklama roligi" },
      { en: "podcast", uz: "podkast (yuklab olib yoki eshitish mumkin bo'lgan audio/video dastur)" },
      { en: "newspaper / article", uz: "gazeta / maqola" },
      { en: "broadcast", uz: "efirga uzatmoq / radio yoki televideniye orqali tarqatmoq (ot sifatida ham qo'llanadi)" },
      { en: "tweet", uz: "tvit yozmoq / ijtimoiy tarmoqda juda qisqa xabar joylamoq (ot sifatida ham qo'llanadi)" }
    ]
  },
  {
    id: "b1-politics-and-public-institutions",
    level: "B1",
    icon: "🏛️",
    title: "Politics and public institutions: systems, elections and government roles",
    uzTitle: "Siyosat va davlat institutlari: boshqaruv tizimlari, saylovlar va lavozimlar",
    words: [
      { en: "republic / president / presidency", uz: "respublika / prezident / prezidentlik" },
      { en: "monarchy / king / queen", uz: "monarxiya / qirol / qirolicha" },
      { en: "democracy / dictatorship", uz: "demokratiya (xalq hokimiyati) / diktatura" },
      { en: "independence", uz: "mustaqillik / o'zini o'zi boshqarish" },
      { en: "government / govern / governor", uz: "hukumat / boshqarmoq / hokim yoki gubernator" },
      { en: "rule / ruler", uz: "boshqarmoq yoki boshqaruv / hukmdor" },
      { en: "elect / election", uz: "saylamoq / saylov" },
      { en: "vote / cast a vote", uz: "ovoz bermoq / saylovda ovoz bermoq" },
      { en: "candidate", uz: "nomzod (saylovda qatnashuvchi shaxs)" },
      { en: "Prime Minister", uz: "Bosh vazir (hukumat rahbari)" },
      { en: "represent / representative / representation", uz: "vakillik qilmoq / vakil / vakolatxona yoki vakillik" }
    ]
  },
  {
    id: "b1-crime",
    level: "B1",
    icon: "🚨",
    title: "Crime: offences, criminals, police investigation, court and punishment",
    uzTitle: "Jinoyat: huquqbuzarliklar, jinoyatchilar, tergov, sud va jazo",
    words: [
      { en: "murder / murderer", uz: "qotillik (odam o'ldirish) / qotil" },
      { en: "shoplifting / shoplifter", uz: "do'kondan o'g'irlik qilish / do'kon o'g'risi" },
      { en: "terrorism / terrorist", uz: "terrorizm (siyosiy maqsadda zo'ravonlik) / terrorist" },
      { en: "commit a crime / rob a bank", uz: "jinoyat sodir etmoq / bankni o'marib ketmoq" },
      { en: "police / arrest / charge someone with", uz: "politsiya / hibsga olmoq / ayblov qo'ymoq" },
      { en: "evidence / proof", uz: "dalil (sudda aybdor yoki aybsizlikni aniqlash uchun ma'lumot) / isbot (qat'iy tasdiqlovchi dalil)" },
      { en: "court / trial / judge", uz: "sud / sud jarayoni / sudya" },
      { en: "guilty / innocent", uz: "aybdor / aybsiz" },
      { en: "prison / jail / fine", uz: "qamoqxona / jarima (pul jazosi)" },
      { en: "victim / witness", uz: "jabrlanuvchi / guvoh (jinoyat sodir bo'lishini ko'rgan shaxs)" }
    ]
  },
  {
    id: "b1-describing-objects",
    level: "B1",
    icon: "📦",
    title: "Everyday materials, basic opposites and size/quality descriptions",
    uzTitle: "Kundalik materiallar, asosiy zid ma'noli so'zlar va sifat tavsiflari",
    words: [
      { en: "natural / artificial", uz: "tabiiy / sun'iy (masalan, paxta tabiiy, neylon sun'iy material)" },
      { en: "strong / weak", uz: "kuchli / kuchsiz yoki quyuq / suyuq (masalan, qahvaning quyuqligi yoki materialning mustahkamligi)" },
      { en: "fake", uz: "soxta / asl nusxa emas (masalan, haqiqiy rasm emas, balki soxtasi)" },
      { en: "plain / decorative", uz: "oddiy, bezaksiz / bezakli (masalan, oddiy ramka va bezakli ramka)" },
      { en: "great big", uz: "juda katta (og'zaki nutqda 'very big' ma'nosida)" },
      { en: "pretty", uz: "ancha / ancha-muncha (og'zaki nutqda 'fairly' ma'nosida, masalan, 'pretty thick')" }
    ]
  },
  {
    id: "b1-belief-and-opinion",
    level: "B1",
    icon: "💭",
    title: "Core opinion verbs, basic phrases and common stances",
    uzTitle: "Asosiy fikr fe'llari, oddiy iboralar va kundalik qarashlar",
    words: [
      { en: "think / believe", uz: "o'ylamoq / ishonmoq (fikr va ishonch bildirishning asosiy fe'llari)" },
      { en: "doubt", uz: "shubhalanmoq / ishonmaslik (biror narsaning to'g'riligiga shubha qilish)" },
      { en: "in my opinion / in my view", uz: "mening fikrimcha / mening nazarimda (rasmiyroq shakldagi fikr bildirish)" },
      { en: "if you ask me", uz: "mendan so'rasangiz / mening fikrimcha (norasmiy og'zaki ibora)" },
      { en: "believe in", uz: "biror narsaning mavjudligiga yoki to'g'riligiga ishonmoq (masalan, 'believe in life after death')" },
      { en: "be for / be against", uz: "tarafdori bo'lmoq / qarshi bo'lmoq (biror g'oya yoki qarorga munosabat)" },
      { en: "conservative / traditional", uz: "konservativ / an'anaviy (eski tartib va an'analarga sodiq)" },
      { en: "strong", uz: "kuchli, qat'iy (masalan, 'a firm/strong believer' — qat'iy ishonuvchi)" }
    ]
  },
  {
    id: "b1-pleasant-and-unpleasant-feelings",
    level: "B1",
    icon: "😊",
    title: "Everyday feelings, gratitude, confusion and nervousness",
    uzTitle: "Kundalik his-tuyg'ular, minnatdorlik, sarosima va hayajon",
    words: [
      { en: "grateful / thankful", uz: "minnatdor (kimdir foydali ish qilganda 'grateful'; yomon holat yuz bermaganda 'thankful')" },
      { en: "miserable", uz: "juda baxtsiz, tushkun (hayotda hamma narsa noto'g'ri ketayotgandek his qilish)" },
      { en: "confused", uz: "sarosimada, ikkilangan (bir-biriga zid his yoki fikrlarni tushunolmaslik)" },
      { en: "upset", uz: "xafa bo'lgan, ranjigan yoki xafa qilmoq" },
      { en: "nervous", uz: "hayajonlangan, asabiy (salbiy tusdagi ichki hayajon, masalan, imtihon oldidan)" },
      { en: "anxious", uz: "xavotirlangan, tashvishlangan (biror narsadan qo'rqish va noaniqlik hissi)" }
    ]
  },
  {
    id: "b1-like-dislike-and-desire",
    level: "B1",
    icon: "❤️",
    title: "Everyday attraction, strong dislikes and looking forward to things",
    uzTitle: "Kundalik yoqtirish, kuchli yoqtirmaslik va intiqlik bilan kutish",
    words: [
      { en: "fall in love (with)", uz: "sevib qolmoq / ko'ngil qo'ymoq (kimdandir kuchli muhabbat his qilish)" },
      { en: "loving / caring", uz: "mehribon, g'amxo'r / e'tiborli (boshqalarga mehr va g'amxo'rlik ko'rsatadigan)" },
      { en: "can't stand", uz: "jinidan battar yomon ko'rmoq / chiday olmaslik (ot yoki '-ing' shakli bilan keladi)" },
      { en: "disgust", uz: "jirkanchlik hissi uyg'otmoq / ko'nglini aynitmoq (biror narsadan kuchli nafrat yoki jirkanish)" },
      { en: "look forward to", uz: "intiqlik bilan kutmoq (kelajakdagi yoqimli voqeani quvonch bilan kutish; ot yoki '-ing' bilan keladi)" },
      { en: "long for", uz: "qattiq sog'inmoq / juda xohlamoq (biror narsani kuchli ishtiyoq bilan orzu qilmoq)" }
    ]
  },
  {
    id: "b1-speaking",
    level: "B1",
    icon: "🗣️",
    title: "Basic speaking verbs, everyday moods and common speech adverbs",
    uzTitle: "Asosiy nutq fe'llari, kundalik kayfiyatlar va keng tarqalgan ravishlar",
    words: [
      { en: "whisper", uz: "shivirlamoq / juda past ovozda gapirmoq (sir aytish yoki shovqin qilish odobdan bo'lmagan joyda)" },
      { en: "shout", uz: "baqirmoq / baland ovozda qichqirmoq (jahli chiqqanda yoki hayajonlanganda)" },
      { en: "scream", uz: "chiyillab baqirmoq / qichqirmoq (odatda so'zsiz, qo'rquv yoki kuchli hayajon bilan)" },
      { en: "complain (to sb about sth)", uz: "shikoyat qilmoq (norozilik hissi bilan biror narsadan noliymoq)" },
      { en: "argue (with sb about sth)", uz: "bahslashmoq / tortishmoq (fikr mos kelmaganda bahs yuritmoq)" },
      { en: "angrily / sadly / happily", uz: "g'azab bilan / g'amgin holda / xursandchilik bilan (nutq ohangini bildiruvchi ravishlar)" },
      { en: "nervously / excitedly", uz: "asabiy/hayajon bilan / jo'shqinlik bilan (gapirish paytidagi kayfiyatni ifodalovchi ravishlar)" }
    ]
  },
  {
    id: "b1-the-six-senses",
    level: "B1",
    icon: "👁️",
    title: "Five senses, everyday sight/touch verbs, loudness and basic tastes",
    uzTitle: "Besh tuyg'u, kundalik ko'rish/tegish fe'llari, ovoz balandligi va asosiy ta'mlar",
    words: [
      { en: "sight / hearing / taste / touch / smell", uz: "ko'rish / eshitish / ta'm bilish / tegish / hid bilish (besh jismoniy sezgi a'zosi)" },
      { en: "notice / stare", uz: "payqamoq / tikilib qaramoq (ko'rib sezish yoki diqqat bilan uzoq qarash)" },
      { en: "silent / quiet / noisy / loud", uz: "jimjit, sukunatli / tinch, past ovozli / shovqinli / baland ovozli" },
      { en: "sweet / salty / bitter / sour", uz: "shirin / sho'r / achchiq / nordon (asosiy ta'm sifatlari)" },
      { en: "press / handle", uz: "bosmoq (tugmani) / ehtiyotkorlik bilan ushlamoq yoki ishlatmoq" },
      { en: "stinking", uz: "sassiq, juda yoqimsiz hidli (kuchli salbiy hidni bildiruvchi kundalik sifat)" }
    ]
  },
  {
    id: "b1-what-your-body-does",
    level: "B1",
    icon: "🫀",
    title: "Everyday breathing, eating, facial expressions and body reactions",
    uzTitle: "Kundalik nafas olish, ovqatlanish, yuz ifodalari va tana reaksiyalari",
    words: [
      { en: "cough", uz: "yo'talmoq / yo'tal (tomoq yoki o'pkadagi ta'sirlantirish tufayli keskin havo chiqarish)" },
      { en: "be out of breath", uz: "nafasga tiqilmoq / hansiramoq (yugurish yoki jismoniy zo'riqishdan keyin)" },
      { en: "take a deep breath / hold your breath", uz: "chuqur nafas olmoq / nafasni ichda ushlab turmoq (masalan, suv ostida)" },
      { en: "chew / bite", uz: "chaynamoq (ovqatni tish bilan maydalash) / tishlamoq (tish bilan uzib yoki bosib olmoq)" },
      { en: "sweat", uz: "terlamoq / ter (issiqda yoki jismoniy harakatda badanning namlanishi)" },
      { en: "shiver", uz: "sovuqdan qaltiramoq / titramoq (ko'pincha sovuq havoda)" },
      { en: "shake", uz: "titramoq / silkinmoq (kuchli kulgi, sovuq yoki hayajondan butun tana yoki a'zolar)" }
    ]
  },
  {
    id: "b1-praising-and-criticising",
    level: "B1",
    icon: "👏",
    title: "Basic praise, criticism, fault and everyday evaluations",
    uzTitle: "Asosiy maqtov, tanqid, ayb va kundalik baholashlar",
    words: [
      { en: "praise (sb for sth)", uz: "maqtab baholamoq / maqtov (yaxshi ishi yoki harakati uchun kimnidir maqtash)" },
      { en: "criticise", uz: "tanqid qilmoq (yomon/noto'g'ri deyish yoki asar/ishni tahliliy baholash)" },
      { en: "brilliantly", uz: "ajoyib darajada / juda mohirona" },
      { en: "be at fault / be to blame", uz: "aybdor bo'lmoq / ayb o'zida bo'lmoq (noto'g'ri ish qilgan bo'lish)" },
      { en: "the world's worst", uz: "eng yomoni / hech kim bundan yomon emas (muayyan jihatda keskin tanqid)" }
    ]
  },
  {
    id: "b1-emotions-and-moods",
    level: "B1",
    icon: "🙂",
    title: "Basic good/bad moods, feeling unwell and everyday fear expressions",
    uzTitle: "Asosiy yaxshi/yomon kayfiyat, tobi qochish va kundalik qo'rquv ifodalari",
    words: [
      { en: "in a bad mood", uz: "kayfiyati yomon bo'lmoq / asabi buzuq holatda bo'lmoq" },
      { en: "feel under the weather", uz: "o'zini biroz yomon his qilmoq / tobi qochmoq (kasallanish yoki holsizlik)" },
      { en: "scared stiff", uz: "qotib qo'rqmoq / juda qattiq qo'rqib ketmoq" },
      { en: "keep a cool head", uz: "boshni sovuq tutmoq / xotirjamlikni saqlamoq" },
      { en: "things are looking up", uz: "ishlar o'nglanmoqda / vaziyat yaxshilanmoqda" }
    ]
  },
  {
    id: "b1-commenting-on-problematic-situations",
    level: "B1",
    icon: "⚠️",
    title: "Basic disasters, challenges, lack/heartbreak and early signs of improvement",
    uzTitle: "Asosiy ofatlar, qiyinchiliklar, yetishmaslik/qayg'u va yaxshilanish belgilari",
    words: [
      { en: "disaster", uz: "falokat, ofat (katta zarar yoki vayronagarchilik keltiradigan hodisa)" },
      { en: "challenge", uz: "sinov, qiyin vazifa (ijobiy tusda: aqliy yoki jismoniy kuch talab qilib, qobiliyatni sinaydigan holat)" },
      { en: "affect / effect", uz: "salbiy ta'sir ko'rsatmoq (fe'l) / natija, ta'sir (ot)" },
      { en: "annoy / annoyance", uz: "g'ashiga tegmoq, g'azablantirmoq / g'ashga tegish yoki bezovtalik" },
      { en: "break someone's heart / heartbreak", uz: "kimningdir yuragini parchalash / qattiq ruhiy iztirob yoki qayg'u" },
      { en: "lack", uz: "yetishmaslik, tanqislik (biror narsaning yetarli emasligi)" },
      { en: "light at the end of the tunnel", uz: "tunnel oxiridagi yorug'lik (qiyin vaziyat tez orada tugashini ko'rish)" },
      { en: "dead end", uz: "berk ko'cha, chiqish yo'li yo'q holat (rejalar yoki ishda to'xtab qolish)" },
      { en: "turning point", uz: "burilish nuqtasi (hayot yoki faoliyatda keskin o'zgarish yuz beradigan payt)" }
    ]
  },
  {
    id: "b1-number-quantity-degree-and-intensity",
    level: "B1",
    icon: "🔢",
    title: "Basic quantities, average/enormous sizes, everyday intensifiers and total words",
    uzTitle: "Asosiy miqdorlar, o'rtacha/ulug' hajmlar, kundalik kuchaytiruvchilar va to'liq ma'nodagi so'zlar",
    words: [
      { en: "number / amount", uz: "son (sanaladigan otlar bilan, masalan 'students') / miqdor (sanalmaydigan otlar bilan, masalan 'money')" },
      { en: "tiny / enormous", uz: "mitti, juda kichik / ulkan, juda katta" },
      { en: "average", uz: "o'rtacha (miqdor yoki ko'rsatkich haqida kundalik ifoda)" },
      { en: "dozens of", uz: "o'nlab, ko'plab (bir 'dozen' 12 ga teng; ko'pincha sanaladigan narsalar bilan)" },
      { en: "a drop of", uz: "bir tomchi / ozgina miqdor (har qanday suyuqlikning juda kam qismi)" },
      { en: "total / totally", uz: "to'liq, butunlay / mutlaqo ('total ban', 'totally different' kabi birikmalarda)" }
    ]
  },
  {
    id: "b1-numbers-and-shapes",
    level: "B1",
    icon: "📐",
    title: "Basic numbers, percentages, dimensions, simple shapes and arithmetic",
    uzTitle: "Asosiy sonlar, foizlar, o'lchamlar, sodda shakllar va arifmetika",
    words: [
      { en: "per cent (%)", uz: "foiz (masalan, 'twenty-eight per cent' — 28%)" },
      { en: "point (decimal)", uz: "nuqta / vergul (o'nli kasrlarda, masalan, 'ten point three' — 10.3)" },
      { en: "degrees Celsius / Fahrenheit", uz: "Selsiy yoki Farengeyt darajasi (harorat o'lchovi)" },
      { en: "circle / circular", uz: "aylana, doira / dumaloq, aylana shaklidagi" },
      { en: "square", uz: "kvadrat (ot yoki sifat; to'rt tomoni teng shakl)" },
      { en: "rectangle / rectangular", uz: "to'rtburchak / to'rtburchak shaklidagi (to'rtta to'g'ri burchakka ega)" },
      { en: "triangle / triangular", uz: "uchburchak / uchburchak shaklidagi" },
      { en: "addition / subtraction / multiplication / division", uz: "qo'shish (+) / ayirish (-) / ko'paytirish (×) / bo'lish (÷)" },
      { en: "plus / minus / times / divided by / equals", uz: "qo'shuv / ayiruv / karra / bo'lingan / teng (arifmetik amallarni o'qish)" }
    ]
  },
  {
    id: "b1-time",
    level: "B1",
    icon: "⏳",
    title: "Historical ages, everyday time expressions, duration verbs and punctuality",
    uzTitle: "Tarixiy davrlar, kundalik vaqt iboralari, davomiylik fe'llari va o'z vaqtida kelish",
    words: [
      { en: "the Ice Age / the Stone Age / the Middle Ages", uz: "muzlik davri / tosh davri / o'rta asrlar (yirik tarixiy va geologik davrlar)" },
      { en: "at times", uz: "ba'zan, vaqti-vaqti bilan ('occasionally' yoki 'now and then' ma'nosida)" },
      { en: "by the time", uz: "biror voqea sodir bo'lgunga qadar (keyin hozirgi zamon keladi, 'will' emas)" },
      { en: "from time to time", uz: "vaqti-vaqti bilan, onda-sonda (tez-tez emas)" },
      { en: "one at a time", uz: "bittadan, navbatma-navbat (hammasi birdan emas)" },
      { en: "in time / on time", uz: "biror ishga yetarli/qulay vaqtda ('in time') / o'z vaqtida, kechikmay ('on time')" },
      { en: "last", uz: "davom etmoq (masalan, filmning uch soat davom etishi)" }
    ]
  },
  {
    id: "b1-obligation-need-possibility-and-probability",
    level: "B1",
    icon: "📌",
    title: "Basic obligation, choice, optionality, shortage and chance",
    uzTitle: "Asosiy majburiyat, tanlov, ixtiyoriylik, yetishmovchilik va imkoniyat",
    words: [
      { en: "force (sb to do sth)", uz: "majburlamoq / zo'rlamoq (biror ishni qilishga majbur etish)" },
      { en: "have no choice / alternative", uz: "boshqa iloji yoki tanlovi qolmaslik (majburiy holat)" },
      { en: "compulsory / optional", uz: "majburiy (tanlovsiz) / ixtiyoriy (tanlash mumkin bo'lgan)" },
      { en: "shortage", uz: "yetishmaslik, tanqislik (biror narsaning yetarli miqdorda emasligi)" },
      { en: "requirement", uz: "talab, zarur shart (bajarilishi yoki mavjud bo'lishi kerak bo'lgan narsa)" },
      { en: "opportunity / chance", uz: "imkoniyat / ehtimol yoki imkon ('chance' 'possibility'ga nisbatan biroz norasmiyroq)" },
      { en: "probable", uz: "ehtimolga yaqin, bo'lishi mumkin bo'lgan" }
    ]
  },
  {
    id: "b1-sound-and-light",
    level: "B1",
    icon: "🔊",
    title: "Basic sound/noise, everyday sound verbs, dim light and shining/flashing",
    uzTitle: "Asosiy tovush/shovqin, kundalik tovush fe'llari, xiralik va porlash/yarqirash",
    words: [
      { en: "sound / noise", uz: "tovush (neytral, sanaladigan/sanalmaydigan) / shovqin (baland, yoqimsiz tovushlar)" },
      { en: "bang / crash / ring", uz: "gumburlamoq yoki qarsillamoq (eshik, shar) / qattiq urilib sinmoq yoki gumburlamoq / jiringlamoq (qo'ng'iroq, telefon)" },
      { en: "dim", uz: "xira, kuchsiz (masalan, batareyasi o'tirayotgan fonar nuri)" },
      { en: "flash / shine / ray", uz: "chaqnamoq yoki yarq etmoq (kamera chaqnashi) / porlamoq (quyosh) / nur (quyosh nuri)" }
    ]
  },
  {
    id: "b1-possession-and-giving",
    level: "B1",
    icon: "🎁",
    title: "Everyday belongings, property, renting, supporting and giving away",
    uzTitle: "Kundalik shaxsiy buyumlar, mulk, ijara, qo'llab-quvvatlash va hadya qilish",
    words: [
      { en: "belongings", uz: "shaxsiy narsalar, buyumlar (sumka, kiyim, kamera kabi kichik buyumlar; doim ko'plikda)" },
      { en: "property", uz: "mulk, mol-mulk (umumiy ma'noda sanalmaydigan; aniq uy yoki yer uchun sanaladigan 'a property')" },
      { en: "landlord / landlady", uz: "ijaraga beruvchi uy egasi (erkak / ayol)" },
      { en: "inherit", uz: "meros qilib olmoq (kimningdir vafotidan keyin mulk yoki uy egasiga aylanmoq)" },
      { en: "provide (sb with sth / sth for sb)", uz: "ta'minlamoq, yetkazib bermoq (masalan, suv yoki zarur narsalar bilan)" },
      { en: "support", uz: "moddiy qo'llab-quvvatlamoq, boqmoq (masalan, o'qish davrida ota-onaning yordami)" },
      { en: "give away", uz: "tekinga bermoq, hadya qilmoq (biror narsani boshqaga bepul ulashish)" }
    ]
  },
  {
    id: "b1-movement-and-speed",
    level: "B1",
    icon: "🚗",
    title: "Everyday travel verbs, flowing rivers, hurrying/rushing and basic speed",
    uzTitle: "Kundalik harakat fe'llari, oqayotgan daryolar, shoshilish va asosiy tezlik",
    words: [
      { en: "move (house/flat)", uz: "ko'chmoq (yangi uy yoki kvartiraga) / harakatlanmoq" },
      { en: "travel / drive", uz: "yo'l bosmoq, yurmoq (mashina, yuk mashinasi yoki poyezd) / haydamoq yoki mashinada yurmoq" },
      { en: "sail", uz: "suzib yurmoq (qayiq yoki kema daryoda yoki dengizda)" },
      { en: "flow / run (water)", uz: "oqmoq (daryo yoki oqim shahar/qishloqlar orqali)" },
      { en: "hurry / rush", uz: "shoshilmoq, tez harakat qilmoq (masalan, yopilishdan oldin xaridni bitirishga)" },
      { en: "speed (at a speed of)", uz: "tezlik (transport, o'zgarishlar haqida umumiy so'z; 'at a speed of' ishlatiladi)" },
      { en: "rate (rate of increase/decrease)", uz: "sur'at, ko'rsatkich (statistika kontekstida, masalan, tug'ilish sur'ati)" }
    ]
  },
  {
    id: "b1-texture-brightness-weight-and-density",
    level: "B1",
    icon: "✋",
    title: "Basic textures, bright/dark colours, light/heavy comparisons and solid/hollow",
    uzTitle: "Asosiy teksturalar, yorqin/xira ranglar, yengil/og'ir taqqoslashlar va yaxlit/bo'sh",
    words: [
      { en: "smooth / rough", uz: "silliq, tekis (qog'oz, mato) / dag'al, notekis (yangi jinsi, daraxt po'stlog'i, notekis yer)" },
      { en: "shiny / bright / dull", uz: "yaltiroq, porloq (charm poyabzal, metall) / yorqin, och (rang) / xira, o'chgan (rang)" },
      { en: "solid / hollow", uz: "yaxlit, to'la (ichida bo'shliq yo'q) / ichi bo'sh" },
      { en: "thick / thin", uz: "qalin, zich (soch) / yupqa, siyrak (soch yoki narsa)" },
      { en: "as light as a feather / as heavy as lead", uz: "patdek yengil (juda yengil) / qo'rg'oshindek og'ir (juda og'ir)" }
    ]
  },
  {
    id: "b1-success-failure-and-difficulty",
    level: "B1",
    icon: "🏆",
    title: "Basic succeeding, managing, goals, going wrong, trouble and coping",
    uzTitle: "Asosiy muvaffaqiyat, uddalash, maqsadlar, ishning teskari ketishi, qiyinchilik va yengish",
    words: [
      { en: "succeed (in) / success / successful", uz: "muvaffaqiyatga erishmoq / muvaffaqiyat (sanalmaydigan 'great/considerable success') / muvaffaqiyatli" },
      { en: "manage (to do sth)", uz: "uddasidan chiqmoq, eplamoq (muvaffaqiyatli bajarmoq; 'succeed' bilan bir xil emas)" },
      { en: "achieve / achievement / achievable", uz: "erishmoq (maqsad/natijaga) / yutuq / erishsa bo'ladigan" },
      { en: "goal / aim / target", uz: "maqsad, ko'zlangan natija / niyat, maqsad / mo'ljal, ko'rsatkich" },
      { en: "go wrong", uz: "noto'g'ri ketmoq, rejadagidek bo'lmaslik" },
      { en: "have difficulty (in) / have trouble / hard", uz: "qiyinchilikka duch kelmoq ('difficulty' odatda birlikda) / qiynalmoq (norasmiyroq) / qiyin" },
      { en: "cope (with)", uz: "eplamoq, uddasidan chiqmoq (qiyin vaziyatni muvaffaqiyatli hal qilmoq)" }
    ]
  },
  /*---------------------------------------------b-1-end------------------------------------------------*/
  /*---------------------------------------------b-2-start------------------------------------------------*/
  {
    id: "b2-countries-nationalities-and-languages",
    level: "B2",
    icon: "🗺️",
    title: "World regions, ethnic groups and linguistic diversity",
    uzTitle: "Dunyo mintaqalari, etnik guruhlar va til xilma-xilligi",
    words: [
      { en: "the Commonwealth", uz: "Hamdo'stlik (asosan sobiq Britaniya imperiyasi davlatlari uyushmasi)" },
      { en: "Flemish", uz: "flamand (Belgiyaning shimoliy qismi aholisi va tili)" },
      { en: "Maltese", uz: "maltalik / malta tili" },
      { en: "Cypriot", uz: "kiprlik / Kiprga oid" },
      { en: "Icelandic", uz: "islandiyalik / island tili" },
      { en: "Slavonic", uz: "slavyan (tillar yoki xalqlarga oid)" },
      { en: "a Finn", uz: "fin (Finlyandiya fuqarosi)" },
      { en: "a Swede", uz: "shved (Shvetsiya fuqarosi)" },
      { en: "a Spaniard", uz: "ispan (Ispaniya fuqarosi)" },
      { en: "a Dane", uz: "daniyalik (Daniya fuqarosi)" },
      { en: "a Briton", uz: "britaniyalik" },
      { en: "a Pole", uz: "polyak (Polsha fuqarosi)" },
      { en: "Scandinavia", uz: "Skandinaviya (Shimoliy Yevropa mintaqasi)" },
      { en: "the Mediterranean", uz: "O'rta yer dengizi va uning atrofidagi hududlar" },
      { en: "the Middle East", uz: "Yaqin Sharq" },
      { en: "the Far East", uz: "Uzoq Sharq (Sharqiy Osiyo)" },
      { en: "the Caribbean", uz: "Karib dengizi havzasi va orollari" },
      { en: "the Arctic / the Antarctic", uz: "Arktika (Shimoliy qutb) / Antarktika (Janubiy qutb)" },
      { en: "ethnic group", uz: "etnik guruh / elat" },
      { en: "regional group", uz: "mintaqaviy guruh" },
      { en: "dialect", uz: "sheva / lahja" },
      { en: "bilingual", uz: "ikki tilni mukammal biluvchi" },
      { en: "multilingual", uz: "ko'p tilli / bir nechta tilni biluvchi" },
      { en: "monolingual", uz: "faqat bitta tilni biluvchi" },
      { en: "fluent", uz: "ravon (tilda erkin so'zlasha oladigan)" }
    ]
  },
  {
    id: "b2-the-weather",
    level: "B2",
    icon: "⛈️",
    title: "Extreme weather, moisture and precipitation",
    uzTitle: "Keskin ob-havo hodisalari, namlik va yog'ingarchilik turlari",
    words: [
      { en: "damp", uz: "nam / zax (biroz ho'l va noqulay ob-havo)" },
      { en: "severe", uz: "o'ta og'ir / keskin / shafqatsiz (ob-havo haqida)" },
      { en: "thaw", uz: "eriy boshlamoq / yumshamoq (muzlagan yer yoki qor)" },
      { en: "stifling", uz: "dim / nafas olish qiyin bo'lgan issiq" },
      { en: "muggy", uz: "dim va nam (issiq va yopishqoq ob-havo)" },
      { en: "pour down", uz: "chelaklab quymoq / sharros yomg'ir yog'moq" },
      { en: "downpour", uz: "jala / kuchli sharros yomg'ir" },
      { en: "torrential rain", uz: "sel kabi kuchli jala yomg'ir" },
      { en: "overcast", uz: "bulutli / osmonni qora bulut qoplagan" },
      { en: "gale", uz: "qattiq bo'ronli shamol (kuchli shamoldan yuqori daraja)" },
      { en: "blow away", uz: "shamol uchirib ketmoq" },
      { en: "drizzle", uz: "maydalab yog'ayotgan yomg'ir / shivalash" },
      { en: "hail / hailstorm", uz: "do'l / do'l aralash bo'ron" },
      { en: "sleet", uz: "qor aralash yomg'ir" },
      { en: "blizzard", uz: "qor bo'roni / izg'irin" },
      { en: "chilly", uz: "salqin / etni junjiktiradigan sovuq" },
      { en: "scorching", uz: "kuydiradigan darajada issiq / jazirama" }
    ]
  },
  {
    id: "b2-describing-people-appearance",
    level: "B2",
    icon: "✨",
    title: "Facial features, complexion, body build and style",
    uzTitle: "Yuz tuzilishi, teri rangi, gavda tuzilishi va uslub",
    words: [
      { en: "complexion", uz: "yuz rangi / teri tusining umumiy ko'rinishi" },
      { en: "thin-faced / round-faced", uz: "cho'zinchoq yuzli / dumaloq yuzli" },
      { en: "chubby (face)", uz: "do'mboq / yumshoq yuzli" },
      { en: "crew-cut", uz: "kalta qirqilgan soch turmagi (erkaklar sochida)" },
      { en: "freckle", uz: "sepkil (ko'plikda: freckles)" },
      { en: "receding hair", uz: "peshonadan orqaga chekingan / siyraklashgan soch" },
      { en: "wrinkle", uz: "ajin (ko'plikda: wrinkles)" },
      { en: "auburn (hair)", uz: "qizg'ish-jigarrang / kashtan rang (soch)" },
      { en: "get a tan", uz: "quyoshda qoraymoq / toblanmoq" },
      { en: "sunburnt", uz: "quyoshda kuygan / qorayib kuygan" },
      { en: "plump", uz: "to'ladan kelgan / yumshoq va yoqimli to'la" },
      { en: "stout", uz: "baquvvat va to'la (gavdali)" },
      { en: "stocky", uz: "past bo'yli va keng yelkali / baquvvat gavdali" },
      { en: "well-built", uz: "kelishgan va baquvvat gavdali (odatda erkaklarda)" },
      { en: "muscular", uz: "mushakdor / baquvvat" },
      { en: "obese", uz: "semizlikka chalingan / o'ta semiz (tibbiy yoki rasmiy kontekstda)" },
      { en: "figure", uz: "qomat / tana tuzilishi (odatda ayollarga nisbatan)" },
      { en: "smart", uz: "ozoda / sarishta / didli kiyingan" },
      { en: "elegant", uz: "nafis / latofatli / didli" },
      { en: "scruffy", uz: "tartibsiz / kirroq yoki beparvo kiyingan" },
      { en: "untidy-looking / messy-looking", uz: "tartibsiz ko'rinishdagi / pala-partish" },
      { en: "stunning", uz: "hayratlanarli darajada chiroyli / ko'zni qamashtiradigan" },
      { en: "feature", uz: "yuz yoki ko'rinishning o'ziga xos qismi / xususiyati" },
      { en: "brownish", uz: "jigarrangsimon / jigarrangga moyil" },
      { en: "thirtyish / in one's thirties", uz: "o'ttiz yoshlar atrofida / o'ttiz yoshlarida" }
    ]
  },
  {
    id: "b2-describing-people-personality",
    level: "B2",
    icon: "🎭",
    title: "Personality nuances, attitudes and connotations",
    uzTitle: "Xarakter qirralari, munosabatlar va ijobiy-salbiy ma'no nozikliklari",
    words: [
      { en: "sharp", uz: "ziyrak / tez fahmlaydigan / o'tkir zehnli" },
      { en: "brainy", uz: "kalla qo'yadigan / juda aqlli (norasmiy)" },
      { en: "dim / thick / daft", uz: "kaltabin / befahm / tentak (norasmiy, salbiy)" },
      { en: "cunning / crafty / sly", uz: "ayyor / makkor / hiylagar" },
      { en: "extroverted / introverted", uz: "ekstravert (ochiq, quvnoq) / introvert (ichimdagini top, yolg'izlikni yoqtiruvchi)" },
      { en: "tense / wound up / stressed out", uz: "tarang / asabiy / siqilgan" },
      { en: "down-to-earth", uz: "sodda va amaliy / oyog'i yerda turadigan / realistik" },
      { en: "worked-up", uz: "juda asabiylashgan / jahli chiqqan (norasmiy)" },
      { en: "quarrelsome / argumentative", uz: "janjalkash / tortishishni yaxshi ko'radigan" },
      { en: "even-tempered", uz: "vazmin / jahli tez chiqmaydigan / muvozanatli" },
      { en: "laid-back", uz: "xotirjam / hech narsaga qayg'urmaydigan (norasmiy)" },
      { en: "ill-mannered", uz: "tarbiyasiz / odobsiz" },
      { en: "trustworthy / sincere", uz: "ishonchga loyiq / samimiy va chin dildan gapiruvchi" },
      { en: "envious", uz: "hasadgo'y / birovning narsasiga ko'z olaytiruvchi" },
      { en: "thrifty / economical", uz: "tejamkor / pulni o'ylab sarflaydigan (ijobiy)" },
      { en: "stingy / tight-fisted", uz: "ziqna / qurumsoq (salbiy)" },
      { en: "self-assured", uz: "o'ziga to'liq ishongan / dadil" },
      { en: "self-important / full of yourself", uz: "o'zini katta oladigan / manman" },
      { en: "unconventional / original", uz: "noan'anaviy / o'ziga xos fikrlovchi (ijobiy)" },
      { en: "eccentric / peculiar", uz: "g'alati / g'ayrioddiy odatlarga ega" },
      { en: "frank / direct / open", uz: "ochiqko'ngil / to'g'riso'z / dangal (ijobiy)" },
      { en: "blunt / abrupt", uz: "keskin / qo'polroq tarzda to'g'risini aytuvchi (salbiy)" },
      { en: "broad-minded", uz: "dunyoqarashi keng / bag'rikeng" },
      { en: "inquisitive / nosy", uz: "qiziquvchan / birovning ishiga burnini suqadigan (nosy - salbiy)" },
      { en: "extravagant", uz: "isrofgar / pulni haddan tashqari ko'p sovuradigan" },
      { en: "innocent / naive", uz: "beg'ubor / sodda va ishonuvchan (naive - tajribasiz ma'noda)" },
      { en: "assertive", uz: "o'z fikri va huquqini dadil himoya qila oladigan (ijobiy)" },
      { en: "pushy / aggressive", uz: "surbet / o'z bilganini o'tkazishga urinuvchi / tajovuzkor" }
    ]
  },
  {
    id: "b2-relationships",
    level: "B2",
    icon: "💬",
    title: "Relationship dynamics, attitudes and dating expressions",
    uzTitle: "Munosabatlar dinamikasi, his-tuyg'ular va uchrashuv iboralari",
    words: [
      { en: "housemate / flatmate / workmate", uz: "uyadosh / kvartiradosh / ishxonadosh (norasmiy)" },
      { en: "ex", uz: "sobiq juft / sobiq sevgili yoki turmush o'rtoq" },
      { en: "steady relationship", uz: "barqaror va jiddiy munosabat" },
      { en: "acquire friends", uz: "yangi do'stlar orttirmoq (ijtimoiy tarmoq kontekstida)" },
      { en: "unfriend / defriend", uz: "ijtimoiy tarmoqdagi do'stlar ro'yxatidan o'chirib tashlamoq" },
      { en: "adore", uz: "juda yaxshi ko'rmoq / mehr qo'ymoq" },
      { en: "idolise", uz: "o'ziga ideol qilib olmoq / haddan tashqari sig'inmoq" },
      { en: "look up to", uz: "havas va hurmat bilan qaramoq / o'rnak olmoq" },
      { en: "fancy", uz: "yoqtirmoq / ko'ngil qo'ymoq (norasmiy, Brit. ing.)" },
      { en: "can't stand", uz: "jini suymaslik / umuman chiday olmaslik" },
      { en: "look down on", uz: "past nazar bilan qaramoq / mensimaslik" },
      { en: "not see eye to eye", uz: "fikri mos kelmaslik / ko'p bahslashmoq" },
      { en: "have an affair", uz: "yashirin ishqiy munosabatda bo'lmoq (ko'pincha nikohdan tashqari)" },
      { en: "make it up", uz: "arazdan keyin yarashib olmoq" },
      { en: "see each other", uz: "uchrashib yurmoq / sevishib yurmoq" }
    ]
  },
  {
    id: "b2-at-home",
    level: "B2",
    icon: "🛋️",
    title: "House layouts, indoor spaces and kitchen/cleaning tools",
    uzTitle: "Uy tuzilmasi, ichki xonalar va oshxona-tozalash anjomlari",
    words: [
      { en: "bungalow", uz: "bir qavatli uy (zinapoyasi yoki yuqori qavati yo'q)" },
      { en: "self-contained flat", uz: "boshqa kvartiralardan mustaqil (umumiy qulayliklarsiz) alohida kvartira" },
      { en: "studio flat", uz: "bir xonali ixcham kvartira (yotoq, mehmonxona va oshxonasi bitta joyda)" },
      { en: "master / main bedroom", uz: "asosiy / eng katta yotoqxona" },
      { en: "utility room", uz: "xo'jalik xonasi (kir yuvish mashinasi, muzlatkich va boshqalar uchun)" },
      { en: "shed", uz: "shiyponcha / bog' asboblari saqlanadigan alohida kichik bino" },
      { en: "attic / loft", uz: "chordoq / tom ostidagi xona" },
      { en: "attic / loft conversion", uz: "chordoqni yashash xonasiga aylantirib qayta jihozlash" },
      { en: "cellar", uz: "yerto'la (derazasiz, asosan narsa saqlash uchun)" },
      { en: "studio", uz: "ustaxona / studiya (rassom yoki fotograf ishlaydigan xona)" },
      { en: "landing", uz: "zinapoyaning eng yuqorisidagi maydoncha" },
      { en: "porch", uz: "kirish eshigi oldidagi soyabonli ayvoncha" },
      { en: "terrace", uz: "uy va bog' o'rtasidagi tosh/plita yotqizilgan maydoncha" },
      { en: "drive", uz: "ko'chadan uy yoki garajgacha olib boruvchi qisqa yo'l (mashina qo'yiladigan)" },
      { en: "corkscrew", uz: "tiqin ochgich (shisha tiqinini tortib oluvchi asbob)" },
      { en: "peeler", uz: "sabzavot po'stini archish moslamasi (peeler)" },
      { en: "toilet roll", uz: "hojatxona qog'ozi o'rami" },
      { en: "chopping board", uz: "kesish taxtasi (oshxonada)" },
      { en: "dustpan and brush", uz: "farrosh kurakchasi va cho'tkasi" },
      { en: "grater", uz: "qirg'ich (sabzavot yoki pishloq qirg'ichi)" },
      { en: "table mat", uz: "dasturxon tagiga yoki idish ostiga qo'yiladigan taglik" },
      { en: "do the hoovering", uz: "changyutgich bilan tozalamoq (Brit. ing.)" }
    ]
  },
  {
    id: "b2-everyday-minor-problems",
    level: "B2",
    icon: "🩹",
    title: "Household mishaps, minor injuries and malfunctions",
    uzTitle: "Uy-ro'zg'ordagi nosozliklar, yengil jarohatlar va buzilishlar",
    words: [
      { en: "chip", uz: "cheti uchmoq / chetidan kichik bo'lak sinib tushmoq (masalan: chashka yoki tarelka)" },
      { en: "come off / fall off", uz: "uzilib tushmoq / ajralib chiqmoq (masalan: eshik tutqichi)" },
      { en: "crush", uz: "ezilib ketmoq / pachoq bo'lmoq (masalan: sumka tagidagi pechenye)" },
      { en: "bump / bang", uz: "urib olmoq / to'qnashib ketmoq (masalan: boshni shkaf eshigiga)" },
      { en: "bruise", uz: "ko'karish / ko'kargan joy (zarba natijasida terida)" },
      { en: "graze", uz: "shilinmoq / terini qirtishlab olmoq (qon chiqmasdan qizarib shilinishi)" },
      { en: "mislay (mislaid)", uz: "biror joyga qo'yib unutmoq / vaqtincha yo'qotib qo'ymoq" },
      { en: "blocked", uz: "tiqilib qolgan / berkilib qolgan (masalan: rakovina yoki quvur)" },
      { en: "dent", uz: "pachoq qilmoq / ichiga botirib yubormoq (metall yuzani, masalan mashinani)" },
      { en: "flat (battery)", uz: "quvvati tugagan / o'tirib qolgan (avtomobil akkumulyatori)" },
      { en: "be slow / fast (clock)", uz: "orqada qolmoq / oldinlab ketmoq (soat haqida)" },
      { en: "sprain", uz: "payni cho'zib olmoq / chiqarib olmoq (bo'g'imni)" },
      { en: "splinter", uz: "zirapcha (teri ichiga kirib ketgan mayda yog'och yoki shisha)" },
      { en: "jam / get jammed", uz: "qisilib qolmoq / tiqilib ochilmay qolmoq (qulf, tortma yoki printer)" },
      { en: "malfunction", uz: "nosozlik / noto'g'ri ishlash (texnik qurilma)" }
    ]
  },
  {
    id: "b2-global-problems",
    level: "B2",
    icon: "🚨",
    title: "Crises, affected populations and outbreaks",
    uzTitle: "Inqirozlar, jabrdiyda guruhlar va epidemiyalar",
    words: [
      { en: "landslide", uz: "ko'chki (qiyalikdan tosh va tuproqning to'satdan siljishi)" },
      { en: "epidemic", uz: "epidemiya (ko'p odamlarga tez tarqaladigan kasallik)" },
      { en: "explosion", uz: "portlash" },
      { en: "major incident / accident", uz: "yirik hodisa / halokat (masalan: samolyot qulashi)" },
      { en: "typhoon / tropical storm", uz: "tayfun / tropik bo'ron" },
      { en: "erupt", uz: "otilib chiqmoq / otilmoq (vulqon haqida)" },
      { en: "spread (spread)", uz: "tarqalmoq / yoyilmoq (kasallik yoki xabar)" },
      { en: "shake (shook)", uz: "silkintirmoq / larzaga keltirmoq (zilzila haqida)" },
      { en: "break out", uz: "boshlanib ketmoq / avj olmoq (urush, mojaro yoki kasallik)" },
      { en: "sweep through", uz: "tez va kuchli o'tib ketmoq / qamrab olmoq (bo'ron yoki ofat haqida)" },
      { en: "casualty", uz: "halok bo'lganlar va yaradorlar (ko'plikda: casualties)" },
      { en: "survivor", uz: "omon qolgan odam (falokatdan tirik chiqqan)" },
      { en: "the wounded", uz: "yaradorlar (jangda yoki quroldan jarohatlanganlar)" },
      { en: "rabies", uz: "quturish kasalligi (hayvon tishlaganda yuqadigan xavfli xastalik)" },
      { en: "cholera", uz: "vabo (iflos suv yoki oziq-ovqat orqali yuqadigan kasallik)" },
      { en: "typhoid", uz: "qorin tifi" },
      { en: "shelter", uz: "boshpana / vaqtinchalik panoh joy" }
    ]
  },
  {
    id: "b2-education",
    level: "B2",
    icon: "🏫",
    title: "UK schooling system, assessments and digital learning",
    uzTitle: "Buyuk Britaniya ta'lim tizimi, baholash va raqamli o'qitish",
    words: [
      { en: "crèche", uz: "chaqaloqlar va kichik yoshdagi bolalar parvarish/o'yin markazi" },
      { en: "comprehensive school", uz: "umumiy o'rta maktab (kirish imtihonisiz, barcha bolalar uchun)" },
      { en: "grammar school", uz: "akademik yo'nalishdagi davlat o'rta maktabi (kirish imtihoni orqali)" },
      { en: "public school (UK)", uz: "xususiy pulli maktab (Buyuk Britaniyada an'anaviy elitar pulli maktablar)" },
      { en: "gain admission", uz: "o'qishga kirish huquqini qo'lga kiritmoq / qabul qilinmoq" },
      { en: "pupil", uz: "maktab o'quvchisi (ayniqsa boshlang'ich va o'rta maktabda)" },
      { en: "sixth-form college", uz: "16–18 yoshli o'quvchilar universitetga tayyorlanadigan o'rta o'quv yurti" },
      { en: "end-of-year exam", uz: "yillik yakuniy imtihon" },
      { en: "university entrance exam", uz: "universitetga kirish imtihoni" },
      { en: "A levels", uz: "Buyuk Britaniyada 18 yoshda topshiriladigan oliy o'quv yurtiga kirish imtihonlari" },
      { en: "LMS (Learning Management System)", uz: "o'quv jarayonini boshqarish tizimi (onlayn ta'lim platformasi)" },
      { en: "VLE (Virtual Learning Environment)", uz: "virtual o'quv muhiti" },
      { en: "blended learning", uz: "aralash ta'lim (an'anaviy sinf va onlayn o'qish uyg'unligi)" },
      { en: "monitor", uz: "muntazam kuzatib bormoq / nazorat qilmoq (talabalar faoliyati va o'zlashtirishini)" },
      { en: "module", uz: "o'quv kursi moduli / alohida o'quv qismi" },
      { en: "school-leaving age", uz: "maktabni tugatish / chiqish rasmiy yoshi" }
    ]
  },
  {
    id: "b2-higher-education",
    level: "B2",
    icon: "🏛️",
    title: "Academic programmes, tutorials, halls and entry requirements",
    uzTitle: "Akademik dasturlar, tyutorlik darslari, yotoqxona va kirish talablari",
    words: [
      { en: "undergraduate (undergrad)", uz: "bakalavriat talabasi (hali birinchi darajani olmagan)" },
      { en: "postgraduate (postgrad)", uz: "magistratura yoki doktorantura bosqichi / tinglovchisi" },
      { en: "credit", uz: "kredit (o'quv dasturi yoki modulning o'lchov birligi)" },
      { en: "dissertation", uz: "dissertatsiya / ilmiy ish (bakalavr oxirida yoki magistraturada yoziladigan yirik ish)" },
      { en: "thesis", uz: "doktorlik dissertatsiyasi / ilmiy tezis (odatda PhD uchun)" },
      { en: "specialise (in)", uz: "muayyan soha yoki yo'nalishga ixtisoslashmoq" },
      { en: "lecture theatre / lecture hall", uz: "katta ma'ruza zali / auditoriya" },
      { en: "tutorial", uz: "tyutorlik darsi / yakka tartibda yoki kichik guruhda o'qituvchi bilan mashg'ulot" },
      { en: "tutor", uz: "tyutor / talabalarga yakka yoki kichik guruhda dars beruvchi o'qituvchi" },
      { en: "academic staff", uz: "professor-o'qituvchilar tarkibi / akademik xodimlar" },
      { en: "halls of residence (halls)", uz: "universitet yotoqxonasi / talabalar turar joyi" },
      { en: "live on campus", uz: "universitet shaharchasi hududida yashamoq" },
      { en: "entry requirements", uz: "o'qishga kirish talablari / shartlari" },
      { en: "submit an application", uz: "arizani topshirmoq / yubormoq" },
      { en: "funding", uz: "moliyalashtirish / o'qish uchun ajratiladigan mablag'" },
      { en: "student society / club", uz: "talabalar klubi yoki birlashmasi" }
    ]
  },
  {
    id: "b2-work",
    level: "B2",
    icon: "🏢",
    title: "Workplace roles, trades, shift patterns and job status",
    uzTitle: "Ish joyidagi rollar, hunarlar, smenali ish va mehnat munosabatlari",
    words: [
      { en: "executive", uz: "yuqori lavozimli rahbar / ijrochi boshqaruvchi" },
      { en: "administrator", uz: "ma'mur / ofisning kundalik ishlarini boshqaruvchi xodim" },
      { en: "skilled / unskilled worker", uz: "malakali ishchi / maxsus tayyorgarliksiz (malakasiz) ishchi" },
      { en: "public relations officer", uz: "jamoatchilik bilan aloqalar bo'yicha mutaxassis (PR xodimi)" },
      { en: "union representative", uz: "kasaba uyushmasi vakili (xodimlar manfaatini himoya qiluvchi)" },
      { en: "supervisor", uz: "nazoratchi / ish jarayonini tekshirib turuvchi rahbar" },
      { en: "civil servant", uz: "davlat xizmatchisi (davlat idorasida ishlovchi)" },
      { en: "physiotherapist", uz: "fizioterapevt (mushak va harakat jarohatlarini davolovchi mutaxassis)" },
      { en: "judge", uz: "sudya / hakam (sud ishlarida qaror chiqaruvchi)" },
      { en: "ambassador", uz: "elchi (xorijda o'z hukumatini ifodalovchi oliy diplomat)" },
      { en: "childminder", uz: "bolalarga qarovchi / enaga (o'z uyida boshqalarning farzandiga qaraydigan)" },
      { en: "take on (a job / responsibility)", uz: "biror ish yoki shaxsiy mas'uliyatni o'z zimmasiga olmoq" },
      { en: "do shiftwork / work shifts", uz: "smenali ishlamoq (masalan, bir hafta tungi, bir hafta kunduzgi smena)" },
      { en: "be on flexi-time", uz: "moslashuvchan ish grafigida ishlamoq" },
      { en: "go / be on strike", uz: "ish tashlamoq / ish tashlashda qatnashmoq" },
      { en: "get the sack / be fired", uz: "ishdan bo'shatilmoq / haydalmoq (get the sack - norasmiy, be fired - rasmiyroq)" },
      { en: "be made redundant / be laid off", uz: "shtat qisqarishi yoki ish hajmi kamayishi sababli ishdan bo'shatilmoq" },
      { en: "maternity / paternity leave", uz: "homiladorlik va tug'ruq ta'tili / otalik ta'tili" },
      { en: "workaholic", uz: "ishga mukkasidan ketgan odam / mexnatsevar" }
    ]
  },
  {
    id: "b2-business",
    level: "B2",
    icon: "💼",
    title: "Business operations, market strategy and economic conditions",
    uzTitle: "Biznes jarayonlari, bozor strategiyasi va iqtisodiy holatlar",
    words: [
      { en: "put forward (a plan / idea)", uz: "ilgari surmoq / taklif sifatida ko'rib chiqishga qo'ymoq (reja yoki g'oyani)" },
      { en: "custom-built / personalised", uz: "maxsus buyurtma asosida tayyorlangan / shaxsiylashtirilgan" },
      { en: "roll out", uz: "bosqichma-bosqich joriy etmoq / yangi mahsulot yoki xizmatni taqdim etmoq" },
      { en: "recession", uz: "rettessiya / iqtisodiy tanazzul (iqtisodiy faollik pasaygan davr)" },
      { en: "order books", uz: "buyurtmalar ro'yxati / bajarilishini kutayotgan buyurtmalar hajmi" },
      { en: "going forward", uz: "bundan buyon / kelajakda (reja va istiqbol haqida)" },
      { en: "enter new markets", uz: "yangi bozorlarga kirib bormoq" },
      { en: "access new markets", uz: "yangi bozorlarga chiqish / mijozlar bilan aloqa o'rnatib biznes yuritmoq" },
      { en: "build contacts", uz: "ishbilarmonlik aloqalarini o'rnatmoq va rivojlantirmoq" },
      { en: "stiff competition", uz: "keskin / qattiq raqobat" },
      { en: "do business", uz: "biznes yuritmoq / savdo-sotiq yoki hamkorlik qilmoq (sanalmaydigan ma'noda)" }
    ]
  },
  {
    id: "b2-sport",
    level: "B2",
    icon: "🤺",
    title: "Specialist sports, equipment, field events and match outcomes",
    uzTitle: "Maxsus sport turlari, jihozlar, atletika va musobaqa natijalari",
    words: [
      { en: "hang-gliding", uz: "deltaplanerda uchish" },
      { en: "fencing", uz: "qilichbozlik" },
      { en: "showjumping", uz: "ot sportida to'siqlardan sakrash" },
      { en: "snooker / pool / billiards", uz: "snuker / pul / bilyard" },
      { en: "archery", uz: "kamonbozlik" },
      { en: "darts / dart", uz: "darts o'yini / nishonga otiladigan kichik nayza" },
      { en: "bow", uz: "kamon (kamonbozlik quroli)" },
      { en: "cue", uz: "kiy (bilyard yoki snuker tayog'i)" },
      { en: "canoeing / paddle", uz: "kanoeda eshkak eshish / ikki tomonlama eshkak" },
      { en: "rowing / oar", uz: "akademik eshkak eshish / uzun eshkak" },
      { en: "discus (throw)", uz: "disk uloqtirish" },
      { en: "javelin", uz: "nayza uloqtirish" },
      { en: "pole vault", uz: "langarcho'p bilan sakrash" },
      { en: "sprinter", uz: "sprinter (qisqa masofaga tezkor yuguruvchi)" },
      { en: "long-distance runner", uz: "uzoq masofaga yuguruvchi sportchi" },
      { en: "get knocked out", uz: "musobaqadan chiqib ketmoq / mag'lub bo'lib turnirni tark etmoq" },
      { en: "make it to / reach the semi-final", uz: "yarim finalga chiqmoq / yetib bormoq" },
      { en: "canoesit / mountaineer", uz: "kanoechi / alpinist (tog'chi)" },
      { en: "jockey / archer / gymnast", uz: "chavandoz (ot poygachisi) / kamonchi / gimnastikachi" },
      { en: "sports equipment", uz: "sport anjomlari / jihozlari (Brit. ing. ko'plik shakli)" }
    ]
  },
  {
    id: "b2-art-and-literature",
    level: "B2",
    icon: "🖼️",
    title: "Visual arts, crafts, literary elements and publishing",
    uzTitle: "Tasviriy san'at, hunarmandchilik, adabiy unsurlar va nashriyot",
    words: [
      { en: "performing arts / fine art", uz: "ijrochilik san'ati / tasviriy (nafis) san'at" },
      { en: "ceramics / pottery", uz: "keramika / kulolchilik" },
      { en: "arts and crafts", uz: "amaliy san'at va hunarmandchilik (qo'lda yasaladigan bezak, zargarlik va mebel)" },
      { en: "sculptor", uz: "haykaltarosh" },
      { en: "potter / throw a pot", uz: "kulol / kulolchilik charxida idish yasamoq" },
      { en: "abstract painting", uz: "abstrakt rasm (real obrazlar o'rniga shakl va ranglarga asoslangan)" },
      { en: "still life", uz: "natyurmort (harakatsiz narsalar, masalan meva yoki gullar tasviri)" },
      { en: "original (painting)", uz: "asl nusxadagi rasm (nusxa yoki reproduksiya emas)" },
      { en: "historical setting", uz: "tarixiy muhit yoki davr (asar voqealari kechadigan fon)" },
      { en: "critic / review", uz: "tanqidchi / taqriz yoki sharh (kitob, film yoki spektakl haqida)" },
      { en: "plot", uz: "syujet (asar yoki film voqealari rivoji)" },
      { en: "literary (writer)", uz: "adabiy / jiddiy badiiy uslubdagi (ommabop yozuvchiga qarama-qarshi)" },
      { en: "publication", uz: "nashr etish / chop etilish" },
      { en: "passage / extract", uz: "matn parchasi / asardan olingan iqtibos yoki parcha" }
    ]
  },
  {
    id: "b2-theatre-and-cinema",
    level: "B2",
    icon: "🎭",
    title: "Stagecraft, film production, venues and media promotion",
    uzTitle: "Sahna bezaklari, kinoyaratish, tadbir joylari va targ'ibot",
    words: [
      { en: "production", uz: "sahnalashtirilgan asar / spektakl yoki film qo'yilishi" },
      { en: "set", uz: "dekoratsiya / sahna yoki studiyadagi muhit va jihozlar" },
      { en: "rave reviews", uz: "jo'shqin / o'ta ijobiy taqrizlar va maqtovlar" },
      { en: "modern ballet", uz: "zamonaviy balet (an'anaviy baletdan farqli uslub)" },
      { en: "entertainer", uz: "tomoshabinni xushnud etuvchi ijodkor / artist" },
      { en: "capture (the human side)", uz: "aniq va tabiiy aks ettirmoq / mohiyatini ko'rsatmoq" },
      { en: "screenplay", uz: "kinossenariy (aktyor va operatorlar uchun ko'rsatmalari bor matn)" },
      { en: "score", uz: "film musiqasi / saundtrek (film uchun maxsus yozilgan musiqa)" },
      { en: "venue", uz: "tadbir o'tkaziladigan joy (konsert zali, maydon yoki zal)" },
      { en: "promote", uz: "targ'ib qilmoq / reklamasi va jamoatchilikka tanitish ishini olib bormoq" },
      { en: "box office", uz: "kassa (kino yoki teatr chiptalari sotiladigan joy yoki daromad)" },
      { en: "matinee", uz: "kunduzgi spektakl yoki kino seansi" },
      { en: "understudy", uz: "dublyor / asosiy aktyor o'rniga tayyor turuvchi zaxira aktyor" }
    ]
  },
  {
    id: "b2-music",
    level: "B2",
    icon: "🎸",
    title: "Audio syncing, band roles, styles and musical expressions",
    uzTitle: "Sinxronlash, guruh rollari, uslublar va musiqiy ifodalar",
    words: [
      { en: "sync / synchronise", uz: "sinxronlashtirmoq (bir nechta qurilmada bir xil fayl va ma'lumotlarni moslashtirmoq)" },
      { en: "lead singer / lead guitar", uz: "bosh vokalchi (solist) / bosh (solo) gitara" },
      { en: "bass guitarist", uz: "bas-gitarachi" },
      { en: "R&B (Rhythm and Blues)", uz: "R&B (ritm-and-blyuz — kuchli ritmli musiqa uslubi)" },
      { en: "rap", uz: "rep (kuylash o'rniga ritmik o'qiladigan so'zlar; fe'l sifatida ham qo'llanadi)" },
      { en: "compose", uz: "bastalamoq / musiqa yoki matn yaratmoq" },
      { en: "60s music", uz: "1960-yillar musiqasi" },
      { en: "canned music", uz: "fon musiqasi / supermarket yoki aeroportlarda qo'yiladigan yozib olingan sun'iy musiqa" },
      { en: "drive someone crazy", uz: "kimningdir g'ashiga tegmoq / asabini buzmoq (norasmiy)" },
      { en: "read music", uz: "nota o'qiy olmoq / notaga qarab chalmoq" },
      { en: "play by ear", uz: "notaga qaramay, eshitish orqali chalmoq" },
      { en: "have a good ear", uz: "yaxshi musiqiy eshitish qobiliyatiga ega bo'lmoq (norasmiy)" },
      { en: "pick out a tune", uz: "cholg'uda ohangni topib chala olmoq (norasmiy)" },
      { en: "trained musician", uz: "professional / maxsus ta'lim olgan musiqachi" }
    ]
  },
  {
    id: "b2-food",
    level: "B2",
    icon: "🥘",
    title: "Culinary nuances, food quality and restaurant dining",
    uzTitle: "Pazandachilik nozikliklari, taom sifati va restoran madaniyati",
    words: [
      { en: "bland", uz: "tuzsiz va bemaza / ta'msiz (salbiy ma'noda)" },
      { en: "sickly", uz: "ko'ngilni aynitadigan darajada shirin yoki yog'li" },
      { en: "savoury", uz: "shirin bo'lmagan, mazali sho'r yoki ziravorli (taom)" },
      { en: "moreish", uz: "yegan sari yeging keladigan / ishtahani ochuvchi" },
      { en: "overcooked / overdone", uz: "haddan tashqari pishib ketgan / kuyib ketgan" },
      { en: "undercooked / underdone", uz: "chala pishgan / yetarli pishmagan" },
      { en: "stodgy", uz: "juda to'yimli va og'ir / hazm bo'lishi qiyin (xamirli yoki yog'li taom)" },
      { en: "processed food", uz: "qayta ishlangan oziq-ovqat (kimyoviy qo'shimchalar qo'shilgan)" },
      { en: "cancel a booking / reservation", uz: "band qilingan joyni bekor qilmoq" },
      { en: "appetiser", uz: "ishtaha ochuvchi yengil tamaddi (starter bilan ma'nodosh)" },
      { en: "set menu", uz: "kompleks menyu / belgilangan narxdagi tayyor taomlar to'plami" },
      { en: "à-la-carte", uz: "menyudan har bir taomni alohida tanlab buyurtma berish usuli" },
      { en: "specials", uz: "oshpazning maxsus taomlari / faqat o'sha kuni tayyorlanadigan taomlar" },
      { en: "non-meat-eater", uz: "go'sht iste'mol qilmaydigan kishi" },
      { en: "host", uz: "mezbon (mehmonlarni taklif qilgan uy egasi)" },
      { en: "seconds", uz: "ikkinchi porsiya / yana qo'shimcha ovqat" },
      { en: "pudding / a sweet / afters", uz: "desert / shirinlik (Buyuk Britaniyada uy sharoitida)" },
      { en: "re-fill (a glass)", uz: "qayta to'ldirmoq (stakan yoki piyolani)" },
      { en: "say when", uz: "yetarli bo'lganda ayting (ichimlik yoki ovqat quyayotganda)" }
    ]
  },
  {
    id: "b2-physical-geography",
    level: "B2",
    icon: "🏔️",
    title: "Landforms, river systems, glaciers and geographical features",
    uzTitle: "Relyef shakllari, daryo tizimlari, muzliklar va geografik obyektlar",
    words: [
      { en: "strait", uz: "bo'g'oz (ikki quruqlik orasidagi tor suv yo'li, masalan: the Strait of Malacca)" },
      { en: "current", uz: "oqim (okean yoki dengizdagi suv oqimi, masalan: the Gulf Stream)" },
      { en: "barren plain", uz: "hosilsiz / o'simlik deyarli o'smaydigan tekislik" },
      { en: "thermal spring", uz: "issiq buloq / termal suv manbai" },
      { en: "geyser", uz: "geyzer (yerdan vaqti-vaqti bilan issiq suv va bug' otib turuvchi buloq)" },
      { en: "cape", uz: "burun (dengizga turtib chiqqan quruqlik qismi)" },
      { en: "peninsula", uz: "yarim orol (uch tomondan suv bilan o'ralgan quruqlik)" },
      { en: "gorge", uz: "dara (yonbag'irlari juda tik va tor vodiy)" },
      { en: "foot (of a mountain)", uz: "tog' etagi (tog'ning eng pastki qismi)" },
      { en: "ridge", uz: "tog' qirrasi / tizma tepasi (uzun va tor balandlik)" },
      { en: "glacier", uz: "muzlik (sekin siljuvchi ulkan muz daryosi)" },
      { en: "source (of a river)", uz: "daryo boshi / manbai (daryo boshlanadigan joy)" },
      { en: "tributary", uz: "irmoq (katta daryo yoki ko'lga kelib quyiladigan kichikroq daryo)" },
      { en: "mouth (of a river)", uz: "daryo quyilish joyi / og'zi (daryoning dengiz yoki ko'lga qo'shiladigan qismi)" },
      { en: "delta", uz: "delta (daryo quyilishida tarmoqlanib hosil qiladigan uchburchak tekislik)" },
      { en: "estuary", uz: "estuariy (daryoning dengizga qo'shiladigan keng va chuqur quyilish qismi)" }
    ]
  },
  {
    id: "b2-environmental-problems",
    level: "B2",
    icon: "♻️",
    title: "Ecological threats, over- prefixes and sustainability practices",
    uzTitle: "Ekologik tahdidlar, 'over-' prefiksi va barqaror yechimlar",
    words: [
      { en: "globalisation / globalise", uz: "globallashuv / globallashmoq" },
      { en: "acid rain", uz: "kislotali yomg'ir (ko'mir va neft yonishi natijasida zararli kimyoviy moddalar aralashgan yomg'ir)" },
      { en: "hazardous waste", uz: "xavfli chiqindilar" },
      { en: "ozone depletion", uz: "ozon qatlamining yemirilishi / yupqalashishi" },
      { en: "smog", uz: "smog (tutun va tuman aralashmasidan hosil bo'lgan shahar havosining ifloslanishi)" },
      { en: "overpopulation / overpopulated", uz: "aholining haddan tashqari ko'payishi / aholi zichligi haddan ziyod yuqori bo'lgan" },
      { en: "rainforest destruction", uz: "tropik o'rmonlarning kesilib, yo'q qilinishi" },
      { en: "greenhouse effect", uz: "issiqxona effekti (karbonat angidrid va boshqa gazlar sababli haroratning ko'tarilishi)" },
      { en: "polar ice caps", uz: "qutb muzlik qoplamlari (Shimoliy va Janubiy qutblardagi muzlar)" },
      { en: "overfishing", uz: "baliqlarni haddan tashqari ko'p ovlash (baliq populyatsiyasiga zarar yetkazadigan darajada)" },
      { en: "conservation organisation", uz: "tabiatni muhofaza qilish tashkiloti" },
      { en: "environmentally friendly / ecologically sound", uz: "ekologik toza / atrof-muhitga zararsiz" },
      { en: "dispose of waste", uz: "chiqindilarni xavfsiz va mas'uliyatli tarzda yo'q qilmoq / utilizatsiya qilmoq" },
      { en: "carbon footprint", uz: "uglerod izi (inson yoki tashkilot faoliyati natijasida atmosferaga chiqariladigan issiqxona gazlari hajmi)" },
      { en: "cut down on", uz: "kamaytirmoq / qisqartirmoq (masalan: yoqilg'i yoki avtomobil ishlatishni)" },
      { en: "environmentalist / pollutant / disposable", uz: "ekolog / ifloslantiruvchi modda / bir martalik (tashlab yuboriladigan)" }
    ]
  },
  {
    id: "b2-towns",
    level: "B2",
    icon: "🏛️",
    title: "Urban character, public services and city problems",
    uzTitle: "Shahar qiyofasi, jamoat xizmatlari va shahar muammolari",
    words: [
      { en: "metropolis", uz: "megapolis / yirik markaziy shahar" },
      { en: "within walking distance", uz: "piyoda borish mumkin bo'lgan masofada" },
      { en: "overcrowded / overcrowding", uz: "odam bilan haddan tashqari to'lib ketgan / aholi zichligi haddan ziyod ko'pligi" },
      { en: "picturesque", uz: "xushmanzara / rasmga tushirgulik darajada chiroyli" },
      { en: "on the outskirts", uz: "shahar chekkasida / tashqarisida" },
      { en: "skating rink / golf course", uz: "konkida uchish maydonchasi / golf maydoni" },
      { en: "art gallery / take-away / youth hostel", uz: "badiiy galereya / olib ketish ovqat nuqtasi / yoshlar yotoqxonasi (xostel)" },
      { en: "taxi rank / car hire / car park / parking meters", uz: "taksi to'xtash joyi / mashina ijarasi / avtoturargoh / to'lovli parkomatlar" },
      { en: "law courts / registry office", uz: "sud binolari / FHDYO (nikoh va tug'ilishni qayd etish idorasi)" },
      { en: "citizens' advice bureau / job centre", uz: "fuqarolarga maslahat markazi / mehnat (ishga joylashtirish) markazi" },
      { en: "department store / chemist's / garden centre", uz: "univermag / dorixona / bog'dorchilik markazi" },
      { en: "estate agent / housing estate / industrial estate", uz: "ko'chmas mulk agenti / turar joy massivi / sanoat zonasi" },
      { en: "commuter", uz: "shahar tashqarisidan ish yoki o'qishga qatnovchi yo'lovchi" },
      { en: "slums", uz: " xaroba mahallalar / kambag'allik sababli yomon ahvoldagi uylar" },
      { en: "vandalism", uz: "vandalizm / mulkni ataylab, maqsadsiz ravishda buzish" },
      { en: "spacious / elegant / magnificent", uz: "keng va erkin / nafis / ulug'vor va hashamatli" },
      { en: "deserted / bustling / packed", uz: "odamsiz / g'ovur-g'uvurli va harakatga to'la / liq to'la (gavjum)" },
      { en: "filthy / run-down", uz: "o'ta iflos / xarob ahvolga kelgan" }
    ]
  },
  {
    id: "b2-the-natural-world",
    level: "B2",
    icon: "🦉",
    title: "Anatomy of flora and fauna, creatures and ecological processes",
    uzTitle: "O'simlik va hayvonlar tuzilishi, jonivorlar va tabiiy jarayonlar",
    words: [
      { en: "whiskers", uz: "mo'ylovlar (mushuk yoki boshqa hayvonlarning uzun tuklari)" },
      { en: "mane / hoof", uz: "yol (ot yoki sherning bo'yin/boshidagi uzun tuklar) / tuyoq" },
      { en: "bud / petal / pollen / thorn / stem", uz: "kurtak / gulbarg / gul changi / tikan / poya" },
      { en: "bough / twig / bark / trunk", uz: "yo'g'on shox / novda / po'stloq / daraxt tanasi" },
      { en: "snail / crab / peacock / seal", uz: "shilliqqurt / qisqichbaqa / tovus / tyulen" },
      { en: "collect pollen", uz: "gul changini yig'moq (asalarilar haqida)" },
      { en: "breed", uz: "ko'paymoq / urchimoq yoki nasl yetishtirmoq (hayvonlar)" },
      { en: "pick something up", uz: "yiqilgan yoki tushib ketgan narsani yerdan ko'tarib olmoq" }
    ]
  },
  {
    id: "b2-medicine-and-technology",
    level: "B2",
    icon: "🧬",
    title: "Medical implants, surgical techniques and health diagnostics",
    uzTitle: "Tibbiy implantlar, jarrohlik usullari va diagnostika texnologiyalari",
    words: [
      { en: "spectacles", uz: "ko'zoynak (ko'rishni to'g'rilash uchun; 'glasses'ning rasmiyroq shakli)" },
      { en: "general anaesthetic", uz: "umumiy narkoz / og'riqsizlantiruvchi vosita (operatsiya vaqtida hushsizlantiruvchi)" },
      { en: "manufacture", uz: "ishlab chiqarmoq (odatda zavodda katta miqyosda)" },
      { en: "rapid advances / recent decades", uz: "tez sur'atli yutuqlar / so'nggi o'n yilliklar" },
      { en: "sophisticated", uz: "murakkab va zamonaviy / yuqori texnologiyali (asbob yoki tizim)" },
      { en: "pacemaker", uz: "kardiostimulyator (yurakning me'yoriy urishini ta'minlash uchun ko'krakka o'rnatiladigan kichik qurilma)" },
      { en: "artificial hip / knee", uz: "sun'iy chanoq bo'g'imi / sun'iy tizza bo'g'imi (endoprotez)" },
      { en: "highly (efficient)", uz: "o'ta / juda yuqori darajada (rasmiy kollokatsiya)" },
      { en: "prosthetic (leg / arm)", uz: "protez (yo'qolgan oyoq yoki qo'l o'rniga qo'yiladigan sun'iy a'zo)" },
      { en: "robotic", uz: "robototexnik / foydalanuvchi tomonidan boshqariladigan harakatlanuvchi" },
      { en: "laser surgery", uz: "lazerli jarrohlik (kuchli tor yorug'lik nurlari yordamida o'tkaziladigan operatsiya)" },
      { en: "scanner", uz: "skaner / diagnostika apparati (ichki holatni tekshiruvchi qurilma)" },
      { en: "database", uz: "ma'lumotlar bazasi" },
      { en: "keyhole surgery", uz: "laparoskopik / kichik teshik orqali qilinadigan jarrohlik (tanani katta kesib ochmasdan)" }
    ]
  },
  {
    id: "b2-health-and-lifestyle",
    level: "B2",
    icon: "🏃",
    title: "Nutrition, superfoods, obesity and lifestyle collocations",
    uzTitle: "To'g'ri ovqatlanish, superfudlar, semizlik va turmush tarzi kollokatsiyalari",
    words: [
      { en: "consume (in large quantities)", uz: "iste'mol qilmoq (katta miqdorda; 'eat'ning rasmiyroq shakli)" },
      { en: "oily fish", uz: "yog'li baliq (masalan: losos)" },
      { en: "nuts", uz: "yong'oqlar (qattiq po'choqli quruq mevalar)" },
      { en: "wholemeal bread", uz: "to'liq donli non (qobig'i va kepagi olinmagan don unidan yopilgan)" },
      { en: "superfoods", uz: "superfudlar (salomatlikni mustahkamlab, kasalliklarning oldini oluvchi foydali mahsulotlar)" },
      { en: "mental health / physical health", uz: "ruhiy (aqliy) salomatlik / jismoniy salomatlik" },
      { en: "short-term memory", uz: "qisqa muddatli xotira" },
      { en: "slow the ageing process", uz: "qarish jarayonini sekinlashtirmoq" },
      { en: "lower cholesterol", uz: "xolesterin darajasini pasaytirmoq" },
      { en: "boost (the immune system)", uz: "mustahkamlamoq yoki kuchaytirmoq (immunitetni)" },
      { en: "reduce the risk", uz: "xavfni kamaytirmoq (kasallik yuzaga kelish ehtimolini pasaytirmoq)" },
      { en: "sharp rise", uz: "keskin va tez o'sish / ko'payish" },
      { en: "obese / childhood obesity", uz: "haddan tashqari semiz / bolalar semizligi" },
      { en: "major problem", uz: "jiddiy va katta muammo" },
      { en: "maintain (a good level)", uz: "bir xil darajada saqlab turmoq (rasmiy kollokatsiya)" },
      { en: "foods / fruits (countable)", uz: "oziq-ovqat turlari / meva navlari (alohida turlar yoki guruhlar ma'nosida ko'plik shakli)" }
    ]
  },
  {
    id: "b2-holidays",
    level: "B2",
    icon: "🏕️",
    title: "Lodging options, scenic adjectives and travel brochure collocations",
    uzTitle: "Yashash joylari, manzara sifatlari va reklama bukletlaridagi kollokatsiyalar",
    words: [
      { en: "self-catering flat / apartment", uz: "o'zi ovqat tayyorlanadigan kvartira (ijaraga olinadigan)" },
      { en: "bunk beds", uz: "ikki qavatli karavotlar" },
      { en: "adventurous", uz: "sarguzashtsevar / yangi va tavakkalchi tajribalarga moyil" },
      { en: "remote", uz: "olis / boshqa joylardan uzoq va xilvat" },
      { en: "winding (road)", uz: "burilishlari ko'p / egri-bugri (yo'l)" },
      { en: "terrifying", uz: "dahshatli / juda qo'rqinchli" },
      { en: "inconvenient", uz: "noqulay (masalan: transport yoki joylashuv jihatidan)" },
      { en: "breathtaking views / scenery / pistes", uz: "nafasni rostlatadigan / hayratomuz manzaralar / chang'i trassalari" },
      { en: "exclusive access / club / shops", uz: "maxsus / faqat tanlanganlar uchun mo'ljallangan kirish, klub yoki do'konlar" },
      { en: "exhilarating feeling / ride / walk", uz: "ruhni tetiklashtiruvchi / jo'shqin va quvvatga to'la tuyg'u, sayr yoki yurish" },
      { en: "exotic beauty / charm / location", uz: "ekzotik / noodatiy va jozibador go'zallik yoki joylashuv" },
      { en: "glamorous surroundings / hotel", uz: "juda jozibador va ko'rkam muhit yoki mehmonxona" },
      { en: "picturesque streets / villages / cottage", uz: "xushmanzara / rasmdek chiroyli ko'chalar, qishloqlar yoki kichik uy" },
      { en: "unspoilt charm / village / woodland", uz: "tabiiy holati buzilmagan / asl tabiiy ko'rinishini saqlab qolgan joziba, qishloq yoki o'rmon" }
    ]
  },
  {
    id: "b2-clothes",
    level: "B2",
    icon: "🧥",
    title: "Garment details, tailoring verbs, fabrics and print styles",
    uzTitle: "Kiyim detallari, tikuvchilik fe'llari, matolar va naqsh uslublari",
    words: [
      { en: "hoodie", uz: "kapyushonli sviter yoki kozok (xudi)" },
      { en: "cuff / hem", uz: "yeng manjeti (qaytarma qismi) / kiyim etagi (bukilgan cheti)" },
      { en: "badge", uz: "nishon / znachok (kiyim yoki sumkaga taqiladigan belgi)" },
      { en: "bikini", uz: "bikini (ikki qismli cho'milish kiyimi)" },
      { en: "buckle", uz: "kamar to'g'asi / qisqichi" },
      { en: "bra", uz: "byustgalter" },
      { en: "sole / heel / laces", uz: "poyabzal tagcharimi / poshnasi / bog'ichlari" },
      { en: "let out / let down", uz: "kengaytirmoq (chokini yozib) / uzaytirmoq (etagining bukmasini yozib)" },
      { en: "take in / take up", uz: "toraytirmoq (kiyimni) / kaltalatmoq (etagani yoki yengini)" },
      { en: "change out of ... into ...", uz: "(bir kiyimni) yechib, (boshqa kiyimga) almashib olmoq" },
      { en: "baggy / close-fitting", uz: "keng va erkin / tanaga yopishib turuvchi (kiyim haqida)" },
      { en: "long-sleeved / sleeveless", uz: "uzun yengli / yengsiz" },
      { en: "V-neck / round-neck", uz: "V-simon yoqali / dumaloq yoqali" },
      { en: "suede", uz: "zamsha (silliq va yaltiroq bo'lmagan yumshoq charm)" },
      { en: "pinstriped", uz: "ingichka chiziqli (kostyum yoki mato naqshi)" },
      { en: "spotted / flowery / tartan", uz: "xolli (nuqtali) / gulli / shotlandcha katakli (tartan)" },
      { en: "designer (sunglasses)", uz: "mashhur dizayner brendiga oid / zamonaviy (ko'zoynak yoki kiyim)" },
      { en: "disguise", uz: "qiyofani o'zgartirib yashirinish / niqoblanish (tanilmaslik uchun)" }
    ]
  },
  {
    id: "b2-travel",
    level: "B2",
    icon: "🚆",
    title: "Vehicles, crew roles, flight disruptions and travel expressions",
    uzTitle: "Transport vositalari, ekipaj rollari, parvoz uzilishlari va sayohat iboralari",
    words: [
      { en: "motorist / chauffeur / breakdown service", uz: "haydovchi / shaxsiy haydovchi / texnik yordam (buzilgan mashinani tuzatish/evakuatsiya) xizmati" },
      { en: "express / sleeping car / buffet", uz: "ekspress poyezd / yotoq vagoni / vagon-bufet" },
      { en: "ticket collector / conductor", uz: "chipta tekshiruvchi / konduktor" },
      { en: "seat reservation", uz: "o'rin bron qilish / joy band qilish" },
      { en: "liner / ferry / yacht", uz: "okean layneri / parom / yaxta" },
      { en: "deck / bridge / gangway", uz: "paluba / kema kapitani ko'prigi / trap (kemaga chiqish yo'lagi)" },
      { en: "captain / steward(ess) / crew member", uz: "kapitan / bortkuzatuvchi yoki styuardessa / ekipaj a'zosi" },
      { en: "port / cabin / cruise", uz: "port (bandargoh) / kayuta / dengiz kruizi" },
      { en: "aircraft / jumbo jet", uz: "havo kemasi / ulkan yo'lovchi samolyoti (jumbo-jet)" },
      { en: "cockpit / aisle", uz: "uchuvchilar kabinasi / samolyot yoki zal o'rindiqlari orasidagi yo'lak" },
      { en: "ground staff / cabin crew / air traffic controller", uz: "aeroport yerusti xodimlari / salon ekipaji / havo harakati dispetcheri" },
      { en: "duty-free shop", uz: "boj olinmaydigan (dyuti-fri) do'kon" },
      { en: "voyage", uz: "uzoq safar (odatda dengiz orqali yoki kashfiyot ma'nosida, rasmiyroq)" },
      { en: "hitch-hike", uz: "avtostop qilmoq (yo'lovchi mashinalarda to'xtab safar qilmoq)" },
      { en: "severely delayed / stuck at the airport", uz: "juda uzoq vaqtga kechiktirilgan / aeroportda qolib ketgan" },
      { en: "put someone up", uz: "kimnidir vaqtinchalik yashash joyi (mehmonxona yoki uy) bilan ta'minlamoq" },
      { en: "put someone on standby", uz: "bo'sh joy chiqsa uchish sharti bilan kutish (rezerv) ro'yxatiga qo'ymoq" },
      { en: "turbulence", uz: "turbulentlik (parvoz paytida havo oqimlari sababli samolyotning keskin silkinishi)" },
      { en: "jetlag", uz: "jetlag (vaqt mintaqalarini tez kesib o'tish natijasida yuzaga keladigan charchoq va uyqu buzilishi)" },
      { en: "rough sea / calm sea", uz: "notinch / to'lqinli dengiz / tinch dengiz" }
    ]
  },
  {
    id: "b2-science-and-technology",
    level: "B2",
    icon: "⚙️",
    title: "Emerging fields, modern gadgets and scientific terminology",
    uzTitle: "Yangi ilmiy sohalar, zamonaviy gadjetlar va ilmiy-texnik atamalar",
    words: [
      { en: "genetic engineering / GM foods", uz: "gen injeneriyasi / genetik modifikatsiyalangan (GM) oziq-ovqatlar" },
      { en: "ergonomics", uz: "ergonomika (ish muhitini loyihalash va odamning u bilan o'zaro ta'sirini o'rganish)" },
      { en: "molecular biology", uz: "molekulyar biologiya (tirik organizmlardagi molekulalar tuzilishi va vazifasini o'rganuvchi fan)" },
      { en: "voice technology", uz: "ovozli texnologiya (mashinalarga nutqni tushunish imkonini beruvchi texnologiya)" },
      { en: "stem cell research", uz: "ildiz hujayralari tadqiqoti (kasallik va jarohatlarni davolash hamda tanani tiklash maqsadida)" },
      { en: "hydroponics", uz: "gidroponika (o'simliklarni tuproqsiz yetishtirish fani)" },
      { en: "3D TV / high-definition (HD) camcorder", uz: "3D televizor / yuqori aniqlikdagi (HD) videokamera" },
      { en: "digital photo frame", uz: "raqamli fotoramka" },
      { en: "utilise", uz: "foydalanmoq / qo'llamoq (texnik va ilmiy matnlarda 'use'ning rasmiy shakli)" },
      { en: "lever / rotate", uz: "richag (dastak) / aylanmoq (texnik/ilmiy uslubda)" },
      { en: "dissect / extract", uz: "o'rganish uchun kesib ochmoq (disseksiya qilmoq) / ajratib yoki chiqarib olmoq" },
      { en: "flaw (in a theory)", uz: "kamchilik / nuqson yoki xato (nazariya yoki tizimdagi)" },
      { en: "insert (a disk)", uz: "joylashtirmoq / diskovodga kiritmoq (texnik/ilmiy uslubda)" }
    ]
  },
  {
    id: "b2-computers",
    level: "B2",
    icon: "🖥️",
    title: "Hardware components, software types and computing verbs",
    uzTitle: "Uskunalar (hardware), dastur turlari (software) va hisoblash fe'llari",
    words: [
      { en: "hardware", uz: "apparat ta'minoti / kompyuter uskunalari va qurilmalari" },
      { en: "software", uz: "dasturiy ta'minot / o'rnatiladigan kompyuter dasturlari" },
      { en: "disk drive", uz: "diskovod (diskdan ma'lumot o'qish imkonini beruvchi qurilma)" },
      { en: "scanner", uz: "skaner (rasm va matnlarni kompyuterga o'tkazuvchi qurilma)" },
      { en: "plug (a stick) into", uz: "portga ulamoq / tiqmoq (masalan: fleshkani qurilmaga)" },
      { en: "RAM (random access memory) / gigabytes", uz: "tezkor xotira (RAM) / gigabaytlar (vaqtinchalik ma'lumot saqlash va ishlash xotirasi)" },
      { en: "(micro) chip / semiconductor", uz: "mikrosxema / chip / yarimo'tkazgich (elektron sxemali kichik plastinka)" },
      { en: "word-processing", uz: "matnni qayta ishlash / kompyuterda matn yozish va saqlash" },
      { en: "spreadsheet", uz: "elektron jadval dasturi (matematik hisob-kitoblar va katakchalar jadvali uchun)" },
      { en: "(computer) graphics", uz: "kompyuter grafikasi (tasvirlar, rasmlar va belgilar)" },
      { en: "display", uz: "displey / ekran (elektron qurilma ekranida ko'rinadigan tasvir)" },
      { en: "back up (files)", uz: "zaxira nusxa olmoq / fayllarni yo'qolishdan himoyalash uchun nusxalab qo'ymoq" },
      { en: "crash", uz: "ishdan to'xtab qolmoq / tizimning keskin ishdan chiqishi (kompyuter haqida)" },
      { en: "undo", uz: "oxirgi amalni bekor qilmoq" },
      { en: "key in", uz: "klaviaturada terib kiritmoq (ma'lumot yoki buyruqni)" },
      { en: "operating system / run (software)", uz: "operatsion tizim / dasturni ishga tushirmoq yoki ishlatmoq" }
    ]
  },
  {
    id: "b2-communications-and-the-internet",
    level: "B2",
    icon: "📡",
    title: "Web navigation, cloud storage, servers and interactive media",
    uzTitle: "Sayt navigatsiyasi, bulutli saqlash, serverlar va interaktiv aloqa",
    words: [
      { en: "broadband connection", uz: "keng polosali (yuqori tezlikdagi) internet ulanishi" },
      { en: "surf the net / the Web", uz: "internetda sayr qilmoq (ba'zan maqsadsiz)" },
      { en: "navigate (a website)", uz: "saytda harakatlanmoq / kerakli bo'limni topib o'tmoq" },
      { en: "FAQ (frequently asked questions)", uz: "ko'p beriladigan savollar (va javoblar ro'yxati)" },
      { en: "bookmark (a website)", uz: "xatcho'pga saqlamoq (keyin tez kirish uchun saytni belgilab qo'ymoq)" },
      { en: "get hits", uz: "ko'p tashrif buyurilmoq (saytga ko'p odam kirishi)" },
      { en: "subscribe (to a site)", uz: "obuna bo'lmoq / sayt a'zosiga aylanmoq" },
      { en: "in the cloud", uz: "bulutda / bulutli xotirada (istalgan qurilmadan saqlash va ko'rish mumkin bo'lgan serverlar tarmog'i)" },
      { en: "server / ISP (internet service provider)", uz: "server (markaziy kompyuter) / internet provayderi" },
      { en: "be down", uz: "ishlamay turmoq / vaqtincha uzilib qolmoq (server yoki tarmoq haqida)" },
      { en: "interactive", uz: "interaktiv (foydalanuvchilar axborot almashish va fikr bildirishda faol qatnashadigan)" },
      { en: "wiki", uz: "viki-sayt (foydalanuvchilar mazmunini qo'shishi, o'chirishi va tahrirlashi mumkin bo'lgan sayt)" },
      { en: "virtual reality (VR)", uz: "virtual reallik (kompyuter orqali yaratilgan tasvir va tovush muhiti)" }
    ]
  },
  {
    id: "b2-social-media",
    level: "B2",
    icon: "🔔",
    title: "Engagement, notifications, privacy settings and timeline features",
    uzTitle: "Faollik, bildirishnomalar, maxfiylik sozlamalari va tasma funksiyalari",
    words: [
      { en: "subscribe (to a video channel)", uz: "kanalga obuna bo'lmoq" },
      { en: "rate (videos / posts)", uz: "baholamoq / yulduzcha yoki ball qo'ymoq (masalan: bir dan besh yulduzgacha)" },
      { en: "views", uz: "ko'rishlar soni (video yoki postni odamlar ko'rgan martalar soni)" },
      { en: "notifications / turn off notifications", uz: "bildirishnomalar / bildirishnomalarni o'chirib qo'ymoq" },
      { en: "personal information", uz: "shaxsiy ma'lumotlar (tug'ilgan sana, manzil va boshqalar)" },
      { en: "privacy settings", uz: "maxfiylik (xavfsizlik) sozlamalari (profildagi ma'lumotlarni kim ko'rishini belgilash)" },
      { en: "timeline", uz: "tasma / xronologiya (profil sahifasidagi fotosuratlar va postlar to'plami)" },
      { en: "tag / remove a tag", uz: "belgilamoq / postga ism va profil havolasini qo'shmoq / belgini olib tashlamoq" },
      { en: "direct messages (DMs)", uz: "to'g'ridan-to'g'ri shaxsiy xabarlar (faqat suhbatdoshlar ko'ra oladigan yozishmalar)" },
      { en: "default (privacy settings)", uz: "standart / o'zgartirilmasa avtomatik ishlaydigan (sozlamalar)" }
    ]
  },
  {
    id: "b2-the-press-and-the-media",
    level: "B2",
    icon: "📰",
    title: "TV formats, on-demand media, tabloid vs. quality press and filming",
    uzTitle: "TV janrlari, onlayn efir, tabloid va jiddiy matbuot hamda suratga olish",
    words: [
      { en: "soap (soap opera)", uz: "serial / sovun operasi (qahramonlar hayoti haqidagi uzoq davom etuvchi TV/radio serial)" },
      { en: "sitcom (situation comedy)", uz: "sitkom / vaziyatli komediya (bir xil qahramonlar qatnashadigan kulgili serial)" },
      { en: "current affairs programme", uz: "dolzarb ijtimoiy-siyosiy voqealar dasturi" },
      { en: "the (mass) media / means of communication", uz: "(ommaviy) axborot vositalari / aloqa vositasi (means birlikda ham 's' bilan tugaydi)" },
      { en: "satellite dish", uz: "sun'iy yo'ldosh antennasi (tarelka)" },
      { en: "catch-up TV / TV on demand", uz: "o'tkazib yuborilgan ko'rsatuvlarni keyin ko'rish xizmati / talab bo'yicha televideniye (istalgan vaqtda)" },
      { en: "tabloid / popular newspaper", uz: "tabloid / ommabop gazeta (jiddiy xabarlardan ko'ra shov-shuv va sensatsiyalarga urg'u beruvchi)" },
      { en: "quality newspaper / quality paper", uz: "jiddiy / sifatli gazeta (chuqur tahliliy maqolalar va muhim yangiliklarga e'tibor qaratuvchi)" },
      { en: "sensation / scandal", uz: "sensatsiya (juda hayajonli yoki shov-shuvli hodisa) / janjal (axloqiy me'yorlarni larzaga soluvchi voqea)" },
      { en: "journalism / in-depth articles", uz: "jurnalistika / chuqur va batafsil tahliliy maqolalar" },
      { en: "subscribe / pay a subscription", uz: "obuna bo'lmoq / muntazam obuna to'lovini amalga oshirmoq" },
      { en: "televise", uz: "televideniye orqali ko'rsatmoq / translyatsiya qilmoq (rasmiyroq)" },
      { en: "shot / made on location", uz: "haqiqiy joyda suratga olingan (studiya tashqarisida, tabiiy sharoitda)" }
    ]
  },
  {
    id: "b2-politics-and-public-institutions",
    level: "B2",
    icon: "🗳️",
    title: "State structures, legislatures, voting procedures and party politics",
    uzTitle: "Davlat tuzilishi, qonun chiqaruvchi organlar, ovoz berish va partiyalar",
    words: [
      { en: "federation", uz: "federatsiya (markaziy hukumat ostidagi siyosiy birliklar yoki viloyatlar ittifoqi)" },
      { en: "legislature / Parliament", uz: "qonun chiqaruvchi organ / Parlament (yangi qonunlar qabul qiluvchi guruh)" },
      { en: "appoint / nominate", uz: "tayinlamoq (yuqori lavozimga) / nomzod ko'rsatmoq" },
      { en: "cabinet / Cabinet of Ministers", uz: "vazirlar mahkamasi / muhim vazirlar kengashi" },
      { en: "federal judge", uz: "federal sudya" },
      { en: "majority party / coalition government", uz: "ko'pchilik ovoz olgan partiya / koalitsion hukumat (bir nechta partiyadan tuzilgan)" },
      { en: "head (the Cabinet)", uz: "boshqarmoq / rahbarlik qilmoq (masalan: Vazirlar mahkamasiga)" },
      { en: "House of Commons / House of Lords / MP", uz: "Jamoatlar palatasi / Lordlar palatasi / parlament deputati (Member of Parliament)" },
      { en: "constituency", uz: "saylov okrugi (parlamentga o'z vakilini saylaydigan hudud)" },
      { en: "general election / polling station", uz: "umumiy saylov / saylov uchastkasi" },
      { en: "stand (for Parliament)", uz: "nomzodini qo'ymoq / saylovda ishtirok etmoq" },
      { en: "policies", uz: "siyosiy dasturlar yoki rejalar (partiyaning maqsad va yo'nalishlari)" },
      { en: "polling day / ballot paper", uz: "saylov kuni / saylov byulleteni" },
      { en: "marginal seat", uz: "ozgina farq bilan yutiladigan / keskin kurash kechadigan saylov o'rni" },
      { en: "preside (over)", uz: "raisilik qilmoq / boshqarmoq (majlis yoki jarayonni)" },
      { en: "elector / electorate", uz: "saylovchi / saylovchilar korpusi (ovoz berish huquqiga ega aholi)" }
    ]
  },
  {
    id: "b2-crime",
    level: "B2",
    icon: "⚖️",
    title: "Specific offences, forensics, legal proceedings and offenders",
    uzTitle: "Maxsus jinoyat turlari, kriminalistika, sud jarayoni va ishtirokchilar",
    words: [
      { en: "burglary / burglar / burgle", uz: "uyga bostirib kirib o'g'irlik qilish / uy o'g'risi / uyni o'marib ketmoq" },
      { en: "smuggling / smuggler / smuggle", uz: "kontrabanda (narsalarni boshqa davlatga noqonuniy olib o'tish) / kontrabandachi / noqonuniy olib o'tmoq" },
      { en: "kidnapping / kidnapper / kidnap", uz: "odam o'g'irlash (pul yoki boshqa talablar evaziga garovga olish) / odam o'g'irlovchi / garovga olmoq" },
      { en: "fraud / fraudster / defraud", uz: "firibgarlik (odamlarni aldab pulini olish) / firibgar / aldab pulini olmoq" },
      { en: "abduction / abductor / abduct", uz: "odamni o'g'irlab ketish (ayniqsa bolani zarar yetkazish maqsadida) / o'g'irlovchi / o'g'irlab ketmoq" },
      { en: "terrorise", uz: "qattiq qo'rqitmoq / vahimaga solmoq (odatda umumiy ma'noda)" },
      { en: "witness (a crime) / accuse someone of", uz: "jinoyatga guvoh bo'lmoq / kimnidir biror narsada ayblamoq" },
      { en: "accomplice", uz: "sherik / jinoyatga til biriktirib yordam beruvchi shaxs" },
      { en: "investigate the case / crime scene", uz: "ishni tergov qilmoq / jinoyat sodir bo'lgan joy" },
      { en: "fingerprints / DNA evidence", uz: "barmoq izlari / DNK dalili (soch yoki teridan ilmiy aniqlanadigan dalil)" },
      { en: "plead not guilty / defend", uz: "o'zini aybsiz deb hisoblashini bildirmoq / himoya qilmoq" },
      { en: "prosecuting lawyer", uz: "ayblovchi advokat / prokuror tomoni vakili" },
      { en: "deliberations / jury / pass verdict", uz: "maslahatlashuvlar / hakamlar hay'ati / hukm yoki qaror chiqarmoq" },
      { en: "be convicted of", uz: "jinoyatda aybdor deb topilmoq / sudlanmoq" },
      { en: "acquit (someone of)", uz: "oqlamoq / aybsiz deb topib javobgarlikdan ozod qilmoq" },
      { en: "sentence (someone to prison)", uz: "jazo tayinlamoq / qamoq jazosiga hukm qilmoq" },
      { en: "serve (two years) in prison / release from prison", uz: "(ikki yil) qamoq jazosini o'tamoq / qamoqdan ozod qilinmoq" },
      { en: "time off for good behaviour", uz: "yaxshi xulqi uchun jazo muddatining qisqartirilishi" },
      { en: "offender / suspect", uz: "huquqbuzar (noqonuniy harakat sodir etgan shaxs) / gumonlanuvchi" }
    ]
  },
  {
    id: "b2-money",
    level: "B2",
    icon: "🏦",
    title: "Personal finance, accounts, interest, overdrafts and public taxes",
    uzTitle: "Shaxsiy moliya, hisobvaraqlari, foizlar, overdraft va davlat soliqlari",
    words: [
      { en: "short of cash", uz: "naqd puli kam / pulga muhtoj bo'lib turgan" },
      { en: "current account", uz: "joriy hisobvaraq (kundalik moliyaviy operatsiyalar uchun ishlatiladigan hisob)" },
      { en: "interest rate / charge interest", uz: "foiz stavkasi / foiz hisoblamoq yoki undirmoq" },
      { en: "overdraft / overdraft limit", uz: "overdraft (hisobdagi mablag'dan ortiqcha ruxsat etilgan manfiy qoldiq) / overdraft limiti" },
      { en: "consolidate (debts / cards)", uz: "birlashirmoq / birlashtirib bitta qilmoq (qarzlarni yoki kartalarni)" },
      { en: "credit limit", uz: "kredit limiti (kartada sarflash mumkin bo'lgan eng yuqori summa)" },
      { en: "competitive (interest rates)", uz: "raqobatbardosh / boshqa banklarnikidek yoki undan ham qulay (foiz stavkalari)" },
      { en: "mortgage / flexible repayments", uz: "ipoteka krediti (odatda uy sotib olish uchun) / moslashuvchan to'lovlar (qarzni kamaytirish to'lovlari)" },
      { en: "steady income / outgoings", uz: "barqaror daromad / oylik chiqimlar (ijara, mashina xarajatlari va h.k.)" },
      { en: "transfer money", uz: "pul o'tkazmoq (bir hisobdan boshqasiga)" },
      { en: "direct debit / debit (verb)", uz: "avtomatik to'lov (hisobdan avtomatik yechib olinadigan to'lov) / hisobdan pul yechib olmoq" },
      { en: "credit rating", uz: "kredit reytingi (qarzni qaytarish ishonchliligiga bank beradigan baho)" },
      { en: "in credit / overdrawn / in the red", uz: "hisobda musbat qoldiqqa ega bo'lmoq / hisob manfiy qoldiqqa o'tgan / qarzga kirgan (norasmiy)" },
      { en: "finance (something)", uz: "moliyalashtirmoq / xarid yoki loyiha uchun mablag' topmoq" },
      { en: "inheritance tax", uz: "meros solig'i (vafot etgan shaxsdan qolgan mablag' yoki mulkka solinadigan soliq)" },
      { en: "customs (or excise) duty", uz: "bojxona (yoki aksiz) boji (boshqa davlatlardan olib kiriladigan tovarlarga solinadigan soliq)" },
      { en: "VAT (value added tax)", uz: "QQS (qo'shilgan qiymat solig'i — ko'pgina tovar va xizmatlarga solinadigan soliq)" },
      { en: "corporation tax", uz: "korporativ soliq (kompaniyalar foydasidan olinadigan soliq)" }
    ]
  },
  {
    id: "b2-describing-objects",
    level: "B2",
    icon: "📐",
    title: "Opposite adjectives, adjective-noun pairs and spoken comparisons",
    uzTitle: "Zid ma'noli sifatlar, sifat-ot juftliklari va og'zaki taqqoslash iboralari",
    words: [
      { en: "vivid / sombre", uz: "yorqin, ko'zga tashlanadigan / xira, to'q yoki g'amgin rang" },
      { en: "transparent / opaque", uz: "shaffof (orqasi ko'rinadigan) / noshaffof (orqasi ko'rinmaydigan)" },
      { en: "perfect / faulty", uz: "benuqson, muammosiz / nosoz, nuqsonli (qurilma yoki jihoz haqida)" },
      { en: "stiff / flexible", uz: "qattiq, egilishi qiyin / egiluvchan, moslashuvchan" },
      { en: "delicate / tough", uz: "nozik, tez shikastlanadigan / pishiq, chidamli" },
      { en: "fragile / sturdy", uz: "mo'rt, oson sinadigan / baquvvat, mustahkam" },
      { en: "conventional / bizarre", uz: "an'anaviy, odatiy / g'alati, noodatiy" },
      { en: "decent / decency", uz: "yaxshi, yetarli darajadagi / odoblilik, munosiblik" },
      { en: "entire / entirety", uz: "butun, yaxlit / to'liqlik, butunlik" },
      { en: "characteristic / character", uz: "xos, o'ziga xos belgi / xarakter, o'ziga xos xususiyat" },
      { en: "precise / precision", uz: "aniq, aniq o'lchangan / aniqlik, puxtalik" },
      { en: "severe / severity", uz: "jiddiy, keskin yoki sodda-qattiq uslubdagi / jiddiylik, keskinlik" },
      { en: "solid / solidity", uz: "yaxlit, ichi bo'sh bo'lmagan / mustahkamlik, yaxlitlik" },
      { en: "trivial / triviality", uz: "arzimas, ahamiyatsiz / ahamiyatsizlik, mayda-chuydalik" },
      { en: "not half as ... as", uz: "umuman unchalik ... emas ('much less' ma'nosida og'zaki ifoda)" },
      { en: "nowhere near as ... as", uz: "yaqiniga ham kelmaydi / ancha kam ('much less' kuchaytirilgan shaklda)" },
      { en: "unusually", uz: "odatdagidan boshqacha / favqulodda darajada" },
      { en: "reasonably", uz: "anchagina, yetarlicha ('fairly' ma'nosida)" }
    ]
  },
  {
    id: "b2-belief-and-opinion",
    level: "B2",
    icon: "⚖️",
    title: "Opinion verbs, prepositional phrases, belief systems and stance adjectives",
    uzTitle: "Fikr bildirish fe'llari, predlogli iboralar, e'tiqod tizimlari va qarash sifatlari",
    words: [
      { en: "be convinced", uz: "qat'iy ishonch hosil qilmoq (biror narsa to'g'ri ekaniga kuchli ichki ishonch)" },
      { en: "feel", uz: "his qilmoq / qat'iy shaxsiy fikr bildirmoq (masalan, 'I feel she shouldn't be forced...')" },
      { en: "reckon", uz: "chamalamoq, faraz qilmoq (nima sodir bo'lishi yoki to'g'ri ekani haqida norasmiy fikr)" },
      { en: "suspect", uz: "gumon qilmoq / salbiy narsani taxmin qilmoq (biror noxush holat haqida kuchli taxmin)" },
      { en: "to my mind", uz: "mening fikrimcha (ancha norasmiy ibora; 'to' predlogi bilan ishlatiladi)" },
      { en: "from my point of view", uz: "mening nuqtayi nazarimdan (biror masalaga qaysi tomondan qarash yoki ta'sirlanish)" },
      { en: "views on", uz: "biror mavzudagi qarashlar ('view' so'zi bilan ko'pincha 'on' predlogi keladi)" },
      { en: "in favour of / opposed to", uz: "tarafdorida bo'lmoq / qarshi bo'lmoq (rasmiyroq shaklda munosabat bildirish)" },
      { en: "have doubts about", uz: "biror narsa borasida shubhalarga ega bo'lmoq" },
      { en: "ideology / left-wing / right-wing", uz: "mafkuraviy qarash / so'l qanot / o'ng qanot (masalan, 'socialist' va 'conservative')" },
      { en: "philosophy / intellectual / personal", uz: "falsafa / intellektual yoki shaxsiy dunyoqarash (masalan, 'Darwinist', 'vegetarian')" },
      { en: "conviction / religious / moral", uz: "qat'iy e'tiqod / diniy yoki axloqiy e'tiqod (masalan, 'Muslim', 'pacifist')" },
      { en: "fanatical / obsessive", uz: "fanatik, o'ta berilgan / vasvasali, bir narsaga qattiq yopishib olgan" },
      { en: "eccentric / odd / weird", uz: "ekssentrik, g'alati / g'ayrioddiy / g'alati, ajabtovur" },
      { en: "middle-of-the-road / moderate", uz: "mo'tadil, o'rtacha / keskin emas, muvozanatli" },
      { en: "dedicated / committed", uz: "o'zini bag'ishlagan / sodiq, qat'iy qaror qilgan" },
      { en: "firm", uz: "qat'iy, mustahkam (ishonch yoki pozitsiya haqida)" },
      { en: "radical / extreme", uz: "radikal, tubdan o'zgartiruvchi / keskin, haddan tashqari" }
    ]
  },
  {
    id: "b2-pleasant-and-unpleasant-feelings",
    level: "B2",
    icon: "🎭",
    title: "Satisfaction, frustration, excitement, anger and intensity modifiers",
    uzTitle: "Qoniqish, hafsalasi pir bo'lish, quvonch, g'azab va kuchaytiruvchi so'zlar",
    words: [
      { en: "content / contented", uz: "mamnun, qanoatlangan (bor narsadan rozi; 'content' ot oldida ishlatilmaydi, 'contented person' deyiladi)" },
      { en: "delighted", uz: "bag'oyat xursand, mamnun (katta quvonch bag'ishlaydigan yangilik yoki voqeadan)" },
      { en: "fed up", uz: "jonga tekkan, bezor bo'lgan (yoqimsiz narsadan to'yib ketish)" },
      { en: "sick and tired", uz: "jonidan to'ygan, qattiq bezor bo'lgan (yomon xulq yoki holatdan haddan tashqari charchash)" },
      { en: "depressed", uz: "ruhi tushgan, depressiyada (uzoq vaqt davomida tushkun ahvolda bo'lish)" },
      { en: "inspired", uz: "ilhomlangan (ijobiy yoki ijodiy ishga undalgan)" },
      { en: "thrilled", uz: "nihoyatda hayajonlangan, quvonchi ichiga sig'magan (juda quvonchli voqea sababli)" },
      { en: "enthusiastic", uz: "ishtiyoqmand, g'ayratli (biror ishga nisbatan juda ijobiy his-tuyg'ularga ega bo'lish)" },
      { en: "frustrated", uz: "hafsalasi pir bo'lgan, chorasiz qolgan (xohlagan ishni qila olmaslik hissi)" },
      { en: "furious", uz: "g'azablangan, qattiq darg'azab (haddan tashqari jahli chiqqan)" },
      { en: "absolutely", uz: "mutlaqo, g'oyat (faqat kuchli holat sifatlari bilan: 'delighted', 'thrilled', 'furious' va h.k.)" },
      { en: "quite", uz: "ancha ('rather' ma'nosida) yoki mutlaqo ('absolutely' ma'nosida — kuchli sifatlar bilan)" }
    ]
  },
  {
    id: "b2-like-dislike-and-desire",
    level: "B2",
    icon: "💘",
    title: "Attraction, affection, strong aversion and anticipating or dreading events",
    uzTitle: "Jalb etish, mehr-muhabbat, kuchli nafrat va kutilmalar",
    words: [
      { en: "fancy", uz: "yoqtirmoq / jozibador deb bilmoq (kimnidir yoki biror narsani yoqtirib qolish, norasmiy)" },
      { en: "fascinate", uz: "maftun etmoq / o'ziga tortmoq (hikoya yoki g'oya bilan kuchli qiziqish uyg'otish)" },
      { en: "attract", uz: "jalb qilmoq / o'ziga tortmoq (xarakter, sir yoki tashqi ko'rinish orqali qiziqtirish)" },
      { en: "be keen on", uz: "qiziqmoq / ishtiyoqi baland bo'lmoq (biror mashg'ulot yoki faoliyatga ishtiyoqmandlik)" },
      { en: "appeal to", uz: "yoqmoq / o'ziga jalb qilmoq (hazil tuyg'usi yoki uslub bilan yoqimli taassurot qoldirish)" },
      { en: "fond of", uz: "yaxshi ko'radigan / mehr qo'ygan (hayvonlar, bolalar yoki biror narsaga iliq munosabat)" },
      { en: "affectionate", uz: "mehrli, muloyim (o'z mehrini ochiq va iliq ifodalaydigan)" },
      { en: "passionate", uz: "ehtirosli, jo'shqin (inson yoki g'oya/ishga kuchli ishtiyoq va muhabbat bilan bog'langan)" },
      { en: "care for", uz: "g'amxo'rlik qilmoq / yaxshi ko'rmoq (odamlar yoki narsalarga e'tibor va g'amxo'rlik ko'rsatish)" },
      { en: "devoted to", uz: "sodiq, o'zini bag'ishlagan (bir-biriga yoki maqsadga chuqur sadoqat bilan bog'langan)" },
      { en: "cannot bear", uz: "chidab turolmaslik / mutlaqo yoqtirmaslik (ot yoki '-ing' shakli bilan kuchli inkor)" },
      { en: "appal", uz: "dahshatga solmoq / qattiq ranjitmoq (yomon sharoit yoki holatdan qattiq larzaga tushish)" },
      { en: "dread", uz: "qo'rqib kutmoq / yuragi orqasiga tortib kutmoq ('look forward to'ning kuchli zidi)" }
    ]
  },
  {
    id: "b2-speaking",
    level: "B2",
    icon: "🎙️",
    title: "Reporting verbs, feeling/intention patterns and expressive speech adverbs",
    uzTitle: "Nutqni ko'chirish fe'llari, niyat/tuyg'u konstruksiyalari va ifodali ravishlar",
    words: [
      { en: "murmur", uz: "pichirlamoq / mayin ovozda gapirmoq (romantik ohangda yoki norozi g'uldirab)" },
      { en: "mumble", uz: "noaniq g'uldiramoq / tishining orasida gapirmoq (asabiy yoki o'ziga ishonchsiz holatda)" },
      { en: "mutter", uz: "to'ng'illab gapirmoq / g'uldiramoq (past ovozda, ko'pincha g'ashi kelgan holda)" },
      { en: "shriek", uz: "ingichka va baland ovozda chiyillamoq (qo'rquv yoki qattiq kulgi/hayajon paytida)" },
      { en: "stutter / stammer", uz: "duduqlanmoq / so'zni takrorlab to'xtalib gapirmoq (hayajon, asabiylik yoki nutq nuqsoni sababli)" },
      { en: "boast (to sb about sth)", uz: "maqtanmoq / faxrlanib gapirmoq (o'z yutug'idan mag'rurlangan holda)" },
      { en: "insist (on sth)", uz: "qat'iy turib olmoq / talab qilmoq (qat'iyatli va qaysarlik bilan)" },
      { en: "object (to + -ing)", uz: "e'tiroz bildirmoq / qarshi chiqmoq (vaziyat yoki taklifdan norozilik bilan)" },
      { en: "threaten (to do sth)", uz: "tahdid qilmoq / do'q urmoq (tajovuzkor niyat bilan yomon ish qilish bilan qo'rqitmoq)" },
      { en: "confess (to + -ing)", uz: "iqror bo'lmoq / tan olmoq (pushaymonlik yoki ayb hissi bilan)" },
      { en: "urge (sb to do sth)", uz: "undamoq / qattiq tavsiya qilmoq (ruhlantiruvchi va qo'llab-quvvatlovchi ohangda)" },
      { en: "beg (sb to do sth)", uz: "yalinvormoq / iltijo qilmoq (juda muhtoj yoki chorasiz holatda)" },
      { en: "grumble (about sth)", uz: "norozilik bildirib g'uldiramoq / noliymoq (biror narsadan ko'ngli to'lmaganda)" },
      { en: "furiously / bitterly", uz: "g'azab bilan / achchiqlanib, qattiq ranjigan holda (kuchli g'azabni ifodalovchi ravishlar)" },
      { en: "gloomily / miserably", uz: "tushkunlik bilan / baxtsiz, dilgir holda (ruhiy tushkunlikni ko'rsatuvchi ravishlar)" },
      { en: "cheerfully / gladly / hopefully", uz: "tetiklik bilan / mamnuniyat bilan / umidvorlik bilan (ijobiy kayfiyat ravishlari)" },
      { en: "anxiously / desperately", uz: "xavotir bilan / umidsiz yoki qattiq iltijo ohangida (tashvish va zo'riqish ravishlari)" },
      { en: "impatiently / reluctantly / shyly", uz: "sabrsizlik bilan / istamay / uyatchanlik bilan (nutq munosabatini bildiruvchi ravishlar)" }
    ]
  },
  {
    id: "b2-the-six-senses",
    level: "B2",
    icon: "✨",
    title: "Looking actions, loudness scale, taste/smell adjectives and touch verbs",
    uzTitle: "Qarash harakatlari, ovoz shkalasi, ta'm/hid sifatlari va teginish fe'llari",
    words: [
      { en: "glance", uz: "qisqa nazar tashlamoq / tez qaramoq" },
      { en: "observe", uz: "kuzatmoq / diqqat bilan qarab turmoq (masalan, durbin orqali)" },
      { en: "glimpse", uz: "bir zumda ko'rib qolmoq / ko'zi tushmoq" },
      { en: "peer", uz: "diqqat bilan mo'ralab qaramoq (masalan, derazadan ichkariga)" },
      { en: "gaze", uz: "o'ylanib yoki hayratlanib tikilib qaramoq" },
      { en: "witness", uz: "guvohi bo'lmoq (hodisa yoki jinoyatni o'z ko'zi bilan ko'rmoq)" },
      { en: "noiseless / deafening", uz: "mutlaqo tovushsiz / quloqni qomatga keltiruvchi, juda baland" },
      { en: "spicy / mild", uz: "achchiq ziravorli / yumshoq, o'tkir emas (taom haqida)" },
      { en: "tasty / tasteful / tasteless", uz: "mazali (taom) / didli, nafis (interyer, kiyim, xulq) / bema'ni, didsiz yoki ta'msiz" },
      { en: "poke", uz: "turtmoq / biqiniga turtib uyg'otmoq (masalan, tirsak bilan)" },
      { en: "stroke / pat", uz: "silamoq / yengil shapatilab silamoq (hayvon yoki odamni)" },
      { en: "tap", uz: "sekin chertmoq yoki yengil urmoq (masalan, yelkasiga)" },
      { en: "grasp / grab / snatch", uz: "mahkam ushlamoq / shosha-pisha ilib olmoq / yulib olmoq" },
      { en: "fragrant / sweet-smelling / perfumed / scented", uz: "xushbo'y, muattar / shirin hidli / atir hidli yoki xushbo'ylashtirilgan" },
      { en: "intuition / déjà vu", uz: "ichki tuyg'u, intuitsiya / avval ham shu yerda bo'lgandek tushunarsiz his" }
    ]
  },
  {
    id: "b2-what-your-body-does",
    level: "B2",
    icon: "😮",
    title: "Mouth and breathing actions, eating/drinking verbs, eye/face movements and tremors",
    uzTitle: "Og'iz va nafas harakatlari, ovqatlanish fe'llari, yuz/ko'z harakatlari va qaltirash",
    words: [
      { en: "yawn", uz: "esnamoq / esnash (uyqusiraganda yoki charchaganda og'izni katta ochib chuqur nafas olish)" },
      { en: "sneeze", uz: "aksirmoq / aksirish (chang yoki allergen tufayli burundan keskin havo chiqarish)" },
      { en: "snore", uz: "xurrak otmoq / xurrak (uxlayotganda og'iz yoki burun orqali baland ovoz chiqarish)" },
      { en: "sigh", uz: "chuqur uh tortmoq / uh tortish (yengillik, charchoq yoki afsus bilan nafas chiqarish)" },
      { en: "swallow", uz: "yutmoq (tabletka, suyuqlik yoki luqmani tomoqdan o'tkazish)" },
      { en: "suck / lick", uz: "so'rmoq (masalan, konfetni) / yalamoq (masalan, idishni toza qilib)" },
      { en: "wink", uz: "ko'z qismoq (hazil, ishora yoki kuldirish maqsadida bir ko'zni tez yumib ochish)" },
      { en: "frown", uz: "qosh chimirmoq / qovoq solmoq (muammo, tushunmovchilik yoki norozilik ifodasi)" },
      { en: "grin", uz: "tirjayib/keng kulimsiramoq / quloqdan quloqqacha kulmoq (quvonch yoki mamnuniyatdan)" },
      { en: "blink", uz: "ko'z pirpiratmoq / ko'zni tez yumib-ochmoq (changni chiqarish yoki reflekslar tufayli)" },
      { en: "blush", uz: "qizarib ketmoq / uyatdan yuzlari lovullamoq (hijolat yoki xijolatpazlikdan)" },
      { en: "tremble", uz: "qaltiramoq / titramoq (qo'l yoki tana kofein, qo'rquv yoki hayajondan)" }
    ]
  },
  {
    id: "b2-praising-and-criticising",
    level: "B2",
    icon: "🌟",
    title: "High praise idioms, critical evaluation and blame/flaw expressions",
    uzTitle: "Kuchli maqtov iboralari, tanqidiy baholash va kamchilik/ayb ifodalari",
    words: [
      { en: "highly praised", uz: "yuqori baholangan / qattiq maqtalgan (keng tarqalgan kollokatsiya)" },
      { en: "first-rate / top-notch", uz: "birinchi darajali / eng zo'r, yuqori saviyali" },
      { en: "on the ball", uz: "ziyrak, tez tushunadigan / hushyor (norasmiy)" },
      { en: "have a way with", uz: "odamlar yoki guruh bilan til topishib, ularni ruhlantira oladigan" },
      { en: "have green fingers", uz: "bog'dorchilik va o'simlik parvarishiga qo'li keladigan (norasmiy)" },
      { en: "have the gift of the gab", uz: "notiqlik / chiroyli va ravon gapirish qobiliyatiga ega bo'lmoq (norasmiy)" },
      { en: "head and shoulders above / miles better", uz: "boshqalardan ancha ustun / ancha yaxshiroq" },
      { en: "streets ahead", uz: "ancha oldinda / keskin ustun (ko'pincha soha yoki texnologiyada)" },
      { en: "among the best", uz: "eng yaxshilar qatorida (shuningdek 'among the worst / most interesting')" },
      { en: "out of this world", uz: "g'oyat ajoyib / tengsiz (odatda narsa yoki taomga nisbatan)" },
      { en: "critical (saying wrong / important)", uz: "tanqidiy / hal qiluvchi, o'ta muhim (xato/kamchilikni ko'rsatuvchi yoki qaror/muvaffaqiyatga ta'sirli)" },
      { en: "critically important / critically ill", uz: "hal qiluvchi darajada muhim / o'ta og'ir ahvoldagi (bemor)" },
      { en: "run down", uz: "yomonlab gapirmoq / pastga urmoq (tanqidiy ma'noda, norasmiy)" },
      { en: "pick holes in", uz: "kamchilik topib tanqid qilmoq / nuqson qidirmoq (norasmiy)" },
      { en: "absurd", uz: "bema'ni, mutlaqo mantiqsiz ('ridiculous' ma'nosida)" },
      { en: "the cat's whiskers / the bee's knees", uz: "eng zo'r, ajoyib (o'zini yoki kimnidir juda zo'r deb hisoblashda, norasmiy)" },
      { en: "take the biscuit", uz: "haddan oshmoq / salbiy jihatdan eng yorqin misol bo'lmoq (norasmiy)" },
      { en: "have one's cake and eat it", uz: "ham quyon, ham cho'l bo'lsin demoq / o'z hissasini qo'shmay hammasiga ega bo'lmoq" }
    ]
  },
  {
    id: "b2-emotions-and-moods",
    level: "B2",
    icon: "🌈",
    title: "Positive/negative mood idioms, physical states and fright expressions",
    uzTitle: "Ijobiy/salbiy kayfiyat iboralari, jismoniy holatlar va cho'chish ifodalari",
    words: [
      { en: "on cloud nine", uz: "osmonlarda uchmoq / nihoyatda baxtli yoki xursand bo'lmoq (norasmiy)" },
      { en: "in high spirits", uz: "ko'tarinki ruhda / quvnoq va hayotdan zavqlanib yurgan" },
      { en: "keep one's chin up", uz: "ruhan tushmaslik / qiyinchilikka qaramay tetik va umidvor bo'lmoq" },
      { en: "as happy as Larry / as happy as can be", uz: "juda mamnun / haddan tashqari xursand bo'lmoq" },
      { en: "have a long face", uz: "xomush yoki g'amgin ko'rinmoq / qovoq solib yurmoq" },
      { en: "look down in the dumps", uz: "ruhi tushgan yoki tushkun ko'rinmoq (norasmiy)" },
      { en: "feel done in", uz: "tinka-mador qurimoq / juda charchagan bo'lmoq (norasmiy)" },
      { en: "on top form", uz: "a'lo jismoniy holatda / eng yaxshi formasida" },
      { en: "feel one's head was spinning", uz: "boshi aylanib ketgandek his qilmoq / muvozanatni yo'qotayotgandek bo'lmoq" },
      { en: "as fit as a fiddle", uz: "sap-sog'lom / jismonan juda tetik va baquvvat (norasmiy)" },
      { en: "frighten the life out of someone", uz: "kimnidir juda qattiq qo'rqitib yubormoq" },
      { en: "shake in one's boots / shoes", uz: "qo'rquvdan qaltiramoq / ichi shuvillamoq (norasmiy)" },
      { en: "jump out of one's skin", uz: "qo'rquvdan sakrab tushmoq / qattiq cho'chib ketmoq" },
      { en: "get carried away", uz: "hissiyotga berilib ketmoq / haddan tashqari hayajonlanib ketmoq" },
      { en: "take things as they come", uz: "voqealarni qanday kelsa shunday, xotirjam qabul qilmoq" },
      { en: "swell with pride", uz: "faxrga to'lmoq / o'zining yaxshi ishidan qattiq g'ururlanmoq" },
      { en: "feel on top of the world", uz: "o'zini dunyodagi eng baxtli odamdek his qilmoq" }
    ]
  },
  {
    id: "b2-commenting-on-problematic-situations",
    level: "B2",
    icon: "🧩",
    title: "Chaos, dilemmas, tight spots, disruptions and idioms for handling trouble",
    uzTitle: "Tartibsizlik, dilemma, qiyin vaziyatlar, buzilishlar va muammolarni hal qilish iboralari",
    words: [
      { en: "chaos", uz: "tartibsizlik, betartiblik (hech qanday intizom yoki tartib bo'lmagan holat)" },
      { en: "dilemma", uz: "dilemma (ikki variant o'rtasida qiyin qaror qabul qilishga to'g'ri keladigan vaziyat)" },
      { en: "be in a fix / be in a tight corner / be in a muddle", uz: "qiyin ahvolga tushmoq / chiqishi qiyin vaziyatda bo'lmoq / chalkashib ketmoq" },
      { en: "irritant / irritation", uz: "biroz g'ashga teguvchi omil / biroz g'azablantirish yoki bezovtalik" },
      { en: "disrupt / disruption", uz: "izdan chiqarmoq, to'xtatib qo'ymoq (rejalarni) / reja yoki jarayonning buzilishi" },
      { en: "collapse", uz: "barbod bo'lmoq, qulab tushmoq (muzokaralar yoki bino tayanch yetishmasligidan ishlamay qolishi)" },
      { en: "take a back seat", uz: "ikkinchi planga o'tmoq (faol harakat qilmay, boshqalarning harakat qilishiga yo'l qo'ymoq)" },
      { en: "stir things up", uz: "vaziyatni yanada chigallashtirmoq / mojaro qo'zg'atmoq ('pour oil on troubled waters'ning zidi)" },
      { en: "can't face (the thought of)", uz: "biror ish bilan shug'ullanishni xohlamaslik / ko'zi qiymaslik" },
      { en: "lay one's cards on the table", uz: "ochiqchasiga haqiqiy pozitsiyani aytmoq / yashirmay bayon qilmoq" },
      { en: "get one's act together", uz: "o'zini qo'lga olmoq, tartibga keltirmoq (o'z vaqtida javob berish uchun tashkillashtirish, norasmiy)" },
      { en: "get to the bottom of", uz: "tagiga yetmoq, asl sababini aniqlamoq (to'g'ri tushuntirish yoki haqiqatni topish)" },
      { en: "sit up and take notice", uz: "e'tibor qaratmoq, hushyor tortmoq (odamlarni jiddiy e'tibor berishga majbur qilish)" },
      { en: "get a grasp of", uz: "tushunib olmoq, mohiyatini anglamoq (nima bo'layotganini fahmlash)" },
      { en: "the tide has turned", uz: "vaziyat o'zgardi, shamol boshqa tomondan esmoqda (yaxshi kunlar yaqinlashishi)" },
      { en: "bury the hatchet", uz: "adovatni unutib yarashmoq / nizoni vaqtincha to'xtatmoq" },
      { en: "sweep under the carpet", uz: "muammoni yashirmoq, ko'z yumib ketmoq (hal qilmay, ataylab unutishga urinish)" }
    ]
  },
  {
    id: "b2-number-quantity-degree-and-intensity",
    level: "B2",
    icon: "📊",
    title: "Scale modifiers, informal quantity expressions and complete-degree collocations",
    uzTitle: "Miqdor shkalasi sifatlari, norasmiy miqdor iboralari va to'liq daraja kollokatsiyalari",
    words: [
      { en: "considerable", uz: "sezilarli darajada katta (miqdor yoki odamlar soni haqida)" },
      { en: "excessive", uz: "haddan tashqari ko'p, me'yordan ortiq (rasmiyroq uslubda)" },
      { en: "vast", uz: "keng, behad katta (katta hajm yoki maydonni ifodalovchi sifat)" },
      { en: "heaps / bags / loads of", uz: "uyum-uyum, talaygina, juda ko'p (sanaladigan yoki sanalmaydigan otlar bilan norasmiy ifoda)" },
      { en: "tons of", uz: "bir dunyo, juda ko'p (ko'pincha narsalar bilan, norasmiy; fe'l keyingi otga moslashadi)" },
      { en: "utterly", uz: "mutlaqo, tamoman ('ridiculous', 'confused', 'impossible' kabi sifatlar bilan)" },
      { en: "totally different / unexpected / unsuitable / wrong", uz: "mutlaqo boshqacha / kutilmagan / nomuvofiq / noto'g'ri ('totally' bilan eng ko'p keladigan sifatlar)" }
    ]
  },
  {
    id: "b2-numbers-and-shapes",
    level: "B2",
    icon: "📏",
    title: "Fractions, powers, dimensions, 2D/3D shapes and geometry terms",
    uzTitle: "Kasrlar, darajalar, o'lchamlar, 2D/3D shakllar va geometriya atamalari",
    words: [
      { en: "one and two thirds / four fifths / nine thirteenths", uz: "butun ikki uchdan bir / beshdan to'rt / o'n uchdan to'qqiz ('nine over thirteen' ham deyiladi)" },
      { en: "squared / cubed / to the power of", uz: "kvadrat daraja (4²) / kub daraja (7³) / ...-darajaga ko'tarilgan (8⁴)" },
      { en: "ten metres by twelve metres", uz: "o'n metrga o'n ikki metr (o'lcham yoki maydonni aytish, 10m × 12m)" },
      { en: "pentagon / pentagonal", uz: "beshburchak / beshburchak shaklidagi" },
      { en: "octagon / octagonal", uz: "sakkizburchak / sakkizburchak shaklidagi" },
      { en: "oval", uz: "oval, tuxumsimon (ot va sifat)" },
      { en: "right angle", uz: "to'g'ri burchak (90 gradusli burchak)" },
      { en: "diameter / radius / circumference", uz: "diametr / radius (markazdan aylanagacha masofa) / aylana uzunligi yoki chegarasi" },
      { en: "sphere / spherical", uz: "shar, sfera / sharsimon, sferik" },
      { en: "cube / cubic", uz: "kub / kub shaklidagi yoki kubik" },
      { en: "pyramid / pyramidal", uz: "piramida / piramidasimon" },
      { en: "spiral", uz: "spiral (ot va sifat; burama chiziq yoki shakl)" },
      { en: "multiplied by / over", uz: "ga ko'paytirilgan ('six times/multiplied by seven') / bo'lingan kasr ('three over four x')" }
    ]
  },
  {
    id: "b2-time",
    level: "B2",
    icon: "🕰️",
    title: "Stages and phases, time idioms, slow/fast passing and timelessness",
    uzTitle: "Bosqich va fazalar, vaqt iboralari, vaqtning o'tishi va abadiylik sifatlari",
    words: [
      { en: "the computer age", uz: "kompyuter asri (zamonaviy texnologik davr)" },
      { en: "stage / phase", uz: "bosqich (rivojlanish yoki jarayondagi davr) / faza, davr (uzoqroq davrning bir qismi yoki bosqich)" },
      { en: "for a time / for the time being", uz: "bir muddatga (noaniq vaqt) / hozircha, vaqtincha" },
      { en: "time and time again", uz: "qayta-qayta, ko'p marta (kuchaytiruvchi ifoda, ko'pincha salbiy kontekstda)" },
      { en: "over the course of time", uz: "vaqt o'tishi davomida / uzoq davr mobaynida" },
      { en: "fly (time)", uz: "tez o'tib ketmoq (vaqtning juda tez o'tishi, ayniqsa ulg'aygan sari)" },
      { en: "go on / drag on", uz: "cho'zilib ketmoq / kutilganidan uzoq davom etmoq ('drag on' yanada kuchliroq)" },
      { en: "timeless", uz: "vaqtga bo'ysunmaydigan, abadiy jozibador (masalan, shahar yoki asar go'zalligi)" }
    ]
  },
  {
    id: "b2-distances-and-dimensions",
    level: "B2",
    icon: "📐",
    title: "Broad collocations, lengthen/shorten/widen, personality/feeling shifts and spread/shrink",
    uzTitle: "'Broad' birikmalari, uzaytirish/qisqartirish/kengaytirish, his-tuyg'u o'zgarishi va kengayish/qisqarish",
    words: [
      { en: "broad (subject / expanse)", uz: "keng, qamrovli (masalan, keng fan mavzusi yoki keng o'tloq maydoni)" },
      { en: "lengthen / shorten", uz: "uzaytirmoq (ko'pincha 'shorten'ning zidi, masalan, yubka yoki safar vaqti) / qisqartirmoq" },
      { en: "widen", uz: "kengaytirmoq / kengaymoq (masalan, yo'lni kengaytirish)" },
      { en: "broad-minded / narrow-minded", uz: "keng fikrli, bag'rikeng (boshqalarning xulqi va e'tiqodini qabul qiluvchi) / tor fikrli" },
      { en: "distant / faraway", uz: "uzoq, olis (masofa yoki joylarga nisbatan, masalan, 'faraway places')" },
      { en: "deepen", uz: "chuqurlashtirmoq / kuchaytirmoq (ko'pincha his-tuyg'u yoki qayg'u haqida)" },
      { en: "stretch / extend", uz: "cho'zilmoq, yoyilmoq (masalan, bog'ning daryogacha borishi) / uzaytirmoq, kengaytirmoq (masalan, uyni)" },
      { en: "spread / shrink", uz: "kengaymoq, yoyilmoq (masalan, shaharlarning kattalashishi) / qisqarmoq, kichraymoq (masalan, qishloq joylari)" }
    ]
  },
  {
    id: "b2-obligation-need-possibility-and-probability",
    level: "B2",
    icon: "⚖️",
    title: "Being obliged, mandatory rules, lack/necessity, do without and doubt/certainty",
    uzTitle: "Majburiy holat, qat'iy talab, zarurat, -siz yashay olmaslik va shubha/qat'iyat",
    words: [
      { en: "be obliged", uz: "majbur bo'lmoq (qoida, shartnoma yoki vaziyat tufayli biror ishni bajarishga majburlik)" },
      { en: "mandatory", uz: "majburiy, qat'iy belgilangan (muqobil variant bo'lmagan avtomatik/rasmiy talab)" },
      { en: "obligatory", uz: "majburiy ('compulsory' sinonimi; qoida yoki odob-axloq talabi)" },
      { en: "in need of", uz: "muhtoj, ehtiyoji bor ('needs/wants'ga nisbatan rasmiyroq ifoda)" },
      { en: "necessity", uz: "zarurat, o'ta zarur narsa (bo'lishi shart bo'lgan narsa)" },
      { en: "do without", uz: "-siz yashay olmaslik / -siz ishni bitira olmaslik (biror narsasiz omon qolish yoki uddalash)" },
      { en: "possibility", uz: "ehtimol, imkoniyat (biror narsa sodir bo'lish yoki bo'lmaslik ehtimoli)" },
      { en: "doubtful", uz: "shubhali, bo'lishi dargumon (kutilgan natija ro'y bermasligi mumkinligi)" },
      { en: "certainty", uz: "qat'iy ishonch yoki muqarrar fakt (shubhasiz haqiqat)" }
    ]
  },
  {
    id: "b2-sound-and-light",
    level: "B2",
    icon: "💡",
    title: "Sound-making verbs, gloomy/glowing moods and light collocations",
    uzTitle: "Tovush chiqarish fe'llari, xira/porloq kayfiyat va yorug'lik kollokatsiyalari",
    words: [
      { en: "racket", uz: "quloqni qomatga keltiruvchi shovqin / to'polon (odatda odamlar harakatidan, norasmiy)" },
      { en: "patter", uz: "shitirlamoq / mayda va tez taqillamoq (masalan, tomda yomg'ir yoki bolaning oyoq tovushi)" },
      { en: "chime / clang / clatter", uz: "jaranglamoq (katta soat) / jaranglab urilmoq (katta qo'ng'iroq, metall) / taqir-tuqir qilmoq (metall idish beton polga)" },
      { en: "hiss / hum / rattle", uz: "vishillamoq (gaz/bug') / g'uvillamoq (kompyuter, muzlatkich) / shaqirlamoq (tunukadagi mayda toshlar)" },
      { en: "roar / rumble / rustle / screech / thud", uz: "guvillamoq (tirband yo'l, sharshara) / gumburlamoq (uzoq momaqaldiroq) / shitirlamoq (qog'oz, barg) / chiyillab tormozlanmoq / g'ursillab tushmoq (gilamga)" },
      { en: "gloomy", uz: "xira, g'amgin yoki tushkun (qorong'i devorlar yoki xafa ko'rinish)" },
      { en: "beam (of light) / sparkle / flicker / glow / glitter", uz: "nur dastasi (fonar) / yiltiramoq (olmos) / lipillamoq (sham) / cho'g'dek porlamoq yoki yuzdan nur yog'ilishi / yaltiramoq (oltin)" }
    ]
  },
  {
    id: "b2-possession-and-giving",
    level: "B2",
    icon: "🏠",
    title: "Possessions, housing estates, tenants, donations, sponsorship and giving phrasal verbs",
    uzTitle: "Mulklar, turar joy massivlari, ijarachilar, xayriya, homiylik va berish frazaviy fe'llari",
    words: [
      { en: "possessions", uz: "mol-mulk, kishiga tegishli barcha narsalar" },
      { en: "housing estate / estate", uz: "bir vaqtda qurilgan uylar/kvartiralar massivi yoki katta yer-mulk maydoni" },
      { en: "tenant", uz: "ijarachi (uy yoki xonadonni ijaraga olib yashovchi shaxs)" },
      { en: "supply (with)", uz: "ta'minlamoq, yetkazib bermoq (ko'pincha savdo yoki jihozlash kontekstida)" },
      { en: "present (sb with sth)", uz: "tantanali topshirmoq, sovg'a bermoq" },
      { en: "donate", uz: "xayriya qilmoq, ehson qilmoq (muassasa yoki fondga katta sovg'a/mablag' berish)" },
      { en: "sponsor", uz: "homiylik qilmoq, mablag' ajratmoq (masalan, xayriya tadbirida ishtirokni qo'llab-quvvatlash)" },
      { en: "hand over", uz: "topshirmoq, o'tkazib bermoq (masalan, lavozim yoki xona kalitini yangi odamga)" },
      { en: "let go of", uz: "qo'yib yubormoq, voz kechmoq (moliyaviy zarurat yoki boshqa sabab bilan)" },
      { en: "hand out / give out", uz: "tarqatmoq, ulashmoq (ko'pchilikka stiker, varaq yoki narsa tarqatish)" },
      { en: "hand down", uz: "avloddan avlodga o'tkazmoq, meros qoldirmoq (oila ichida buyum yoki an'ana)" }
    ]
  },
  {
    id: "b2-movement-and-speed",
    level: "B2",
    icon: "💨",
    title: "Swerving, drifting, crawling traffic, cruising and pace collocations",
    uzTitle: "Yonlama burilish, suzib o'tish, sekinlashgan tirbandlik, barqaror yurish va sur'at",
    words: [
      { en: "swerve (/swɜːvd/)", uz: "keskin yon tomonga burilmoq (masalan, yo'ldagi itga urilmaslik uchun mashina)" },
      { en: "drift", uz: "sekin va mayin siljimoq (masalan, osmonda suzayotgan oq bulutlar)" },
      { en: "sway", uz: "sekin yonma-yon chayqalmoq (shamol kuchayganda daraxtlar)" },
      { en: "crawl", uz: "juda sekin siljimoq (masalan, yo'l ta'miri sababli sekin yurayotgan tirbandlik)" },
      { en: "tear (along at high speed)", uz: "katta tezlikda uchib o'tmoq, g'izillab yurmoq (burilishdan keskin chiqib)" },
      { en: "shoot past", uz: "yashin tezligida o'tib ketmoq (masalan, politsiya mashinasi)" },
      { en: "creep along", uz: "juda sekin yurmoq (masalan, soatiga taxminan 20 milya tezlikda ketayotgan poyezd)" },
      { en: "cruise", uz: "barqaror va bir maromda harakatlanmoq (masalan, 30 000 fut balandlikda uchayotgan samolyot)" },
      { en: "pace (at a slow/fast pace)", uz: "sur'at, temp (biror jarayonning tez yoki sekin kechishi; 'at a ... pace')" }
    ]
  },
  {
    id: "b2-texture-brightness-weight-and-density",
    level: "B2",
    icon: "✨",
    title: "Polished, furry, slippery, prickly, shady, dazzling, glare and bulky objects",
    uzTitle: "Jilolangan, mo'ynali, sirpanchiq, tikanli, soyali, ko'zni qamashtiruvchi va katta-og'ir buyumlar",
    words: [
      { en: "polished", uz: "jilolangan, sayqallangan (loklangan yog'och, yaltiroq metall yoki stol yuzasi)" },
      { en: "silky", uz: "ipakdek silliq va yumshoq (ipak, nozik paypoq yoki soch)" },
      { en: "slippery", uz: "sirpanchiq, silliq (masalan, suvdan yangi chiqqan baliq)" },
      { en: "furry (/ˈfɜːri/)", uz: "mo'ynali, yungli (masalan, qalin qo'y terisidan gilam)" },
      { en: "prickly", uz: "tikanli, sanchiladigan (qushqo'nmas, kaktus yoki atirgul tikani)" },
      { en: "shady", uz: "soyali, salqin soyadagi (masalan, bog'ning soyali burchagi)" },
      { en: "vivid", uz: "juda yorqin va ko'zga tashlanadigan (masalan, karnaval liboslari ranglari)" },
      { en: "dazzling", uz: "ko'zni qamashtiruvchi (juda kuchli va yorqin nur)" },
      { en: "glare", uz: "ko'zni qamashtiruvchi kuchli yorug'lik yoki aks (masalan, quyosh nuri)" },
      { en: "fine (hair)", uz: "ingichka, nozik tolali (soch haqida)" },
      { en: "bulky", uz: "katta hajmli, qo'pol va joy egallaydigan (masalan, katta chamadon)" }
    ]
  },
  {
    id: "b2-success-failure-and-difficulty",
    level: "B2",
    icon: "🎯",
    title: "Reaching targets, dreams and compromises, backfiring, folding and faltering",
    uzTitle: "Marra, orzu va murosa, teskari ta'sir, yopilish va tebranish/susayish",
    words: [
      { en: "reach (an agreement / a target / a compromise)", uz: "erishmoq (kelishuv, maqsad yoki murosa/kompromissga)" },
      { en: "realise (an ambition / a dream)", uz: "amalga oshirmoq, ro'yobga chiqarmoq (orzu yoki intilishni)" },
      { en: "come off", uz: "muvaffaqiyatli amalga oshmoq, o'xshamoq (reja haqida, norasmiy)" },
      { en: "backfire", uz: "teskari natija bermoq, o'ziga zarar keltirmoq (reja yoki loyiha)" },
      { en: "fold / go under", uz: "yopilmoq, faoliyatini to'xtatmoq (muvaffaqiyatsizlik sababli tashkilot/biznes; 'go under' norasmiyroq)" },
      { en: "falter (/ˈfɒltə/)", uz: "susaymoq, tebranib qolmoq (yakunda muvaffaqiyatga erishsa ham reja/loyihaning vaqtincha oqsashi)" },
      { en: "come to nothing", uz: "puchga chiqmoq, hech qanday natija bermaslik (reja yoki urinishlar)" },
      { en: "bother", uz: "ovoragarchilik, tashvish (juda norasmiy; masalan, qo'shnilar bilan muammo)" },
      { en: "harden / hardness", uz: "qattiqlashmoq yoki qattiq qilmoq / qattiqlik" }
    ]
  },
  /*---------------------------------------------b-2-end------------------------------------------------*/
  /*---------------------------------------------c-1-start------------------------------------------------*/
  {
    id: "c1-describing-people-personality",
    level: "C1",
    icon: "⚖️",
    title: "Sophisticated character traits and formal descriptors",
    uzTitle: "Murakkab xarakter xususiyatlari va rasmiy tavsiflovchi sifatlar",
    words: [
      { en: "shrewd", uz: "uddaburon / vaziyatni tez va to'g'ri baholay oladigan ziyrak" },
      { en: "gregarious", uz: "odamoxun / jamoa va davralarni juda sevadigan (rasmiy)" },
      { en: "sadistic", uz: "boshqalarga azob berishdan rohatlanadigan / vahshiy" },
      { en: "discourteous", uz: "hurmatsiz / odob-axloq qoidalariga rioya qilmaydigan (rasmiy)" },
      { en: "obstinate / pig-headed", uz: "o'ta qaysar / hech qanday dalilga ko'nmaydigan" },
      { en: "miserly", uz: "o'ta xasis / ziqna (rasmiy/adabiy)" },
      { en: "brusque / curt", uz: "keskin va qisqa gapiradigan / sovuq muomalali" },
      { en: "unprincipled", uz: "prinsipsiz / axloqiy me'yorlarga amal qilmaydigan" },
      { en: "permissive", uz: "hamma narsaga ruxsat beraveradigan / haddan tashqari erkin qo'yuvchi" },
      { en: "enquiring", uz: "bilimga chanqoq / chuqur izlanuvchan (ijobiy, rasmiy)" },
      { en: "astute", uz: "nihoyatda ziyrak va farosatli (biznes va hayotda)" },
      { en: "aloof", uz: "o'zini chetga oladigan / sovuqqon va kirishimsiz" },
      { en: "gregariousness", uz: "muloqotga chanqoqlik / jamoviy ruh" },
      { en: "conscientious", uz: "vijdonli / o'z ishiga o'ta mas'uliyat bilan yondashuvchi" },
      { en: "one person's meat is another person's poison", uz: "bir kishiga yoqqan narsa boshqasiga yoqmasligi mumkin (maqol/idioma)" }
    ]
  },
  {
    id: "c1-countries-nationalities-and-languages",
    level: "C1",
    icon: "🏛️",
    title: "Cultural identity, geopolitics and sociolinguistics",
    uzTitle: "Madaniy o'zlik, geosiyosat va sotsiolingvistika",
    words: [
      { en: "cultural identity", uz: "madaniy o'zlik / milliy-madaniy mansublik" },
      { en: "heritage", uz: "meros (madaniy, tarixiy yoki milliy meros)" },
      { en: "indigenous", uz: "mahalliy / tubjoy (biror hududning eng qadimgi aholisi)" },
      { en: "diaspora", uz: "diaspora (o'z vatanidan tashqarida yashovchi millat vakillari)" },
      { en: "expatriate (expat)", uz: "xorijda yashab ishlayotgan mutaxassis yoki fuqaro" },
      { en: "immigrant / emigrant", uz: "mamlakatga ko'chib kelgan shaxs / mamlakatdan ko'chib ketgan shaxs" },
      { en: "sovereignty", uz: "suverenitet / davlat mustaqilligi" },
      { en: "autonomy", uz: "avtonomiya / o'z-o'zini boshqarish huquqi" },
      { en: "diversity", uz: "xilma-xillik (madaniy yoki etnik)" },
      { en: "assimilation", uz: "assimilatsiya (boshqa madaniyat yoki tilga singib ketish)" },
      { en: "minority", uz: "ozchilik (milliy yoki etnik ozchilik)" },
      { en: "majority", uz: "ko'pchilik" },
      { en: "accent", uz: "talaffuz / urg'u (hududiy yoki xorijiy talaffuz)" },
      { en: "lingua franca", uz: "xalqaro muloqot tili (turli millatlar o'rtasidagi umumiy til)" },
      { en: "native speaker", uz: "til egasi (o'sha tilda tug'ilib o'sgan shaxs)" },
      { en: "language barrier", uz: "til to'sig'i" },
      { en: "extinct language", uz: "o'lik til / iste'moldan chiqqan til" }
    ]
  },
  {
    id: "c1-the-weather",
    level: "C1",
    icon: "🌪️",
    title: "Meteorology, atmospheric conditions and weather idioms",
    uzTitle: "Meteorologiya, atmosfera hodisalari va ob-havo idiomalar",
    words: [
      { en: "precipitation", uz: "yog'ingarchilik (yomg'ir, qor, do'l kabi barcha turlari)" },
      { en: "sweltering", uz: "tinkani quritadigan darajada dim va issiq" },
      { en: "oppressive (heat)", uz: "ezuvchi / chidab bo'lmas (issiq yoki dim havo)" },
      { en: "inclement (weather)", uz: "noqulay / sovuq va yog'ingarchilikli (rasmiy uslub)" },
      { en: "temperate", uz: "mo'tadil (keskin issiq yoki sovuq bo'lmagan iqlim)" },
      { en: "arid", uz: "qurg'oqchil / suvsiz" },
      { en: "gust (of wind)", uz: "shamolning to'satdan kuchli esishi / shiddatli shamol" },
      { en: "spell (of weather)", uz: "ma'lum ob-havoning davom etish davri (masalan: a cold spell)" },
      { en: "sub-zero", uz: "noldan past (harorat haqida)" },
      { en: "visibility", uz: "ko'rinish masofasi (tuman yoki qor paytida)" },
      { en: "under the weather", uz: "biroz tobi qochgan / o'zini yomon his qilayotgan (idioma)" },
      { en: "weather the storm", uz: "qiyin vaziyat yoki inqirozdan eson-omon o'tib olmoq (idioma)" },
      { en: "a storm in a teacup", uz: "pashshadan fil yasash / arzimas narsaga katta shov-shuv ko'tarish (idioma)" },
      { en: "come rain or shine", uz: "qanday ob-havo yoki sharoit bo'lishidan qat'i nazar (idioma)" },
      { en: "the calm before the storm", uz: "bo'ron oldidagi sukunat (katta muammo oldidagi tinchlik)" }
    ]
  },
  {
    id: "c1-describing-people-appearance",
    level: "C1",
    icon: "🎭",
    title: "Nuanced physical traits, grooming and appearance idioms",
    uzTitle: "Tashqi ko'rinishning nozik jihatlari, parvarish va idiomatik iboralar",
    words: [
      { en: "gaunt / haggard", uz: "ozib-to'zib ketgan / charchoq yoki kasallikdan holdan toygan ko'rinishli" },
      { en: "slender / petite", uz: "nozik va ixcham / mayda va nafis (tana tuzilishi)" },
      { en: "statuesque", uz: "baland bo'yli va haykaldek kelishgan / viqorli (ayol qomati)" },
      { en: "portly", uz: "yirik va salobatli / to'ladan kelgan (odatda katta yoshli erkak)" },
      { en: "wiry", uz: "ozg'in bo'lsa-da, g'oyat baquvvat va chaqqon" },
      { en: "ruddy / rosy complexion", uz: "qizg'ish / sog'lom tusli yuz rangi" },
      { en: "sallow complexion", uz: "sarg'ish-xira / kasalmand tusli yuz rangi" },
      { en: "blemish", uz: "teridagi dog' / husnbuzar yoki kichik nuqson" },
      { en: "unkempt", uz: "parvarishlanmagan / tartibsiz (soch, kiyim yoki ko'rinish)" },
      { en: "dapper", uz: "sarvqomat va did bilan, ozoda kiyingan (odatda erkak)" },
      { en: "impeccably dressed", uz: "benuqson va o'ta did bilan kiyingan" },
      { en: "striking", uz: "e'tiborni tortadigan / o'ziga xos go'zal yoki ifodali" },
      { en: "frail", uz: "nimjon / nozik va zaif (ko'pincha keksa odam haqida)" },
      { en: "look like a million dollars", uz: "a'lo darajada ko'rinmoq / juda chiroyli va tetik ko'rinmoq (idioma)" },
      { en: "dressed to kill", uz: "diqqatni tortadigan darajada hashamatli va chiroyli kiyingan (idioma)" }
    ]
  },
  {
    id: "c1-relationships",
    level: "C1",
    icon: "🥀",
    title: "Strong emotional reactions, detachment and nuanced bonds",
    uzTitle: "Kuchli his-tuyg'ular, sovuqqonlik va nozik munosabat iboralari",
    words: [
      { en: "loathe", uz: "qattiq yomon ko'rmoq / jirkanmoq" },
      { en: "despise", uz: "nafratlanmoq / tuban deb bilib mensimaslik" },
      { en: "leave someone cold", uz: "hech qanday his-tuyg'u uyg'otmaslik / befarq qoldirmoq" },
      { en: "not do anything for someone", uz: "kimnidir o'ziga umuman jalb qilmaslik / ta'sir qilmaslik (norasmiy)" },
      { en: "be attracted to", uz: "kimgadir nisbatan kuchli jismoniy yoki ruhiy tortilish his qilmoq" },
      { en: "estranged", uz: "munosabatlari uzilgan / begonalashib ketgan (oila yoki juft haqida)" },
      { en: "rapport", uz: "o'zaro ishonchli va samimiy tushunish aloqasi" },
      { en: "codependency", uz: "haddan tashqari hissiy yoki ruhiy qaramlik" },
      { en: "reconcile", uz: "yarashmoq / munosabatlarni qayta tiklamoq" },
      { en: "platonic relationship", uz: "platonik (ishqiy-jinsiy bo'lmagan, sof do'stona) munosabat" }
    ]
  },
  {
    id: "c1-at-home",
    level: "C1",
    icon: "🏛️",
    title: "Architectural terms, domestic living and home idioms",
    uzTitle: "Me'moriy tushunchalar, uy-ro'zg'or madaniyati va uyga oid idiomatik iboralar",
    words: [
      { en: "storey", uz: "qavat (bino qavati; ko'plikda: storeys)" },
      { en: "curtilage / plot", uz: "uy-joy va unga tutash yer uchastkasi maydoni" },
      { en: "gable / eaves", uz: "tomning qiyalik qirrasi / tomning osilib chiqqan qismi (karniz)" },
      { en: "open-plan living", uz: "devorlarsiz ochiq rejalashtirilgan umumiy yashash maydoni" },
      { en: "fixtures and fittings", uz: "uyga o'rnatilgan jihozlar va qismlar (chiroq, shkaflar, santexnika)" },
      { en: "upkeep / maintenance", uz: "uyni saqlash, parvarishlash va joriy ta'mirlash" },
      { en: "make yourself at home", uz: "o'zingizni uyingizdagidek his qiling / tortinmang (idioma)" },
      { en: "home is where the heart is", uz: "inson qalbi intilgan joy uning uyidir / uy — eng aziz maskan (maqol)" },
      { en: "hit home", uz: "qalbga qattiq botmoq / haqiqatni chuqur his qildirmoq (idioma)" },
      { en: "house and home", uz: "bor-bud / mol-mulk va uy-joy (idioma)" }
    ]
  },
  {
    id: "c1-everyday-minor-problems",
    level: "C1",
    icon: "⚠️",
    title: "Wear and tear, mechanical faults and mishap idioms",
    uzTitle: "Eskirish, texnik nuqsonlar va ko'ngilsizliklarga oid idiomatik iboralar",
    words: [
      { en: "wear and tear", uz: "tabiiy eskirish va yemirilish (doimiy foydalanish natijasida)" },
      { en: "glitch", uz: "qisqa muddatli texnik nosozlik / dasturiy xatolik" },
      { en: "short circuit", uz: "qisqa tutashuv (elektr tarmog'ida)" },
      { en: "rust / corrode", uz: "zanglamoq / yemirilmoq (metall)" },
      { en: "shatter", uz: "mayda bo'laklarga bo'linib chilparchin bo'lmoq (shisha)" },
      { en: "fracture", uz: "suyakning darz ketishi yoki sinishi" },
      { en: "contusion", uz: "lat yeyish / teri ostidagi qon quyilishi (bruise ning tibbiy atamasi)" },
      { en: "clogged (up)", uz: "butunlay tiqilib, o'tkazmay qolgan (quvur yoki filtr)" },
      { en: "faulty", uz: "nuqsonli / nosoz (zavoddan yoki foydalanishdan)" },
      { en: "on the blink", uz: "buzilib-tuzalib ishlayotgan / ishdan chiqish arafasida (norasmiy idioma)" },
      { en: "go haywire", uz: "boshqaruvdan chiqib ketmoq / tartibsiz ishlay boshlamoq (texnika yoki reja)" },
      { en: "a blessing in disguise", uz: "boshida yomon ko'ringan, lekin aslida foydali bo'lib chiqqan ko'ngilsizlik (idioma)" },
      { en: "add insult to injury", uz: "dard ustiga chipqon bo'lmoq / yomon vaziyatni yanada og'irlashtirmoq (idioma)" }
    ]
  },
  {
    id: "c1-global-problems",
    level: "C1",
    icon: "🌐",
    title: "Humanitarian crises, public health and global challenges",
    uzTitle: "Gumanitar inqirozlar, sog'liqni saqlash va global tahdidlar",
    words: [
      { en: "pandemic", uz: "pandemiya (bir nechta davlat yoki qit'alarni qamrab oluvchi epidemiya)" },
      { en: "humanitarian crisis", uz: "gumanitar inqiroz (odamlarning hayoti va farovonligiga jiddiy tahdid)" },
      { en: "displacement", uz: "majburiy ko'chirilish / o'z uyidan ayrilish" },
      { en: "asylum seeker", uz: "siyosiy yoki xavfsizlik boshpanasi so'rab murojaat qiluvchi shaxs" },
      { en: "toll / death toll", uz: "halok bo'lganlar yoki zarar ko'rganlar soni (falokat natijasida)" },
      { en: "devastation", uz: "vayronagarchilik / katta talafot" },
      { en: "aftermath", uz: "ofat yoki urushdan keyingi oqibatlar va og'ir davr" },
      { en: "outbreak", uz: "kasallik yoki mojaroning to'satdan boshlanishi / tarqalishi" },
      { en: "contagious / infectious", uz: "yuqumli (odamdan odamga o'tuvchi / patogen orqali yuqadigan)" },
      { en: "eradicate", uz: "butunlay yo'q qilmoq / ildizini quritmoq (kasallik yoki muammoni)" },
      { en: "mitigate", uz: "yumshatmoq / oqibatlarini kamaytirmoq (global muammo yoki xavfni)" },
      { en: "resilience", uz: "bardoshlilik / qiyin sharoit yoki ofatdan keyin tez tiklanish qobiliyati" }
    ]
  },
  {
    id: "c1-education",
    level: "C1",
    icon: "🎓",
    title: "Educational policy, pedagogy and academic discourse",
    uzTitle: "Ta'lim siyosati, pedagogika va akademik terminologiya",
    words: [
      { en: "curriculum", uz: "o'quv dasturi / o'qitiladigan fanlar majmui" },
      { en: "truancy", uz: "darslarga sababsiz qatnashmaslik / maktabdan qochish" },
      { en: "vocational training", uz: "kasb-hunar ta'limi / amaliy kasbiy tayyorlov" },
      { en: "assessment", uz: "baholash / bilim va ko'nikmalarni tekshirish tizimi" },
      { en: "retention", uz: "o'zlashtirilgan bilimni xotirada saqlab qolish (yoki talabalarning o'qishda qolishi)" },
      { en: "autonomous learning", uz: "mustaqil o'rganish / o'zini o'zi boshqaradigan ta'lim" },
      { en: "equity in education", uz: "ta'limda teng imkoniyat va adolat" },
      { en: "academic rigour", uz: "akademik qat'iylik va chuqur talabchanlik" },
      { en: "lifelong learning", uz: "hayot davomida o'rganish / uzluksiz ta'lim" }
    ]
  },
  {
    id: "c1-higher-education",
    level: "C1",
    icon: "🔬",
    title: "Scholarly pursuits, academic governance and fellowships",
    uzTitle: "Ilmiy izlanishlar, oliy ta'lim boshqaruvi va akademik tushunchalar",
    words: [
      { en: "interdisciplinary research", uz: "fanlararo ilmiy tadqiqot" },
      { en: "peer review", uz: "taqrizlash / ilmiy ishni boshqa mutaxassislar tomonidan baholash" },
      { en: "tenure", uz: "umrbod / doimiy akademik lavozim huquqi (universitet professor-o'qituvchilari uchun)" },
      { en: "fellowship", uz: "ilmiy stipendiya / tadqiqotchilik granti yoki lavozimi" },
      { en: "accreditation", uz: "akkreditatsiya (ta'lim dasturi yoki muassasaning rasmiy e'tirof etilishi)" },
      { en: "prospective student", uz: "bo'lajak abituriyent / o'qishga kirishni rejalashtirayotgan nomzod" },
      { en: "matriculate", uz: "universitetga rasman ro'yxatga olinmoq / qabul qilinmoq" },
      { en: "alumnus / alumna (alumni)", uz: "universitet bitiruvchisi (ko'plikda: alumni)" },
      { en: "academic freedom", uz: "akademik erkinlik (erkin tadqiqot va fikr bildirish huquqi)" }
    ]
  },
  {
    id: "c1-work",
    level: "C1",
    icon: "📈",
    title: "Employment dynamics, labour market terms and work idioms",
    uzTitle: "Mehnat bozori atamalari, kasbiy muhit va ishga oid idiomatik iboralar",
    words: [
      { en: "professions vs. trades", uz: "yuqori malakali/nazariy kasblar va amaliy hunar/kasbiy sohalar farqi" },
      { en: "industrial dispute", uz: "mehnat nizosi / ish beruvchi va xodimlar o'rtasidagi ziddiyat" },
      { en: "severance package", uz: "ishdan bo'shatilganda beriladigan kompensatsiya / ishdan ketish to'lovi" },
      { en: "moonlighting", uz: "asosiy ishdan tashqari yashirin yoki qo'shimcha ish bilan shug'ullanish" },
      { en: "burnout", uz: "haddan tashqari zo'riqish natijasida ruhiy va jismoniy charchash (ishda kuyish)" },
      { en: "climb the corporate ladder", uz: "lavozim pillapoyalaridan yuqorilab bormoq / karyera qilmoq (idioma)" },
      { en: "in the rat race", uz: "shiddatli karyera va pul poygasida (raqobat muhitida) yurgan (idioma)" },
      { en: "call it a day", uz: "shu bilan bugungi ishni tugatmoq / yakunlamoq (idioma)" },
      { en: "pull one's weight", uz: "o'z ulushiga tushgan ishni vijdonan bajarmoq / jamoada o'z hissasini qo'shmoq (idioma)" }
    ]
  },
  {
    id: "c1-business",
    level: "C1",
    icon: "🚀",
    title: "Enterprise strategy, commercial terms and business idioms",
    uzTitle: "Biznes strategiyasi, tijorat atamalari va biznesga oid idiomatik iboralar",
    words: [
      { en: "scalability", uz: "masshtablanuvchanlik (xarajatlar keskin oshmagan holda biznes hajmini kengaytira olish qobiliyati)" },
      { en: "market share", uz: "bozor ulushi (umumiy bozorda kompaniyaga tegishli sotuv yoki mijozlar qismi)" },
      { en: "overhead costs", uz: "ustama xarajatlar / doimiy ma'muriy va operatsion xarajatlar" },
      { en: "break even", uz: "xarajatlarni qoplab, na zarar va na foydaga chiqish nuqtasiga yetmoq" },
      { en: "turnover / revenue", uz: "tovar aylanmasi / tushum (muayyan davrdagi umumiy savdo hajmi)" },
      { en: "viable (business model)", uz: "hayotiy / iqtisodiy jihatdan amalga oshirsa bo'ladigan va foydali" },
      { en: "cut corners", uz: "sifat yoki qoidadan tejamkorlik maqsadida voz kechmoq / ishni yuzaki bajarmoq (idioma)" },
      { en: "get off the ground", uz: "muvaffaqiyatli boshlanib ketmoq / yo'lga tushmoq (yangi loyiha yoki biznes haqida, idioma)" },
      { en: "in the red / in the black", uz: "zararda ishlayotgan / foydada ishlayotgan (moliyaviy holat, idioma)" },
      { en: "bottom line", uz: "yakuniy natija / sof foyda yoki eng muhim xulosa (idioma)" }
    ]
  },
  {
    id: "c1-sport",
    level: "C1",
    icon: "🏆",
    title: "Athletic performance, sportsmanship and sporting idioms",
    uzTitle: "Sport mahorati, sport etikasi va sportga oid idiomatik iboralar",
    words: [
      { en: "breaststroke", uz: "brass (suzish uslubi)" },
      { en: "sportsmanship", uz: "halol o'yin va raqibga hurmat ruhi / sport etikasi" },
      { en: "stamina / endurance", uz: "chidamlilik / uzoq davom etadigan jismoniy bardosh" },
      { en: "personal best (PB)", uz: "shaxsiy rekord (sportchining o'z tarixidagi eng yaxshi natijasi)" },
      { en: "underdog", uz: "g'alaba ehtimoli past ko'rilgan zaifroq jamoa yoki ishtirokchi" },
      { en: "neck and neck", uz: "yonma-yon / deyarli teng kuch bilan raqobatlashayotgan (idioma)" },
      { en: "throw in the towel", uz: "taslim bo'lmoq / kurashni to'xtatmoq (boksda sochiq tashlashdan, idioma)" },
      { en: "level playing field", uz: "barcha uchun teng sharoit va adolatli raqobat muhiti (idioma)" },
      { en: "on the ropes", uz: "og'ir ahvolda / mag'lubiyat yoqasida turgan (boks metaforasi, idioma)" }
    ]
  },
  {
    id: "c1-art-and-literature",
    level: "C1",
    icon: "✒️",
    title: "Aesthetics, literary criticism and artistic expressions",
    uzTitle: "Estetika, adabiy tanqid va san'atga oid idiomatik iboralar",
    words: [
      { en: "aesthetics", uz: "estetika / go'zallik va badiiy did falsafasi" },
      { en: "reproduction / print", uz: "reproduksiya / asl asardan ko'paytirilgan nusxa" },
      { en: "protagonist", uz: "bosh qahramon (asar yoki hikoyaning markaziy personaji)" },
      { en: "narrative arc / pacing", uz: "hikoya rivoji chizig'i / voqealar sur'ati (adabiyotda)" },
      { en: "unabridged", uz: "qisqartirilmagan / to'liq matnli (kitob nashri)" },
      { en: "masterpiece", uz: "shoh asar / ijodkorning eng yuksak asari" },
      { en: "avant-garde", uz: "avangard / tajribaviy va o'ta yangilikchi san'at yo'nalishi" },
      { en: "read between the lines", uz: "satrlar orasini o'qimoq / yashirin yoki aytilmagan ma'noni anglamoq (idioma)" },
      { en: "a blank canvas", uz: "oppoq xolst / yangi g'oyalar yoki rejalarni boshlash uchun toza imkoniyat (idioma)" }
    ]
  },
  {
    id: "c1-theatre-and-cinema",
    level: "C1",
    icon: "🎥",
    title: "Cinematography, theatrical craft and performance idioms",
    uzTitle: "Kinosan'at nozikliklari, sahna mahorati va teatr-kino idiomalari",
    words: [
      { en: "cinematography", uz: "operatorlik san'ati / filmdagi tasvir va yorug'lik estetikasi" },
      { en: "mise-en-scène", uz: "mizansena / sahna yoki kadrdagi barcha vizual unsurlarning joylashuvi" },
      { en: "typecast", uz: "bir xil turdagi rollarga mahkamlanib qolmoq (aktyor haqida)" },
      { en: "soliloquy / monologue", uz: "monolog / yolg'iz qahramonning ichki kechinmalarini ifodalovchi nutqi" },
      { en: "critical acclaim", uz: "tanqidchilarning yuksak e'tirofi va maqtovi" },
      { en: "steal the show", uz: "barcha diqqatni o'ziga tortib, eng porloq chiqish qilmoq (idioma)" },
      { en: "in the limelight", uz: "diqqat markazida / omma e'tibori ostida (idioma)" },
      { en: "behind the scenes", uz: "sahna ortida / ko'zga ko'rinmaydigan tayyorgarlik jarayonida (idioma)" },
      { en: "bring down the house", uz: "zalni larzaga keltirib, gulduros qarsaklarga sazovor bo'lmoq (idioma)" }
    ]
  },
  {
    id: "c1-music",
    level: "C1",
    icon: "🎼",
    title: "Composition, acoustics, music industry and idioms",
    uzTitle: "Kompozitsiya, akustika, musiqa industriyasi va idiomatik iboralar",
    words: [
      { en: "arrangement / orchestration", uz: "aranjirovka / asarni turli cholg'ular uchun moslashtirish" },
      { en: "acoustics", uz: "akustika (tovushning tarqalish xususiyati yoki zalning ovoz sifati)" },
      { en: "royalties", uz: "mualliflik gonorari / asar ijrosi va sotuvidan tushadigan ulush" },
      { en: "discography", uz: "diskografiya (ijodkor yoki guruhning barcha yozilgan asarlari ro'yxati)" },
      { en: "virtuoso", uz: "virtuoz / o'z cholg'usini mukammal egallagan yuksak mahoratli sozanda" },
      { en: "face the music", uz: "qilmishi yoki xatosining oqibatiga duch kelmoq / javobgarlikni bo'yniga olmoq (idioma)" },
      { en: "strike a chord", uz: "qalbda ak-sado bermoq / kimgadir kuchli ta'sir qilmoq yoki tanish tuyulmoq (idioma)" },
      { en: "blow one's own trumpet", uz: "o'zini o'zi maqtamoq / o'z yutuqlarini ko'klarga ko'tarmoq (idioma)" },
      { en: "in tune / out of tune", uz: "ohangga mos / ohangdan chiqib ketgan (yoki vaziyatga mos / nomuvofiq, idioma)" }
    ]
  },
  {
    id: "c1-food",
    level: "C1",
    icon: "🍷",
    title: "Gastronomy, nutrition science and food idioms",
    uzTitle: "Gastronomiya, ovqatlanish madaniyati va taomga oid idiomatik iboralar",
    words: [
      { en: "palatable / unpalatable", uz: "yeyishga yoqimli va mazali / ta'mi yoqimsiz (yoki qabul qilib bo'lmas)" },
      { en: "pungent", uz: "o'tkir hidli va achchiq ta'mli (masalan: sarimsoq yoki achchiq ziravor)" },
      { en: "perishable", uz: "tez ayniydigan / uzoq saqlab bo'lmaydigan (oziq-ovqat mahsuloti)" },
      { en: "sustenance", uz: "ozuqaviy quvvat / hayotni saqlab turuvchi oziq-ovqat" },
      { en: "gastronomy / culinary", uz: "gastronomiya (oshpazlik san'ati) / pazandachilikka oid" },
      { en: "acquired taste", uz: "boshida yoqmaydigan, lekin vaqt o'tib o'rganib sevib qolinadigan ta'm yoki narsa (idioma)" },
      { en: "bite off more than one can chew", uz: "kuchi yoki imkoniyatidan ortiq ishni bo'yniga olmoq (idioma)" },
      { en: "food for thought", uz: "chuqur o'ylab ko'rishga arziydigan fikr yoki ma'lumot (idioma)" },
      { en: "have a lot on one's plate", uz: "boshidan oshib yotgan ishlari va tashvishlari ko'p bo'lmoq (idioma)" }
    ]
  },
  {
    id: "c1-physical-geography",
    level: "C1",
    icon: "🧭",
    title: "Topography, geomorphology and geographical idioms",
    uzTitle: "Topografiya, geomorfologiya va geografik idiomatik iboralar",
    words: [
      { en: "topography / terrain", uz: "topografiya / yer yuzasi relyefi va tuzilishi" },
      { en: "archipelago", uz: "arxipelag (bir-biriga yaqin joylashgan orollar to'plami)" },
      { en: "plateau", uz: "plato / yassi tog'lik (balandda joylashgan tekis maydon)" },
      { en: "erosion", uz: "eroziya / tuproq va tog' jinslarining suv yoki shamol ta'sirida yemirilishi" },
      { en: "arid / fertile", uz: "qurg'oqchil va suvsiz / unumdor va hosildor (yer haqida)" },
      { en: "watershed", uz: "suvayirg'ich (shuningdek, tarixiy burilish nuqtasi ma'nosida, idioma)" },
      { en: "a drop in the ocean", uz: "dengizdan tomchi / zarur miqdorga nisbatan juda oz narsa (idioma)" },
      { en: "make a mountain out of a molehill", uz: "pashshadan fil yasamoq / kichik muammoni bo'rttirib yubormoq (idioma)" },
      { en: "uncharted territory", uz: "hali o'rganilmagan hudud yoki mutlaqo yangi, notanish soha (idioma)" }
    ]
  },
  {
    id: "c1-environmental-problems",
    level: "C1",
    icon: "🌏",
    title: "Climate policy, ecological degradation and environmental idioms",
    uzTitle: "Iqlim siyosati, ekotizim tanazzuli va ekologiyaga oid iboralar",
    words: [
      { en: "biodiversity loss", uz: "bioxilma-xillikning kamayishi / turlarning xilma-xilligi yo'qolishi" },
      { en: "deforestation", uz: "o'rmonlarning keng ko'lamda kesilib yo'q qilinishi" },
      { en: "emissions / greenhouse gas emissions", uz: "chiqindilar / atmosferaga issiqxona gazlari chiqarilishi" },
      { en: "renewable energy", uz: "qayta tiklanuvchi energiya (quyosh, shamol, gidroenergiya)" },
      { en: "sustainability / sustainable", uz: "barqarorlik / uzoq muddatga tabiat va resurslarga zarar yetkazmaydigan" },
      { en: "ecological footprint", uz: "ekologik iz (insoniyatning tabiiy resurslarga bo'lgan umumiy talabi)" },
      { en: "the tip of the iceberg", uz: "aysbergning faqat uchi / kattaroq muammoning faqat ko'rinib turgan kichik qismi (idioma)" },
      { en: "a race against time", uz: "vaqt bilan poyga / muammo chuqurlashmasdan tez harakat qilish zarurati (idioma)" },
      { en: "go green", uz: "ekologik turmush tarziga o'tmoq / tabiatga zarar yetkazmaydigan usullarni tanlamoq (idioma)" }
    ]
  },
  {
    id: "c1-towns",
    level: "C1",
    icon: "🌆",
    title: "Urban planning, municipal life and city idioms",
    uzTitle: "Shaharsozlik, shahar muhiti va shaharga oid idiomatik iboralar",
    words: [
      { en: "residential district", uz: "turar joy mavzesi / aholi yashaydigan hudud" },
      { en: "imposing (architecture)", uz: "haybatli va mahobatli (bino yoki me'morchilik haqida)" },
      { en: "cater for", uz: "muayyan guruh ehtiyoji yoki didiga xizmat qilmoq / moslashmoq" },
      { en: "deterioration in health", uz: "salomatlikning yomonlashuvi / tanazzuli" },
      { en: "urban sprawl", uz: "shahar hududining tartibsiz va nazoratsiz ravishda kengayib ketishi" },
      { en: "gentrification", uz: "eski yoki kam ta'minlangan hududlarning ta'mirlanib, boyroq qatlam va bizneslar kelishi natijasida qimmatlashishi" },
      { en: "municipal / civic amenities", uz: "munitsipal / shahar kommunal va ijtimoiy qulayliklari" },
      { en: "a concrete jungle", uz: "beton changalzor / yashilligi kam, baland binolar va yo'llardan iborat shahar (idioma)" },
      { en: "the sticks / in the boondocks", uz: "shahar markazidan uzoq chekka qishloq yoki xilvat joy (norasmiy idioma)" },
      { en: "paint the town red", uz: "shahar aylanib, kechasi zavq-shavq bilan miriqib dam olmoq / bayram qilmoq (idioma)" }
    ]
  },
  {
    id: "c1-the-natural-world",
    level: "C1",
    icon: "🦋",
    title: "Botanical and zoological terms and nature idioms",
    uzTitle: "Biologik-botanik atamalar va tabiatga oid idiomatik iboralar",
    words: [
      { en: "fauna and flora", uz: "hayvonot va nabotot olami (muayyan hudud yoki davrga xos)" },
      { en: "hibernate / migrate", uz: "qishki uyquga ketmoq / mavsumiy ko'chib o'tmoq (hayvonlar va qushlar)" },
      { en: "pollinate / pollination", uz: "changlantirmoq / changlanish" },
      { en: "predator / prey", uz: "yirtqich hayvon / o'lja" },
      { en: "in one's element", uz: "o'z stixiyasida / o'zini juda erkin va kuchli his qiladigan muhitda (idioma)" },
      { en: "let sleeping dogs lie", uz: "yopiq qozon yopiq holda qolsin / eski muammo yoki mojaroni qo'zg'amaslik (idioma)" },
      { en: "bark up the wrong tree", uz: "noto'g'ri izdan ketmoq / xato taxmin yoki murojaat bilan vaqt yo'qotmoq (idioma)" },
      { en: "take someone under one's wing", uz: "kimnidir o'z qaramog'iga olib, himoya qilmoq va yo'l ko'rsatmoq (idioma)" }
    ]
  },
  {
    id: "c1-clothes",
    level: "C1",
    icon: "👗",
    title: "Sartorial terms, fabric textures and clothing idioms",
    uzTitle: "Kiyinish madaniyati, mato xususiyatlari va kiyimga oid idiomatik iboralar",
    words: [
      { en: "sartorial", uz: "kiyim tikish yoki kiyinish uslubiga oid (rasmiy/adabiy)" },
      { en: "bespoke / tailor-made", uz: "buyurtma asosida aniq o'lchamga tikilgan / maxsus moslashtirilgan" },
      { en: "frayed", uz: "cheti titilib, tolalari chiqib ketgan (mato yoki yeng uchi)" },
      { en: "drape / hang loosely", uz: "chiroyli va tabiiy tushib turmoq (mato yoki kiyim haqida)" },
      { en: "at the drop of a hat", uz: "hech ikkilanmay, darhol va tezda (idioma)" },
      { en: "keep something under one's hat", uz: "biror sirni ichda saqlamoq / hech kimga aytmaslik (idioma)" },
      { en: "fit like a glove", uz: "juda mos tushmoq / xuddi o'lchab tikilgandek o'tirmoq (idioma)" },
      { en: "on a shoestring", uz: "juda kam mablag' bilan / tejamkor byudjetda (idioma)" }
    ]
  },
  {
    id: "c1-medicine-and-technology",
    level: "C1",
    icon: "🏥",
    title: "Telemedicine, biomedical innovation and medical idioms",
    uzTitle: "Masofaviy tibbiyot, biotibbiy innovatsiyalar va tibbiyotga oid iboralar",
    words: [
      { en: "telemedicine / remote diagnostics", uz: "masofaviy tibbiyot / masofadan turib diagnostika va maslahat berish" },
      { en: "bionic / neuroprosthetics", uz: "bionik / asab tizimi bilan bog'liq ilg'or protezlash texnologiyasi" },
      { en: "minimally invasive procedure", uz: "minimal invaziv muolaja (to'qimalarga kam shikast yetkazadigan usul)" },
      { en: "early detection / screening", uz: "erta aniqlash / kasallikni oldindan tekshirib aniqlash" },
      { en: "clinical trial", uz: "klinik sinov (yangi dori yoki texnologiyaning samaradorligi va xavfsizligini tekshirish)" },
      { en: "a shot in the arm", uz: "kuchli turtki yoki ruhiy/iqtisodiy madad (idioma)" },
      { en: "take someone's pulse", uz: "vaziyat yoki jamoatchilik kayfiyatini nozik o'rganib ko'rmoq (idioma)" },
      { en: "on the mend", uz: "tuzalish yo'lida / sog'ayib borayotgan (jismoniy yoki iqtisodiy holat, idioma)" }
    ]
  },
  {
    id: "c1-health-and-lifestyle",
    level: "C1",
    icon: "🧘",
    title: "Preventive health, metabolic wellness and lifestyle idioms",
    uzTitle: "Profilaktika, organizm salomatligi va turmush tarziga oid iboralar",
    words: [
      { en: "nutritional value / nutrient", uz: "ozuqaviy qiymat / ozuqa moddasi" },
      { en: "sedentary lifestyle", uz: "kamharakat / o'tirib ishlashga asoslangan turmush tarzi" },
      { en: "longevity", uz: "uzoq umr ko'rish / umr davomiyligi" },
      { en: "holistic well-being", uz: "yaxlit (jismoniy, ruhiy va hissiy) farovonlik" },
      { en: "moderation", uz: "me'yor / haddan oshmaslik va muvozanat" },
      { en: "back on one's feet", uz: "yana oyoqqa turib ketmoq / kasallik yoki qiyinchilikdan keyin tiklanmoq (idioma)" },
      { en: "under the weather", uz: "o'zini biroz tobi yo'q yoki holsiz his qilayotgan (idioma)" },
      { en: "burn the candle at both ends", uz: "kechayu kunduz o'zini ayamasdan ishlab yoki uxlamay haddan ortiq zo'riqmoq (idioma)" },
      { en: "clean bill of health", uz: "to'liq sog'lom ekanligini tasdiqlovchi xulosa yoki holat (idioma)" }
    ]
  },
  {
    id: "c1-travel",
    level: "C1",
    icon: "🧭",
    title: "Transit logistics, maritime/aviation terms and travel idioms",
    uzTitle: "Tranzit logistikasi, dengiz/aviatsiya atamalari va sayohat idiomalari",
    words: [
      { en: "connecting flight / layover", uz: "tutash (almashinuv) reys / reyslar orasidagi kutish vaqti" },
      { en: "maritime / nautical", uz: "dengizchilikka oid / dengiz navigatsiyasiga oid" },
      { en: "embark / disembark", uz: "kema, samolyot yoki transportga chiqmoq / undan tushmoq (rasmiy)" },
      { en: "itinerary", uz: "sayohat marshruti / safar rejasi va jadvali" },
      { en: "broaden the mind", uz: "dunyoqarashni kengaytirmoq" },
      { en: "hit the road", uz: "yo'lga chiqmoq / safarni boshlamoq (idioma)" },
      { en: "off the beaten track", uz: "odam kam boradigan, sayyohlik yo'llaridan chet xilvat joy (idioma)" },
      { en: "sail through", uz: "hech qanday qiyinchiliksiz, osonlikcha uddalamoq yoki o'tib ketmoq (idioma)" },
      { en: "in the same boat", uz: "bir xil vaziyat yoki qiyinchilikda bo'lmoq / bir kemada suzayotgan (idioma)" }
    ]
  },
  {
    id: "c1-holidays",
    level: "C1",
    icon: "🧳",
    title: "Hospitality nuances, travel impressions and holiday idioms",
    uzTitle: "Turizm nozikliklari, sayohat taassurotlari va ta'tilga oid idiomatik iboralar",
    words: [
      { en: "all-inclusive / board and lodging", uz: "barcha xizmatlar kirgan (ovqat va yashashni o'z ichiga olgan) / yashash va ovqatlanish ta'minoti" },
      { en: "idyllic", uz: "osuda va betakror go'zal / sokin jannatmonand (joy yoki lahzalar)" },
      { en: "tourist trap", uz: "sayyohlar tuzog'i (sayyohlardan ortiqcha pul undiradigan, sifati past yoki sun'iy joy)" },
      { en: "recharge one's batteries", uz: "kuch-quvvatni tiklamoq / dam olib yangilanmoq (idioma)" },
      { en: "pack one's bags", uz: "yo'lga otlanmoq / sayohatga yoki ko'chishga hozirlanmoq (idioma)" },
      { en: "a change of scenery", uz: "muhitni o'zgartirish / kundalik muhitdan chiqib yangi joyga borish (idioma)" },
      { en: "travel light", uz: "kam yuk bilan sayohat qilmoq / ortiqcha narsalarsiz yo'lga chiqmoq (idioma)" }
    ]
  },
  {
    id: "c1-science-and-technology",
    level: "C1",
    icon: "🧪",
    title: "Scientific methodology, bioethics and tech idioms",
    uzTitle: "Ilmiy metodologiya, biotexnologiya va texnologiyaga oid idiomatik iboralar",
    words: [
      { en: "empirical evidence / hypothesis", uz: "empirik dalil (tajriba yoki kuzatuvga asoslangan) / gipoteza (ilmiy taxmin)" },
      { en: "cutting-edge / state-of-the-art", uz: "eng ilg'or / zamonaviy texnologik darajadagi" },
      { en: "bioethics", uz: "bioetika (biologik va tibbiy tadqiqotlarning axloqiy jihatlarini o'rganuvchi soha)" },
      { en: "feasibility / scalable", uz: "amalga oshirilishi mumkinligi / kengaytiriladigan (masshtablanuvchi)" },
      { en: "light years ahead", uz: "tubdan oldinda / boshqalardan ancha ilg'or va uzoqqa ketgan (idioma)" },
      { en: "reinvent the wheel", uz: "allaqachon kashf etilgan narsani qaytadan o'ylab topishga urinmoq / vaqt va kuchni bekorga sarflamoq (idioma)" },
      { en: "on the same wavelength", uz: "bir xil to'lqinda / bir-birini juda yaxshi tushunadigan va hamfikr (idioma)" },
      { en: "rocket science", uz: "o'ta murakkab yoki tushunish qiyin narsa (odatda inkor shaklda: 'It's not rocket science' — bu unchalik ham murakkab emas, idioma)" }
    ]
  },
  {
    id: "c1-computers",
    level: "C1",
    icon: "⌨️",
    title: "System architecture, computing precision and tech idioms",
    uzTitle: "Tizim arxitekturasi, hisoblash atamalari va texnologiyaga oid idiomatik iboralar",
    words: [
      { en: "latency / throughput", uz: "kechikish (ma'lumot uzatishdagi vaqt farqi) / o'tkazuvchanlik unumdorligi" },
      { en: "backward compatibility", uz: "eski versiyalar bilan moslik (yangi dastur yoki tizimning avvalgi versiyalarni qo'llab-quvvatlashi)" },
      { en: "overhead", uz: "qo'shimcha hisoblash yoki resurs xarajati (asosiy vazifadan tashqari sarf)" },
      { en: "telemetry / diagnostics", uz: "telemetriya (masofadan ma'lumotlarni avtomatik o'lchash va uzatish) / diagnostika" },
      { en: "on the same page", uz: "bir fikrda / umumiy tushuncha yoki maqsadda kelishgan (idioma)" },
      { en: "a well-oiled machine", uz: "soatdek aniq va silliq ishlaydigan tizim yoki jamoa (idioma)" },
      { en: "pull the plug (on something)", uz: "biror loyiha yoki jarayonni to'xtatmoq / moliyaviy yoki tashkiliy qo'llab-quvvatlashni uzmoq (idioma)" },
      { en: "a glitch in the system", uz: "tizimdagi kichik nosozlik yoki kutilmagan xato (idioma)" }
    ]
  },
  {
    id: "c1-communications-and-the-internet",
    level: "C1",
    icon: "🔗",
    title: "Digital ecosystems, protocols and communication idioms",
    uzTitle: "Raqamli ekotizim, tarmoq tushunchalari va aloqaga oid idiomatik iboralar",
    words: [
      { en: "bandwidth / throughput", uz: "o'tkazish qobiliyati (kanalning ma'lumot uzatish hajmi) / real ma'lumot oqimi" },
      { en: "peer-to-peer / decentralised", uz: "teng huquqli (markazlashmagan) tarmoq arxitekturasi / markazlashtirilmagan" },
      { en: "user-generated content", uz: "foydalanuvchilar tomonidan yaratilgan kontent" },
      { en: "digital footprint", uz: "raqamli iz (internetdagi faoliyat va ma'lumotlar qoldiradigan iz)" },
      { en: "off the grid", uz: "an'anaviy elektr, internet yoki aloqa tarmoqlaridan uzilgan holda (idioma)" },
      { en: "in the loop / out of the loop", uz: "jarayondan xabardor / muhim ma'lumot va muhokamalardan chetda qolgan (idioma)" },
      { en: "drop someone a line", uz: "kimgadir qisqacha xat yoki xabar yozib yubormoq (norasmiy idioma)" },
      { en: "go viral", uz: "internetda juda tez tarqalib, ommalashib ketmoq (idioma)" }
    ]
  },
  {
    id: "c1-social-media",
    level: "C1",
    icon: "🛡️",
    title: "Digital influence, algorithm dynamics and online idioms",
    uzTitle: "Raqamli ta'sir, algoritm muhiti va ijtimoiy tarmoqqa oid iboralar",
    words: [
      { en: "echo chamber", uz: "aks-sado kamerasi / faqat o'z qarashlariga mos fikrlar aks etadigan axborot muhiti" },
      { en: "engagement metrics / reach", uz: "faollik ko'rsatkichlari / qamrov (kontent yetib borgan auditoriya hajmi)" },
      { en: "overshare", uz: "shaxsiy hayot tafsilotlarini haddan ortiq oshkor qilmoq (tarmoqda)" },
      { en: "do-not-disturb / mute (notifications)", uz: "bezovta qilinmasin rejimi / bildirishnomalar ovozini o'chirmoq" },
      { en: "in the spotlight", uz: "diqqat markazida / omma e'tibori va muhokamasida (idioma)" },
      { en: "word of mouth", uz: "og'zaki tavsiya / odamdan-odamga tarqalish (idioma)" },
      { en: "put something out there", uz: "biror fikr, ijod yoki ma'lumotni omma hukmiga havola qilmoq (idioma)" }
    ]
  },
  {
    id: "c1-the-press-and-the-media",
    level: "C1",
    icon: "🎙️",
    title: "Editorial standards, media framing and press idioms",
    uzTitle: "Tahririyat me'yorlari, media yondashuvi va matbuotga oid idiomatik iboralar",
    words: [
      { en: "editorial independence / impartiality", uz: "tahririyat mustaqilligi / xolislik va betaraflik" },
      { en: "investigative journalism", uz: "surishtiruv jurnalistikasi (yashirin faktlar va huquqbuzarliklarni chuqur o'rganish)" },
      { en: "spin / media coverage", uz: "axborotni muayyan burchakdan talqin qilish / ommaviy axborot vositalarida yoritilish" },
      { en: "syndicated", uz: "bir nechta gazeta yoki kanallarda bir vaqtda chop etiladigan yoki efirga beriladigan" },
      { en: "off the record", uz: "matbuot uchun emas / rasmiy e'lon qilinmaslik sharti bilan aytilgan gap (idioma)" },
      { en: "break the news", uz: "biror yangilik yoki xabarni birinchi bo'lib ma'lum qilmoq (ayniqsa noxush yoki muhim xabarni, idioma)" },
      { en: "make headlines", uz: "gazeta sarlavhalariga chiqmoq / jamoatchilikda katta shov-shuv uyg'otmoq (idioma)" },
      { en: "read between the headlines", uz: "sarlavhalar ortidagi yashirin ma'no yoki maqsadni ilg'amoq (idioma)" }
    ]
  },
  {
    id: "c1-politics-and-public-institutions",
    level: "C1",
    icon: "⚖️",
    title: "Constitutional governance, civic mandates and political idioms",
    uzTitle: "Davlat boshqaruvi tamoyillari, vakolatlar va siyosiy idiomatik iboralar",
    words: [
      { en: "separation of powers / checks and balances", uz: "hokimiyatlarning bo'linishi / tiyib turish va muvozanat tizimi" },
      { en: "sovereignty / mandate", uz: "suverenitet (oliy davlat hokimiyati) / mandat (saylovchilar bergan vakolat yoki ishonch)" },
      { en: "bipartisan / consensus", uz: "ikki partiyali (umumiy kelishuvga asoslangan) / konsensus (umumiy rozilik)" },
      { en: "incumbent", uz: "amalda lavozimda o'tirgan shaxs yoki partiya" },
      { en: "lamestream / lame duck", uz: "vakolati tugayotgan va ta'siri susaygan amaldor yoki hukumat (idioma)" },
      { en: "toe the party line", uz: "partiya yo'nalishi yoki ko'rsatmasiga qat'iy amal qilmoq (idioma)" },
      { en: "test the waters", uz: "vaziyatni yoki jamoatchilik reaksiyasini oldindan sinab ko'rmoq (idioma)" },
      { en: "a level playing field", uz: "barcha ishtirokchilar uchun teng va adolatli sharoit (idioma)" }
    ]
  },
  {
    id: "c1-crime",
    level: "C1",
    icon: "🕵️",
    title: "Criminal justice nuance, white-collar/cyber crime and legal idioms",
    uzTitle: "Huquqiy nozikliklar, zamonaviy jinoyatlar va huquqqa oid idiomatik iboralar",
    words: [
      { en: "circumstantial evidence / corroborating evidence", uz: "bilvosita dalil / boshqa dalillarni tasdiqlovchi qo'shimcha dalil" },
      { en: "extradition / asylum", uz: "ekstraditsiya (jinoyatchini boshqa davlatga topshirish) / siyosiy yoki huquqiy boshpana" },
      { en: "recidivism / repeat offender", uz: "retsidivizm (jazo o'tagan shaxsning qayta jinoyat sodir etishi) / retsidivist" },
      { en: "white-collar crime / cybercrime", uz: "mansabdorlik yoki moliyaviy firibgarlik jinoyatlari / kiberjinoyatchilik" },
      { en: "beyond a shadow of a doubt", uz: "hech qanday shubhasiz / qat'iy ishonch bilan (idioma)" },
      { en: "get away with murder", uz: "jazo olmasdan katta qonunbuzarlik yoki nojo'ya ish qilib yurmoq (idioma)" },
      { en: "in the dock", uz: "sudlanuvchi kursisida / jiddiy tanqid yoki ayblov ostida (idioma)" },
      { en: "turn a blind eye to", uz: "ko'z yummoq / qonunbuzarlik yoki kamchilikka e'tibor bermaslik (idioma)" }
    ]
  },
  {
    id: "c1-money",
    level: "C1",
    icon: "💹",
    title: "Fiscal policy, liquidity, debt restructuring and money idioms",
    uzTitle: "Fiskal siyosat, likvidlik, qarz boshqaruvi va pulga oid idiomatik iboralar",
    words: [
      { en: "fiscal policy / tax revenue", uz: "fiskal (byudjet-soliq) siyosati / soliq tushumlari" },
      { en: "liquidity / solvency", uz: "likvidlik (majburiyatlarni tez to'lay olish qobiliyati) / to'lov qobiliyati" },
      { en: "amortisation / refinancing", uz: "amortizatsiya (qarzni bosqichma-bosqich qoplash) / qayta moliyalashtirish" },
      { en: "disposable income", uz: "ixtiyoriy daromad (soliqlar va majburiy to'lovlardan keyin sarflash yoki jamg'arish mumkin bo'lgan qism)" },
      { en: "foot the bill", uz: "butun xarajatlarni yoki hisobni o'z zimmasiga olib to'lamoq (idioma)" },
      { en: "break the bank", uz: "juda katta xarajat talab qilmoq / byudjetni butunlay quritmoq (odatda inkor shaklda: 'It won't break the bank', idioma)" },
      { en: "live from hand to mouth", uz: "kunlik topganini kunlik yeb, jamg'armasiz, qiyinchilik bilan kun kechirmoq (idioma)" },
      { en: "nest egg", uz: "kelajak yoki favqulodda holat uchun yig'ib qo'yilgan jamg'arma (idioma)" }
    ]
  },
  {
    id: "c1-describing-objects",
    level: "C1",
    icon: "🔬",
    title: "Nuanced authenticity, nominalisation and verb derivations",
    uzTitle: "Haqiqiylik nozikliklari, otlashgan shakllar va fe'l yasash",
    words: [
      { en: "genuine", uz: "haqiqiy, asl (soxta yoki nusxa emasligini bildiruvchi aniq ifoda)" },
      { en: "characterise", uz: "tavsiflamoq / o'ziga xos xususiyatini ko'rsatmoq (fe'l)" },
      { en: "solidify", uz: "qotirmoq, mustahkamlashtirmoq / aniq shaklga keltirmoq (fe'l)" },
      { en: "trivialise", uz: "ahamiyatsizlashtirmoq / jiddiy narsani arzimas qilib ko'rsatmoq (fe'l)" },
      { en: "trivia", uz: "mayda-chuyda ma'lumotlar / kam ahamiyatli faktlar to'plami (ko'plik ot)" }
    ]
  },
  {
    id: "c1-belief-and-opinion",
    level: "C1",
    icon: "🧭",
    title: "Firm stances, contrarian assertions, worldview categories and nuanced modifiers",
    uzTitle: "Qat'iy pozitsiyalar, dalilga zid ishonch, dunyoqarash turlari va nozik sifatlar",
    words: [
      { en: "hold (a belief/view)", uz: "qat'iy fikr yoki e'tiqodda turmoq (rasmiy; mustahkam o'rnashgan qarash)" },
      { en: "maintain", uz: "qat'iy turib olmoq / dalillarga qaramay o'z fikrida qolmoq (rasmiy)" },
      { en: "convictions", uz: "chuqur axloqiy yoki e'tiqodiy prinsiplar (kuchli ichki ishonch tizimi)" },
      { en: "pacifist", uz: "pasifist / barcha urush va zo'ravonlikni rad etuvchi shaxs" },
      { en: "eccentric", uz: "noodatiy va o'ziga xos xulq-atvor yoki fikrga ega bo'lgan (ko'pincha shaxsiyatga oid)" },
      { en: "middle-of-the-road", uz: "keskin qarashlardan yiroq, o'rtacha yo'lni tutuvchi (siyosiy yoki kundalik fikr)" }
    ]
  },
  {
    id: "c1-pleasant-and-unpleasant-feelings",
    level: "C1",
    icon: "🧠",
    title: "Dissatisfaction nuances, clinical depression and extreme emotion registers",
    uzTitle: "Qoniqmaslik nozikliklari, depressiya tushunchasi va kuchli emotsional registrlar",
    words: [
      { en: "discontented", uz: "qoniqmagan, norozi (hayot yoki ishdan qoniqish olmaslik holati)" },
      { en: "contented", uz: "xotirjam va mamnun (ot oldida ham qo'llanadigan, barqaror qanoatni bildiruvchi shakl)" },
      { en: "depression", uz: "depressiya (og'ir holatlarda kasallik sifatida qaraladigan uzoq muddatli tushkunlik)" },
      { en: "thrilled", uz: "o'ta to'lqinlangan, zavqqa to'lgan (kutilgan va juda yoqimli hodisaga keskin ijobiy reaksiya)" },
      { en: "furious", uz: "qahr-g'azabga to'lgan (kutilmagan qo'pollik yoki nosozlikka keskin norozilik ifodasi)" }
    ]
  },
  {
    id: "c1-like-dislike-and-desire",
    level: "C1",
    icon: "🔥",
    title: "Captivation, visceral revulsion, formal desire and poetic longing",
    uzTitle: "Maftunlik, keskin jirkanish, rasmiy xohish va poetik sog'inch",
    words: [
      { en: "captivate", uz: "butunlay rom etmoq / o'ziga asir etmoq (nigoh, ovoz yoki joziba bilan kuchli maftun qilish)" },
      { en: "loathe", uz: "qattiq yomon ko'rmoq / nafratlanmoq ('dislike'ning juda kuchli ifodasi; ot yoki '-ing' bilan)" },
      { en: "detest", uz: "nihoyatda yomon ko'rmoq / hazar qilmoq (odam, odat yoki holatga kuchli nafrat)" },
      { en: "despise", uz: "nafrat bilan qaramaslik / past ko'rmoq (xulq-atvor yoki shaxsga nisbatan chuqur nafrat)" },
      { en: "repel", uz: "jirkanchlik bilan itarmoq / ko'ngilni sovutmoq (xulq-atvor orqali odamlarni o'zidan uzoqlashtirish)" },
      { en: "revolt", uz: "qattiq jirkantirmoq / g'azab bilan nafrat uyg'otmoq (nutq yoki xatti-harakatdan keskin jirkanish)" },
      { en: "desire", uz: "xohlamoq / kuchli istak yoki mayl (rasmiy fe'l yoki ot; jinsiy istak yoki chuqur orzu)" },
      { en: "yearn for", uz: "zor bo'lib sog'inmoq / iltijo bilan orzu qilmoq ('long for'ning poetik va chuqurroq shakli)" }
    ]
  },
  {
    id: "c1-speaking",
    level: "C1",
    icon: "✍️",
    title: "Firm assertions, expressions of despair, speech impediments and narrative adverbs",
    uzTitle: "Qat'iy tasdiqlar, umidsizlik ifodalari, nutq xususiyatlari va badiiy ravishlar",
    words: [
      { en: "maintain (that)", uz: "qat'iy ishonch bilan tasdiqlamoq / o'z fikrida qat'iy turmoq (ishonchli da'vo yoki pozitsiya)" },
      { en: "groan (that)", uz: "ingramoq / og'ir oh tortib gapirmoq (umidsizlik, dard yoki og'ir ahvolni ifodalab)" },
      { en: "speech impediment", uz: "nutq nuqsoni (duduqlanish yoki talaffuzdagi fiziologik/nevrologik qiyinchilik)" },
      { en: "reluctantly", uz: "istamay, ikkilanib / xohlamasdan (qarshilik yoki ikkilanish bilan harakat qilishni bildiruvchi ravish)" },
      { en: "bitterly", uz: "chuqur ranjish va g'azab bilan / achchiq ohangda (adolatparvarlik yoki og'riqli e'tiroz ravishi)" }
    ]
  },
  {
    id: "c1-the-six-senses",
    level: "C1",
    icon: "🔮",
    title: "Extrasensory phenomena, pungent/putrid odours and sense-verb adjectives",
    uzTitle: "G'ayritabiiy sezgilar, o'tkir/chirigan hidlar va tuyg'u fe'llari bilan sifat qo'llash",
    words: [
      { en: "sixth sense / extrasensory perception", uz: "oltinchi his / hissiyotdan tashqari idrok (oddiy besh tuyg'udan mustaqil sezgi)" },
      { en: "foul-smelling / putrid / musty / pungent", uz: "sassiq, badbo'y / chirigan, aynigan / dim va namlikdan eski hidli / o'tkir, ko'pincha noxush hidli" },
      { en: "aromatic", uz: "xushbo'y, aromatik (yoqimli va o'ziga xos hidga ega)" },
      { en: "telepathy", uz: "telepatiya (masofada turib boshqaning tuyg'u yoki fikrini his qilish)" },
      { en: "premonition", uz: "yomon yoki muhim voqea sodir bo'lishidan oldin ichki sezgi bilan bilish" }
    ]
  },
  {
    id: "c1-what-your-body-does",
    level: "C1",
    icon: "🩺",
    title: "Stomach rumbles, formal perspiration and breathing noun/verb distinctions",
    uzTitle: "Qorin quruldashi, rasmiy terlash atamasi va nafas olish so'z shakllari",
    words: [
      { en: "rumble", uz: "quruldamoq / g'uldirab ovoz chiqarmoq (oshqozonning ochlik yoki hazm jarayonidagi ovozi)" },
      { en: "perspire / perspiration", uz: "terlamoq / ter ajralishi ('sweat'ning rasmiyroq sinonimi; ot shakli 'perspiration')" },
      { en: "breathe / breath", uz: "nafas olmoq (fe'l /briːð/) / nafas (ot /breθ/ — talaffuz va yozuv farqiga e'tibor)" }
    ]
  },
  {
    id: "c1-praising-and-criticising",
    level: "C1",
    icon: "🧐",
    title: "Critical appraisal, acclaim, medical severity and nuanced critique",
    uzTitle: "Tanqidiy tahlil, e'tirof, og'ir holat va nozik tanqidiy atamalar",
    words: [
      { en: "critical appraisal", uz: "tanqidiy tahlil yoki baholash (asar, matn yoki tadqiqotga chuqur fikr bildirish)" },
      { en: "critical acclaim", uz: "mutaxassislar/tanqidchilar e'tirofi (film yoki asarning yuqori baholanishi)" },
      { en: "critically acclaimed", uz: "tanqidchilar tomonidan yuksak e'tirof etilgan" },
      { en: "critical condition", uz: "o'ta og'ir holat (hayot uchun xavfli jarohat yoki kasallik holati)" },
      { en: "critically", uz: "hal qiluvchi darajada / tanqidiy jihatdan / og'ir darajada (ko'p ma'noli ravish)" }
    ]
  },
  {
    id: "c1-emotions-and-moods",
    level: "C1",
    icon: "⚡",
    title: "Colloquial outbursts, extreme illness idioms and intense fright metaphors",
    uzTitle: "Keskin hissiy portlashlar, og'ir holat iboralari va kuchli qo'rquv metaforalari",
    words: [
      { en: "like a bear with a sore head", uz: "tish og'rig'iga uchragan ayiqdek / haddan tashqari asabiy va jizzaki (norasmiy)" },
      { en: "throw a wobbly", uz: "qattiq g'azablanib xafa bo'lmoq / asabiy portlash qilmoq (britancha norasmiy)" },
      { en: "at death's door", uz: "o'lim yoqasida / juda og'ir kasal yoki holsiz" },
      { en: "scared out of one's wits", uz: "aqldan ozgudek qo'rqib ketgan / qattiq vahimaga tushgan" }
    ]
  },
  {
    id: "c1-commenting-on-problematic-situations",
    level: "C1",
    icon: "🎯",
    title: "Deprivation, bold confrontation, de-escalation and nuanced problem framing",
    uzTitle: "Mahrum bo'lish, muammoni yuzma-yuz yechish, vaziyatni yumshatish va nozik ifodalar",
    words: [
      { en: "deprive / deprivation", uz: "mahrum qilmoq (qadrli narsani tortib olmoq) / mahrumlik yoki yo'qotish holati" },
      { en: "take the bull by the horns", uz: "muammoni mardlarcha qarshi olmoq / tavakkal qilib hal qilishga kirishmoq" },
      { en: "pour oil on troubled waters", uz: "vaziyatni yumshatmoq, tinchlantirmoq (mojaroni bosadigan so'z yoki harakat qilish)" },
      { en: "intensely annoying", uz: "nihoyatda g'ashga teguvchi / kuchli bezovtalik uyg'otuvchi" }
    ]
  },
  {
    id: "c1-number-quantity-degree-and-intensity",
    level: "C1",
    icon: "📈",
    title: "Formal quantity adjectives, scores/plurality nuances and strict intensity collocations",
    uzTitle: "Rasmiy miqdor sifatlari, 'scores of' nozikliklari va qat'iy daraja kollokatsiyalari",
    words: [
      { en: "minute (/maɪˈnjuːt/)", uz: "nihoyatda kichik, mikroskopik darajadagi (rasmiy; talaffuziga e'tibor bering)" },
      { en: "significant", uz: "e'tiborga molik, sezilarli darajada katta (ko'pincha tahlil va xulosalarda)" },
      { en: "substantial", uz: "salmoqli, ancha katta (mablag' yoki hajm haqida rasmiy ifoda)" },
      { en: "scores of", uz: "o'nlab, ko'plab odamlar/narsalar ('score' 20 yoki taxminan 20; 'scores of' ko'p sonni bildiradi, odatda rasmiy)" },
      { en: "utter", uz: "mutlaq, to'la ('nonsense', 'contempt', 'silence', 'confusion', 'chaos', 'despair' kabi kuchli otlar bilan)" },
      { en: "total disbelief / total ban", uz: "mutlaq ishonmaslik / to'liq taqiq ('total' bilan eng ko'p birikadigan otlar)" },
      { en: "wholly", uz: "butunlay, tamoman ('dependent', 'inadequate', 'unacceptable' kabi sifatlar bilan)" }
    ]
  },
  {
    id: "c1-numbers-and-shapes",
    level: "C1",
    icon: "🌐",
    title: "Semi-circles, hemispheres, multi-digit grouping and intonation phrasing",
    uzTitle: "Yarim doiralar, yarim sharlar, katta sonlarni guruhlash va intonatsiya qoidalari",
    words: [
      { en: "semi-circle", uz: "yarim doira / yarim aylana (diametr doirani ikkiga bo'lganda hosil bo'ladigan ikki qism)" },
      { en: "hemisphere", uz: "yarim shar / yarim sfera (sharning ikki yarmidan biri)" },
      { en: "double / oh (in phone numbers)", uz: "ketma-ket bir xil raqam ('double two') / telefon raqamida '0' ni o'qish ('oh')" },
      { en: "rising / falling intonation (in numbers)", uz: "ko'tariluvchi / pasayuvchi intonatsiya (uzun sonni uch xonali guruhlab aytishda tugashni bildirish)" }
    ]
  },
  {
    id: "c1-time",
    level: "C1",
    icon: "⌛",
    title: "Historical eras, temporary spells, elapsed time and brief duration adjectives",
    uzTitle: "Tarixiy eralar, qisqa muddatli davrlar, o'tgan vaqt va qisqa davomiylik sifatlari",
    words: [
      { en: "era", uz: "era, davr (o'nlab yillar yoki undan ham ko'proq davom etadigan muhim tarixiy davr)" },
      { en: "spell", uz: "qisqa va noaniq muddat (masalan, issiq ob-havo yoki shifoxonada yotish davri)" },
      { en: "elapse", uz: "o'tmoq, o'tib ketmoq (vaqt haqida rasmiy fe'l; odatda mukammal yoki o'tgan zamonda, ravishsiz)" },
      { en: "momentary", uz: "bir lahzalik, juda qisqa muddatli (masalan, elektr quvvatining qisqa uzilishi)" },
      { en: "fleeting", uz: "tez o'tib ketuvchi, bir zumlik (masalan, o'tib ketayotgan mashinadagi odamni bir zum ko'rish)" }
    ]
  },
  {
    id: "c1-distances-and-dimensions",
    level: "C1",
    icon: "🧭",
    title: "Abstract breadth, lengthy processes, emotional heightening and expansion/contraction",
    uzTitle: "Mavhum kenglik, cho'zilgan jarayonlar, hislarni kuchaytirish va kengayish/torayish",
    words: [
      { en: "breadth (of knowledge)", uz: "kenglik, qamrov chuqurligi (odatda mavhum tushunchalar yoki bilim doirasiga nisbatan)" },
      { en: "lengthy", uz: "uzoq davom etadigan, cho'zilgan (odatda vaqtga nisbatan va biroz salbiy tusda, masalan, viza olish jarayoni)" },
      { en: "broaden (experience)", uz: "kengaytirmoq, boyitmoq (odatda tajriba yoki dunyoqarash kabi mavhum kontekstlarda)" },
      { en: "heighten", uz: "kuchaytirmoq, keskinlashtirmoq (odatda faqat his-tuyg'u va emotsiyalarga nisbatan, masalan, sirli kayfiyat)" },
      { en: "expand / contract", uz: "kengaymoq, o'smoq (masalan, biznesning o'sishi) / qisqarmoq, toraymoq ('expand'ning zidi)" }
    ]
  },
  {
    id: "c1-obligation-need-possibility-and-probability",
    level: "C1",
    icon: "🏛️",
    title: "Legal liability, exemption, formal need/lack and inevitability",
    uzTitle: "Huquqiy javobgarlik, ozod etilish, rasmiy ehtiyoj/tanqislik va muqarrarlik",
    words: [
      { en: "liable (/ˈlaɪəbl/)", uz: "javobgar, majburiyat oluvchi (zarar yoki to'lov uchun huquqiy/rasmiy javobgarlik)" },
      { en: "exempt (from)", uz: "ozod etilgan, majburiyatdan xoli (soliq yoki majburiy vazifadan istisno qilingan)" },
      { en: "a need for (sth)", uz: "biror narsaga ehtiyoj borligi ('need' ortidan 'of' emas, 'for' ishlatiladi; rasmiyroq tusda)" },
      { en: "through lack of", uz: "yetishmasligi sababli / tanqisligi tufayli (rasmiy sabab ifodasi)" },
      { en: "inevitable", uz: "muqarrar, qochib qutulib bo'lmaydigan (sodir bo'lishi aniq bo'lgan holat)" }
    ]
  },
  {
    id: "c1-sound-and-light",
    level: "C1",
    icon: "🌑",
    title: "Sombre atmospheres, subtle acoustic nuances and figurative light/darkness",
    uzTitle: "Salobatli/qorong'i muhit, nozik tovush tavsiflari va ko'chma yorug'lik/zulmat ma'nolari",
    words: [
      { en: "sombre (/ˈsɒmbə/)", uz: "jiddiy, salobatli va qorong'i (masalan, qalin to'q pardali xona)" },
      { en: "rustle (/ˈrʌsəl/)", uz: "yengil shitirlash yoki shitirlamoq (quruq barglar yoki paket tovushi; talaffuziga e'tibor bering)" },
      { en: "glowing (with pleasure)", uz: "quvonchdan nur sochayotgan / porlagan (his-tuyg'udan yuz ifodasining o'zgarishi)" }
    ]
  },
  {
    id: "c1-possession-and-giving",
    level: "C1",
    icon: "📜",
    title: "Legal estate, proprietors, contributions, catering to needs and allocation",
    uzTitle: "Meros mulki, mulkdorlar, hissalar, ehtiyojni qondirish va taqsimlash",
    words: [
      { en: "estate (upon death)", uz: "meros mulki, vafot etgan shaxsning barcha boyligi va mulki" },
      { en: "proprietor (/prəˈpraɪətə/)", uz: "mulkdor, xo'jayin (do'kon yoki biznes egasi; 'owner'ning rasmiy shakli)" },
      { en: "contribute", uz: "hissa qo'shmoq, mablag' yoki yordam bermoq (jamg'arma yoki umumiy ishga)" },
      { en: "cater for", uz: "ehtiyojini ta'minlamoq, xizmat ko'rsatmoq (muayyan guruh yoki sonli odamlarga xizmat qilish)" },
      { en: "allocate", uz: "ajratmoq, taqsimlamoq (xona, vaqt, mablag' yoki vazifani aniq belgilab berish)" }
    ]
  },
  {
    id: "c1-movement-and-speed",
    level: "C1",
    icon: "🍃",
    title: "Fluttering/stirring motions, dawdling, plodding and scientific velocity",
    uzTitle: "Hilpirash/shitirlash, imillash, og'ir qadam tashlash va ilmiy tezlik atamasi",
    words: [
      { en: "flutter", uz: "shamolda yengil va muloyim hilpiramoq (masalan, bayroq)" },
      { en: "stir (/stɜːd/)", uz: "biroz qimirlamoq yoki shitirlamoq (engil shabadada barglar)" },
      { en: "dawdle (/ˈdɔːdlɪŋ/)", uz: "imillamoq, keragidan sekin harakat qilmoq (kechikish xavfi bor paytda)" },
      { en: "plod", uz: "og'ir va ko'pincha charchagan holda qadam tashlab yurmoq (masalan, yo'lda ketayotgan eshak)" },
      { en: "velocity (/vəˈlɒsɪti/)", uz: "tezlik, vektor tezligi (texnik va ilmiy kontekstlarda qo'llanadigan atama)" }
    ]
  },
  {
    id: "c1-texture-brightness-weight-and-density",
    level: "C1",
    icon: "🪨",
    title: "Coarse, jagged, dense/sparse vegetation and cumbersome luggage",
    uzTitle: "Dag'al qumdek, o'tkir qirrali, zich/siyrak o'simlik qoplami va noqulay og'ir yuk",
    words: [
      { en: "coarse (/kɔːs/)", uz: "dag'al, mayda donador (masalan, qum; silliq emas)" },
      { en: "jagged (/ˈdʒæɡɪd/)", uz: "o'tkir, notekis va tishli qirrali (singan shisha yoki metall qirrasi)" },
      { en: "dense / sparse", uz: "zich, qalin (masalan, o'simliklar yoki o'rmon) / siyrak ('dense'ning zidi)" },
      { en: "cumbersome (/ˈkʌmbəsəm/)", uz: "og'ir, katta va olib yurishga noqulay (qiyin, katta va og'ir buyum)" }
    ]
  },
  {
    id: "c1-success-failure-and-difficulty",
    level: "C1",
    icon: "🚀",
    title: "Accomplishing, attaining, securing, fulfilling obligations and formal word forms",
    uzTitle: "Komil bajarish, yuksak darajaga yetish, qo'lga kiritish, majburiyatni bajarish va rasmiy shakllar",
    words: [
      { en: "accomplish (/əˈkɒmplɪʃt/) / accomplishment", uz: "muvaffaqiyatli yakunlamoq, amalga oshirmoq (rasmiyroq) / yutuq, mahorat ('accomplished' — mohir, yetuk)" },
      { en: "attain / attainment / attainable", uz: "erishmoq, yetishmoq (ambitsiya yoki maqsadga) / erishilgan daraja yoki yutuq / erishish mumkin bo'lgan" },
      { en: "secure (an agreement)", uz: "qo'lga kiritmoq, kafolatlab olmoq (masalan, kelishuvni)" },
      { en: "fulfil / fulfilment / fulfilling", uz: "bajarmoq, ro'yobga chiqarmoq (ambitsiya, orzu yoki majburiyatni) / bajarilish, qoniqish / ruhiy qoniqish beruvchi" }
    ]
  },
  /*---------------------------------------------collacation--start------------------------------------------------*/
  /*------------------------------collacations-a1-start-------------------------------*/
  {
    type: "collocation",
    id: "a1-daily-routines",
    level: "A1",
    icon: "🌅",
    title: "Daily Routines",
    uzTitle: "Kundalik tartib va odatiy mashg'ulotlar",
    words: [
      { en: "wake up early", uz: "erta uyg'onmoq" },
      { en: "get up late", uz: "kech turmoq" },
      { en: "make the bed", uz: "o'rinni yig'ishtirmoq" },
      { en: "brush your teeth", uz: "tishlaringni yuvmoq" },
      { en: "wash your face", uz: "yuzingni yuvmoq" },
      { en: "take a shower", uz: "dush qabul qilmoq" },
      { en: "get dressed", uz: "kiyinmoq" },
      { en: "have breakfast", uz: "nonushta qilmoq" },
      { en: "go to work", uz: "ishga bormoq" },
      { en: "come home", uz: "uyga qaytmoq" },
      { en: "watch TV", uz: "televizor ko'rmoq" },
      { en: "go to bed", uz: "uxlash uchun yotmoq" }
    ]
  },
  {
    id: "a1-food-and-drinks",
    type: "collocation",
    level: "A1",
    icon: "🍎",
    title: "Food and Drinks",
    uzTitle: "Oziq-ovqat va ichimliklar",
    words: [
      { en: "eat breakfast", uz: "nonushta qilmoq" },
      { en: "have lunch", uz: "tushlik qilmoq" },
      { en: "have dinner", uz: "kechki ovqatlanmoq" },
      { en: "drink water", uz: "suv ichmoq" },
      { en: "make tea", uz: "choy damlamoq" },
      { en: "cook dinner", uz: "kechki ovqat tayyorlamoq" },
      { en: "eat fresh fruit", uz: "yangi uzilgan mevalarni yemoq" },
      { en: "drink milk", uz: "sut ichmoq" },
      { en: "buy food", uz: "oziq-ovqat sotib olmoq" },
      { en: "order food", uz: "ovqat buyurtma qilmoq" },
      { en: "wash vegetables", uz: "sabzavotlarni yuvmoq" },
      { en: "set the table", uz: "dasturxon yozmoq" }
    ]
  },
  {
    id: "a1-family-and-home",
    type: "collocation",
    level: "A1",
    icon: "🏡",
    title: "Family and Home",
    uzTitle: "Oila va uy",
    words: [
      { en: "have a brother", uz: "aka yoki ukasi bo'lmoq" },
      { en: "have a sister", uz: "opa yoki singlisi bo'lmoq" },
      { en: "live with parents", uz: "ota-onasi bilan yashamoq" },
      { en: "visit grandparents", uz: "bobo-buvisini ko'rgani bormoq" },
      { en: "spend time together", uz: "birga vaqt o'tkazmoq" },
      { en: "clean the house", uz: "uyni tozalamoq" },
      { en: "wash the dishes", uz: "idishlarni yuvmoq" },
      { en: "tidy your room", uz: "xonangni tartibga keltirmoq" },
      { en: "open the window", uz: "derazani ochmoq" },
      { en: "close the door", uz: "eshikni yopmoq" },
      { en: "turn on the light", uz: "chiroqni yoqmoq" },
      { en: "sit on the sofa", uz: "divanda o'tirmoq" }
    ]
  },
  {
    id: "a1-school-and-learning",
    type: "collocation",
    level: "A1",
    icon: "📚",
    title: "School and Learning",
    uzTitle: "Maktab va ta'lim",
    words: [
      { en: "go to school", uz: "maktabga bormoq" },
      { en: "study English", uz: "ingliz tilini o'rganmoq" },
      { en: "learn new words", uz: "yangi so'zlarni o'rganmoq" },
      { en: "read a book", uz: "kitob o'qimoq" },
      { en: "write a sentence", uz: "gap yozmoq" },
      { en: "do homework", uz: "uy vazifasini bajarmoq" },
      { en: "ask a question", uz: "savol bermoq" },
      { en: "answer a question", uz: "savolga javob bermoq" },
      { en: "take a test", uz: "test topshirmoq" },
      { en: "pass an exam", uz: "imtihondan o'tmoq" },
      { en: "make a mistake", uz: "xato qilmoq" },
      { en: "listen to the teacher", uz: "o'qituvchini tinglamoq" }
    ]
  },
  {
    id: "a1-clothes-and-appearance",
    type: "collocation",
    level: "A1",
    icon: "👕",
    title: "Clothes and Appearance",
    uzTitle: "Kiyim-kechak va tashqi ko'rinish",
    words: [
      { en: "wear a shirt", uz: "ko'ylak kiymoq" },
      { en: "put on a jacket", uz: "kurtka kiymoq" },
      { en: "take off your shoes", uz: "oyoq kiyimingni yechmoq" },
      { en: "wear jeans", uz: "jinsi shim kiymoq" },
      { en: "buy new clothes", uz: "yangi kiyimlar sotib olmoq" },
      { en: "try on clothes", uz: "kiyimlarni kiyib ko'rmoq" },
      { en: "wear comfortable shoes", uz: "qulay oyoq kiyim kiymoq" },
      { en: "get dressed", uz: "kiyinmoq" },
      { en: "change clothes", uz: "kiyim almashtirmoq" },
      { en: "have long hair", uz: "uzun sochli bo'lmoq" },
      { en: "look good", uz: "yaxshi ko'rinmoq" },
      { en: "wear glasses", uz: "ko'zoynak taqmoq" }
    ]
  },
  {
    id: "a1-people-and-feelings",
    type: "collocation",
    level: "A1",
    icon: "😊",
    title: "People and Feelings",
    uzTitle: "Odamlar va his-tuyg'ular",
    words: [
      { en: "be happy", uz: "xursand bo'lmoq" },
      { en: "feel sad", uz: "xafa bo'lmoq" },
      { en: "feel tired", uz: "charchagan his qilmoq" },
      { en: "feel hungry", uz: "qorni ochmoq" },
      { en: "feel thirsty", uz: "chanqamoq" },
      { en: "have a friend", uz: "do'sti bo'lmoq" },
      { en: "meet new people", uz: "yangi odamlar bilan tanishmoq" },
      { en: "help a friend", uz: "do'stiga yordam bermoq" },
      { en: "smile at someone", uz: "birovga tabassum qilmoq" },
      { en: "say hello", uz: "salomlashmoq" },
      { en: "be kind", uz: "mehribon bo'lmoq" },
      { en: "look happy", uz: "xursand ko'rinmoq" }
    ]
  },
  {
    id: "a1-time-and-weather",
    type: "collocation",
    level: "A1",
    icon: "🌤️",
    title: "Time and Weather",
    uzTitle: "Vaqt va ob-havo",
    words: [
      { en: "early in the morning", uz: "ertalab barvaqt" },
      { en: "late at night", uz: "tunda kech" },
      { en: "in the afternoon", uz: "tushdan keyin" },
      { en: "at the weekend", uz: "dam olish kunlarida" },
      { en: "every day", uz: "har kuni" },
      { en: "have free time", uz: "bo'sh vaqtga ega bo'lmoq" },
      { en: "good weather", uz: "yaxshi ob-havo" },
      { en: "bad weather", uz: "yomon ob-havo" },
      { en: "heavy rain", uz: "kuchli yomg'ir" },
      { en: "strong wind", uz: "kuchli shamol" },
      { en: "hot weather", uz: "issiq ob-havo" },
      { en: "cold weather", uz: "sovuq ob-havo" }
    ]
  },
  {
    id: "a1-shopping-and-money",
    type: "collocation",
    level: "A1",
    icon: "🛍️",
    title: "Shopping and Money",
    uzTitle: "Xaridlar va pul",
    words: [
      { en: "go shopping", uz: "xarid qilishga bormoq" },
      { en: "buy something", uz: "biror narsa sotib olmoq" },
      { en: "pay in cash", uz: "naqd pulda to'lamoq" },
      { en: "pay by card", uz: "karta orqali to'lamoq" },
      { en: "spend money", uz: "pul sarflamoq" },
      { en: "save money", uz: "pul tejamoq" },
      { en: "good price", uz: "yaxshi narx" },
      { en: "high price", uz: "yuqori narx" },
      { en: "cheap clothes", uz: "arzon kiyimlar" },
      { en: "shopping bag", uz: "xarid sumkasi" },
      { en: "try it on", uz: "uni kiyib ko'rmoq" },
      { en: "get a discount", uz: "chegirma olmoq" }
    ]
  },
  {
    id: "a1-travel-and-transport",
    type: "collocation",
    level: "A1",
    icon: "🚌",
    title: "Travel and Transport",
    uzTitle: "Sayohat va transport",
    words: [
      { en: "go by bus", uz: "avtobusda bormoq" },
      { en: "go by train", uz: "poyezdda bormoq" },
      { en: "take a taxi", uz: "taksiga o'tirmoq" },
      { en: "catch a bus", uz: "avtobusga ulgurmoq" },
      { en: "miss the bus", uz: "avtobusga kechikmoq" },
      { en: "buy a ticket", uz: "chipta sotib olmoq" },
      { en: "book a hotel", uz: "mehmonxonani band qilmoq" },
      { en: "visit a city", uz: "shaharga tashrif buyurmoq" },
      { en: "travel abroad", uz: "chet elga sayohat qilmoq" },
      { en: "go on holiday", uz: "ta'tilga bormoq" },
      { en: "carry a bag", uz: "sumka ko'tarib yurmoq" },
      { en: "arrive on time", uz: "o'z vaqtida yetib kelmoq" }
    ]
  },
  {
    id: "a1-health-and-body",
    type: "collocation",
    level: "A1",
    icon: "🏥",
    title: "Health and Body",
    uzTitle: "Salomatlik va tana",
    words: [
      { en: "feel sick", uz: "o'zini kasal his qilmoq" },
      { en: "have a headache", uz: "boshi og'rimoq" },
      { en: "have a toothache", uz: "tishi og'rimoq" },
      { en: "have a cold", uz: "shamollagan bo'lmoq" },
      { en: "take medicine", uz: "dori ichmoq" },
      { en: "drink hot tea", uz: "issiq choy ichmoq" },
      { en: "go to the doctor", uz: "shifokorga bormoq" },
      { en: "see a dentist", uz: "tish shifokoriga ko'rinmoq" },
      { en: "get some rest", uz: "biroz dam olmoq" },
      { en: "feel better", uz: "o'zini yaxshiroq his qilmoq" },
      { en: "wash your hands", uz: "qo'llaringni yuvmoq" },
      { en: "keep fit", uz: "jismoniy holatini yaxshi saqlamoq" }
    ]
  },
  {
    id: "a1-work-and-jobs",
    type: "collocation",
    level: "A1",
    icon: "💼",
    title: "Work and Jobs",
    uzTitle: "Ish va kasblar",
    words: [
      { en: "find a job", uz: "ish topmoq" },
      { en: "get a job", uz: "ishga kirmoq" },
      { en: "go to work", uz: "ishga bormoq" },
      { en: "start work", uz: "ishni boshlamoq" },
      { en: "finish work", uz: "ishni tugatmoq" },
      { en: "work full-time", uz: "to'liq stavkada ishlamoq" },
      { en: "work part-time", uz: "yarim stavkada ishlamoq" },
      { en: "work from home", uz: "uydan ishlamoq" },
      { en: "earn money", uz: "pul topmoq" },
      { en: "help customers", uz: "mijozlarga yordam bermoq" },
      { en: "meet a manager", uz: "menejer bilan uchrashmoq" },
      { en: "take a break", uz: "tanaffus qilmoq" }
    ]
  },
  {
    id: "a1-communication-and-technology",
    type: "collocation",
    level: "A1",
    icon: "📱",
    title: "Communication and Technology",
    uzTitle: "Muloqot va texnologiya",
    words: [
      { en: "make a phone call", uz: "telefon orqali qo'ng'iroq qilmoq" },
      { en: "send a message", uz: "xabar yubormoq" },
      { en: "receive a message", uz: "xabar qabul qilmoq" },
      { en: "answer the phone", uz: "telefon qo'ng'irog'iga javob bermoq" },
      { en: "call a friend", uz: "do'stiga qo'ng'iroq qilmoq" },
      { en: "send an email", uz: "elektron xat yubormoq" },
      { en: "check your phone", uz: "telefoningni tekshirmoq" },
      { en: "use the internet", uz: "internetdan foydalanmoq" },
      { en: "take a photo", uz: "suratga olmoq" },
      { en: "watch a video", uz: "video tomosha qilmoq" },
      { en: "listen to music", uz: "musiqa tinglamoq" },
      { en: "turn off your phone", uz: "telefoningni o'chirmoq" }
    ]
  },
  /*------------------------------collacations-a1-end---------------------------------*/
  /*------------------------------collacations-a2-start-------------------------------*/
  {
    id: "a2-travel-planning",
    type: "collocation",
    level: "A2",
    icon: "✈️",
    title: "Travel Planning",
    uzTitle: "Sayohatni rejalashtirish",
    words: [
      { en: "plan a trip", uz: "sayohatni rejalashtirmoq" },
      { en: "book a flight", uz: "aviachipta band qilmoq" },
      { en: "choose a destination", uz: "sayohat manzilini tanlamoq" },
      { en: "make a booking", uz: "oldindan joy band qilmoq" },
      { en: "check travel dates", uz: "sayohat sanalarini tekshirmoq" },
      { en: "pack your suitcase", uz: "chamadoningni yig'moq" },
      { en: "prepare travel documents", uz: "sayohat hujjatlarini tayyorlamoq" },
      { en: "compare prices", uz: "narxlarni solishtirmoq" },
      { en: "book accommodation", uz: "turar joyni band qilmoq" },
      { en: "travel on a budget", uz: "cheklangan byudjet bilan sayohat qilmoq" },
      { en: "make travel arrangements", uz: "sayohatga oid tashkiliy ishlarni hal qilmoq" },
      { en: "look forward to a trip", uz: "sayohatni intiqlik bilan kutmoq" }
    ]
  },
  {
    id: "a2-airport-and-air-travel",
    type: "collocation",
    level: "A2",
    icon: "🛫",
    title: "Airport and Air Travel",
    uzTitle: "Aeroport va havo sayohati",
    words: [
      { en: "check in online", uz: "onlayn ro'yxatdan o'tmoq" },
      { en: "check in at the airport", uz: "aeroportda ro'yxatdan o'tmoq" },
      { en: "show your passport", uz: "pasportingizni ko'rsatmoq" },
      { en: "print a boarding pass", uz: "samolyotga chiqish talonini chop etmoq" },
      { en: "go through security", uz: "xavfsizlik tekshiruvidan o'tmoq" },
      { en: "pass passport control", uz: "pasport nazoratidan o'tmoq" },
      { en: "wait at the gate", uz: "chiqish darvozasi yonida kutmoq" },
      { en: "board the plane", uz: "samolyotga chiqmoq" },
      { en: "miss a flight", uz: "reysga ulgurmay qolmoq" },
      { en: "catch a connecting flight", uz: "keyingi ulanish reysiga ulgurmoq" },
      { en: "collect your luggage", uz: "yuklaringizni olib ketmoq" },
      { en: "experience a flight delay", uz: "parvozning kechikishi" }
    ]
  },
  {
    id: "a2-hotels-and-accommodation",
    type: "collocation",
    level: "A2",
    icon: "🏨",
    title: "Hotels and Accommodation",
    uzTitle: "Mehmonxonalar va turar joy",
    words: [
      { en: "book a hotel room", uz: "mehmonxona xonasini band qilmoq" },
      { en: "check into a hotel", uz: "mehmonxonaga joylashmoq" },
      { en: "check out of a hotel", uz: "mehmonxonadan chiqmoq" },
      { en: "stay overnight", uz: "bir kecha tunab qolmoq" },
      { en: "book a single room", uz: "bir kishilik xona band qilmoq" },
      { en: "book a double room", uz: "ikki kishilik xona band qilmoq" },
      { en: "order room service", uz: "xonaga xizmat ko'rsatishga buyurtma berish" },
      { en: "free breakfast", uz: "bepul nonushta" },
      { en: "request an extra bed", uz: "qo'shimcha yotoq so'rash " },
      { en: "speak to hotel staff", uz: "mehmonxona xodimlari bilan gaplashmoq" },
      { en: "ask for a room", uz: "xona so'ramoq" },
      { en: "pay the bill", uz: "hisobni to'lamoq" }
    ]
  },
  {
    id: "a2-restaurants-and-eating-out",
    type: "collocation",
    level: "A2",
    icon: "🍽️",
    title: "Restaurants and Eating Out",
    uzTitle: "Restoranlar va tashqarida ovqatlanish",
    words: [
      { en: "book a table", uz: "stolni oldindan band qilmoq" },
      { en: "order a meal", uz: "taom buyurtma qilmoq" },
      { en: "read the menu", uz: "menyuni o'qimoq" },
      { en: "ask for the menu", uz: "menyuni so'ramoq" },
      { en: "place an order", uz: "buyurtma bermoq" },
      { en: "main course", uz: "asosiy taom" },
      { en: "side dish", uz: "qo'shimcha garnir" },
      { en: "soft drink", uz: "alkogolsiz ichimlik" },
      { en: "special offer", uz: "maxsus taklif" },
      { en: "pay separately", uz: "alohida-alohida to'lamoq" },
      { en: "leave a tip", uz: "choychaqa qoldirmoq" },
      { en: "order food to take away", uz: "olib ketish uchun olmoq" }
    ]
  },
  {
    id: "a2-public-transport-and-commuting",
    type: "collocation",
    level: "A2",
    icon: "🚆",
    title: "Public Transport and Commuting",
    uzTitle: "Jamoat transporti va qatnov",
    words: [
      { en: "use public transport", uz: "jamoat transportidan foydalanmoq" },
      { en: "catch the morning train", uz: "ertalabki poyezdga ulgurmoq" },
      { en: "miss the last bus", uz: "oxirgi avtobusga kechikmoq" },
      { en: "wait for a train", uz: "poyezdni kutmoq" },
      { en: "get on the bus", uz: "avtobusga chiqmoq" },
      { en: "change trains", uz: "boshqa poyezdga o'tmoq" },
      { en: "buy a travel card", uz: "transport kartasini sotib olmoq" },
      { en: "pay the fare", uz: "yo'l haqini to'lamoq" },
      { en: "travel during rush hour", uz: "tig'iz vaqtda yo'lga chiqmoq" },
      { en: "avoid traffic jams", uz: "tirbandliklardan qochmoq" },
      { en: "get to work on time", uz: "ishga o'z vaqtida yetib bormoq" },
      { en: "daily commute", uz: "har kungi ishga qatnov" }
    ]
  },
  {
    id: "a2-work-and-career-development",
    type: "collocation",
    level: "A2",
    icon: "💼",
    title: "Work and Career Development",
    uzTitle: "Ish va kasbiy rivojlanish",
    words: [
      { en: "apply for a job", uz: "ishga ariza topshirmoq" },
      { en: "attend an interview", uz: "suhbatda qatnashmoq" },
      { en: "prepare a CV", uz: "rezyume tayyorlamoq" },
      { en: "gain work experience", uz: "ish tajribasiga ega bo'lmoq" },
      { en: "develop new skills", uz: "yangi ko'nikmalarni rivojlantirmoq" },
      { en: "get a promotion", uz: "lavozimda ko'tarilmoq" },
      { en: "work under pressure", uz: "bosim ostida ishlamoq" },
      { en: "meet a deadline", uz: "belgilangan muddatga ulgurmoq" },
      { en: "work as a team", uz: "jamoa bo'lib ishlamoq" },
      { en: "take responsibility", uz: "mas'uliyatni o'z zimmasiga olmoq" },
      { en: "earn a salary", uz: "maosh olmoq" },
      { en: "leave a job", uz: "ishdan ketmoq" }
    ]
  },
  {
    id: "a2-workplace-and-responsibilities",
    type: "collocation",
    level: "A2",
    icon: "🏢",
    title: "Workplace and Responsibilities",
    uzTitle: "Ish joyi va mas'uliyatlar",
    words: [
      { en: "arrive at work", uz: "ishga yetib kelmoq" },
      { en: "start work early", uz: "ishni erta boshlamoq" },
      { en: "finish work late", uz: "ishni kech tugatmoq" },
      { en: "follow instructions", uz: "ko'rsatmalarga amal qilmoq" },
      { en: "complete a task", uz: "vazifani bajarmoq" },
      { en: "take a break", uz: "tanaffus qilmoq" },
      { en: "keep the workplace clean", uz: "ish joyini toza saqlamoq" },
      { en: "help a colleague", uz: "hamkasbga yordam bermoq" },
      { en: "share responsibilities", uz: "mas'uliyatni o'zaro taqsimlamoq" },
      { en: "solve work-related problems", uz: "ishga oid muammolarni hal qilmoq" },
      { en: "report to a manager", uz: "menejerga hisobot bermoq" },
      { en: "work overtime", uz: "qo'shimcha ish vaqti ishlamoq" }
    ]
  },
  {
    id: "a2-money-and-banking",
    type: "collocation",
    level: "A2",
    icon: "💳",
    title: "Money and Banking",
    uzTitle: "Pul va bank xizmatlari",
    words: [
      { en: "pay by card", uz: "karta orqali to'lamoq" },
      { en: "pay in cash", uz: "naqd pulda to'lamoq" },
      { en: "use a debit card", uz: "debet kartadan foydalanmoq" },
      { en: "check your bank balance", uz: "bank hisobidagi mablag'ni tekshirmoq" },
      { en: "make a bank transfer", uz: "bank orqali pul o'tkazmoq" },
      { en: "receive a payment", uz: "to'lovni qabul qilmoq" },
      { en: "pay a service fee", uz: "xizmat haqini to'lamoq" },
      { en: "enter your PIN", uz: "PIN-kodingizni kiritmoq" },
      { en: "use an ATM", uz: "bankomatdan foydalanmoq" },
      { en: "open a savings account", uz: "jamg'arma hisob raqamini ochmoq" },
      { en: "check a bank statement", uz: "bank hisoboti bilan tanishmoq" },
      { en: "make a contactless payment", uz: "kontaktsiz to'lovni amalga oshirmoq" }
    ]
  },
  {
    id: "a2-health-and-pharmacy",
    type: "collocation",
    level: "A2",
    icon: "💊",
    title: "Health and Pharmacy",
    uzTitle: "Sog'liq va dorixona",
    words: [
      { en: "buy painkillers", uz: "og'riq qoldiruvchi dori sotib olmoq" },
      { en: "take your medicine regularly", uz: "dorini muntazam ichmoq" },
      { en: "follow the instructions", uz: "ko'rsatmalarga amal qilmoq" },
      { en: "read the medicine label", uz: "dori yorlig'ini o'qimoq" },
      { en: "check the expiry date", uz: "yaroqlilik muddatini tekshirmoq" },
      { en: "ask the pharmacist", uz: "farmatsevtdan so'ramoq" },
      { en: "get medicine without a prescription", uz: "retseptsiz dori olmoq" },
      { en: "buy cough syrup", uz: "yo'tal siropini sotib olmoq" },
      { en: "apply a cream", uz: "krem surtmoq" },
      { en: "take a tablet", uz: "tabletka ichmoq" },
      { en: "drink herbal tea", uz: "giyohli choy ichmoq" },
      { en: "keep medicine out of reach of children", uz: "dorilarni bolalar qo'li yetmaydigan joyda saqlamoq" }
    ]
  },
  {
    id: "a2-problems-and-emergencies",
    type: "collocation",
    level: "A2",
    icon: "🚨",
    title: "Problems and Emergencies",
    uzTitle: "Muammolar va favqulodda vaziyatlar",
    words: [
      { en: "have an accident", uz: "baxtsiz hodisaga uchramoq" },
      { en: "call the police", uz: "politsiyaga qo'ng'iroq qilmoq" },
      { en: "call an ambulance", uz: "tez yordam chaqirmoq" },
      { en: "ask for emergency help", uz: "favqulodda yordam so'ramoq" },
      { en: "report a problem", uz: "muammo haqida xabar bermoq" },
      { en: "lose your passport", uz: "pasportingizni yo'qotib qo'ymoq" },
      { en: "miss an important appointment", uz: "muhim uchrashuvga kechikmoq" },
      { en: "break down", uz: "buzilib qolmoq" },
      { en: "run out of battery", uz: "batareyasi tugab qolmoq" },
      { en: "get into trouble", uz: "muammoga duch kelmoq" },
      { en: "deal with an emergency", uz: "favqulodda vaziyatni hal qilmoq" },
      { en: "find a way out", uz: "chiqish yo'lini topmoq" }
    ]
  },
  {
    id: "a2-phone-and-communication",
    type: "collocation",
    level: "A2",
    icon: "📱",
    title: "Phone and Communication",
    uzTitle: "Telefon va muloqot",
    words: [
      { en: "make a phone call", uz: "telefon orqali qo'ng'iroq qilmoq" },
      { en: "answer the phone", uz: "telefon qo'ng'irog'iga javob bermoq" },
      { en: "hang up the phone", uz: "telefonni qo'yib qo'ymoq" },
      { en: "leave a voicemail", uz: "ovozli xabar qoldirmoq" },
      { en: "speak on the phone", uz: "telefonda gaplashmoq" },
      { en: "have a phone conversation", uz: "telefon orqali suhbatlashmoq" },
      { en: "call someone back", uz: "kimgadir qayta qo'ng'iroq qilmoq" },
      { en: "dial a number", uz: "raqamni termoq" },
      { en: "put someone on hold", uz: "kimnidir kutish rejimiga qo'ymoq" },
      { en: "have a poor connection", uz: "aloqa sifati yomon bo'lmoq" },
      { en: "lose the signal", uz: "signal yo'qolmoq" },
      { en: "charge your phone", uz: "telefonni quvvatlamoq" }
    ]
  },
  {
    id: "a2-relationships-and-socializing",
    type: "collocation",
    level: "A2",
    icon: "🤝",
    title: "Relationships and Socializing",
    uzTitle: "Munosabatlar va ijtimoiy muloqot",
    words: [
      { en: "make new friends", uz: "yangi do'stlar orttirmoq" },
      { en: "meet new people", uz: "yangi insonlar bilan tanishmoq" },
      { en: "spend time together", uz: "birga vaqt o'tkazmoq" },
      { en: "keep in touch", uz: "aloqada bo'lib turmoq" },
      { en: "get along with someone", uz: "kim bilandir yaxshi chiqishmoq" },
      { en: "have a good relationship", uz: "yaxshi munosabatda bo'lmoq" },
      { en: "invite someone over", uz: "kimnidir uyga taklif qilmoq" },
      { en: "accept an invitation", uz: "taklifni qabul qilmoq" },
      { en: "make friends with someone", uz: "kim bilandir do'stlashmoq" },
      { en: "spend time with family", uz: "oila bilan vaqt o'tkazmoq" },
      { en: "have a lot in common", uz: "ko'p umumiy jihatlarga ega bo'lmoq" },
      { en: "get to know someone", uz: "kimnidir yaqindan tanib bormoq" }
    ]
  },
  {
    id: "a2-technology-and-internet",
    type: "collocation",
    level: "A2",
    icon: "🌐",
    title: "Technology and Internet",
    uzTitle: "Texnologiya va internet",
    words: [
      { en: "visit a website", uz: "veb-saytga kirmoq" },
      { en: "search for information", uz: "ma'lumot qidirmoq" },
      { en: "watch online videos", uz: "onlayn videolar tomosha qilmoq" },
      { en: "stream a movie", uz: "filmni internet orqali tomosha qilmoq" },
      { en: "download a file", uz: "faylni yuklab olmoq" },
      { en: "upload a document", uz: "hujjatni internetga yuklamoq" },
      { en: "browse social media", uz: "ijtimoiy tarmoqlarni ko'zdan kechirmoq" },
      { en: "use a search engine", uz: "qidiruv tizimidan foydalanmoq" },
      { en: "visit an online store", uz: "onlayn do'konga kirmoq" },
      { en: "read online reviews", uz: "internetdagi sharhlarni o'qimoq" },
      { en: "access the internet", uz: "internetga kirish imkoniga ega bo'lmoq" },
      { en: "spend time online", uz: "internetda vaqt o'tkazmoq" }
    ]
  },
  {
    id: "a2-movies-tv-and-streaming",
    type: "collocation",
    level: "A2",
    icon: "🎬",
    title: "Movies, TV and Streaming",
    uzTitle: "Filmlar, televideniye va striming",
    words: [
      { en: "watch a movie", uz: "film tomosha qilmoq" },
      { en: "watch a TV series", uz: "serial tomosha qilmoq" },
      { en: "see a film", uz: "film ko'rmoq" },
      { en: "go to the cinema", uz: "kinoteatrga bormoq" },
      { en: "buy a cinema ticket", uz: "kinoteatr chiptasini sotib olmoq" },
      { en: "book cinema seats", uz: "kinoteatrdan joy band qilmoq" },
      { en: "play the main role", uz: "bosh qahramon rolini ijro etmoq" },
      { en: "star in a movie", uz: "filmda bosh rolni ijro etmoq" },
      { en: "follow the storyline", uz: "film voqealar rivojini kuzatmoq" },
      { en: "watch the latest episode", uz: "eng so'nggi qismni tomosha qilmoq" },
      { en: "recommend a movie", uz: "film tavsiya qilmoq" },
      { en: "be based on a true story", uz: "haqiqiy voqeaga asoslangan bo'lmoq" }
    ]
  },
  {
    id: "a2-music-and-events",
    type: "collocation",
    level: "A2",
    icon: "🎵",
    title: "Music and Events",
    uzTitle: "Musiqa va tadbirlar",
    words: [
      { en: "listen to live music", uz: "jonli musiqa tinglamoq" },
      { en: "play a musical instrument", uz: "musiqa asbobini chalmoq" },
      { en: "learn a new song", uz: "yangi qo‘shiq o‘rganmoq" },
      { en: "sing along to a song", uz: "qo‘shiqqa jo‘r bo‘lib kuylamoq" },
      { en: "go to a concert", uz: "konsertga bormoq" },
      { en: "go to a music festival", uz: "musiqa festivaliga bormoq" },
      { en: "buy concert tickets", uz: "konsert chiptalarini sotib olmoq" },
      { en: "perform on stage", uz: "sahnada chiqish qilmoq" },
      { en: "play in a band", uz: "musiqiy guruhda chalmoq" },
      { en: "organize an event", uz: "tadbir tashkil qilmoq" },
      { en: "take part in an event", uz: "tadbirda qatnashmoq" },
      { en: "make a playlist", uz: "qo‘shiqlar ro‘yxatini tuzmoq" }
    ]
  },
  {
    id: "a2-sports-and-fitness",
    type: "collocation",
    level: "A2",
    icon: "🏃",
    title: "Sports and Fitness",
    uzTitle: "Sport va jismoniy faollik",
    words: [
      { en: "do some exercise", uz: "mashq qilmoq" },
      { en: "go to the gym", uz: "sport zaliga bormoq" },
      { en: "work out regularly", uz: "muntazam shug‘ullanmoq" },
      { en: "play football", uz: "futbol o‘ynamoq" },
      { en: "go swimming", uz: "suzishga bormoq" },
      { en: "ride a bike", uz: "velosiped haydamoq" },
      { en: "lift weights", uz: "og‘irlik ko‘tarmoq" },
      { en: "do push-ups", uz: "otjimaniya qilmoq" },
      { en: "keep fit", uz: "jismoniy formani saqlamoq" },
      { en: "join a sports club", uz: "sport klubiga a’zo bo‘lmoq" },
      { en: "win a match", uz: "o‘yinda g‘alaba qozonmoq" },
      { en: "lose a game", uz: "o‘yinda mag‘lub bo‘lmoq" }
    ]
  },
  {
    id: "a2-environment-and-outdoors",
    type: "collocation",
    level: "A2",
    icon: "🌳",
    title: "Environment and Outdoors",
    uzTitle: "Atrof-muhit va ochiq havo",
    words: [
      { en: "protect the environment", uz: "atrof-muhitni himoya qilmoq" },
      { en: "save water", uz: "suvni tejamoq" },
      { en: "save energy", uz: "energiyani tejamoq" },
      { en: "recycle plastic bottles", uz: "plastik idishlarni qayta ishlamoq" },
      { en: "plant a tree", uz: "daraxt ekmoq" },
      { en: "pick up litter", uz: "yerda yotgan chiqindilarni yig‘moq" },
      { en: "throw rubbish away", uz: "axlatni tashlamoq" },
      { en: "go for a walk", uz: "sayrga chiqmoq" },
      { en: "spend time outdoors", uz: "ochiq havoda vaqt o‘tkazmoq" },
      { en: "go camping", uz: "chodirda dam olishga bormoq" },
      { en: "enjoy fresh air", uz: "toza havodan bahramand bo‘lmoq" },
      { en: "watch wild animals", uz: "yovvoyi hayvonlarni kuzatmoq" }
    ]
  },
  {
    id: "a2-experiences-and-future-plans",
    type: "collocation",
    level: "A2",
    icon: "✨",
    title: "Experiences and Future Plans",
    uzTitle: "Tajribalar va kelajak rejalari",
    words: [
      { en: "have a new experience", uz: "yangi tajribaga ega bo‘lmoq" },
      { en: "try something new", uz: "yangi narsani sinab ko‘rmoq" },
      { en: "learn from experience", uz: "tajribadan saboq olmoq" },
      { en: "make a plan", uz: "reja tuzmoq" },
      { en: "make a decision", uz: "qaror qabul qilmoq" },
      { en: "set a goal", uz: "maqsad qo‘ymoq" },
      { en: "make future plans", uz: "kelajak uchun rejalar tuzmoq" },
      { en: "look forward to something", uz: "biror narsani intiqlik bilan kutmoq" },
      { en: "hope to do something", uz: "biror ishni qilishga umid qilmoq" },
      { en: "plan to travel abroad", uz: "chet elga sayohat qilishni rejalashtirmoq" },
      { en: "achieve a goal", uz: "maqsadga erishmoq" },
      { en: "change your plans", uz: "rejalaringni o‘zgartirmoq" }
    ]
  },
  {
    id: "a2-city-life-and-directions",
    type: "collocation",
    level: "A2",
    icon: "🏙️",
    title: "City Life and Directions",
    uzTitle: "Shahar hayoti va yo'nalishlar",
    words: [
      { en: "ask for directions", uz: "yo'l-yo'riq so'ramoq" },
      { en: "give directions", uz: "yo'lni tushuntirib bermoq" },
      { en: "find your way", uz: "yo'lni topmoq" },
      { en: "get lost", uz: "adashib qolmoq" },
      { en: "turn left", uz: "chapga burilmoq" },
      { en: "turn right", uz: "o'ngga burilmoq" },
      { en: "go straight ahead", uz: "to'g'riga yurmoq" },
      { en: "cross the road", uz: "yo'lni kesib o'tmoq" },
      { en: "walk along the street", uz: "ko'cha bo'ylab yurmoq" },
      { en: "take the underground(metro)", uz: "metroga tushmoq" },
      { en: "get off the bus", uz: "avtobusdan tushmoq" },
      { en: "within walking distance", uz: "piyoda borish mumkin bo'lgan masofada" }
    ]
  },
  {
    id: "a2-food-preparation-and-cooking",
    type: "collocation",
    level: "A2",
    icon: "👨‍🍳",
    title: "Food Preparation and Cooking",
    uzTitle: "Ovqat tayyorlash va pishirish",
    words: [
      { en: "prepare a meal", uz: "ovqat tayyorlamoq" },
      { en: "follow a recipe", uz: "retseptga amal qilmoq" },
      { en: "cut into pieces", uz: "bo'laklarga kesmoq" },
      { en: "chop an onion", uz: "piyozni to'g'ramoq" },
      { en: "boil some water", uz: "suv qaynatmoq" },
      { en: "fry an egg", uz: "tuxum qovurmoq" },
      { en: "bake a cake", uz: "tort pishirmoq" },
      { en: "add some salt", uz: "biroz tuz qo'shmoq" },
      { en: "mix the ingredients", uz: "masalliqlarni aralashtirmoq" },
      { en: "heat the food", uz: "ovqatni isitmoq" },
      { en: "serve a meal", uz: "taomni dasturxonga tortmoq" },
      { en: "wash the dishes", uz: "idishlarni yuvmoq" }
    ]
  },
  {
    id: "a2-shopping-and-customer-service",
    type: "collocation",
    level: "A2",
    icon: "🛒",
    title: "Shopping and Customer Service",
    uzTitle: "Xaridlar va mijozlarga xizmat ko'rsatish",
    words: [
      { en: "go window shopping", uz: "do'konlarni aylanib, xarid qilmasdan tomosha qilmoq" },
      { en: "look for a product", uz: "mahsulot qidirmoq" },
      { en: "compare different brands", uz: "turli brendlarni solishtirmoq" },
      { en: "ask for a refund", uz: "pulni qaytarishni so'ramoq" },
      { en: "return an item", uz: "mahsulotni qaytarib bermoq" },
      { en: "exchange a product", uz: "mahsulotni almashtirmoq" },
      { en: "check the price tag", uz: "narx yorlig'ini tekshirmoq" },
      { en: "make a payment", uz: "to'lovni amalga oshirmoq" },
      { en: "offer a discount", uz: "chegirma taklif qilmoq" },
      { en: "customer service", uz: "mijozlarga xizmat ko'rsatish" },
      { en: "deal with customers", uz: "mijozlar bilan ishlamoq" },
      { en: "solve a problem", uz: "muammoni hal qilmoq" }
    ]
  },
  {
    id: "a2-money-and-personal-finance",
    type: "collocation",
    level: "A2",
    icon: "💳",
    title: "Money and Personal Finance",
    uzTitle: "Pul va shaxsiy moliya",
    words: [
      { en: "save up money", uz: "pul yig'moq" },
      { en: "spend money wisely", uz: "pulni oqilona sarflamoq" },
      { en: "manage your money", uz: "pulingni boshqarmoq" },
      { en: "set a budget", uz: "byudjet belgilamoq" },
      { en: "monthly expenses", uz: "oylik xarajatlar" },
      { en: "pay the rent", uz: "ijara haqini to'lamoq" },
      { en: "pay a bill", uz: "hisobni to'lamoq" },
      { en: "withdraw money", uz: "pul yechib olmoq" },
      { en: "deposit money", uz: "hisobga pul qo'ymoq" },
      { en: "open a bank account", uz: "bank hisob raqamini ochmoq" },
      { en: "borrow money", uz: "qarzga pul olmoq" },
      { en: "pay back a loan", uz: "qarzni qaytarmoq" }
    ]
  },
  {
    id: "a2-health-problems-and-medical-care",
    type: "collocation",
    level: "A2",
    icon: "🩺",
    title: "Health Problems and Medical Care",
    uzTitle: "Sog'liq muammolari va tibbiy yordam",
    words: [
      { en: "have a sore throat", uz: "tomoq og'rimoq" },
      { en: "have a high temperature", uz: "isitmasi baland bo'lmoq" },
      { en: "have a cough", uz: "yo'taldan qiynalmoq" },
      { en: "feel dizzy", uz: "boshi aylanmoq" },
      { en: "have a stomachache", uz: "qorni og'rimoq" },
      { en: "make an appointment", uz: "qabulga yozilmoq" },
      { en: "visit a doctor", uz: "shifokorga murojaat qilmoq" },
      { en: "describe your symptoms", uz: "alomatlaringni tushuntirmoq" },
      { en: "take your temperature", uz: "haroratingni o'lchamoq" },
      { en: "follow medical advice", uz: "shifokor tavsiyalariga amal qilmoq" },
      { en: "get a prescription", uz: "dori uchun retsept olmoq" },
      { en: "recover from an illness", uz: "kasallikdan tuzalmoq" }
    ]
  },
    {
    id: "a2-fitness-and-healthy-lifestyle",
    type: "collocation",
    level: "A2",
    icon: "💪",
    title: "Fitness and Healthy Lifestyle",
    uzTitle: "Fitnes va sog'lom turmush tarzi",
    words: [
      { en: "do regular exercise", uz: "muntazam mashq qilmoq" },
      { en: "go to the gym", uz: "sport zaliga bormoq" },
      { en: "lift weights", uz: "og'irlik ko'tarmoq" },
      { en: "build muscle", uz: "mushaklarni rivojlantirmoq" },
      { en: "stay in shape", uz: "jismoniy formani saqlamoq" },
      { en: "follow a healthy diet", uz: "sog'lom ovqatlanish tartibiga amal qilmoq" },
      { en: "get enough sleep", uz: "yetarlicha uxlamoq" },
      { en: "drink plenty of water", uz: "ko'p miqdorda suv ichmoq" },
      { en: "go for a walk", uz: "sayrga chiqmoq" },
      { en: "warm up before exercise", uz: "mashqdan oldin badan qizdirmoq" },
      { en: "take a rest day", uz: "mashqsiz dam olish kunini belgilamoq" },
      { en: "reach your fitness goals", uz: "fitnes maqsadlaringga erishmoq" }
    ]
  },
  {
    id: "a2-jobs-and-seasonal-work",
    type: "collocation",
    level: "A2",
    icon: "💼",
    title: "Jobs and Seasonal Work",
    uzTitle: "Ish va mavsumiy ishlar",
    words: [
      { en: "look for a job", uz: "ish qidirmoq" },
      { en: "find a job", uz: "ish topmoq" },
      { en: "apply for a position", uz: "lavozimga ariza topshirmoq" },
      { en: "work part-time", uz: "yarim stavkada ishlamoq" },
      { en: "work full-time", uz: "to'liq stavkada ishlamoq" },
      { en: "get a temporary job", uz: "vaqtinchalik ish topmoq" },
      { en: "work abroad", uz: "chet elda ishlamoq" },
      { en: "earn extra money", uz: "qo'shimcha pul ishlab topmoq" },
      { en: "work during the summer", uz: "yoz faslida ishlamoq" },
      { en: "sign an employment contract", uz: "mehnat shartnomasini imzolamoq" },
      { en: "receive a job offer", uz: "ish taklifini olmoq" },
      { en: "start a new job", uz: "yangi ish boshlamoq" }
    ]
  },
  {
    id: "a2-office-life-and-communication",
    type: "collocation",
    level: "A2",
    icon: "🖥️",
    title: "Office Life and Communication",
    uzTitle: "Ofis hayoti va muloqot",
    words: [
      { en: "attend a meeting", uz: "yig'ilishda qatnashmoq" },
      { en: "schedule a meeting", uz: "yig'ilish vaqtini belgilamoq" },
      { en: "take notes", uz: "qaydlar yozib olmoq" },
      { en: "share information", uz: "ma'lumot almashmoq" },
      { en: "send a report", uz: "hisobot yubormoq" },
      { en: "reply to an email", uz: "elektron xatga javob bermoq" },
      { en: "make a phone call", uz: "telefon orqali qo'ng'iroq qilmoq" },
      { en: "discuss a problem", uz: "muammoni muhokama qilmoq" },
      { en: "give feedback", uz: "fikr-mulohaza bildirmoq" },
      { en: "work on a project", uz: "loyiha ustida ishlamoq" },
      { en: "meet with a colleague", uz: "hamkasb bilan uchrashmoq" },
      { en: "finish a task", uz: "vazifani yakunlamoq" }
    ]
  },
  {
    id: "a2-customer-service-and-complaints",
    type: "collocation",
    level: "A2",
    icon: "🎧",
    title: "Customer Service and Complaints",
    uzTitle: "Mijozlarga xizmat va shikoyatlar",
    words: [
      { en: "answer a customer", uz: "mijozga javob bermoq" },
      { en: "handle a complaint", uz: "shikoyatni ko'rib chiqmoq" },
      { en: "make a complaint", uz: "shikoyat qilmoq" },
      { en: "ask for help", uz: "yordam so'ramoq" },
      { en: "provide information", uz: "ma'lumot taqdim etmoq" },
      { en: "offer a solution", uz: "yechim taklif qilmoq" },
      { en: "deal with a problem", uz: "muammo bilan shug'ullanmoq" },
      { en: "keep a customer informed", uz: "mijozni xabardor qilib turmoq" },
      { en: "apologize for a mistake", uz: "xato uchun uzr so'ramoq" },
      { en: "receive a complaint", uz: "shikoyatni qabul qilmoq" },
      { en: "speak to a manager", uz: "menejer bilan gaplashmoq" },
      { en: "improve customer service", uz: "mijozlarga xizmat ko'rsatishni yaxshilamoq" }
    ]
  },
  {
    id: "a2-delivery-and-logistics",
    type: "collocation",
    level: "A2",
    icon: "📦",
    title: "Delivery and Logistics",
    uzTitle: "Yetkazib berish va logistika",
    words: [
      { en: "deliver a package", uz: "posilkani yetkazib bermoq" },
      { en: "track a shipment", uz: "yuk jo'natmasini kuzatmoq" },
      { en: "confirm an order", uz: "buyurtma bermoq" },
      { en: "confirm a delivery", uz: "yetkazib berishni tasdiqlamoq" },
      { en: "arrange a delivery", uz: "yetkazib berishni tashkil qilmoq" },
      { en: "load a truck", uz: "yuk mashinasiga yuk ortmoq" },
      { en: "unload a truck", uz: "yuk mashinasidan yuk tushirmoq" },
      { en: "store goods", uz: "tovarlarni omborda saqlamoq" },
      { en: "check the address", uz: "manzilni tekshirmoq" },
      { en: "delivery service", uz: "yetkazib berish xizmati" },
      { en: "arrive at the warehouse", uz: "omborga yetib kelmoq" },
      { en: "deliver on time", uz: "o'z vaqtida yetkazib bermoq" }
    ]
  },
  {
    id: "a2-driving-and-road-safety",
    type: "collocation",
    level: "A2",
    icon: "🚗",
    title: "Driving and Road Safety",
    uzTitle: "Avtomobil boshqarish va yo'l xavfsizligi",
    words: [
      { en: "get a driving licence", uz: "haydovchilik guvohnomasini olmoq" },
      { en: "take driving lessons", uz: "haydovchilik darslarini olmoq" },
      { en: "follow traffic rules", uz: "yo'l harakati qoidalariga amal qilmoq" },
      { en: "wear a seat belt", uz: "xavfsizlik kamarini taqmoq" },
      { en: "obey traffic signs", uz: "yo'l belgilariga rioya qilmoq" },
      { en: "drive over the speed limit", uz: "tezlik cheklovini buzmoq" },
      { en: "get stuck in traffic", uz: "tirbandlikda qolib ketmoq" },
      { en: "fill up the tank", uz: "bakni yoqilg'i bilan to'ldirmoq" },
      { en: "run out of fuel", uz: "yoqilg'i tugab qolmoq" },
      { en: "have a flat tyre", uz: "shinaning havosi chiqib ketmoq" },
      { en: "park your car", uz: "mashinani to'xtash joyiga qo'ymoq" },
      { en: "cause an accident", uz: "avtohalokatga sabab bo'lmoq" }
    ]
  },
  {
    id: "a2-technology-and-digital-life",
    type: "collocation",
    level: "A2",
    icon: "📱",
    title: "Technology and Digital Life",
    uzTitle: "Texnologiya va raqamli hayot",
    words: [
      { en: "download an app", uz: "ilovani yuklab olmoq" },
      { en: "install a program", uz: "dasturni o'rnatmoq" },
      { en: "update your software", uz: "dasturiy ta'minotni yangilamoq" },
      { en: "create an account", uz: "hisob yaratmoq" },
      { en: "log in to an account", uz: "hisobga kirmoq" },
      { en: "log out of an account", uz: "hisobdan chiqmoq" },
      { en: "reset your password", uz: "parolingni qayta tiklamoq" },
      { en: "connect to Wi-Fi", uz: "Wi-Fi tarmog'iga ulanmoq" },
      { en: "browse the internet", uz: "internetni ko'rib chiqmoq" },
      { en: "share a file", uz: "faylni ulashmoq" },
      { en: "back up your data", uz: "ma'lumotlaringning zaxira nusxasini yaratmoq" },
      { en: "protect personal information", uz: "shaxsiy ma'lumotlarni himoya qilmoq" }
    ]
  },
  /*------------------------------collacations-a2-end---------------------------------*/
  /*------------------------------collacations-b1-start-------------------------------*/

  /*------------------------------collacations-b1-end---------------------------------*/
  /*------------------------------collacations-b2-start-------------------------------*/

  /*------------------------------collacations-b2-end---------------------------------*/
  /*------------------------------collacations-c1-start-------------------------------*/

  /*------------------------------collacations-c1-end---------------------------------*/
  /*---------------------------------------------collacation--end-------------------------------------------------*/
  /*---------------------------------phrasal-verbs--start---------------------------------*/
  /*----------------------pharasal-verb-a1-start----------------------*/
  {
    id: "a1-phrasal-daily-home",
    type: "phrasal",
    level: "A1",
    icon: "🏠",
    title: "Daily Routine & Home",
    uzTitle: "Kundalik tartib va uy",
    words: [
      { en: "get up", uz: "o'rindan turmoq" },
      { en: "put away", uz: "o'z joyiga qo'ymoq / yig'ishtirmoq" },
      { en: "throw away", uz: "tashlab yubormoq (axlat)" },
      { en: "wash up", uz: "yuvinmoq / idish-tovoq yuvmoq" },
      { en: "wake up", uz: "uyg'onmoq" },
      { en: "clean up", uz: "tozalamoq / yig'ishtirmoq" },
      { en: "turn on", uz: "yoqmoq (chiroq, televizor)" },
      { en: "turn off", uz: "o'chirmoq (chiroq, televizor)" }
    ]
  },
  {
    id: "a1-phrasal-clothes-care",
    type: "phrasal",
    level: "A1",
    icon: "👕",
    title: "Clothes & Care",
    uzTitle: "Kiyim-kechak va g'amxo'rlik",
    words: [
      { en: "put on", uz: "kiymoq (kiyim, poyabzal)" },
      { en: "take off", uz: "yechmoq (kiyim, poyabzal)" },
      { en: "try on", uz: "kiyib ko'rmoq / o'lchab ko'rmoq" },
      { en: "dress up", uz: "chiroyli kiyinmoq / yaslanmoq" },
      { en: "look after", uz: "g'amxo'rlik qilmoq / qaramoq" },
      { en: "take after", uz: "o'xshamoq (ota-onaga, qarindoshga)" },
      { en: "pick up", uz: "olib ketmoq / ko'tarib olmoq" },
      { en: "hang up", uz: "ilmoq / osib qo'ymoq" }
    ]
  },
  {
    id: "a1-phrasal-social-food",
    type: "phrasal",
    level: "A1",
    icon: "🍽️",
    title: "Going Out, Food & Friends",
    uzTitle: "Tashqariga chiqish, ovqat va do'stlar",
    words: [
      { en: "go out", uz: "tashqariga chiqmoq / aylanib kelmoq" },
      { en: "eat out", uz: "tashqarida (kafe/restoranda) ovqatlanmoq" },
      { en: "hang out with someone", uz: "kim bilandir vaqt o'tkazmoq / aylanmoq" },
      { en: "get on (well) with someone", uz: "kim bilandir yaxshi munosabatda bo'lmoq / chiqishmoq" },
      { en: "fall out with someone", uz: "kim bilandir arazlashmoq / janjallashmoq" },
      { en: "come back", uz: "qaytib kelmoq" },
      { en: "go back", uz: "qaytib ketmoq" },
      { en: "meet up", uz: "uchrashmoq (kelishib)" }
    ]
  },
  {
    id: "a1-phrasal-travel-movement",
    type: "phrasal",
    level: "A1",
    icon: "🚌",
    title: "Travel & Movement",
    uzTitle: "Sayohat va harakatlanish",
    words: [
      { en: "arrive in / at", uz: "yetib kelmoq (shahar/davlatga — in; aniq joyga — at)" },
      { en: "check in / out", uz: "mehmonxonaga joylashmoq / chiqib ketmoq" },
      { en: "get in / out of", uz: "mashinaga chiqmoq / tushmoq" },
      { en: "get on / off", uz: "avtobus, poyezd yoki samolyotga chiqmoq / tushmoq" },
      { en: "go in", uz: "ichkariga kirmoq" },
      { en: "walk around", uz: "atrofda aylanib yurmoq" },
      { en: "get back", uz: "qaytib kelmoq (uyga, safardan)" },
      { en: "set off", uz: "yo'lga chiqmoq" }
    ]
  },
  {
    id: "a1-phrasal-school-tech",
    type: "phrasal",
    level: "A1",
    icon: "💻",
    title: "Study, Tasks & Tech",
    uzTitle: "O'qish, vazifalar va texnologiya",
    words: [
      { en: "take up", uz: "boshlamoq (yangi mashg'ulot, hobbi)" },
      { en: "get on with", uz: "ishni davom ettirmoq / ishga kirishmoq" },
      { en: "apply for", uz: "ariza bermoq / hujjat topshirmoq (ish, kurs)" },
      { en: "deal with", uz: "shug'ullanmoq / hal qilmoq (muammo, vazifa)" },
      { en: "log in(to) / log onto", uz: "tizimga kirmoq" },
      { en: "log out", uz: "tizimdan chiqmoq" },
      { en: "find out", uz: "bilib olmoq / aniqlamoq" },
      { en: "write down", uz: "yozib olmoq" }
    ]
  },
  /*----------------------pharasal-verb-a1-end----------------------*/
  /*----------------------pharasal-verb-a2-start----------------------*/
  {
    id: "a2-phrasal-people-relationships",
    type: "phrasal",
    level: "A2",
    icon: "👥",
    title: "People, Family & Social Life",
    uzTitle: "Odamlar, oila va ijtimoiy hayot",
    words: [
      { en: "bring up", uz: "tarbiyalamoq / voyaga yetkazmoq" },
      { en: "grow up", uz: "ulg'aymoq / katta bo'lmoq" },
      { en: "look after", uz: "g'amxo'rlik qilmoq / qaramoq" },
      { en: "get on (well / badly) with", uz: "kim bilandir yaxshi / yomon chiqishmoq" },
      { en: "go out (with)", uz: "uchrashib yurmoq / tashqariga chiqmoq" },
      { en: "hang out / around (with)", uz: "kim bilandir vaqt o'tkazmoq / aylanib yurmoq" },
      { en: "dress up (in fancy dress)", uz: "bayramona yoki maxsus libos kiyinmoq" },
      { en: "break up (with)", uz: "munosabatlarni uzmoq / ajrashmoq" },
      { en: "care for", uz: "parvarish qilmoq / yaxshi ko'rmoq" }
    ]
  },
  {
    id: "a2-phrasal-study-class",
    type: "phrasal",
    level: "A2",
    icon: "📚",
    title: "Study & Classroom",
    uzTitle: "O'qish va dars jarayoni",
    words: [
      { en: "cross out", uz: "ustidan chizib tashlamoq (xato yozuvni)" },
      { en: "rub out", uz: "o'chirg'ich bilan o'chirmoq" },
      { en: "write down", uz: "yozib olmoq / qayd etmoq" },
      { en: "fill in", uz: "to'ldirmoq (anketa, bo'sh joylarni)" },
      { en: "give / hand in", uz: "topshirmoq (uy vazifasi, ishni o'qituvchiga)" },
      { en: "give / hand out", uz: "tarqatmoq (varaqlar, kitoblarni)" },
      { en: "put up (your hand)", uz: "qo'l ko'tarmoq" },
      { en: "find out", uz: "bilib olmoq / aniqlamoq" },
      { en: "look up", uz: "lug'atdan yoki internetdan qidirmoq" }
    ]
  },
  {
    id: "a2-phrasal-daily-home",
    type: "phrasal",
    level: "A2",
    icon: "🏡",
    title: "Daily Routine & Home",
    uzTitle: "Kundalik hayot va uy ishlari",
    words: [
      { en: "wake up", uz: "uyg'onmoq" },
      { en: "get up", uz: "o'rindan turmoq" },
      { en: "get back", uz: "uyga qaytib kelmoq" },
      { en: "lie down", uz: "yotmoq / biroz dam olmoq" },
      { en: "stay up", uz: "kech uxlamoq / bedor o'tirmoq" },
      { en: "laze around", uz: "hech narsa qilmay yalqovlanib yotmoq" },
      { en: "tidy up", uz: "tartibga keltirmoq / yig'ishtirmoq" },
      { en: "clear / clean up", uz: "tozalamoq / yig'ishtirib qo'ymoq" },
      { en: "throw away", uz: "tashlab yubormoq (keraksiz narsani)" },
      { en: "eat out", uz: "kafe yoki restoranda ovqatlanmoq" }
    ]
  },
  {
    id: "a2-phrasal-clothes-shopping",
    type: "phrasal",
    level: "A2",
    icon: "🧥",
    title: "Clothes & Shopping",
    uzTitle: "Kiyim-kechak va xaridlar",
    words: [
      { en: "put on", uz: "kiymoq" },
      { en: "take off", uz: "yechmoq" },
      { en: "try on", uz: "kiyib ko'rmoq" },
      { en: "do up", uz: "tugmasini qadamoq / bog'lamoq" },
      { en: "zip up", uz: "zamogini (molniyasini) yopmoq" },
      { en: "hang up", uz: "ilgichga ilmoq" },
      { en: "go with (= match)", uz: "mos tushmoq / yarashmoq" },
      { en: "take back", uz: "do'konga qaytarib bermoq" },
      { en: "wrap up", uz: "o'ramoq (sovg'a yoki xaridni)" },
      { en: "make up one's mind", uz: "qaror qilmoq / bir to'xtamga kelmoq" }
    ]
  },
  {
    id: "a2-phrasal-travel-movement",
    type: "phrasal",
    level: "A2",
    icon: "✈️",
    title: "Travel, Transport & Movement",
    uzTitle: "Sayohat, transport va harakat",
    words: [
      { en: "check in / out", uz: "mehmonxona yoki aeroportda ro'yxatdan o'tmoq / chiqmoq" },
      { en: "get in / out", uz: "mashinaga chiqmoq / tushmoq" },
      { en: "get on / off", uz: "avtobus, poyezdga chiqmoq / tushmoq" },
      { en: "take off", uz: "havoga ko'tarilmoq (samolyot)" },
      { en: "travel around", uz: "sayohat qilmoq / aylanib chiqmoq" },
      { en: "put up", uz: "joylashtirmoq (mehmonni uyga) / qurmoq (chodir)" },
      { en: "hurry up", uz: "shoshilmoq / tezlashmoq" },
      { en: "slow down", uz: "sekinlashmoq / tezlikni pasaytirmoq" },
      { en: "run after", uz: "orqasidan yugurmoq / quvmoq" },
      { en: "run away", uz: "qochib ketmoq" }
    ]
  },
  {
    id: "a2-phrasal-devices-events",
    type: "phrasal",
    level: "A2",
    icon: "⚡",
    title: "Devices, Changes & Events",
    uzTitle: "Jihozlar, o'zgarishlar va hodisalar",
    words: [
      { en: "switch / turn on", uz: "yoqmoq (elektr jihozlarni)" },
      { en: "switch / turn off", uz: "o'chirmoq (elektr jihozlarni)" },
      { en: "turn up", uz: "ovozini yoki issiqlikni balandlatmoq" },
      { en: "turn down", uz: "ovozini yoki issiqlikni pasaytirmoq" },
      { en: "go off", uz: "jiringlamoq (budilnik) / aynib qolmoq (ovqat) / o'chmoq (chiroq)" },
      { en: "put out", uz: "o'chirmoq (olov, sham, sigaretani)" },
      { en: "go out", uz: "o'chib qolmoq (olov, chiroq)" },
      { en: "go on (= happen)", uz: "sodir bo'lmoq / davom etmoq" },
      { en: "go up / come up", uz: "ko'tarilmoq / oshmoq (narx, harorat)" },
      { en: "go down / come down", uz: "tushmoq / pasaymoq (narx, harorat)" },
      { en: "fall down", uz: "yiqilib tushmoq / qulamoq" },
      { en: "knock down", uz: "urib yiqitmoq / buzib tashlamoq (bino)" },
      { en: "take down", uz: "devordan yechib olmoq (rasm, e'lonni)" }
    ]
  },
  /*----------------------pharasal-verb-a2-end----------------------*/
  /*----------------------pharasal-verb-b1-start----------------------*/
  {
    id: "b1-phrasal-activities-leisure",
    type: "phrasal",
    level: "B1",
    icon: "🎯",
    title: "Activities, Hobbies & Going Out",
    uzTitle: "Mashg'ulotlar, hobbi va tashqariga chiqish",
    words: [
      { en: "carry on", uz: "davom ettirmoq" },
      { en: "give up", uz: "taslim bo'lmoq / tashlamoq (odat yoki mashg'ulotni)" },
      { en: "join in", uz: "qo'shilmoq / ishtirok etmoq (o'yin, suhbatga)" },
      { en: "take up", uz: "boshlamoq (yangi mashg'ulot, sport yoki ish)" },
      { en: "eat out", uz: "tashqarida (kafe/restoranda) ovqatlanmoq" },
      { en: "send off", uz: "kuzatib qo'ymoq (safarga) / maydondan chetlatmoq" },
      { en: "turn up", uz: "kelib qolmoq / paydo bo'lmoq / ovozini balandlatmoq" },
      { en: "turn down", uz: "rad etmoq / ovozini pasaytirmoq" },
      { en: "drop in / by", uz: "to'satdan kirib o'tmoq / mehmonga kelmoq" }
    ]
  },
  {
    id: "b1-phrasal-travel-movement",
    type: "phrasal",
    level: "B1",
    icon: "🚆",
    title: "Travel & Movement",
    uzTitle: "Sayohat va harakatlanish",
    words: [
      { en: "get in(to)", uz: "mashinaga chiqmoq / ichkariga kirmoq" },
      { en: "get out(of)", uz: "mashinadan tushmoq / chiqib ketmoq" },
      { en: "get on(to)", uz: "avtobus, poyezd yoki samolyotga chiqmoq" },
      { en: "get off", uz: "avtobus, poyezd yoki samolyotdan tushmoq" },
      { en: "set off", uz: "yo'lga chiqmoq / safar boshlamoq" },
      { en: "take off", uz: "havoga ko'tarilmoq (samolyot) / kiyim yechmoq" },
      { en: "go away", uz: "boshqa joyga ketmoq / dam olishga jo'namoq" },
      { en: "go back (to)", uz: "qaytib bormoq" },
      { en: "come back (from)", uz: "qaytib kelmoq" },
      { en: "pick up", uz: "yo'lda olib ketmoq / ko'tarib olmoq" }
    ]
  },
  {
    id: "b1-phrasal-relationships-family",
    type: "phrasal",
    level: "B1",
    icon: "🤝",
    title: "Relationships & Growing Up",
    uzTitle: "Munosabatlar va ulg'ayish",
    words: [
      { en: "grow up", uz: "ulg'aymoq / katta bo'lmoq" },
      { en: "bring up", uz: "tarbiyalamoq / mavzuni o'rtaga tashlamoq" },
      { en: "look after", uz: "g'amxo'rlik qilmoq / qaramoq" },
      { en: "get on (with)", uz: "kim bilandir yaxshi munosabatda bo'lmoq" },
      { en: "go out with", uz: "kim bilandir uchrashib yurmoq" },
      { en: "fall out (with)", uz: "kim bilandir arazlashmoq / janjallashmoq" },
      { en: "split up", uz: "munosabatlarni uzmoq / ajrashmoq / bo'linmoq" },
      { en: "let down", uz: "hafsalasini pir qilmoq / umidini puchga chiqarmoq" },
      { en: "make up", uz: "yarashmoq / o'ylab topmoq (hikoya, bahona)" }
    ]
  },
  {
    id: "b1-phrasal-money-shopping",
    type: "phrasal",
    level: "B1",
    icon: "💳",
    title: "Money, Shopping & Possessions",
    uzTitle: "Pul, xaridlar va narsalar",
    words: [
      { en: "save up (for)", uz: "pul yig'moq (biror maqsad uchun)" },
      { en: "pay back", uz: "qarzni yoki pulni qaytarib bermoq" },
      { en: "give away", uz: "tekinga bermoq / hadya qilmoq / sirni ochib qo'ymoq" },
      { en: "give back", uz: "qaytarib bermoq (olingan narsani)" },
      { en: "take back", uz: "qaytarib olmoq / so'zini qaytarib olmoq" },
      { en: "take away", uz: "olib ketmoq / olib qo'ymoq" },
      { en: "throw away", uz: "tashlab yubormoq" },
      { en: "put back", uz: "o'z joyiga qaytarib qo'ymoq" },
      { en: "add up", uz: "qo'shib hisoblamoq / mantiqli bo'lmoq" }
    ]
  },
  {
    id: "b1-phrasal-tech-communication",
    type: "phrasal",
    level: "B1",
    icon: "📞",
    title: "Tech, Calls & Documents",
    uzTitle: "Texnologiya, qo'ng'iroqlar va hujjatlar",
    words: [
      { en: "turn on", uz: "yoqmoq (qurilma, chiroq)" },
      { en: "turn off", uz: "o'chirmoq (qurilma, chiroq)" },
      { en: "log on(to)", uz: "tizimga kirmoq" },
      { en: "log off", uz: "tizimdan chiqmoq" },
      { en: "print out", uz: "chop etmoq (qog'ozga)" },
      { en: "fill in", uz: "to'ldirmoq (blanka, ariza)" },
      { en: "call back", uz: "qayta qo'ng'iroq qilmoq" },
      { en: "hang up", uz: "go'shakni qo'ymoq / aloqani uzmoq" },
      { en: "cut off", uz: "aloqani uzib qo'ymoq / ta'minotni uzmoq" },
      { en: "come out", uz: "chiqmoq (kitob, film, yangilik) / ma'lum bo'lmoq" },
      { en: "find out", uz: "bilib olmoq / aniqlamoq" },
      { en: "come across", uz: "tasodifan duch kelmoq / topib olmoq" }
    ]
  },
  {
    id: "b1-phrasal-work-plans-changes",
    type: "phrasal",
    level: "B1",
    icon: "📋",
    title: "Work, Plans & Changes",
    uzTitle: "Ish, rejalar va o'zgarishlar",
    words: [
      { en: "set up", uz: "tashkil qilmoq / o'rnatmoq / sozlamoq" },
      { en: "put off", uz: "keyinga qoldirmoq" },
      { en: "call off", uz: "bekor qilmoq (uchrashuv, tadbir)" },
      { en: "take over", uz: "boshqaruvni yoki ishni o'z zimmasiga olmoq" },
      { en: "pull off", uz: "muvaffaqiyatli uddalamoq (qiyin ishni)" },
      { en: "break down", uz: "buzilmoq (mashina, jihoz) / tushkunlikka tushmoq" },
      { en: "go on", uz: "davom etmoq / sodir bo'lmoq" },
      { en: "stay up", uz: "kech uxlamoq / bedor qolmoq" },
      { en: "hurry up", uz: "shoshilmoq" },
      { en: "take down", uz: "yozib olmoq / yechib olmoq" }
    ]
  },
  {
    id: "b1-phrasal-health-body-clothes",
    type: "phrasal",
    level: "B1",
    icon: "🩺",
    title: "Health, Body & Clothes",
    uzTitle: "Salomatlik, tana va kiyim-kechak",
    words: [
      { en: "get over", uz: "tuzalib ketmoq (kasallikdan) / yengib o'tmoq (qiyinchilikni)" },
      { en: "cut down (on)", uz: "kamaytirmoq (miqdori yoki iste'molini)" },
      { en: "fall down", uz: "yiqilib tushmoq" },
      { en: "lie down", uz: "yotmoq / cho'zilmoq" },
      { en: "sit down", uz: "o'tirmoq" },
      { en: "stand up", uz: "o'rnidan turmoq" },
      { en: "put on", uz: "kiymoq" },
      { en: "have on", uz: "ustida kiyimi bo'lmoq / kiygan bo'lmoq" },
      { en: "try on", uz: "kiyib ko'rmoq" },
      { en: "do up", uz: "tugmasini qadamoq / bog'lamoq" },
      { en: "fill up", uz: "to'ldirmoq (idish, bak)" },
      { en: "leave out", uz: "tushirib qoldirmoq / kiritmay qo'ymoq" }
    ]
  },
  {
    id: "b1-phrasal-emotions-situations",
    type: "phrasal",
    level: "B1",
    icon: "⚡",
    title: "Emotions, Reactions & Everyday Situations",
    uzTitle: "His-tuyg'ular, munosabat va kundalik vaziyatlar",
    words: [
      { en: "calm down", uz: "tinchlanmoq / xotirjam bo'lmoq" },
      { en: "cheer up", uz: "kayfiyatini ko'tarmoq / tetiklashmoq" },
      { en: "come on", uz: "qani / yuring / bo'la qoling" },
      { en: "hang on", uz: "biroz kutib turmoq" },
      { en: "shut up", uz: "jim bo'lmoq (norasmiy/keskin)" },
      { en: "speak up", uz: "balandroq gapirmoq / ochiq aytmoq" },
      { en: "watch out", uz: "ehtiyot bo'lmoq / ogoh bo'lmoq" },
      { en: "run away", uz: "qochib ketmoq" },
      { en: "run out (of)", uz: "tugab qolmoq / zaxirasi tugamoq" },
      { en: "sort out", uz: "hal qilmoq / tartibga solmoq / saralamoq" },
      { en: "share out", uz: "bo'lishib olmoq / taqsimlamoq" },
      { en: "work out", uz: "mashq qilmoq / hal qilmoq / ijobiy yakunlanmoq" },
      { en: "blow up", uz: "portlamoq / shishirmoq / qattiq g'azablanmoq" },
      { en: "build up", uz: "to'planmoq / kuchaytirmoq / rivojlantirmoq" },
      { en: "clear up", uz: "tiniqlashmoq (havo) / bartaraf etilmoq (muammo)" },
      { en: "keep out", uz: "kirmaslik / ichkariga kiritmaslik" },
      { en: "put down", uz: "pastga qo'ymoq / yozib qo'ymoq / kamsitmoq" },
      { en: "put out", uz: "o'chirmoq (olov) / chiqarib qo'ymoq" },
      { en: "put up", uz: "joylashtirmoq / ko'tarmoq (narx, e'lon)" },
      { en: "go out", uz: "tashqariga chiqmoq / o'chib qolmoq" }
    ]
  },
  /*----------------------pharasal-verb-b1-end----------------------*/
  /*----------------------pharasal-verb-b2-start----------------------*/
  {
    id: "b2-phrasal-travel-transport",
    type: "phrasal",
    level: "B2",
    icon: "🚗",
    title: "Travel, Driving & Movement",
    uzTitle: "Sayohat, haydash va harakatlanish",
    words: [
      { en: "set out / off", uz: "yo'lga chiqmoq / maqsad bilan boshlamoq" },
      { en: "see off", uz: "kuzatib qo'ymoq (stansiya, aeroportda)" },
      { en: "check in", uz: "mehmonxona yoki aeroportda ro'yxatdan o'tmoq" },
      { en: "check out", uz: "mehmonxonadan hisob-kitob qilib chiqib ketmoq" },
      { en: "drop off", uz: "yo'lda tushirib qoldirmoq / kamayib qolmoq" },
      { en: "pick up", uz: "yo'ldan olib ketmoq / tezlik olmoq / o'rganib olmoq" },
      { en: "pull in", uz: "chekkaga to'xtamoq / stansiyaga kirib kelmoq (poyezd)" },
      { en: "pull out", uz: "yo'lga chiqmoq / stansiyadan jo'namoq / voz kechmoq" },
      { en: "run over", uz: "bosib o'tmoq / urib yubormoq / vaqtdan oshib ketmoq" },
      { en: "turn round", uz: "ortga burilmoq / ijobiy tomonga o'zgarmoq" },
      { en: "make for", uz: "tomon yo'l olmoq / sabab bo'lmoq" },
      { en: "get back", uz: "qaytib kelmoq" },
      { en: "go away", uz: "safarga yoki dam olishga ketmoq" },
      { en: "take off", uz: "havoga ko'tarilmoq / kiyim yechmoq / tez rivojlanmoq" },
      { en: "catch up with", uz: "quvib yetmoq / xabarlashib olmoq" },
      { en: "keep up with", uz: "bir qadamda yurmoq / yangiliklardan xabardor bo'lmoq" }
    ]
  },
  {
    id: "b2-phrasal-work-plans-projects",
    type: "phrasal",
    level: "B2",
    icon: "💼",
    title: "Work, Plans, Projects & Business",
    uzTitle: "Ish, rejalar, loyihalar va biznes",
    words: [
      { en: "bring forward", uz: "muddatini oldinga surmoq (uchrashuv, reja)" },
      { en: "put off", uz: "keyinga qoldirmoq" },
      { en: "call off", uz: "bekor qilmoq (tadbir, bitim)" },
      { en: "carry out", uz: "amalga oshirmoq / bajarmoq (reja, tadqiqot)" },
      { en: "carry on", uz: "davom ettirmoq" },
      { en: "set up", uz: "tashkil etmoq / o'rnatmoq / tuzoqqa tushirmoq" },
      { en: "set to", uz: "ishga astoydil kirishmoq" },
      { en: "take on", uz: "zimmasiga olmoq (vazifa, mas'uliyat) / ishga olmoq" },
      { en: "take over", uz: "boshqaruvni o'z zimmasiga olmoq" },
      { en: "stand in for", uz: "birovning o'rnida vaqtincha ishlamoq / o'rnini bosmoq" },
      { en: "close down", uz: "butunlay yopilmoq (do'kon, kompaniya)" },
      { en: "draw up", uz: "tuzib chiqmoq (shartnoma, ro'yxat, reja)" },
      { en: "line up", uz: "tayyorlab qo'ymoq / ketma-ket safga tizmoq" },
      { en: "narrow down", uz: "qisqartirib saralamoq / doirasini toraytirmoq" },
      { en: "get round to", uz: "nihoyat vaqt topib biror ishga kirishmoq" },
      { en: "see to", uz: "g'amxo'rlik qilmoq / hal qilib qo'ymoq" },
      { en: "see through (to)", uz: "oxirigacha yetkazmoq / boshlagan ishni bitirmoq" },
      { en: "back out", uz: "va'dadan yoki kelishuvdan qaytmoq" },
      { en: "slow down", uz: "sekinlashmoq" },
      { en: "speed up", uz: "tezlashtirmoq" },
      { en: "turn down", uz: "rad etmoq (taklif, iltimos) / pasaytirmoq" }
    ]
  },
  {
    id: "b2-phrasal-ideas-communication",
    type: "phrasal",
    level: "B2",
    icon: "💡",
    title: "Ideas, Communication & Information",
    uzTitle: "G'oyalar, muloqot va ma'lumot",
    words: [
      { en: "come up with", uz: "g'oya yoki yechim o'ylab topmoq" },
      { en: "put forward", uz: "ilgari surmoq (taklif, g'oya)" },
      { en: "bring up", uz: "mavzuni ko'tarmoq / tarbiyalamoq" },
      { en: "go into", uz: "batafsil kirishmoq / o'rganib chiqmoq" },
      { en: "go over", uz: "ko'rib chiqmoq / takrorlab tekshirmoq" },
      { en: "think over", uz: "yaxshilab o'ylab ko'rmoq" },
      { en: "make out", uz: "anglamoq / zo'rg'a farqlamoq / da'vo qilmoq" },
      { en: "make up", uz: "o'ylab topmoq / yarashmoq / tashkil etmoq" },
      { en: "see through", uz: "nayrang yoki yolg'onni payqamoq" },
      { en: "stand out", uz: "ajralib turmoq / ko'zga tashlanmoq" },
      { en: "turn over", uz: "ag'darmoq / topshirmoq / aylanma mablag' qilmoq" },
      { en: "turn into", uz: "aylanmoq / o'zgarib ketmoq" },
      { en: "flick through", uz: "tez varaqlab chiqmoq" },
      { en: "look up", uz: "ma'lumot qidirmoq / yaxshilanmoq (vaziyat)" },
      { en: "fill in", uz: "to'ldirmoq / vaqtincha o'rnini egallamoq" },
      { en: "find out", uz: "aniqlamoq / bilib olmoq" },
      { en: "give off", uz: "chiqarmoq (hid, yorug'lik, issiqlik)" },
      { en: "plug in", uz: "elektr tarmog'iga ulamoq" },
      { en: "put through", uz: "telefon orqali ulab bermoq" },
      { en: "cut off", uz: "uzib qo'ymoq / ajratib qo'ymoq" },
      { en: "turn off", uz: "o'chirmoq / bezdirmoq (ko'chma)" },
      { en: "come on", uz: "boshlanmoq (efir) / qani / yolg'on gapirmoq" },
      { en: "come out", uz: "chop etilmoq / ma'lum bo'lmoq / chiqmoq" },
      { en: "come off", uz: "muvaffaqiyatli o'tmoq / ajralib tushmoq" },
      { en: "work out", uz: "hisoblab chiqmoq / muvaffaqiyatli bo'lmoq / mashq qilmoq" }
    ]
  },
  {
    id: "b2-phrasal-relationships-behavior",
    type: "phrasal",
    level: "B2",
    icon: "🧭",
    title: "Relationships, Attitude & Behavior",
    uzTitle: "Munosabatlar, munosabat bildirish va xulq-atvor",
    words: [
      { en: "look up to", uz: "hurmat qilmoq / o'rnak olmoq" },
      { en: "look down on", uz: "past nazar bilan qaramok / mensimaslik" },
      { en: "put up with", uz: "chidamoq / sabr qilmoq (noqulaylikka)" },
      { en: "stand up for", uz: "himoya qilmoq / tarafini olmoq" },
      { en: "get on (with)", uz: "yaxshi munosabatda bo'lmoq" },
      { en: "fall out (with)", uz: "arazlashmoq / kelishmovchilikka bormoq" },
      { en: "fall for", uz: "oshiq bo'lmoq / aldovga uchmoq" },
      { en: "ask after", uz: "so'rab-surishtirmoq / ahvolini so'ramoq" },
      { en: "pick on", uz: "doimiy bezorilik qilmoq / yopishib olmoq" },
      { en: "put down", uz: "kamsitmoq / yozib qo'ymoq / pastga qo'ymoq" },
      { en: "settle down", uz: "joylashib olmoq / hayotini yo'lga qo'ymoq / tinchlanmoq" },
      { en: "grow up", uz: "ulg'aymoq / bolalarcha qiliqni tashlamoq" },
      { en: "pass away", uz: "vafot etmoq" },
      { en: "take aback", uz: "hayratda qoldirmoq / dovdiratib qo'ymoq" },
      { en: "get up to", uz: "biror ish bilan shug'ullanmoq (ko'pincha sho'xlik/maxfiy)" },
      { en: "go in for", uz: "qiziqmoq / shug'ullanmoq (sport, tanlov)" },
      { en: "take to", uz: "yoqtirib qolmoq / odat qilib olmoq" },
      { en: "take up", uz: "boshlamoq / egallamoq (vaqt, joy)" },
      { en: "knock out", uz: "hushidan ketkazmoq / mag'lub etib chiqarib yubormoq" },
      { en: "look out", uz: "ehtiyot bo'lmoq / g'amxo'rlik qilmoq" },
      { en: "join in", uz: "qo'shilmoq / ishtirok etmoq" },
      { en: "go off", uz: "yoqmay qolmoq / aynimoq / portlamoq / jiringlamoq" },
      { en: "break down", uz: "buzilmoq / ruhiy tushkunlikka tushmoq / tahlil qilmoq" }
    ]
  },
  {
    id: "b2-phrasal-problems-crime-conflict",
    type: "phrasal",
    level: "B2",
    icon: "🚨",
    title: "Problems, Conflict & Incidents",
    uzTitle: "Muammolar, ziddiyatlar va hodisalar",
    words: [
      { en: "get away with", uz: "jazosiz qolmoq / qilmishi fosh bo'lmay qolmoq" },
      { en: "break out", uz: "to'satdan boshlanmoq (urush, yong'in, epidemiya) / qochib chiqmoq" },
      { en: "bring in", uz: "joriy qilmoq (qonun, qoida) / daromad keltirmoq" },
      { en: "chase after", uz: "quvib yetmoq / ortidan yugurmoq" },
      { en: "come forward", uz: "ixtiyoriy oldinga chiqmoq (guvohlik, yordam uchun)" },
      { en: "hold up", uz: "kechiktirmoq / ushlab qolmoq / talonchilik qilmoq" },
      { en: "let off", uz: "kechirib yubormoq / jazo bermay qo'yib yubormoq" },
      { en: "look into", uz: "tekshirib ko'rmoq / o'rganib chiqmoq" },
      { en: "make off", uz: "shoshilinch qochib ketmoq (ko'pincha o'g'irlangan narsa bilan)" },
      { en: "take down", uz: "yozib olmoq / pastga tushirmoq / buzib tashlamoq" },
      { en: "take in", uz: "tushunib olmoq / aldamoq / mehmon qilmoq / kichraytirmoq" },
      { en: "back down", uz: "pozitsiyasidan chekinmoq / yon bermoq" },
      { en: "go off", uz: "portlamoq / jiringlamoq / yomonlashmoq" },
      { en: "hand in", uz: "topshirmoq (hujjat, vazifa, politsiyaga)" }
    ]
  },
  {
    id: "b2-phrasal-health-fitness",
    type: "phrasal",
    level: "B2",
    icon: "🩺",
    title: "Health, Recovery & Physical State",
    uzTitle: "Salomatlik, tuzalish va jismoniy holat",
    words: [
      { en: "come down with", uz: "kasal bo'lib qolmoq (shamollash, gripp)" },
      { en: "get over", uz: "tuzalib ketmoq / qiyinchilikni yengib o'tmoq" },
      { en: "pull through", uz: "og'ir holatdan omon chiqmoq / tuzalib ketmoq" },
      { en: "pass out", uz: "hushidan ketmoq / qattiq charchab uxlab qolmoq" },
      { en: "come round / to", uz: "o'ziga kelmoq / hushiga kelmoq" },
      { en: "bring on", uz: "keltirib chiqarmoq (kasallik, stress, muammo)" },
      { en: "break out", uz: "toshma toshmoq / terida paydo bo'lmoq" },
      { en: "cut down (on)", uz: "kamaytirmoq (shakar, kofe, ish soatini)" },
      { en: "give up", uz: "tashlamoq / voz kechmoq" },
      { en: "feel up to", uz: "biror ishga kuchi yoki holi yetmoq" },
      { en: "wear off", uz: "ta'siri asta-sekin yo'qolmoq (dori, og'riq, charchoq)" },
      { en: "look after", uz: "g'amxo'rlik qilmoq / qaramoq" },
      { en: "put down", uz: "uxlatmoq (og'ir kasal hayvonni) / yozib qo'ymoq" },
      { en: "put on", uz: "vazn orttirmoq / kiymoq / namoyish etmoq" }
    ]
  },
  {
    id: "b2-phrasal-time-persistence-change",
    type: "phrasal",
    level: "B2",
    icon: "⏳",
    title: "Time, Persistence & Changing Situations",
    uzTitle: "Vaqt, qat'iyat va o'zgaruvchan vaziyatlar",
    words: [
      { en: "keep on", uz: "to'xtamay davom ettirmoq" },
      { en: "go on", uz: "davom etmoq / sodir bo'lmoq" },
      { en: "go / come around", uz: "kelib turmoq / fikriga qo'shilmoq / aylanib yurmoq" },
      { en: "turn out", uz: "bo'lib chiqmoq / natijasi ma'lum bo'lmoq" },
      { en: "turn up", uz: "kutilmaganda paydo bo'lmoq / kelib qolmoq" },
      { en: "run into", uz: "tasodifan uchrab qolmoq / muammoga duch kelmoq" },
      { en: "run out of", uz: "tugab qolmoq (vaqt, pul, sabr)" },
      { en: "drop in (on)", uz: "kutilmaganda kirib o'tmoq" },
      { en: "get on for", uz: "biror vaqtga yaqinlashmoq (masalan, soat 10 ga)" },
      { en: "leave out", uz: "tushirib qoldirmoq / qo'shmay qoldirmoq" },
      { en: "put off", uz: "kechiktirmoq / ko'nglini sovutmoq" },
      { en: "take to", uz: "odat qilmoq / yoqtira boshlamoq" },
      { en: "try out", uz: "sinab ko'rmoq / tekshirib ko'rmoq" }
    ]
  },
  {
    id: "b2-phrasal-effort-decisions-challenges",
    type: "phrasal",
    level: "B2",
    icon: "🎯",
    title: "Effort, Decisions & Facing Challenges",
    uzTitle: "Harakat, qarorlar va qiyinchiliklarga yuzlanish",
    words: [
      { en: "face up to", uz: "haqiqat yoki muammoga yuzma-yuz kelib qabul qilmoq" },
      { en: "give in", uz: "taslim bo'lmoq / yon bermoq" },
      { en: "sail through", uz: "osongina muvaffaqiyatli o'tib ketmoq (imtihon, sinov)" },
      { en: "catch on", uz: "tushunib olmoq / ommalashib ketmoq" },
      { en: "come (a)round (to)", uz: "fikrini o'zgartirib rozi bo'lmoq" },
      { en: "drop out (of)", uz: "o'qishni yoki dasturni tashlab ketmoq" },
      { en: "get at", uz: "nimaga ishora qilmoq / maqsadini bildirmoq" },
      { en: "get on with", uz: "ishni davom ettirmoq / tez va samarali bajarmoq" },
      { en: "get down on", uz: "tanqid qilmoq / hafsalasini tushirmoq" },
      { en: "set out", uz: "maqsad qilib qo'ymoq / bayon etmoq" },
      { en: "think over", uz: "atroflicha o'ylab ko'rmoq" },
      { en: "cross out", uz: "ustidan chizib o'chirmoq" },
      { en: "keep up with", uz: "sur'atdan qolmay ergashmoq" }
    ]
  },
  {
    id: "b2-phrasal-causes-actions-objects",
    type: "phrasal",
    level: "B2",
    icon: "🔧",
    title: "Causes, Actions & Handling Things",
    uzTitle: "Sabablar, harakatlar va narsalar bilan ishlash",
    words: [
      { en: "call for", uz: "talab qilmoq / zarurat tug'dirmoq" },
      { en: "call off", uz: "bekor qilmoq" },
      { en: "clear up", uz: "tiniqlashmoq / aniqlik kiritmoq / tartibga keltirmoq" },
      { en: "cut off", uz: "kesib tashlamoq / uzib qo'ymoq" },
      { en: "die down", uz: "pasaymoq / so'nmoq / tinchimoq (shovqin, shamol, hissiyot)" },
      { en: "do up", uz: "ta'mirlab yangilamoq / tugmasini qadamoq" },
      { en: "get down", uz: "tushkunlikka tushirmoq / yozib olmoq / tushmoq" },
      { en: "put down to", uz: "sababini biror narsaga bog'lamoq" },
      { en: "put out", uz: "o'chirmoq / noqulaylik tug'dirmoq / nashr etmoq" },
      { en: "set in", uz: "boshlanib o'rnashmoq (ko'pincha noxush ob-havo yoki holat)" },
      { en: "stand for", uz: "anglatmoq (qisqartma, belgi) / chidamoq / qo'llab-quvvatlamoq" },
      { en: "tear down", uz: "buzib tashlamoq (bino, devor) / kamsitmoq" },
      { en: "throw away", uz: "tashlab yubormoq / imkoniyatni boy bermoq" }
    ]
  },
  {
    id: "b2-phrasal-money-resources-support",
    type: "phrasal",
    level: "B2",
    icon: "💰",
    title: "Money, Resources & Relying on Others",
    uzTitle: "Pul, resurslar va boshqalarga tayanish",
    words: [
      { en: "bank on", uz: "ishonmoq / umid bog'lamoq" },
      { en: "count on", uz: "tayanmoq / ishonch bildirmoq" },
      { en: "save up (for)", uz: "pul jamg'armoq" },
      { en: "put by", uz: "kelajak yoki favqulodda holat uchun pul/resurs olib qo'ymoq" },
      { en: "make up for", uz: "o'rnini qoplamoq / kompensatsiya qilmoq" },
      { en: "do without", uz: "biror narsasiz ham eplamoq / voz kecha olmoq" },
      { en: "get by", uz: "kam mablag' yoki resurs bilan ham tirikchilik qilmoq / eplamoq" },
      { en: "get through", uz: "qiyinchilikni yengib o'tmoq / bog'lanmoq / sarflab bitirmoq" },
      { en: "come into", uz: "meros olmoq (pul, mulk)" },
      { en: "come by", uz: "qo'lga kiritmoq / topmoq" },
      { en: "come across", uz: "tasodifan uchratmoq" },
      { en: "give away", uz: "tekinga ulashmoq / sirni fosh qilmoq" },
      { en: "live on", uz: "biror mablag' yoki oziq-ovqat hisobiga yashamoq" },
      { en: "look round", uz: "atrofni ko'zdan kechirmoq / aylanib ko'rmoq" },
      { en: "make out", uz: "chek yozib bermoq / tushunmoq" }
    ]
  },
  {
    id: "b2-phrasal-identity-habits-change",
    type: "phrasal",
    level: "B2",
    icon: "✨",
    title: "Identity, Habits & Gradual Change",
    uzTitle: "Shaxsiyat, odatlar va bosqichma-bosqich o'zgarish",
    words: [
      { en: "take after", uz: "tashqi ko'rinish yoki xarakter jihatidan o'xshamoq" },
      { en: "name after", uz: "birovning sharafiga ism qo'ymoq" },
      { en: "grow on", uz: "asta-sekin yoqa boshlamoq" },
      { en: "grow out of", uz: "ulg'ayib odat yoki kiyimdan chiqib ketmoq" },
      { en: "hand down", uz: "avloddan-avlodga qoldirmoq / meros qoldirmoq" },
      { en: "show off", uz: "maqtanmoq / o'zini ko'rsatmoq" },
      { en: "show (a)round", uz: "joyni ko'rsatib tanishtirmoq" },
      { en: "let down", uz: "hafsalasini pir qilmoq" },
      { en: "do away with", uz: "butunlay bekor qilmoq / yo'qotmoq" },
      { en: "dress up", uz: "chiroyli yoki maxsus kiyinmoq" },
      { en: "wear out", uz: "eskirib yirtilmoq / qattiq charchatmoq" },
      { en: "tear up", uz: "maydalab yirtib tashlamoq" },
      { en: "pop in(to)", uz: "qisqa vaqtga kirib o'tmoq" },
      { en: "catch on", uz: "tez ilg'ab olmoq / urfga kirmoq" },
      { en: "drop off", uz: "kamayib ketmoq / uxlab qolmoq" },
      { en: "drown out", uz: "balandroq ovoz yoki shovqin bilan bosib ketmoq" },
      { en: "fall for", uz: "yoqtirib qolmoq / ishonib qolmoq" },
      { en: "get along (with)", uz: "yaxshi chiqishmoq" },
      { en: "go down (as)", uz: "tarixda yoki xotirada qandaydir sifatda qolmoq" },
      { en: "put on", uz: "kiymoq / namoyish etmoq / yolg'on ko'rsatmoq" },
      { en: "take off", uz: "taqlid qilib kulgili ko'rsatmoq / yechmoq / ko'tarilmoq" },
      { en: "try on", uz: "kiyib ko'rmoq" }
    ]
  },
  {
    id: "b2-phrasal-making-releasing-progress",
    type: "phrasal",
    level: "B2",
    icon: "🚀",
    title: "Launching, Stopping & Moving Forward",
    uzTitle: "Ishga tushirish, to'xtatish va oldinga siljish",
    words: [
      { en: "bring out", uz: "chiqarmoq (mahsulot, kitob) / namoyon etmoq" },
      { en: "set up", uz: "yo'lga qo'ymoq / tashkil etmoq" },
      { en: "set out", uz: "yo'lga chiqmoq / boshlamoq" },
      { en: "set to", uz: "ishga kirishmoq" },
      { en: "see through (to)", uz: "oxirigacha olib bormoq" },
      { en: "see to", uz: "hal qilmoq / qarab qo'ymoq" },
      { en: "close down", uz: "faoliyatini to'xtatmoq / yopmoq" },
      { en: "back out", uz: "kelishuvdan chiqmoq" },
      { en: "take on", uz: "mas'uliyat yoki yangi ish olmoq" },
      { en: "take over", uz: "boshqaruvni olmoq" },
      { en: "stand in for", uz: "o'rniga turib ishlamoq" },
      { en: "slow down", uz: "sekinlashmoq" },
      { en: "speed up", uz: "tezlashtirmoq" },
      { en: "turn down", uz: "rad etmoq" }
    ]
  },
  /*----------------------pharasal-verb-b2-end----------------------*/
  /*----------------------pharasal-verb-c1&c2-start----------------------*/
  {
    id: "c1c2-phrasal-thinking-learning-ideas",
    type: "phrasal",
    level: "C1&C2",
    icon: "🧠",
    title: "Thinking, Problem-Solving & Research",
    uzTitle: "Fikrlash, muammo yechish va o'rganish",
    words: [
      { en: "figure out", uz: "tushunib yetmoq / yechimini topmoq" },
      { en: "puzzle out", uz: "bosh qotirib yechimini topmoq" },
      { en: "piece together", uz: "bo'laklardan yaxlit manzara yoki xulosa tuzmoq" },
      { en: "hit upon", uz: "to'satdan yaxshi g'oya yoki yechim topib olmoq" },
      { en: "come up with", uz: "g'oya, reja yoki yechim o'ylab topmoq" },
      { en: "think through", uz: "oqibatlarini oxirigacha chuqur o'ylab ko'rmoq" },
      { en: "think over", uz: "batafsil mulohaza qilib ko'rmoq" },
      { en: "think up", uz: "o'ylab topmoq (ko'pincha hiyla, rejalar, sabablar)" },
      { en: "take in", uz: "anglab yetmoq / o'zlashtirmoq / ko'rib tomosha qilmoq" },
      { en: "read up (on / about)", uz: "biror mavzu haqida ko'p o'qib ma'lumot to'plamoq" },
      { en: "swot up (on)", uz: "imtihon yoki suhbat uchun shoshilinch chuqur o'qimoq" },
      { en: "brush up (on)", uz: "eski bilim yoki ko'nikmani qisqa muddatda yangilab olmoq" },
      { en: "come (a)round (to)", uz: "fikrini o'zgartirib rozi bo'lmoq" },
      { en: "face up to", uz: "achchiq haqiqat yoki qiyin muammoni tan olib yuzlashmoq" },
      { en: "suss out", uz: "sinchkovlik bilan tushunib olmoq / asl mohiyatini bilmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-modifying-assembling-using",
    type: "phrasal",
    level: "C1&C2",
    icon: "🛠️",
    title: "Modifying, Assembling & Using Things",
    uzTitle: "O'zgartirish, yig'ish va narsalardan foydalanish",
    words: [
      { en: "take apart", uz: "qismlarga ajratib yechmoq / keskin tanqid qilmoq" },
      { en: "test out", uz: "amaliyotda sinab ko'rmoq" },
      { en: "key in", uz: "klaviaturada terib kiritmoq (parol, ma'lumot)" },
      { en: "switch on / off", uz: "yoqmoq / o'chirmoq" },
      { en: "change around", uz: "joyini yoki tartibini o'zgartirib ko'rmoq" },
      { en: "change into", uz: "boshqa kiyimga o'tmoq / boshqa narsaga aylanmoq" },
      { en: "change out of", uz: "kiyimni yechib boshqa kiyim kiymoq" },
      { en: "make into", uz: "biror narsaga aylantirib yasamoq" },
      { en: "turn into", uz: "aylanmoq / o'zgarib ketmoq" },
      { en: "mix up", uz: "adashtirib yubormoq / chalkashtirmoq" },
      { en: "use up", uz: "butunlay ishlatib tugatmoq" },
      { en: "wear out", uz: "eskirib ishdan chiqmoq / holdan toydirmoq" },
      { en: "do up", uz: "ta'mirlab chiroyli holga keltirmoq / tugmalamoq" },
      { en: "do away with", uz: "butunlay tugatmoq / bekor qilmoq" },
      { en: "fade away", uz: "asta-sekin yo'qolmoq / so'nib bormoq" },
      { en: "back up", uz: "zaxira nusxa olmoq / qo'llab-quvvatlamoq / orqaga yurmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-work-effort-schedules",
    type: "phrasal",
    level: "C1&C2",
    icon: "⏳",
    title: "Work, Pace, Effort & Schedules",
    uzTitle: "Ish, sur'at, sa'y-harakat va jadval",
    words: [
      { en: "knuckle down", uz: "ish yoki o'qishga astoydil kirishib ketmoq" },
      { en: "press ahead / on (with)", uz: "qiyinchilikka qaramay reja bo'yicha qat'iy davom etmoq" },
      { en: "kick off (with)", uz: "boshlamoq (tadbir, loyiha, uchrashuvni)" },
      { en: "knock off", uz: "ishni tugatmoq / narxni tushirmoq / nusxa ko'chirmoq" },
      { en: "lay off", uz: "ishdan bo'shatmoq (shtat qisqarishi sabab)" },
      { en: "snow under", uz: "ish yoki vazifalar bilan ko'milib ketmoq" },
      { en: "tide over", uz: "qiyin davrda vaqtincha yordam berib o'tkazib yubormoq" },
      { en: "while away", uz: "vaqtni maroqli yoki bemalol o'tkazmoq" },
      { en: "wind down", uz: "sekin-asta dam olishga o'tmoq / faoliyatni kamaytirmoq" },
      { en: "crop up", uz: "kutilmaganda paydo bo'lmoq (muammo, ish)" },
      { en: "dive in", uz: "ikkilanmay darhol ishga kirishmoq" },
      { en: "end up", uz: "oxir-oqibat biror holatga tushib qolmoq" },
      { en: "lie ahead", uz: "oldinda kutib turmoq (kelajak, sinov)" },
      { en: "make up", uz: "o'rnini to'ldirmoq / o'ylab topmoq / yarashmoq" },
      { en: "set out", uz: "yo'lga chiqmoq / aniq maqsad bilan kirishmoq" },
      { en: "take on", uz: "mas'uliyat yoki yangi ish olmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-movement-positions-exits",
    type: "phrasal",
    level: "C1&C2",
    icon: "🚶",
    title: "Movement, Positioning & Stepping Back",
    uzTitle: "Harakatlanish, joylashuv va chekinish",
    words: [
      { en: "cordon off", uz: "maxsus lenta yoki to'siq bilan o'rab qo'ymoq" },
      { en: "creep up on", uz: "sezdirmay yaqinlashmoq / to'satdan qamrab olmoq" },
      { en: "fall behind", uz: "ortda qolmoq (reja, to'lov, sur'atda)" },
      { en: "go astray", uz: "yo'ldan adashmoq / noto'g'ri yo'nalishga ketmoq" },
      { en: "head off", uz: "oldini olmoq / yo'lini to'smoq / boshqa tomonga burilmoq" },
      { en: "hold back", uz: "tutib qolmoq / hissiyot yoki harakatni tiymoq" },
      { en: "move in (with)", uz: "yangi uyga ko'chib kirmoq / kimnikigadir ko'chib o'tmoq" },
      { en: "move on", uz: "oldinga siljimoq / o'tmishni ortda qoldirmoq" },
      { en: "move out", uz: "uy yoki joydan ko'chib chiqib ketmoq" },
      { en: "move over", uz: "joy bo'shatib surilmoq" },
      { en: "pull over", uz: "mashinani yo'l chetiga to'xtatmoq" },
      { en: "slip away", uz: "sezdirmay chiqib ketmoq / tez o'tib ketmoq (vaqt)" },
      { en: "step aside", uz: "lavozim yoki ishdan chetga chiqmoq / yo'l bermoq" },
      { en: "stop off", uz: "yo'l-yo'lakay qisqa to'xtab o'tmoq" },
      { en: "tip up", uz: "ag'darilib ketmoq / ko'tarilib ag'darilmoq" },
      { en: "walk out", uz: "norozilik bildirib chiqib ketmoq / tashlab ketmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-speech-expression-persuasion",
    type: "phrasal",
    level: "C1&C2",
    icon: "🗣️",
    title: "Speech, Expression & Persuasion",
    uzTitle: "Nutq, fikr ifodalash va ishontirish",
    words: [
      { en: "blurt out", uz: "o'ylamay to'satdan aytib yubormoq" },
      { en: "get across", uz: "fikrni aniq va tushunarli yetkazib bermoq" },
      { en: "put across / over", uz: "g'oya yoki fikrni tinglovchiga tushuntirib bermoq" },
      { en: "get through (to)", uz: "gapni uqtirmoq / tushuntira olmoq" },
      { en: "come out with", uz: "g'alati yoki kutilmagan gap aytib yubormoq" },
      { en: "speak out", uz: "ochiq va dadil gapirmoq (adolatsizlik yoki muammo haqida)" },
      { en: "shout down", uz: "baqir-chaqir bilan gapirtirmay qo'ymoq" },
      { en: "talk over", uz: "batafsil muhokama qilib olmoq" },
      { en: "talk round", uz: "gaplashib ko'ndirmoq / fikrini o'zgartirmoq" },
      { en: "set down", uz: "rasman yozib qo'ymoq / qoida sifatida belgilamoq" },
      { en: "let on", uz: "sirni yoki bilganini sezdirib qo'ymoq" },
      { en: "pass on", uz: "boshqaga yetkazmoq / o'tkazmoq" },
      { en: "dry up", uz: "gap yoki g'oya tugab qolmoq / qurib qolmoq" },
      { en: "catch on", uz: "tushunib olmoq / keng tarqalmoq" },
      { en: "get (a)round", uz: "tarqalmoq (xabar, mish-mish) / aylanib yurmoq" },
      { en: "come out", uz: "oshkor bo'lmoq / nashr etilmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-nature-decline-emergence",
    type: "phrasal",
    level: "C1&C2",
    icon: "🌿",
    title: "Emergence, Decline, Temperature & Errors",
    uzTitle: "Paydo bo'lish, so'nish, harorat va xatolar",
    words: [
      { en: "chance upon", uz: "tasodifan duch kelib qolmoq" },
      { en: "come across", uz: "tasodifan uchratmoq yoki topib olmoq" },
      { en: "spring up", uz: "to'satdan va tez paydo bo'lmoq (shahar, kompaniya, muammo)" },
      { en: "die out", uz: "butunlay yo'qolib ketmoq / qirilib bitmoq (urf-odat, tur)" },
      { en: "kill off", uz: "butunlay yo'q qilmoq / tugatmoq" },
      { en: "dry up", uz: "qurib qolmoq / manbasi tugamoq" },
      { en: "heat up", uz: "qizimoq / keskinlashmoq (munozara, raqobat)" },
      { en: "cool down", uz: "sovimoq / hovuridan tushmoq / tinchlanmoq" },
      { en: "cut back (on)", uz: "xarajat yoki miqdorni qisqartirmoq" },
      { en: "dig up", uz: "qazib olmoq / yashirilgan ma'lumotni topib chiqarmoq" },
      { en: "store up", uz: "kelajak uchun zaxira qilib yig'moq" },
      { en: "throw out", uz: "chiqarib tashlamoq / rad etmoq (taklif, da'vo)" },
      { en: "throw up", uz: "qusmoq / kutilmagan natija yoki savol chiqarmoq" },
      { en: "slip up", uz: "e'tiborsizlikdan xato qilib qo'ymoq" },
      { en: "put down to", uz: "biror sabab yoki omilga bog'lamoq" },
      { en: "get through", uz: "qiyin davrni yengib o'tmoq / bog'lanmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-finance-accumulation-assessment",
    type: "phrasal",
    level: "C1&C2",
    icon: "📈",
    title: "Finance, Accumulation & Assessment",
    uzTitle: "Moliya, jamg'arish va baholash",
    words: [
      { en: "add up to", uz: "jami miqdorga yetmoq / ma'lum natijani anglatmoq" },
      { en: "mount up", uz: "ko'payib yig'ilib bormoq (qarz, xarajat, muammo)" },
      { en: "build up", uz: "to'planmoq / kuchaytirmoq / rivojlantirmoq" },
      { en: "clock up", uz: "ma'lum miqdor yoki masofani to'plab qo'ymoq" },
      { en: "carry over", uz: "keyingi davr yoki bosqichga o'tkazmoq" },
      { en: "buy up", uz: "ko'p qismini yoki hammasini sotib olmoq" },
      { en: "buy out", uz: "ulushini sotib olib to'liq egalik qilmoq" },
      { en: "buy off", uz: "pora berib sotib olmoq / og'zini yumdirmoq" },
      { en: "pay out", uz: "katta mablag' to'lamoq (mukofot, sug'urta, dividenda)" },
      { en: "pay back", uz: "qarzni uzmoq / o'ch olmoq" },
      { en: "club together", uz: "pul tashlab birgalikda mablag' yig'moq" },
      { en: "drum up", uz: "faol harakat bilan qo'llab-quvvatlov yoki mijoz jalb qilmoq" },
      { en: "size up", uz: "vaziyat yoki odamni sinchkovlik bilan baholab olmoq" },
      { en: "weigh down", uz: "og'irlik qilmoq / g'am yoki tashvishga botirmoq" },
      { en: "break down", uz: "tahlil qilib bo'lmoq / buzilmoq / ruhiy sinmoq" },
      { en: "take away", uz: "olib qo'ymoq / kamaytirmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-structures-arranging-weakening",
    type: "phrasal",
    level: "C1&C2",
    icon: "🏗️",
    title: "Structures, Arranging & Weakening",
    uzTitle: "Tuzilmalar, joylashtirish va kuchsizlantirish",
    words: [
      { en: "board up", uz: "taxta qoqib yopib qo'ymoq (deraza, eshik, bino)" },
      { en: "close up", uz: "butunlay yopilmoq / yaqinlashib tugamoq" },
      { en: "knock / pull / tear down", uz: "buzib tashlamoq (bino, devor, inshoot)" },
      { en: "prop up", uz: "tayanch bilan ushlab turmoq / sun'iy qo'llab quvvatlamoq" },
      { en: "pile up", uz: "uyulib ketmoq / ko'payib yig'ilib qolmoq" },
      { en: "spread out", uz: "yoyib qo'ymoq / tarqalib joylashmoq / vaqtga taqsimlamoq" },
      { en: "put together", uz: "qismlardan yig'moq / tuzib chiqmoq" },
      { en: "set up", uz: "tashkil etmoq / o'rnatmoq" },
      { en: "put up", uz: "o'rnatmoq / joylashtirmoq / taklif qilmoq" },
      { en: "put in", uz: "sarflamoq (vaqt, kuch) / o'rnatmoq / kiritmoq" },
      { en: "take down", uz: "yozib olmoq / yechib olmoq / buzmoq" },
      { en: "cut out", uz: "kesib olmoq / butunlay chiqarib tashlamoq / mos kelmoq" },
      { en: "fix up", uz: "ta'mirlamoq / tashkil qilib qo'ymoq" },
      { en: "water down", uz: "suyultirmoq / ta'sirini yoki keskinligini yumshatmoq" },
      { en: "wear down", uz: "asta-sekin zaiflashtirmoq / charchatib holdan toydirmoq" },
      { en: "come out", uz: "ma'lum bo'lmoq / nashr etilmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-health-emotions-reactions",
    type: "phrasal",
    level: "C1&C2",
    icon: "🩺",
    title: "Health, Emotions & Sudden Reactions",
    uzTitle: "Salomatlik, his-tuyg'ular va keskin reaksiyalar",
    words: [
      { en: "black out", uz: "qisqa vaqt hushdan ketmoq / chiroq o'chib qolmoq" },
      { en: "come out in", uz: "terida toshma yoki dog' bo'lib chiqmoq" },
      { en: "come round", uz: "hushiga kelmoq / o'ziga kelmoq" },
      { en: "pull through", uz: "og'ir kasallik yoki xavfdan omon chiqmoq" },
      { en: "get over", uz: "tuzalib ketmoq / qiyinchilikni yengib o'tmoq" },
      { en: "pass away / on", uz: "vafot etmoq" },
      { en: "shrivel up", uz: "qurib bujmayib qolmoq / kichrayib so'nmoq" },
      { en: "waste away", uz: "ozib-to'zib holdan ketmoq" },
      { en: "summon up", uz: "kuch, jasorat yoki sabrni yig'ib olmoq" },
      { en: "ward off", uz: "oldini olmoq / daf qilmoq (kasallik, xavf)" },
      { en: "lash out", uz: "keskin hujum qilmoq (so'z yoki harakat bilan)" },
      { en: "crease up", uz: "kulib yubormoq / ichak uzildi bo'lib kulmoq" },
      { en: "cotton on", uz: "birdan fahmlab olmoq / tushunib yetmoq" },
      { en: "play up", uz: "yaxshi ishlamay pand bermoq / injiqlik qilmoq" },
      { en: "get down", uz: "tushkunlikka tushirmoq / yozib olmoq" },
      { en: "go down (well / badly)", uz: "qabul qilinmoq (yaxshi yoki yomon kutib olinmoq)" },
      { en: "follow up", uz: "davom ettirib natijasini kuzatmoq / aniqlashtirmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-authority-conflict-policy",
    type: "phrasal",
    level: "C1&C2",
    icon: "⚖️",
    title: "Authority, Conflict, Policy & Resistance",
    uzTitle: "Hokimiyat, ziddiyat, siyosat va qarshilik",
    words: [
      { en: "crack down (on)", uz: "qattiq choralar ko'rib tartib o'rnatmoq / siquvga olmoq" },
      { en: "phase out", uz: "bosqichma-bosqich muomaladan chiqarib tugatmoq" },
      { en: "opt out (of)", uz: "ishtirok etmaslik yoki qatnashmaslikni tanlamoq" },
      { en: "stand up to", uz: "bosim yoki adolatsizlikka dadil qarshi turmoq" },
      { en: "talk down to", uz: "yuqoridan pastga qarab kamsitib gapirmoq" },
      { en: "push around", uz: "qo'pollik bilan buyruq berib xo'rlamoq" },
      { en: "single out", uz: "ko'pchilik orasidan maxsus ajratib ko'rsatmoq" },
      { en: "bring about", uz: "yuzaga keltirmoq / sabab bo'lmoq (o'zgarish, natija)" },
      { en: "hit back", uz: "javob qaytarmoq (tanqid yoki hujumga)" },
      { en: "back down", uz: "da'vo yoki qarordan chekinmoq" },
      { en: "give in", uz: "taslim bo'lmoq / yon bermoq" },
      { en: "lock up", uz: "qulflab qo'ymoq / qamoqqa olmoq" },
      { en: "take over", uz: "boshqaruvni qo'lga olmoq" },
      { en: "get in", uz: "saylanmoq / kirib olmoq / yetib kelmoq" },
      { en: "get off", uz: "jazodan qutulib qolmoq / tushmoq" }
    ]
  },
  {
    id: "c1c2-phrasal-improvement-social-dynamics",
    type: "phrasal",
    level: "C1&C2",
    icon: "✨",
    title: "Improvement, Socializing & Group Dynamics",
    uzTitle: "Yaxshilash, muloqot va jamoaviy munosabatlar",
    words: [
      { en: "brighten up", uz: "yorishmoq / kayfiyati ko'tarilmoq / jonlanmoq" },
      { en: "liven up", uz: "jonlantirmoq / quvnoq va faol holga keltirmoq" },
      { en: "smarten up", uz: "ozoda va tartibli ko'rinishga keltirmoq" },
      { en: "touch up", uz: "mayda kamchiliklarini tuzatib yangilamoq" },
      { en: "make over", uz: "tubdan o'zgartirib yangilamoq (ko'rinish, joy)" },
      { en: "patch up", uz: "yarashib olmoq / vaqtincha tuzatib qo'ymoq" },
      { en: "paper over", uz: "muammo yoki kelishmovchilikni yuzaki yashirib qo'ymoq" },
      { en: "mess up", uz: "barbod qilmoq / chalkashtirib yubormoq" },
      { en: "scrape through", uz: "zo'rg'a o'tib olmoq (imtihon, sinovdan)" },
      { en: "write off", uz: "foydasiz deb hisoblab hisobdan chiqarmoq" },
      { en: "run down", uz: "tanqid qilib kamsitmoq / quvvati tugamoq / bino eskirib qolmoq" },
      { en: "stand out", uz: "yaqqol ajralib ko'zga tashlanmoq" },
      { en: "blend in", uz: "atrof-muhit yoki odamlar orasiga singib ketmoq" },
      { en: "answer back", uz: "qo'pol yoki hurmatsizlik bilan javob qaytarmoq" },
      { en: "ask out", uz: "uchrashuvga taklif qilmoq" },
      { en: "break up", uz: "munosabatni tugatmoq / tarqalib ketmoq" },
      { en: "bring out", uz: "chiqarmoq / fazilat yoki xususiyatni namoyon etmoq" },
      { en: "bring together", uz: "birlashtirmoq / jamlab ko'rish" },
      { en: "bump into", uz: "tasodifan uchrab qolmoq" },
      { en: "cancel out", uz: "bir-birining ta'sirini yo'qqa chiqarmoq" },
      { en: "come between", uz: "orasiga tushib ajratmoq yoki munosabatni buzmoq" },
      { en: "crowd around", uz: "atrofini o'rab olmoq" },
      { en: "go together", uz: "bir-biriga mos kelmoq / birga bo'lmoq" },
      { en: "meet up", uz: "uchrashib ko'rishmoq" },
      { en: "open up", uz: "ichini bo'shatib gapirmoq / ochilmoq" },
      { en: "pick on", uz: "doimiy ravishda tanlab bezorilik qilmoq" },
      { en: "sound out", uz: "fikri yoki munosabatini bildirmay bilib olmoq" },
      { en: "take after", uz: "tashqi ko'rinish yoki xarakterda o'xshamoq" },
      { en: "take to", uz: "yoqtirib qolmoq / odatlanib qolmoq" },
      { en: "centre around", uz: "asosiy mavzusi yoki markazi biror narsaga qaratilgan bo'lmoq" },
      { en: "get into", uz: "chuqur qiziqib ketmoq / kirib bormoq" },
      { en: "go in for", uz: "shug'ullanmoq / qiziqish bildirmoq" },
      { en: "go off", uz: "yoqmay qolmoq / aynimoq / portlamoq" },
      { en: "grow on", uz: "asta-sekin yoqa boshlamoq" },
      { en: "hang out", uz: "vaqt o'tkazmoq / aylanib yurmoq" },
      { en: "keep up", uz: "sur'atini ushlab turmoq / davom ettirmoq" },
      { en: "laze around", uz: "bemalol yalqovlanib vaqt o'tkazmoq" },
      { en: "mess about / around", uz: "behuda vaqt o'tkazmoq / ehtiyotsiz harakat qilmoq" },
      { en: "pick up", uz: "o'rganib olmoq / yaxshilanmoq / olib ketmoq" },
      { en: "seek out", uz: "maxsus qidirib topmoq" },
      { en: "take off", uz: "taqlid qilib kulgili ko'rsatmoq / ko'tarilmoq / yechmoq" },
      { en: "take out", uz: "tashqariga olib chiqmoq / pul yechib olmoq" },
      { en: "warm up", uz: "qizishmoq (mashq, o'yin, suhbatda)" }
    ]
  }
  /*----------------------pharasal-verb-c1&c2-end----------------------*/
  /*--------------------phrasal-verbs--end------------------------*/
  /*---------------------------------------------c-1-end------------------------------------------------*/
  /*--------------------tobic-vocabulary--end----------------------*/
];