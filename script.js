(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 150000;
  const DELIVERY_FEE = 15000;
  const STORAGE_KEYS = {
    cart: 'korzinka_cart_v1',
    favorites: 'korzinka_favs_v1',
    location: 'korzinka_loc_v1',
    user: 'korzinka_user_v1',
    promo: 'korzinka_promo_v1'
  };

  const LOCATIONS = [
    'Toshkent, Chilonzor tumani',
    'Toshkent, Yunusobod tumani',
    'Toshkent, Mirzo Ulug‘bek tumani',
    'Toshkent, Yakkasaroy tumani',
    'Toshkent, Shayxontohur tumani',
    'Toshkent, Sergeli tumani',
    'Samarqand shahri',
    'Buxoro shahri',
    'Farg‘ona shahri',
    'Andijon shahri'
  ];

  const CATEGORIES = [
    { id: 'fruits-vegetables', name: 'Meva va sabzavotlar', icon: '🥬' },
    { id: 'meat-poultry', name: 'Go‘sht va parranda', icon: '🥩' },
    { id: 'dairy', name: 'Sut mahsulotlari', icon: '🥛' },
    { id: 'bakery', name: 'Non va pishiriqlar', icon: '🥖' },
    { id: 'drinks', name: 'Ichimliklar', icon: '🥤' },
    { id: 'sweets-chocolate', name: 'Shirinliklar va shokolad', icon: '🍫' },
    { id: 'household', name: 'Maishiy kimyo', icon: '🧴' },
    { id: 'personal-care', name: 'Shaxsiy gigiyena', icon: '🪥' },
    { id: 'frozen', name: 'Muzlatilgan mahsulotlar', icon: '❄️' },
    { id: 'grocery', name: 'Baqqollik mahsulotlari', icon: '🌾' }
  ];

  const PRODUCTS = [
    // 1. Meva va sabzavotlar (7)
    {
      id: 1,
      name: 'Bananlar saralangan (Ekvador)',
      category: 'fruits-vegetables',
      brand: 'Fresh Import',
      unit: '1 kg',
      price: 21990,
      oldPrice: 25990,
      inStock: true,
      origin: 'Ekvador',
      storage: '+12°C ... +14°C',
      image: 'https://www.themealdb.com/images/ingredients/Banana.png',
      description: 'Tabiiy shirin va yumshoq Ekvador bananlari. Nonushta, smuzi va bolalar tamaddisi uchun ayni muddao.',
      tags: ['weekly', 'popular', 'best', 'recommended']
    },
    {
      id: 2,
      name: 'Olma "Golden" shirin navli',
      category: 'fruits-vegetables',
      brand: 'Bog‘bon',
      unit: '1 kg',
      price: 18990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp',
      description: 'Qarsildoq va xushbo‘y Golden olmalari, vitaminlarga boy hamda kundalik isteʼmol uchun saralangan.',
      tags: ['popular', 'recommended']
    },
    {
      id: 3,
      name: 'Pomidor "Yusupov" shirali',
      category: 'fruits-vegetables',
      brand: 'Toshkent Bog‘lari',
      unit: '1 kg',
      price: 24990,
      oldPrice: 29990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+8°C ... +12°C',
      image: 'https://www.themealdb.com/images/ingredients/Tomatoes.png',
      description: 'Anʼanaviy shirali va etdor Yusupov pomidorlari. Salatlar va issiq taomlar uchun ideal tanlov.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 4,
      name: 'Bodring yangi issiqxona',
      category: 'fruits-vegetables',
      brand: 'Eco Greens',
      unit: '1 kg',
      price: 16490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+6°C ... +10°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp',
      description: 'Har kuni ertalab terib olingan qarsildoq issiqxona bodringlari.',
      tags: ['new', 'popular']
    },
    {
      id: 5,
      name: 'Kartoshka saralangan (yuvilgan)',
      category: 'fruits-vegetables',
      brand: 'Dehqon',
      unit: '1 kg',
      price: 6990,
      oldPrice: 8490,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+4°C ... +8°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/potatoes/thumbnail.webp',
      description: 'Qovurish, qaynatish va palov hamda sho‘rvalar tayyorlash uchun tozalangan sara kartoshka.',
      tags: ['weekly', 'best', 'special']
    },
    {
      id: 6,
      name: 'Apelsin shirali (Misr)',
      category: 'fruits-vegetables',
      brand: 'Citrus Gold',
      unit: '1 kg',
      price: 22490,
      oldPrice: null,
      inStock: true,
      origin: 'Misr',
      storage: '+4°C ... +8°C',
      image: 'https://www.themealdb.com/images/ingredients/Orange.png',
      description: 'S vitaminiga boy, po‘sti oson archiladigan va sharbat chiqarishga mos apelsinlar.',
      tags: ['new', 'recommended']
    },
    {
      id: 7,
      name: 'Qizil sabzi saralangan',
      category: 'fruits-vegetables',
      brand: 'Dehqon',
      unit: '1 kg',
      price: 5490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Carrots.png',
      description: 'O‘zbek palovi va salatlar uchun sara, shirin qizil sabzi.',
      tags: ['best']
    },

    // 2. Go‘sht va parranda go‘shti (6)
    {
      id: 8,
      name: 'Mol go‘shti lahm (suyaksiz)',
      category: 'meat-poultry',
      brand: 'Korzinka Qassobxonasi',
      unit: '1 kg',
      price: 109990,
      oldPrice: 119990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '0°C ... +4°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp',
      description: 'Halol sertifikatlangan, yangi so‘yilgan suyaksiz mol go‘shti lahmi.',
      tags: ['weekly', 'popular', 'best']
    },
    {
      id: 9,
      name: 'Tovuq filesi "Saxovat"',
      category: 'meat-poultry',
      brand: 'Saxovat Broiler',
      unit: '1 kg',
      price: 46990,
      oldPrice: 52990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '0°C ... +4°C',
      image: 'https://www.themealdb.com/images/ingredients/Chicken%20Breasts.png',
      description: 'Sovutilgan parhezbop tovuq ko‘krak filesi. Tez pishadi va oqsilga boy.',
      tags: ['weekly', 'popular', 'recommended']
    },
    {
      id: 10,
      name: 'Q/K kolbasa "Sherin Ekstra"',
      category: 'meat-poultry',
      brand: 'Sherin',
      unit: '700 g',
      price: 50990,
      oldPrice: 73890,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Sausages.png',
      description: 'Yuqori navli dudlangan va qaynatilgan Sherin Ekstra kolbasasi — nonushta va buterbrodlar uchun.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 11,
      name: 'Y/K kolbasa "Rozmetov Asl Farhod"',
      category: 'meat-poultry',
      brand: 'Rozmetov',
      unit: '500 g',
      price: 65790,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Beef.png',
      description: 'Rozmetov brendidan sara go‘sht va ziravorlar asosida tayyorlangan yarim dudlangan kolbasa.',
      tags: ['popular', 'recommended']
    },
    {
      id: 12,
      name: 'Qo‘y go‘shti qovurg‘a qismi',
      category: 'meat-poultry',
      brand: 'Korzinka Qassobxonasi',
      unit: '1 kg',
      price: 98990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '0°C ... +4°C',
      image: 'https://www.themealdb.com/images/ingredients/Lamb.png',
      description: 'Qozon kabob, sho‘rva va dimlama uchun yumshoq yangi qo‘y qovurg‘alari.',
      tags: ['new']
    },
    {
      id: 13,
      name: 'Tovuq sonlari sovutilgan',
      category: 'meat-poultry',
      brand: 'Saxovat Broiler',
      unit: '1 kg',
      price: 36990,
      oldPrice: 41990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '0°C ... +4°C',
      image: 'https://www.themealdb.com/images/ingredients/Chicken%20Thighs.png',
      description: 'Duxovkada pishirish va gril uchun shirali tovuq sonlari.',
      tags: ['special', 'new']
    },

    // 3. Sut mahsulotlari (7)
    {
      id: 14,
      name: 'Sut "Musaffo" 3.2% Tetra Pak',
      category: 'dairy',
      brand: 'Musaffo',
      unit: '1 L',
      price: 15490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/milk/thumbnail.webp',
      description: 'Tabiiy sigir sutidan tayyorlangan ultra-pasterizatsiyalangan 3.2% yog‘li Musaffo suti.',
      tags: ['popular', 'best', 'recommended']
    },
    {
      id: 15,
      name: 'Sut "Lactel" 6% Tetra Pak',
      category: 'dairy',
      brand: 'Lactel',
      unit: '1 L',
      price: 13890,
      oldPrice: 15990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://www.themealdb.com/images/ingredients/Milk.png',
      description: 'Qaymoqli taʼmga ega 6% li Lactel suti — choy, kofe va pishiriqlar uchun ajoyib.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 16,
      name: 'Qatiq "Kamilka" 3% tabiiy',
      category: 'dairy',
      brand: 'Kamilka',
      unit: '900 g',
      price: 18890,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Yogurt.png',
      description: 'Anʼanaviy texnologiya bo‘yicha ivitilgan quyuq va foydali Kamilka qatig‘i.',
      tags: ['popular', 'recommended']
    },
    {
      id: 17,
      name: 'Kefir "Musaffo" 2.5%',
      category: 'dairy',
      brand: 'Musaffo',
      unit: '900 g',
      price: 15990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80',
      description: 'Hazm qilish tizimi uchun foydali jonli bakteriyalarga boy tabiiy kefir.',
      tags: ['new']
    },
    {
      id: 18,
      name: 'Sariyog‘ "Musaffo" 82.5%',
      category: 'dairy',
      brand: 'Musaffo',
      unit: '200 g',
      price: 37390,
      oldPrice: 42990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Butter.png',
      description: 'Yuqori yog‘lilikdagi haqiqiy qaymoqli sariyog‘. Nonushta va pishiriqlar uchun ideal.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 19,
      name: 'Smetana "Derevenskoe Utro" 20%',
      category: 'dairy',
      brand: 'Derevenskoe Utro',
      unit: '350 g',
      price: 19490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Sour%20Cream.png',
      description: 'Quyuq va mayin taʼmli 20% li smetana.',
      tags: ['popular']
    },
    {
      id: 20,
      name: 'Tvorog "Kamilka" 5% mayin',
      category: 'dairy',
      brand: 'Kamilka',
      unit: '250 g',
      price: 16990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/ingredients/Cottage%20Cheese.png',
      description: 'Kalsiy va oqsilga boy sog‘lom nonushta uchun tabiiy tvorog.',
      tags: ['recommended']
    },

    // 4. Non va qandolat (6)
    {
      id: 21,
      name: 'Toshkent patir noni (issiq)',
      category: 'bakery',
      brand: 'Korzinka Novvoyxonasi',
      unit: '400 g',
      price: 6490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://www.themealdb.com/images/ingredients/Bread.png',
      description: 'Har tong do‘konimiz tandirida yopiladigan xushbo‘y va yumshoq o‘zbek patir noni.',
      tags: ['popular', 'best', 'recommended']
    },
    {
      id: 22,
      name: 'Tost noni kesilgan "Oila"',
      category: 'bakery',
      brand: 'Oila',
      unit: '450 g',
      price: 7990,
      oldPrice: 9490,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://www.themealdb.com/images/ingredients/Wholegrain%20Bread.png',
      description: 'Sendvich va tosterlar uchun bir tekisda kesilgan mayin bug‘doy noni.',
      tags: ['weekly', 'special']
    },
    {
      id: 23,
      name: 'Fransuz bageti qarsildoq',
      category: 'bakery',
      brand: 'Korzinka Novvoyxonasi',
      unit: '280 g',
      price: 8490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://www.themealdb.com/images/ingredients/Baguette.png',
      description: 'Oltinrang qarsildoq po‘stloqli va ichi g‘ovak klassik fransuz bageti.',
      tags: ['new', 'popular']
    },
    {
      id: 24,
      name: 'Sariyog‘li kruassan (2 dona)',
      category: 'bakery',
      brand: 'Korzinka Novvoyxonasi',
      unit: '140 g',
      price: 14990,
      oldPrice: 17990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://www.themealdb.com/images/media/meals/7mxnzz1593350801.jpg',
      description: 'Qatlama xamirdan pishirilgan havo kabi yengil va sariyog‘li kruassanlar.',
      tags: ['weekly', 'new', 'recommended']
    },
    {
      id: 25,
      name: 'Javdar noni "Borodinskiy"',
      category: 'bakery',
      brand: 'Korzinka Novvoyxonasi',
      unit: '400 g',
      price: 7290,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://www.themealdb.com/images/ingredients/Rye%20Bread.png',
      description: 'Koriandr va solod qo‘shilgan xushbo‘y qora javdar noni.',
      tags: ['recommended']
    },
    {
      id: 26,
      name: 'Biskvitli rulet vanilli',
      category: 'bakery',
      brand: 'Korzinka Novvoyxonasi',
      unit: '320 g',
      price: 22990,
      oldPrice: null,
      inStock: false,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg',
      description: 'Mayin qaymoqli krem bilan to‘ldirilgan choybop vanilli rulet.',
      tags: ['new']
    },

    // 5. Ichimliklar (7)
    {
      id: 27,
      name: 'Coca-Cola Classic gazlangan ichimlik',
      category: 'drinks',
      brand: 'Coca-Cola',
      unit: '1.5 L',
      price: 12890,
      oldPrice: 14990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg/960px-15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      description: 'Barcha dasturxonlarning sevimli tetiklantiruvchi klassik Coca-Cola ichimligi.',
      tags: ['weekly', 'popular', 'best', 'special']
    },
    {
      id: 28,
      name: 'Coca-Cola Classic',
      category: 'drinks',
      brand: 'Coca-Cola',
      unit: '1 L',
      price: 9890,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp',
      description: 'Qulay 1 litrlik qadoqdagi klassik gazlangan ichimlik.',
      tags: ['popular', 'best']
    },
    {
      id: 29,
      name: 'Gazsiz ichimlik suvi "Hydrolife Eco"',
      category: 'drinks',
      brand: 'Hydrolife',
      unit: '1.5 L',
      price: 4490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/water/thumbnail.webp',
      description: 'Tog‘ buloqlaridan olingan yumshoq va muvozanatli kundalik ichimlik suvi.',
      tags: ['best', 'recommended']
    },
    {
      id: 30,
      name: 'Maʼdanli suv "Chortoq" gazlangan',
      category: 'drinks',
      brand: 'Chortoq',
      unit: '1.5 L',
      price: 12490,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/thumbnail.webp',
      description: 'Farg‘ona vodiysining mashhur Chortoq shifobaxsh maʼdanli suvi.',
      tags: ['popular', 'recommended']
    },
    {
      id: 31,
      name: 'Tabiiy olma sharbati "Dena" Gold',
      category: 'drinks',
      brand: 'Dena',
      unit: '1 L',
      price: 16990,
      oldPrice: 19490,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +25°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp',
      description: 'Konservantlarsiz, quyoshda pishgan olmalardan tayyorlangan tabiiy sharbat.',
      tags: ['weekly', 'special']
    },
    {
      id: 32,
      name: 'Ko‘k choy "Ahmad Tea" bargli',
      category: 'drinks',
      brand: 'Ahmad Tea',
      unit: '100 g',
      price: 29990,
      oldPrice: null,
      inStock: true,
      origin: 'Buyuk Britaniya / Xitoy',
      storage: 'Quruq joyda',
      image: 'https://images.unsplash.com/photo-1639448419368-7b2cd69aeadb?auto=format&fit=crop&w=800&q=80',
      description: 'Yirik bargli xushbo‘y va tetiklantiruvchi klassik ko‘k choy.',
      tags: ['new', 'recommended']
    },
    {
      id: 33,
      name: 'Qahva "Nescafe Gold" eruvchan',
      category: 'drinks',
      brand: 'Nescafe',
      unit: '95 g',
      price: 48990,
      oldPrice: 57990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/thumbnail.webp',
      description: 'Arabika donalarining mayin hidi va boy taʼmiga ega oltinrang eruvchan qahva.',
      tags: ['weekly', 'popular', 'special']
    },

    // 6. Shirinliklar va shokolad (6)
    {
      id: 34,
      name: 'Shokolad "Alpen Gold" sutli va fundukli',
      category: 'sweets-chocolate',
      brand: 'Alpen Gold',
      unit: '85 g',
      price: 12990,
      oldPrice: 15990,
      inStock: true,
      origin: 'Rossiya',
      storage: '+15°C ... +21°C',
      image: 'https://www.themealdb.com/images/ingredients/Milk%20Chocolate.png',
      description: 'Qovurilgan funduk yong‘oqlari qo‘shilgan mayin Alpen Gold sutli shokoladi.',
      tags: ['weekly', 'popular', 'best', 'special']
    },
    {
      id: 35,
      name: 'Shokolad "Nestle" achchiq 70%',
      category: 'sweets-chocolate',
      brand: 'Nestle',
      unit: '82 g',
      price: 13990,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: '+15°C ... +21°C',
      image: 'https://www.themealdb.com/images/ingredients/Dark%20Chocolate.png',
      description: 'Kakao miqdori yuqori bo‘lgan klassik achchiq shokolad plitkasi.',
      tags: ['recommended']
    },
    {
      id: 36,
      name: 'Konfetlar "Raffaello" sovg‘a qutisi',
      category: 'sweets-chocolate',
      brand: 'Ferrero',
      unit: '150 g',
      price: 56990,
      oldPrice: 66990,
      inStock: true,
      origin: 'Italiya / Rossiya',
      storage: '+14°C ... +22°C',
      image: 'https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg',
      description: 'Kokos qirindisi va butun bodomli mashhur Raffaello konfetlari.',
      tags: ['weekly', 'special', 'popular']
    },
    {
      id: 37,
      name: 'Pechenye "Yubileynoe" anʼanaviy',
      category: 'sweets-chocolate',
      brand: 'Yubileynoe',
      unit: '313 g',
      price: 16490,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/ingredients/Digestive%20Biscuits.png',
      description: 'Choy va sut bilan tanovul qilish uchun sevimli qarsildoq pechenye.',
      tags: ['best']
    },
    {
      id: 38,
      name: 'Vafli "Yashenka" shokoladli',
      category: 'sweets-chocolate',
      brand: 'Yashenka',
      unit: '200 g',
      price: 11990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/media/meals/0wmns51784837949.jpg',
      description: 'Shokoladli krem qatlamli yengil va qarsildoq vaflilar.',
      tags: ['new']
    },
    {
      id: 39,
      name: 'Asalli tort "Medovik" uy usulida',
      category: 'sweets-chocolate',
      brand: 'Korzinka Qandolatxonasi',
      unit: '600 g',
      price: 64990,
      oldPrice: 74990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '+2°C ... +6°C',
      image: 'https://www.themealdb.com/images/media/meals/yleo1y1784839077.jpg',
      description: 'Tabiiy gul asali va smetanali krem asosida tayyorlangan bayramona tort.',
      tags: ['weekly', 'recommended', 'new']
    },

    // 7. Maishiy kimyo (6)
    {
      id: 40,
      name: 'Kir yuvish kukuni "Tide" Color',
      category: 'household',
      brand: 'Tide',
      unit: '3 kg',
      price: 79990,
      oldPrice: 94990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/HK_SKD_TKO_Po_Yap_Road_%E5%B0%87%E8%BB%8D%E6%BE%B3%E5%BB%A3%E5%A0%B4_Tseung_Kwan_O_Plaza_K-mart_fresh_food_indoor_market_shop_Kai_Bo_Food_Supermarket_Wayway_Laundry_Liquid_plastic_bottle_July_2021_SS2_01.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      description: 'Rangli kiyimlar yorqinligini saqlab, dog‘larni chuqur tozalovchi kir yuvish kukuni.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 41,
      name: 'Idish yuvish geli "Fairy" Limon',
      category: 'household',
      brand: 'Fairy',
      unit: '900 ml',
      price: 29990,
      oldPrice: 35990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Xona harorati',
      image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
      description: 'Sovuq suvda ham yog‘larni bir tomchidan oson erituvchi limonli gel.',
      tags: ['weekly', 'popular', 'best']
    },
    {
      id: 42,
      name: 'Qog‘oz sochiqlar "Zewa" 2 qavatli',
      category: 'household',
      brand: 'Zewa',
      unit: '2 dona',
      price: 21490,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/thumbnail.webp',
      description: 'Namlikni tez shimuvchi mustahkam oshxona qog‘oz sochiqlari.',
      tags: ['popular']
    },
    {
      id: 43,
      name: 'Tualet qog‘ozi "Papia" 3 qavatli',
      category: 'household',
      brand: 'Papia',
      unit: '8 dona',
      price: 38990,
      oldPrice: null,
      inStock: true,
      origin: 'Turkiya / Rossiya',
      storage: 'Quruq joyda',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      description: '100% sellyulozadan tayyorlangan yumshoq va mustahkam 3 qavatli qog‘oz.',
      tags: ['recommended']
    },
    {
      id: 44,
      name: 'Kir yumshatgich "Lenor" Alpin',
      category: 'household',
      brand: 'Lenor',
      unit: '1.8 L',
      price: 44990,
      oldPrice: 52990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Xona harorati',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      description: 'Kiyimlarga uzoq muddatli musaffo hid va mayinlik bag‘ishlovchi konditsioner.',
      tags: ['special', 'new']
    },
    {
      id: 45,
      name: 'Chiqindi paketlari "365 kun" 60 L',
      category: 'household',
      brand: '365 kun',
      unit: '20 dona',
      price: 11990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Xona harorati',
      image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/ice-cube-tray/thumbnail.webp',
      description: 'Korzinka xususiy brendidan mustahkam bog‘ichli maishiy chiqindi paketlari.',
      tags: ['best']
    },

    // 8. Shaxsiy gigiyena (6)
    {
      id: 46,
      name: 'Tish pastasi "Colgate" Total 12',
      category: 'personal-care',
      brand: 'Colgate',
      unit: '100 ml',
      price: 26990,
      oldPrice: 31990,
      inStock: true,
      origin: 'Xitoy / Polsha',
      storage: 'Xona harorati',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      description: 'Og‘iz bo‘shlig‘ini 12 soat davomida kompleks himoyalovchi tish pastasi.',
      tags: ['weekly', 'popular', 'best']
    },
    {
      id: 47,
      name: 'Shampun "Head & Shoulders" Mentol',
      category: 'personal-care',
      brand: 'Head & Shoulders',
      unit: '400 ml',
      price: 54990,
      oldPrice: 64990,
      inStock: true,
      origin: 'Ruminiya',
      storage: 'Xona harorati',
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Dove_shampoo_bottle_in_black_background.jpg/960px-Dove_shampoo_bottle_in_black_background.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      description: 'Qazg‘oqqa qarshi mentol ekstraktli salqinlantiruvchi shampun.',
      tags: ['weekly', 'special']
    },
    {
      id: 48,
      name: 'Suyuq qo‘l sovuni "Attitude" tabiiy',
      category: 'personal-care',
      brand: 'Attitude',
      unit: '300 ml',
      price: 28990,
      oldPrice: null,
      inStock: true,
      origin: 'Kanada / Yevropa',
      storage: 'Xona harorati',
      image: 'https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/thumbnail.webp',
      description: 'Terini quritmaydigan o‘simlik ekstraktlari asosidagi yumshoq suyuq sovun.',
      tags: ['new', 'recommended']
    },
    {
      id: 49,
      name: 'Dush geli "Olay" namlantiruvchi',
      category: 'personal-care',
      brand: 'Olay',
      unit: '250 ml',
      price: 34990,
      oldPrice: null,
      inStock: true,
      origin: 'AQSh / Yevropa',
      storage: 'Xona harorati',
      image: 'https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/thumbnail.webp',
      description: 'Shi yog‘i bilan boyitilgan terini mayinlashtiruvchi dush geli.',
      tags: ['new']
    },
    {
      id: 50,
      name: 'Erkaklar losyoni "Vaseline Men"',
      category: 'personal-care',
      brand: 'Vaseline',
      unit: '200 ml',
      price: 31990,
      oldPrice: null,
      inStock: false,
      origin: 'Buyuk Britaniya',
      storage: 'Xona harorati',
      image: 'https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/thumbnail.webp',
      description: 'Tez singadigan yuz va tana uchun namlantiruvchi losyon.',
      tags: ['recommended']
    },
    {
      id: 51,
      name: 'Dezodorant sprey "Rexona" Clinical',
      category: 'personal-care',
      brand: 'Rexona',
      unit: '150 ml',
      price: 36990,
      oldPrice: 42990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Xona harorati',
      image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Bench_i_sport_body_spray.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
      description: '48 soatgacha ishonchli himoya va musaffolik taʼminlovchi antiperspirant.',
      tags: ['special']
    },

    // 9. Muzlatilgan mahsulotlar (6)
    {
      id: 52,
      name: 'Chuchvara "Rozmetov" qo‘lda tugilgan',
      category: 'frozen',
      brand: 'Rozmetov',
      unit: '800 g',
      price: 44990,
      oldPrice: 51990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '-18°C',
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Pelmeni_Russian.jpg/960px-Pelmeni_Russian.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      description: 'Halol mol go‘shtidan yupqa xamirga tugilgan mazali chuchvaralar.',
      tags: ['weekly', 'popular', 'best']
    },
    {
      id: 53,
      name: 'Muzqaymoq "Imkon" Plombir vanna',
      category: 'frozen',
      brand: 'Imkon',
      unit: '500 g',
      price: 32990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: '-18°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp',
      description: 'Tabiiy qaymoqdan tayyorlangan oilaviy klassik plombir muzqaymog‘i.',
      tags: ['popular', 'recommended']
    },
    {
      id: 54,
      name: 'Muzlatilgan qulupnay "4 Sezona"',
      category: 'frozen',
      brand: '4 Sezona',
      unit: '400 g',
      price: 29990,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: '-18°C',
      image: 'https://cdn.dummyjson.com/product-images/groceries/strawberry/thumbnail.webp',
      description: 'Shok usulida muzlatilgan vitaminlarga boy butun qulupnay mevalari.',
      tags: ['new']
    },
    {
      id: 55,
      name: 'Tovuq naggetslari "Miratorg"',
      category: 'frozen',
      brand: 'Miratorg',
      unit: '300 g',
      price: 35990,
      oldPrice: 41990,
      inStock: true,
      origin: 'Rossiya',
      storage: '-18°C',
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Chicken_nuggets_on_a_plate.jpg/960px-Chicken_nuggets_on_a_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      description: '10 daqiqada tayyor bo‘ladigan qarsildoq tovuq filesi naggetslari.',
      tags: ['weekly', 'special', 'new']
    },
    {
      id: 56,
      name: 'Muzlatilgan sabzavotlar "Meksika"',
      category: 'frozen',
      brand: '4 Sezona',
      unit: '400 g',
      price: 22490,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: '-18°C',
      image: 'https://www.themealdb.com/images/ingredients/Peas.png',
      description: 'Jo‘xori, yashil no‘xat, sabzi va bulg‘or qalampiri aralashmasi.',
      tags: ['recommended']
    },
    {
      id: 57,
      name: 'Muzlatilgan ko‘kat va chernika',
      category: 'frozen',
      brand: 'Eco Berry',
      unit: '300 g',
      price: 33990,
      oldPrice: null,
      inStock: true,
      origin: 'Polsha',
      storage: '-18°C',
      image: 'https://www.themealdb.com/images/ingredients/Blueberries.png',
      description: 'Pishiriq, kasha va smuzilar uchun saralangan muzlatilgan chernika.',
      tags: ['new']
    },

    // 10. Baqqollik mahsulotlari (7)
    {
      id: 58,
      name: 'Kungaboqar yog‘i "Sloboda" tozalangan',
      category: 'grocery',
      brand: 'Sloboda',
      unit: '1 L',
      price: 21990,
      oldPrice: 25490,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Qorong‘i salqin joy',
      image: 'https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp',
      description: 'Qovurish va salatlar uchun yuqori darajada tozalangan kungaboqar yog‘i.',
      tags: ['weekly', 'popular', 'best', 'special']
    },
    {
      id: 59,
      name: 'Kungaboqar yog‘i "365 kun"',
      category: 'grocery',
      brand: '365 kun',
      unit: '1 L',
      price: 16990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Qorong‘i salqin joy',
      image: 'https://www.themealdb.com/images/ingredients/Sunflower%20Oil.png',
      description: 'Korzinka hamyonbop brendidan har kunlik taomlar uchun tozalangan yog‘.',
      tags: ['best', 'recommended']
    },
    {
      id: 60,
      name: 'Makaron "Makfa" Spiral',
      category: 'grocery',
      brand: 'Makfa',
      unit: '400 g',
      price: 11490,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/ingredients/Macaroni.png',
      description: 'Qattiq bug‘doy navlaridan tayyorlangan, qaynatilganda shaklini yo‘qotmaydigan makaron.',
      tags: ['popular', 'best']
    },
    {
      id: 61,
      name: 'Bug‘doy uni "Makfa" oliy nav',
      category: 'grocery',
      brand: 'Makfa',
      unit: '2 kg',
      price: 17990,
      oldPrice: 21990,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/ingredients/Flour.png',
      description: 'Pishiriq, somsa va nonlar uchun qordek oppoq oliy navli bug‘doy uni.',
      tags: ['weekly', 'special', 'best']
    },
    {
      id: 62,
      name: 'Lazer guruchi saralangan (Xorazm)',
      category: 'grocery',
      brand: 'Xorazm Don',
      unit: '1 kg',
      price: 27990,
      oldPrice: null,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Quruq joyda',
      image: 'https://cdn.dummyjson.com/product-images/groceries/rice/thumbnail.webp',
      description: 'Haqiqiy Toshkent va Xorazm palovi uchun uzun donali lazer guruchi.',
      tags: ['popular', 'recommended']
    },
    {
      id: 63,
      name: 'Spagetti "Makfa" klassik',
      category: 'grocery',
      brand: 'Makfa',
      unit: '450 g',
      price: 12490,
      oldPrice: null,
      inStock: true,
      origin: 'Rossiya',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/ingredients/Spaghetti.png',
      description: 'Italyancha pasta va uy taomlari uchun qattiq bug‘doyli spagetti.',
      tags: ['new']
    },
    {
      id: 64,
      name: 'Shakar oq kristall saralangan',
      category: 'grocery',
      brand: 'Angren Shakar',
      unit: '1 kg',
      price: 14490,
      oldPrice: 15990,
      inStock: true,
      origin: 'O‘zbekiston',
      storage: 'Quruq joyda',
      image: 'https://www.themealdb.com/images/ingredients/Sugar.png',
      description: 'Choy, murabbo va pishiriqlar uchun toza oq kristall shakar.',
      tags: ['weekly', 'best']
    }
  ];

  // Application State
  const state = {
    cart: loadStorage(STORAGE_KEYS.cart, {}),
    favorites: loadStorage(STORAGE_KEYS.favorites, []),
    location: loadStorage(STORAGE_KEYS.location, LOCATIONS[0]),
    user: loadStorage(STORAGE_KEYS.user, null),
    promoApplied: loadStorage(STORAGE_KEYS.promo, false),
    activeCategory: 'all',
    spotlightCategory: 'fruits-vegetables',
    searchQuery: '',
    discountOnly: false,
    inStockOnly: false,
    sortBy: 'featured',
    heroIndex: 0,
    modalProductId: null,
    modalQty: 1,
    cardQtyMap: {}
  };

  // Helper Functions
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted environments
    }
  }

  function formatUZS(amount) {
    return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
  }

  function getDiscountPercent(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  }

  function getCategoryName(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.name : 'Barcha toifalar';
  }

  function createFallbackSvgUrl(title) {
    const label = encodeURIComponent(title.slice(0, 18));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#EAF7EE"/><circle cx="200" cy="125" r="46" fill="#009944" fill-opacity="0.16"/><path d="M180 120h40l-5 25h-30l-5-25z" stroke="#009944" stroke-width="3" fill="none"/><text x="200" y="210" font-family="sans-serif" font-size="16" font-weight="700" fill="#006B2F" text-anchor="middle">${label}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${svg}`;
  }

  function showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' toast-error' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  // Build Product Card HTML
  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    const discount = getDiscountPercent(product);
    const isFav = state.favorites.includes(product.id);
    const stagedQty = state.cardQtyMap[product.id] || 1;

    card.innerHTML = `
      <div class="product-media" data-open-product="${product.id}">
        ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
        <button type="button" class="fav-toggle-btn ${isFav ? 'active' : ''}" data-fav-id="${product.id}" aria-label="Sevimlilarga qo‘shish">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-status-row">
        <span class="stock-badge ${product.inStock ? 'stock-in' : 'stock-out'}">
          ${product.inStock ? 'Mavjud' : 'Omborda yo‘q'}
        </span>
        <span class="unit-tag">${product.unit}</span>
      </div>
      <h3 class="product-title" data-open-product="${product.id}">${product.name}</h3>
      <div class="product-price-row">
        <span class="current-price ${discount > 0 ? 'has-discount' : ''}">${formatUZS(product.price)}</span>
        ${product.oldPrice ? `<span class="old-price">${formatUZS(product.oldPrice)}</span>` : ''}
      </div>
      <div class="product-card-controls">
        <div class="qty-stepper">
          <button type="button" data-card-minus="${product.id}" ${!product.inStock ? 'disabled' : ''} aria-label="Kamaytirish">&minus;</button>
          <span data-card-qty="${product.id}">${stagedQty}</span>
          <button type="button" data-card-plus="${product.id}" ${!product.inStock ? 'disabled' : ''} aria-label="Oshirish">+</button>
        </div>
        <button type="button" class="add-to-cart-btn" data-add-cart="${product.id}" ${!product.inStock ? 'disabled' : ''}>
          ${product.inStock ? 'Savatga' : 'Tugagan'}
        </button>
      </div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = createFallbackSvgUrl(product.name);
      }
    });

    return card;
  }

  function renderGrid(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const fragment = document.createDocumentFragment();
    list.forEach((product) => fragment.appendChild(createProductCard(product)));
    container.appendChild(fragment);
  }

  // Render Categories Everywhere
  function renderCategoriesUI() {
    const dropdown = document.getElementById('dropdownCategoryList');
    const strip = document.getElementById('categoriesGrid');
    const mobileList = document.getElementById('mobileCategoryList');
    const chips = document.getElementById('catalogCategoryChips');
    const spotlightTabs = document.getElementById('spotlightTabs');

    dropdown.innerHTML = '';
    strip.innerHTML = '';
    mobileList.innerHTML = '';
    chips.innerHTML = '';
    spotlightTabs.innerHTML = '';

    // "All" chip
    const allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = `cat-chip-btn ${state.activeCategory === 'all' ? 'active' : ''}`;
    allChip.dataset.category = 'all';
    allChip.textContent = `Barchasi (${PRODUCTS.length})`;
    chips.appendChild(allChip);

    CATEGORIES.forEach((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat.id).length;

      // Dropdown item
      const ddBtn = document.createElement('button');
      ddBtn.type = 'button';
      ddBtn.className = 'dropdown-cat-item';
      ddBtn.dataset.category = cat.id;
      ddBtn.innerHTML = `
        <span class="dropdown-cat-left"><span>${cat.icon}</span><span>${cat.name}</span></span>
        <span class="dropdown-cat-count">${count}</span>
      `;
      dropdown.appendChild(ddBtn);

      // Strip tile
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `category-tile ${state.activeCategory === cat.id ? 'active' : ''}`;
      tile.dataset.category = cat.id;
      tile.innerHTML = `
        <span class="category-tile-icon">${cat.icon}</span>
        <span class="category-tile-info">
          <strong>${cat.name}</strong>
          <span>${count} ta mahsulot</span>
        </span>
      `;
      strip.appendChild(tile);

      // Mobile list item
      const mobBtn = document.createElement('button');
      mobBtn.type = 'button';
      mobBtn.className = 'dropdown-cat-item';
      mobBtn.dataset.category = cat.id;
      mobBtn.innerHTML = `
        <span class="dropdown-cat-left"><span>${cat.icon}</span><span>${cat.name}</span></span>
        <span class="dropdown-cat-count">${count}</span>
      `;
      mobileList.appendChild(mobBtn);

      // Catalog filter chip
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `cat-chip-btn ${state.activeCategory === cat.id ? 'active' : ''}`;
      chip.dataset.category = cat.id;
      chip.textContent = `${cat.icon} ${cat.name}`;
      chips.appendChild(chip);

      // Spotlight tab
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `spotlight-tab-btn ${state.spotlightCategory === cat.id ? 'active' : ''}`;
      tab.dataset.spotlightCat = cat.id;
      tab.textContent = `${cat.icon} ${cat.name}`;
      spotlightTabs.appendChild(tab);
    });
  }

  function renderShowcases() {
    renderGrid('weeklyOffersGrid', PRODUCTS.filter((p) => p.tags.includes('weekly')).slice(0, 4));
    renderGrid('popularProductsGrid', PRODUCTS.filter((p) => p.tags.includes('popular')).slice(0, 4));
    renderGrid('newArrivalsGrid', PRODUCTS.filter((p) => p.tags.includes('new')).slice(0, 4));
    renderGrid('bestSellersGrid', PRODUCTS.filter((p) => p.tags.includes('best')).slice(0, 4));
    renderGrid('specialDiscountsGrid', PRODUCTS.filter((p) => p.tags.includes('special')).slice(0, 4));
    renderGrid('recommendedProductsGrid', PRODUCTS.filter((p) => p.tags.includes('recommended')).slice(0, 4));
    renderSpotlightProducts();
  }

  function renderSpotlightProducts() {
    const items = PRODUCTS.filter((p) => p.category === state.spotlightCategory).slice(0, 4);
    renderGrid('spotlightProductsGrid', items);
  }

  // Filtering & Sorting Catalog
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.activeCategory !== 'all' && p.category !== state.activeCategory) return false;
      if (state.discountOnly && getDiscountPercent(p) === 0) return false;
      if (state.inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${getCategoryName(p.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (state.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name, 'uz'));
        break;
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name, 'uz'));
        break;
      case 'discount-desc':
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      default:
        break;
    }

    return list;
  }

  let skeletonTimer = null;
  function renderCatalog(withAnimation = false) {
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('catalogEmptyState');
    const countEl = document.getElementById('catalogResultCount');

    const filtered = getFilteredProducts();
    countEl.textContent = `${filtered.length} ta mahsulot ko‘rsatilmoqda`;

    if (withAnimation) {
      clearTimeout(skeletonTimer);
      empty.classList.add('hidden');
      grid.innerHTML = Array.from({ length: 4 }, () => `
        <div class="skeleton-card" aria-hidden="true">
          <div class="skeleton-box sk-img"></div>
          <div class="skeleton-box sk-line"></div>
          <div class="skeleton-box sk-line-sm"></div>
          <div class="skeleton-box sk-btn"></div>
        </div>
      `).join('');
      skeletonTimer = setTimeout(() => paintCatalogResult(filtered), 180);
    } else {
      paintCatalogResult(filtered);
    }
  }

  function paintCatalogResult(filtered) {
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('catalogEmptyState');
    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
    } else {
      empty.classList.add('hidden');
      renderGrid('catalogGrid', filtered);
    }
  }

  // Favorites UI
  function renderFavorites() {
    const favProducts = PRODUCTS.filter((p) => state.favorites.includes(p.id));
    const badge = document.getElementById('favoritesCountBadge');
    const empty = document.getElementById('favoritesEmptyState');
    const grid = document.getElementById('favoritesGrid');
    const addAllBtn = document.getElementById('addAllFavoritesBtn');
    const clearBtn = document.getElementById('clearFavoritesBtn');

    badge.textContent = favProducts.length;
    badge.classList.toggle('hidden', favProducts.length === 0);

    if (favProducts.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      addAllBtn.disabled = true;
      clearBtn.disabled = true;
    } else {
      empty.classList.add('hidden');
      addAllBtn.disabled = false;
      clearBtn.disabled = false;
      renderGrid('favoritesGrid', favProducts);
    }
  }

  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);
    if (idx === -1) {
      state.favorites.push(productId);
      showToast(`${product ? product.name : 'Mahsulot'} sevimlilarga qo‘shildi`);
    } else {
      state.favorites.splice(idx, 1);
      showToast('Sevimlilardan olib tashlandi');
    }
    saveStorage(STORAGE_KEYS.favorites, state.favorites);
    refreshAllProductViews();
  }

  function refreshAllProductViews() {
    renderShowcases();
    renderCatalog(false);
    renderFavorites();
    if (state.modalProductId !== null) {
      updateModalFavState(state.modalProductId);
    }
  }

  // Cart Calculations & Rendering
  function getCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    Object.entries(state.cart).forEach(([idStr, qty]) => {
      const product = PRODUCTS.find((p) => p.id === Number(idStr));
      if (product && qty > 0) {
        itemCount += qty;
        subtotal += product.price * qty;
      }
    });

    const promoDiscount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const afterPromo = Math.max(0, subtotal - promoDiscount);
    const deliveryCost = afterPromo === 0 || afterPromo >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const finalTotal = afterPromo + deliveryCost;

    return { itemCount, subtotal, promoDiscount, deliveryCost, finalTotal };
  }

  function renderCart() {
    const { itemCount, subtotal, promoDiscount, deliveryCost, finalTotal } = getCartTotals();

    document.getElementById('cartCountBadge').textContent = itemCount;
    document.getElementById('headerCartTotal').textContent = formatUZS(finalTotal);
    document.getElementById('cartItemsSummary').textContent = `${itemCount} ta mahsulot`;

    const listEl = document.getElementById('cartItemsList');
    const emptyEl = document.getElementById('cartEmptyState');
    const footerEl = document.getElementById('cartFooter');
    const clearBtn = document.getElementById('clearCartBtn');

    // Progress bar for free delivery
    const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - (subtotal - promoDiscount));
    const pct = Math.min(100, ((subtotal - promoDiscount) / FREE_DELIVERY_THRESHOLD) * 100);
    document.getElementById('deliveryProgressFill').style.width = `${pct}%`;
    document.getElementById('deliveryProgressText').textContent =
      remaining === 0 && itemCount > 0
        ? 'Tabriklaymiz! Buyurtmangiz uchun yetkazib berish BEPUL'
        : `Bepul yetkazish uchun yana ${formatUZS(remaining)} lik mahsulot qo‘shing`;

    if (itemCount === 0) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      footerEl.classList.add('hidden');
      clearBtn.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    footerEl.classList.remove('hidden');
    clearBtn.classList.remove('hidden');

    listEl.innerHTML = '';
    Object.entries(state.cart).forEach(([idStr, qty]) => {
      const product = PRODUCTS.find((p) => p.id === Number(idStr));
      if (!product || qty <= 0) return;

      const row = document.createElement('div');
      row.className = 'cart-item-row';
      row.innerHTML = `
        <img class="cart-item-img" src="${product.image}" alt="${product.name}">
        <div class="cart-item-details">
          <div class="cart-item-top">
            <span class="cart-item-title">${product.name}</span>
            <button type="button" class="cart-remove-btn" data-cart-remove="${product.id}" aria-label="O‘chirish">&times;</button>
          </div>
          <div class="cart-item-unit">${formatUZS(product.price)} / ${product.unit}</div>
          <div class="cart-item-bottom">
            <div class="qty-stepper">
              <button type="button" data-cart-dec="${product.id}" aria-label="Kamaytirish">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-cart-inc="${product.id}" aria-label="Oshirish">+</button>
            </div>
            <span class="cart-item-subtotal">${formatUZS(product.price * qty)}</span>
          </div>
        </div>
      `;
      const img = row.querySelector('img');
      img.addEventListener('error', () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          img.src = createFallbackSvgUrl(product.name);
        }
      });
      listEl.appendChild(row);
    });

    document.getElementById('cartSubtotalVal').textContent = formatUZS(subtotal);
    const promoRow = document.getElementById('cartPromoRow');
    promoRow.classList.toggle('hidden', !state.promoApplied);
    document.getElementById('cartPromoVal').textContent = `-${formatUZS(promoDiscount)}`;
    document.getElementById('cartDeliveryVal').textContent = deliveryCost === 0 ? 'Bepul' : formatUZS(deliveryCost);
    document.getElementById('cartFinalVal').textContent = formatUZS(finalTotal);
    document.getElementById('checkoutFinalAmount').textContent = formatUZS(finalTotal);
  }

  function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !product.inStock) {
      showToast('Kechirasiz, bu mahsulot vaqtincha omborda mavjud emas', true);
      return;
    }
    state.cart[productId] = (state.cart[productId] || 0) + qty;
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    showToast(`"${product.name}" (${qty} ta) savatga qo‘shildi`);
  }

  function updateCartQty(productId, delta) {
    const current = state.cart[productId] || 0;
    const next = current + delta;
    if (next <= 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = next;
    }
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
  }

  function removeFromCart(productId) {
    delete state.cart[productId];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    showToast('Mahsulot savatdan o‘chirildi');
  }

  // Drawers & Modals Control
  function openCartDrawer() {
    document.getElementById('cartBackdrop').classList.remove('hidden');
    document.getElementById('cartSidebar').classList.add('open');
  }

  function closeCartDrawer() {
    document.getElementById('cartBackdrop').classList.add('hidden');
    document.getElementById('cartSidebar').classList.remove('open');
  }

  function openMobileDrawer() {
    document.getElementById('mobileDrawerBackdrop').classList.remove('hidden');
    document.getElementById('mobileNavDrawer').classList.add('open');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    document.getElementById('mobileDrawerBackdrop').classList.add('hidden');
    document.getElementById('mobileNavDrawer').classList.remove('open');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }

  // Product Details Modal
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProductId = productId;
    state.modalQty = 1;

    const discount = getDiscountPercent(product);
    const img = document.getElementById('modalProductImg');
    img.dataset.fallbackApplied = '';
    img.src = product.image;
    img.alt = product.name;
    img.onerror = () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = createFallbackSvgUrl(product.name);
      }
    };

    const discountBadge = document.getElementById('modalDiscountBadge');
    discountBadge.textContent = `-${discount}%`;
    discountBadge.classList.toggle('hidden', discount === 0);

    document.getElementById('modalCategoryPill').textContent = getCategoryName(product.category);
    const stockPill = document.getElementById('modalStockPill');
    stockPill.textContent = product.inStock ? 'Omborda mavjud' : 'Vaqtincha tugagan';
    stockPill.className = `modal-stock-pill ${product.inStock ? 'stock-in' : 'stock-out'}`;

    document.getElementById('modalProductTitle').textContent = product.name;
    document.getElementById('modalBrandWeight').textContent = `Brend: ${product.brand} • Qadoq: ${product.unit}`;
    document.getElementById('modalCurrentPrice').textContent = formatUZS(product.price);

    const oldPriceEl = document.getElementById('modalOldPrice');
    const savingsEl = document.getElementById('modalSavings');
    if (product.oldPrice) {
      oldPriceEl.textContent = formatUZS(product.oldPrice);
      oldPriceEl.classList.remove('hidden');
      savingsEl.textContent = `Tejash: ${formatUZS(product.oldPrice - product.price)}`;
      savingsEl.classList.remove('hidden');
    } else {
      oldPriceEl.classList.add('hidden');
      savingsEl.classList.add('hidden');
    }

    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalSpecsBox').innerHTML = `
      <div class="spec-cell"><span>Ishlab chiqaruvchi / Kelib chiqishi</span><strong>${product.origin}</strong></div>
      <div class="spec-cell"><span>Saqlash sharoiti</span><strong>${product.storage}</strong></div>
      <div class="spec-cell"><span>Sotuv birligi</span><strong>${product.unit}</strong></div>
      <div class="spec-cell"><span>Narx turi</span><strong>UZS (so‘m) • Tanishtiruv narxi</strong></div>
    `;

    document.getElementById('modalQtyValue').textContent = '1';
    const addBtn = document.getElementById('modalAddToCartBtn');
    addBtn.disabled = !product.inStock;
    addBtn.textContent = product.inStock ? 'Savatga qo‘shish' : 'Omborda yo‘q';

    updateModalFavState(productId);
    renderSimilarProducts(product);

    document.getElementById('productModalBackdrop').classList.remove('hidden');
  }

  function updateModalFavState(productId) {
    const btn = document.getElementById('modalFavBtn');
    btn.classList.toggle('active', state.favorites.includes(productId));
  }

  function renderSimilarProducts(product) {
    const similar = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    const grid = document.getElementById('similarProductsGrid');
    grid.innerHTML = '';
    similar.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'similar-card';
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <strong>${item.name}</strong>
        <span>${formatUZS(item.price)}</span>
      `;
      const img = card.querySelector('img');
      img.addEventListener('error', () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          img.src = createFallbackSvgUrl(item.name);
        }
      });
      card.addEventListener('click', () => openProductModal(item.id));
      grid.appendChild(card);
    });
  }

  function closeProductModal() {
    document.getElementById('productModalBackdrop').classList.add('hidden');
    state.modalProductId = null;
  }

  // Location Selector
  function renderLocationUI() {
    document.getElementById('selectedLocationText').textContent = state.location;
    document.getElementById('mobileLocationText').textContent = state.location;

    const grid = document.getElementById('locationOptionsGrid');
    grid.innerHTML = '';
    LOCATIONS.forEach((loc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `location-option-btn ${state.location === loc ? 'active' : ''}`;
      btn.textContent = loc;
      btn.addEventListener('click', () => {
        state.location = loc;
        saveStorage(STORAGE_KEYS.location, loc);
        renderLocationUI();
        document.getElementById('locationModalBackdrop').classList.add('hidden');
        showToast(`Yetkazib berish hududi: ${loc}`);
      });
      grid.appendChild(btn);
    });
  }

  // Auth State
  function renderAuthUI() {
    const label = document.getElementById('authBtnLabel');
    const formsWrap = document.getElementById('authFormsWrap');
    const profileWrap = document.getElementById('authProfileWrap');

    if (state.user) {
      label.textContent = state.user.name.split(' ')[0];
      formsWrap.classList.add('hidden');
      profileWrap.classList.remove('hidden');
      document.getElementById('profileUserName').textContent = state.user.name;
      document.getElementById('profileUserPhone').textContent = state.user.phone;
    } else {
      label.textContent = 'Kirish';
      formsWrap.classList.remove('hidden');
      profileWrap.classList.add('hidden');
    }
  }

  // Hero Carousel
  function setupHeroCarousel() {
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dotsWrap = document.getElementById('heroDots');
    let autoplayId = null;

    dotsWrap.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `${idx + 1}-slayd`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsWrap.appendChild(dot);
    });

    function goToSlide(index) {
      state.heroIndex = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
    }

    function startAuto() {
      stopAuto();
      autoplayId = setInterval(() => goToSlide(state.heroIndex + 1), 5000);
    }

    function stopAuto() {
      if (autoplayId) clearInterval(autoplayId);
    }

    document.getElementById('heroPrevBtn').addEventListener('click', () => {
      goToSlide(state.heroIndex - 1);
      startAuto();
    });

    document.getElementById('heroNextBtn').addEventListener('click', () => {
      goToSlide(state.heroIndex + 1);
      startAuto();
    });

    const carousel = document.getElementById('heroCarousel');
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    startAuto();
  }

  // Live Search Suggestions
  function renderSearchSuggestions(query) {
    const box = document.getElementById('searchSuggestions');
    const clean = query.trim().toLowerCase();
    if (!clean) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.brand} ${getCategoryName(p.category)}`.toLowerCase();
      return hay.includes(clean);
    }).slice(0, 7);

    box.classList.remove('hidden');
    if (matches.length === 0) {
      box.innerHTML = `<div class="suggestion-empty">"${query}" bo‘yicha mos mahsulot topilmadi</div>`;
      return;
    }

    box.innerHTML = '';
    matches.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suggestion-item';
      btn.innerHTML = `
        <img class="suggestion-thumb" src="${item.image}" alt="${item.name}">
        <span class="suggestion-info">
          <span class="suggestion-title">${item.name}</span>
          <span class="suggestion-meta">${getCategoryName(item.category)} • ${item.unit}</span>
        </span>
        <span class="suggestion-price">${formatUZS(item.price)}</span>
      `;
      const img = btn.querySelector('img');
      img.addEventListener('error', () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          img.src = createFallbackSvgUrl(item.name);
        }
      });
      btn.addEventListener('click', () => {
        box.classList.add('hidden');
        openProductModal(item.id);
      });
      box.appendChild(btn);
    });
  }

  // Category Select Helper
  function selectCategory(catId, scrollToCatalog = true) {
    state.activeCategory = catId;
    renderCategoriesUI();
    renderCatalog(true);
    document.getElementById('catalogDropdownWrap').classList.remove('open');
    document.getElementById('catalogDropdownBtn').setAttribute('aria-expanded', 'false');
    closeMobileDrawer();

    if (scrollToCatalog) {
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function resetCatalogFilters() {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.discountOnly = false;
    state.inStockOnly = false;
    state.sortBy = 'featured';

    document.getElementById('searchInput').value = '';
    document.getElementById('searchClearBtn').classList.add('hidden');
    document.getElementById('filterDiscountOnly').checked = false;
    document.getElementById('filterInStockOnly').checked = false;
    document.getElementById('sortSelect').value = 'featured';

    renderCategoriesUI();
    renderCatalog(true);
    showToast('Barcha filtrlar tozalandi');
  }

  // Bind Global Events
  function bindEvents() {
    // Sticky header elevation
    window.addEventListener('scroll', () => {
      document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    // Catalog dropdown toggle
    const ddWrap = document.getElementById('catalogDropdownWrap');
    const ddBtn = document.getElementById('catalogDropdownBtn');
    ddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !ddWrap.classList.contains('open');
      ddWrap.classList.toggle('open', willOpen);
      ddBtn.setAttribute('aria-expanded', String(willOpen));
    });

    // Click outside dropdown & search suggestions
    document.addEventListener('click', (e) => {
      if (!ddWrap.contains(e.target)) {
        ddWrap.classList.remove('open');
        ddBtn.setAttribute('aria-expanded', 'false');
      }
      if (!document.getElementById('searchWrapper').contains(e.target)) {
        document.getElementById('searchSuggestions').classList.add('hidden');
      }
    });

    // Global delegated clicks for cards, categories, cart, hero actions
    document.addEventListener('click', (e) => {
      const target = e.target;

      // Favorite toggle
      const favBtn = target.closest('[data-fav-id]');
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(Number(favBtn.dataset.favId));
        return;
      }

      // Card qty minus
      const minusBtn = target.closest('[data-card-minus]');
      if (minusBtn) {
        const id = Number(minusBtn.dataset.cardMinus);
        const next = Math.max(1, (state.cardQtyMap[id] || 1) - 1);
        state.cardQtyMap[id] = next;
        const span = document.querySelector(`[data-card-qty="${id}"]`);
        if (span) span.textContent = next;
        return;
      }

      // Card qty plus
      const plusBtn = target.closest('[data-card-plus]');
      if (plusBtn) {
        const id = Number(plusBtn.dataset.cardPlus);
        const next = Math.min(99, (state.cardQtyMap[id] || 1) + 1);
        state.cardQtyMap[id] = next;
        const span = document.querySelector(`[data-card-qty="${id}"]`);
        if (span) span.textContent = next;
        return;
      }

      // Add to cart from card
      const addCartBtn = target.closest('[data-add-cart]');
      if (addCartBtn) {
        const id = Number(addCartBtn.dataset.addCart);
        const qty = state.cardQtyMap[id] || 1;
        addToCart(id, qty);
        return;
      }

      // Open product modal
      const openProdEl = target.closest('[data-open-product]');
      if (openProdEl) {
        openProductModal(Number(openProdEl.dataset.openProduct));
        return;
      }

      // Category selection (dropdown, strip, chips, mobile, footer)
      const catEl = target.closest('[data-category]');
      if (catEl) {
        selectCategory(catEl.dataset.category, true);
        return;
      }

      const footerCat = target.closest('[data-footer-cat]');
      if (footerCat) {
        e.preventDefault();
        selectCategory(footerCat.dataset.footerCat, true);
        return;
      }

      // Spotlight category tabs
      const spotBtn = target.closest('[data-spotlight-cat]');
      if (spotBtn) {
        state.spotlightCategory = spotBtn.dataset.spotlightCat;
        renderCategoriesUI();
        renderSpotlightProducts();
        return;
      }

      // Cart item controls
      const cartInc = target.closest('[data-cart-inc]');
      if (cartInc) {
        updateCartQty(Number(cartInc.dataset.cartInc), 1);
        return;
      }
      const cartDec = target.closest('[data-cart-dec]');
      if (cartDec) {
        updateCartQty(Number(cartDec.dataset.cartDec), -1);
        return;
      }
      const cartRem = target.closest('[data-cart-remove]');
      if (cartRem) {
        removeFromCart(Number(cartRem.dataset.cartRemove));
        return;
      }

      // Hero & Promo quick actions
      const heroAct = target.closest('[data-hero-action]');
      if (heroAct) {
        const action = heroAct.dataset.heroAction;
        if (action === 'discounts') {
          state.discountOnly = true;
          document.getElementById('filterDiscountOnly').checked = true;
          renderCatalog(true);
          document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'catalog') {
          document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'weekly') {
          document.getElementById('weekly-offers').scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'popular') {
          document.getElementById('popular-products').scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'faq') {
          document.getElementById('delivery-faq').scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      const heroCat = target.closest('[data-hero-category]');
      if (heroCat) {
        selectCategory(heroCat.dataset.heroCategory, true);
        return;
      }

      const promoCat = target.closest('[data-promo-category]');
      if (promoCat) {
        selectCategory(promoCat.dataset.promoCategory, true);
        return;
      }

      const promoFilter = target.closest('[data-promo-filter]');
      if (promoFilter) {
        state.discountOnly = true;
        document.getElementById('filterDiscountOnly').checked = true;
        renderCatalog(true);
        document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const jumpFilter = target.closest('[data-jump-filter]');
      if (jumpFilter) {
        const mode = jumpFilter.dataset.jumpFilter;
        state.discountOnly = mode === 'discounts';
        document.getElementById('filterDiscountOnly').checked = state.discountOnly;
        renderCatalog(true);
        document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // App store info buttons
      const appBtn = target.closest('[data-app-store]');
      if (appBtn) {
        showToast(`Korzinka Go ilovasi ${appBtn.dataset.appStore} platformasida mavjud`);
      }
    });

    // Live Search
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('searchClearBtn');

    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value;
      clearSearchBtn.classList.toggle('hidden', !searchInput.value);
      renderSearchSuggestions(searchInput.value);
      renderCatalog(true);
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      clearSearchBtn.classList.add('hidden');
      renderSearchSuggestions('');
      renderCatalog(true);
    });

    document.getElementById('searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('searchSuggestions').classList.add('hidden');
      renderCatalog(true);
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Catalog filters & sort
    document.getElementById('filterDiscountOnly').addEventListener('change', (e) => {
      state.discountOnly = e.target.checked;
      renderCatalog(true);
    });

    document.getElementById('filterInStockOnly').addEventListener('change', (e) => {
      state.inStockOnly = e.target.checked;
      renderCatalog(true);
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog(true);
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', resetCatalogFilters);
    document.getElementById('emptyResetBtn').addEventListener('click', resetCatalogFilters);
    document.getElementById('resetCatToAllLink').addEventListener('click', () => {
      state.activeCategory = 'all';
      renderCategoriesUI();
      renderCatalog(false);
    });

    // Header Actions & Navigation
    document.getElementById('openFavoritesBtn').addEventListener('click', () => {
      document.getElementById('favorites-section').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('cartExploreBtn').addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('clearCartBtn').addEventListener('click', () => {
      state.cart = {};
      state.promoApplied = false;
      saveStorage(STORAGE_KEYS.cart, state.cart);
      saveStorage(STORAGE_KEYS.promo, false);
      renderCart();
      showToast('Savat tozalandi');
    });

    // Promo code form
    document.getElementById('promoCodeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('promoCodeInput');
      const code = input.value.trim().toUpperCase();
      if (code === 'KORZINKA10' || code === 'YANGI10') {
        state.promoApplied = true;
        saveStorage(STORAGE_KEYS.promo, true);
        renderCart();
        showToast('Promokod qo‘llandi! 10% chegirma berildi');
      } else {
        showToast('Noto‘g‘ri promokod. Sinab ko‘ring: KORZINKA10', true);
      }
    });

    // Favorites Section Toolbar
    document.getElementById('addAllFavoritesBtn').addEventListener('click', () => {
      let added = 0;
      state.favorites.forEach((id) => {
        const prod = PRODUCTS.find((p) => p.id === id);
        if (prod && prod.inStock) {
          state.cart[id] = (state.cart[id] || 0) + 1;
          added++;
        }
      });
      if (added > 0) {
        saveStorage(STORAGE_KEYS.cart, state.cart);
        renderCart();
        showToast(`${added} ta sevimli mahsulot savatga qo‘shildi`);
      } else {
        showToast('Sevimlilarda mavjud mahsulotlar topilmadi', true);
      }
    });

    document.getElementById('clearFavoritesBtn').addEventListener('click', () => {
      state.favorites = [];
      saveStorage(STORAGE_KEYS.favorites, state.favorites);
      refreshAllProductViews();
      showToast('Sevimlilar ro‘yxati tozalandi');
    });

    // Product Modal Actions
    document.getElementById('closeProductModalBtn').addEventListener('click', closeProductModal);
    document.getElementById('productModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'productModalBackdrop') closeProductModal();
    });

    document.getElementById('modalQtyMinus').addEventListener('click', () => {
      state.modalQty = Math.max(1, state.modalQty - 1);
      document.getElementById('modalQtyValue').textContent = state.modalQty;
    });

    document.getElementById('modalQtyPlus').addEventListener('click', () => {
      state.modalQty = Math.min(99, state.modalQty + 1);
      document.getElementById('modalQtyValue').textContent = state.modalQty;
    });

    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      if (state.modalProductId !== null) {
        addToCart(state.modalProductId, state.modalQty);
      }
    });

    document.getElementById('modalFavBtn').addEventListener('click', () => {
      if (state.modalProductId !== null) {
        toggleFavorite(state.modalProductId);
      }
    });

    // Location Modal
    document.getElementById('openLocationBtn').addEventListener('click', () => {
      document.getElementById('locationModalBackdrop').classList.remove('hidden');
    });
    document.getElementById('mobileLocationBtn').addEventListener('click', () => {
      closeMobileDrawer();
      document.getElementById('locationModalBackdrop').classList.remove('hidden');
    });
    document.getElementById('closeLocationModalBtn').addEventListener('click', () => {
      document.getElementById('locationModalBackdrop').classList.add('hidden');
    });
    document.getElementById('locationModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'locationModalBackdrop') {
        document.getElementById('locationModalBackdrop').classList.add('hidden');
      }
    });

    // Auth Modal
    const openAuth = () => document.getElementById('authModalBackdrop').classList.remove('hidden');
    document.getElementById('openAuthBtn').addEventListener('click', openAuth);
    document.getElementById('footerAuthLink').addEventListener('click', openAuth);
    document.getElementById('closeAuthModalBtn').addEventListener('click', () => {
      document.getElementById('authModalBackdrop').classList.add('hidden');
    });
    document.getElementById('authModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'authModalBackdrop') {
        document.getElementById('authModalBackdrop').classList.add('hidden');
      }
    });

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.authTab;
        document.querySelectorAll('.auth-tab').forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
        document.getElementById('registerForm').classList.toggle('hidden', mode !== 'register');
      });
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('loginPhone').value.trim();
      state.user = { name: 'Korzinka Xaridor', phone };
      saveStorage(STORAGE_KEYS.user, state.user);
      renderAuthUI();
      document.getElementById('authModalBackdrop').classList.add('hidden');
      showToast('Xush kelibsiz! Korzinka Plus kabinetiga kirdingiz');
    });

    document.getElementById('registerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const phone = document.getElementById('regPhone').value.trim();
      state.user = { name, phone };
      saveStorage(STORAGE_KEYS.user, state.user);
      renderAuthUI();
      document.getElementById('authModalBackdrop').classList.add('hidden');
      showToast(`Tabriklaymiz, ${name}! Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi`);
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
      state.user = null;
      saveStorage(STORAGE_KEYS.user, null);
      renderAuthUI();
      showToast('Hisobdan chiqdingiz');
    });

    // Checkout Modal
    document.getElementById('checkoutBtn').addEventListener('click', () => {
      closeCartDrawer();
      if (state.user && state.user.phone) {
        document.getElementById('orderPhone').value = state.user.phone;
      }
      document.getElementById('checkoutModalBackdrop').classList.remove('hidden');
    });

    document.getElementById('closeCheckoutModalBtn').addEventListener('click', () => {
      document.getElementById('checkoutModalBackdrop').classList.add('hidden');
    });

    document.getElementById('checkoutModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModalBackdrop') {
        document.getElementById('checkoutModalBackdrop').classList.add('hidden');
      }
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderNum = Math.floor(100000 + Math.random() * 900000);
      state.cart = {};
      state.promoApplied = false;
      saveStorage(STORAGE_KEYS.cart, state.cart);
      saveStorage(STORAGE_KEYS.promo, false);
      renderCart();
      document.getElementById('checkoutModalBackdrop').classList.add('hidden');
      e.target.reset();
      showToast(`Buyurtma #${orderNum} qabul qilindi! Kuryer 45 daqiqada yetkazadi.`);
    });

    // Mobile Menu Drawer
    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileDrawer);
    document.getElementById('closeMobileMenuBtn').addEventListener('click', closeMobileDrawer);
    document.getElementById('mobileDrawerBackdrop').addEventListener('click', closeMobileDrawer);
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    // Navigation active state
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('active');
          el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // ESC key closes open overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeMobileDrawer();
        closeProductModal();
        document.getElementById('locationModalBackdrop').classList.add('hidden');
        document.getElementById('authModalBackdrop').classList.add('hidden');
        document.getElementById('checkoutModalBackdrop').classList.add('hidden');
        document.getElementById('catalogDropdownWrap').classList.remove('open');
        document.getElementById('searchSuggestions').classList.add('hidden');
      }
    });
  }

  // Initialize Application
  function init() {
    renderCategoriesUI();
    renderShowcases();
    renderCatalog(false);
    renderFavorites();
    renderCart();
    renderLocationUI();
    renderAuthUI();
    setupHeroCarousel();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
