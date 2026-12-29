export type MenuCategory =
  | 'all'
  | 'fish'
  | 'hot'
  | 'skewers'
  | 'meze'
  | 'dessert';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  nameTr: string;
  nameEn: string;
  descTr: string;
  descEn: string;
  price?: number;
  unitTr: string;
  unitEn: string;
  tagsTr: string[];
  tagsEn: string[];
  featured?: boolean;
  image?: string;
}

export interface VenueHighlight {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Lezzetler' | 'Mekân & VIP' | 'Tezgâh';
  aspect: 'wide' | 'portrait';
}

export interface ReelItem {
  id: string;
  videoSrc: string;
  posterSrc: string;
  title: string;
  caption: string;
  duration: string;
}

export const RESTAURANT_INFO = {
  name: 'İşliyen Balık Evi',
  shortLocation: 'Altınkum, Konyaaltı · Antalya',
  address: 'Altınkum Mah. Atatürk Blv. No:163, Konyaaltı / Antalya',
  hours: 'Her gün 11:00 – 00:30',
  rating: '4,8',
  reviewCount: '2.601',
  primaryPhone: '0535 831 48 20',
  primaryPhoneTel: '+905358314820',
  whatsappNumber: '905358314820',
  secondaryPhone: '0533 831 48 20',
  secondaryPhoneTel: '+905338314820',
  landlinePhone: '0242 228 21 00',
  landlinePhoneTel: '+902422282100',
  instagramUrl: 'https://www.instagram.com/isliyenbalikevi/',
  yemeksepetiUrl:
    'https://www.yemeksepeti.com/restaurants/new?lat=36.8669&lng=30.6358&vertical=restaurants',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Alt%C4%B1nkum+Mah.+Atat%C3%BCrk+Blv.+No%3A163+Konyaalt%C4%B1+Antalya',
  logo: '/assets/processed/logo-circle.png',
};

export const MENU_CATEGORIES: {
  id: MenuCategory;
  labelTr: string;
  labelEn: string;
}[] = [
  { id: 'all', labelTr: 'Tümü', labelEn: 'All' },
  { id: 'fish', labelTr: 'Izgara & Tava', labelEn: 'Grilled & Fried Fish' },
  { id: 'hot', labelTr: 'Ara Sıcak & Deniz', labelEn: 'Hot Starters & Seafood' },
  { id: 'skewers', labelTr: 'Şiş & Özel', labelEn: 'Skewers & Specials' },
  { id: 'meze', labelTr: 'Meze & Salata', labelEn: 'Mezes & Salads' },
  { id: 'dessert', labelTr: 'Tatlı & İkram', labelEn: 'Desserts & Tea' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Izgara & Tava Balıklar
  {
    id: 'levrek-simit',
    category: 'fish',
    nameTr: 'Levrek Simit',
    nameEn: 'Grilled Sea Bass (Simit Cut)',
    descTr:
      'Özel açım şeklinde kömür ateşinde pişirilen levrek; roka, kırmızı soğan, turp ve çeri domates eşliğinde.',
    descEn:
      'Char-grilled butterflied Mediterranean sea bass served with arugula, red onion, radish, and cherry tomato.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['İmza Lezzet', 'Izgara'],
    tagsEn: ['House Favorite', 'Grilled'],
    featured: true,
    image: '/assets/processed/grilled-levrek.webp',
  },
  {
    id: 'cipura',
    category: 'fish',
    nameTr: 'Çipura Izgara',
    nameEn: 'Grilled Sea Bream',
    descTr:
      'Günlük taze seçilen Akdeniz çipurası, tam kıvamında ızgara edilip taze yeşilliklerle servis edilir.',
    descEn:
      'Fresh daily Mediterranean sea bream grilled to order and served with crisp seasonal greens.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['Günlük Taze', 'Izgara'],
    tagsEn: ['Daily Catch', 'Grilled'],
    image: '/assets/processed/fresh-counter.webp',
  },
  {
    id: 'somon',
    category: 'fish',
    nameTr: 'Somon Izgara',
    nameEn: 'Grilled Salmon Fillet',
    descTr:
      'Yumuşak dokusunu koruyacak şekilde dinlendirilmiş kalın somon dilimi, limon ve roka ile.',
    descEn: 'Thick-cut salmon steak seared gently over the grill with lemon and wild arugula.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['İmza Lezzet', 'Izgara'],
    tagsEn: ['Grilled', 'Popular'],
    featured: true,
    image: '/src/assets/images/menu_somon_izgara_1798565667300.jpg',
  },
  {
    id: 'barbun',
    category: 'fish',
    nameTr: 'Barbun Tava',
    nameEn: 'Pan-Fried Red Mullet',
    descTr:
      'Mısır ununda altın sarısı kızartılmış körpe Akdeniz barbunları, limon dilimleri eşliğinde.',
    descEn: 'Tender Mediterranean red mullet lightly dusted and fried golden crisp with fresh lemon.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['Tava', 'Mevsimlik'],
    tagsEn: ['Pan-Fried', 'Seasonal'],
    image: '/src/assets/images/menu_barbun_tava_1798565668346.jpg',
  },
  {
    id: 'mezgit',
    category: 'fish',
    nameTr: 'Mezgit Tava',
    nameEn: 'Crispy Fried Whiting',
    descTr:
      'Dışı çıtır, içi pamuk gibi mezgit tava; klasik ev yapımı sos ve mevsim yeşillikleri ile.',
    descEn: 'Light and flaky golden-fried whiting served hot with lemon and garden greens.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['Tava', 'Aile Seçimi'],
    tagsEn: ['Pan-Fried', 'Family Choice'],
    image: '/src/assets/images/menu_mezgit_tava_1798565668136.jpg',
  },
  {
    id: 'hamsi',
    category: 'fish',
    nameTr: 'Hamsi Tava',
    nameEn: 'Fried Black Sea Anchovies',
    descTr:
      'Mevsiminde özenle ayıklanmış, mısır unuyla tavada çıtırlaştırılmış taze hamsi.',
    descEn: 'Seasonal fresh anchovies coated in cornmeal and crisp-fried in traditional style.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['Tava', 'Klasik'],
    tagsEn: ['Pan-Fried', 'Classic'],
    image: '/src/assets/images/menu_hamsi_tava_1798565668271.jpg',
  },

  // Ara Sıcak & Deniz Ürünleri
  {
    id: 'karides-guvec',
    category: 'hot',
    nameTr: 'Tereyağlı Karides Güveç',
    nameEn: 'Sizzling Butter Shrimp Casserole',
    descTr:
      'Taş güveçte fokurdayarak gelen, sarımsaklı tereyağı, domates ve biberle harmanlanmış taze karides.',
    descEn:
      'Fresh shrimp bubbling in a stone casserole with garlic butter, peppers, and sweet tomatoes.',
    unitTr: 'Güncel fiyat / güveç',
    unitEn: 'Current price / pan',
    tagsTr: ['Sıcak Servis', 'İmza Lezzet'],
    tagsEn: ['Served Sizzling', 'Signature'],
    featured: true,
    image: '/assets/processed/guvec-spread.webp',
  },
  {
    id: 'karides-tava',
    category: 'hot',
    nameTr: 'Karides Tava',
    nameEn: 'Pan-Fried Shrimp',
    descTr:
      'Özel baharat ve tereyağı ile yüksek ateşte sotelenmiş sulu karides tava.',
    descEn: 'Juicy shrimp sautéed on high heat with butter and subtle Mediterranean spices.',
    unitTr: 'Güncel fiyat / porsiyon',
    unitEn: 'Current price / portion',
    tagsTr: ['Ara Sıcak', 'Popüler'],
    tagsEn: ['Hot Starter', 'Popular'],
    image: '/src/assets/images/menu_karides_tava_1798565670425.jpg',
  },
  {
    id: 'kalamar-tava',
    category: 'hot',
    nameTr: 'Kalamar Tava',
    nameEn: 'Crispy Calamari Rings',
    descTr:
      'İnce dilimlenip özel sosla yumuşatılmış altın renkli kalamar halkaları ve tarator sos.',
    descEn: 'Tender marinated calamari rings fried crisp and served with creamy walnut tarator dip.',
    unitTr: 'Güncel fiyat / porsiyon',
    unitEn: 'Current price / portion',
    tagsTr: ['Ara Sıcak', 'Çıtır'],
    tagsEn: ['Hot Starter', 'Crispy'],
    featured: true,
    image: '/assets/processed/calamari-vertical.jpg',
  },
  {
    id: 'ahtapot-izgara',
    category: 'hot',
    nameTr: 'Izgara Ahtapot',
    nameEn: 'Char-Grilled Octopus',
    descTr:
      'Ağır ateşte yumuşatıldıktan sonra sıcak demir plakada biber, soğan ve kekikle servis edilen ahtapot.',
    descEn: 'Slow-tenderized octopus finished on a sizzling cast-iron plate with peppers and thyme.',
    unitTr: 'Güncel fiyat / porsiyon',
    unitEn: 'Current price / portion',
    tagsTr: ['İmza Lezzet', 'Özel Sunum'],
    tagsEn: ['Signature', 'Iron Plate'],
    featured: true,
    image: '/assets/processed/octopus-plate.jpg',
  },
  {
    id: 'karides-sogus',
    category: 'hot',
    nameTr: 'Karides Söğüş',
    nameEn: 'Chilled Shrimp Plate',
    descTr:
      'Vitrinimizin sevilen soğuk deniz başlangıcı; zeytinyağı, limon ve taze otlarla.',
    descEn: 'A chilled showcase favorite dressed delicately with olive oil, lemon, and fresh herbs.',
    price: 700,
    unitTr: 'Porsiyon (Vitrin etiketi)',
    unitEn: 'Portion (Display tag)',
    tagsTr: ['Soğuk Deniz', 'Vitrin Seçkisi'],
    tagsEn: ['Cold Seafood', 'Showcase'],
    image: '/assets/processed/meze-vitrin-wide.jpg',
  },
  {
    id: 'balik-corbasi',
    category: 'hot',
    nameTr: 'Balık Çorbası',
    nameEn: 'Traditional Fish Soup',
    descTr:
      'Günlük balık suyu, sebze ve limon dokunuşuyla hazırlanan sıcacık başlangıç çorbası.',
    descEn: 'Warm, velvety broth simmered with fresh daily fish, garden vegetables, and a hint of lemon.',
    unitTr: 'Güncel fiyat / kâse',
    unitEn: 'Current price / bowl',
    tagsTr: ['Başlangıç', 'Sıcak'],
    tagsEn: ['Starter', 'Warm'],
    image: '/src/assets/images/menu_balik_corbasi_1798565672473.jpg',
  },

  // Şiş & Özel Tezgâh Seçkisi (Videodan gerçek tezgâh etiketleri)
  {
    id: 'ahtapot-sis',
    category: 'skewers',
    nameTr: 'Ahtapot Şiş',
    nameEn: 'Octopus Skewers',
    descTr:
      'Tezgâhımızda taze hazırlanan, biber ve çeri domates ile ızgaralanan özel ahtapot şiş.',
    descEn: 'Freshly skewered tender octopus grilled with seasonal peppers and cherry tomatoes.',
    unitTr: 'Tezgâh fiyatı / şiş',
    unitEn: 'Market price / skewer',
    tagsTr: ['Şiş', 'Izgara'],
    tagsEn: ['Skewer', 'Grilled'],
    image: '/assets/processed/dish-ahtapot-sis.jpg',
  },
  {
    id: 'karides-sis',
    category: 'skewers',
    nameTr: 'Karides Şiş',
    nameEn: 'Shrimp Skewers',
    descTr:
      'Özel marine sosuyla şişe dizilip kömür ateşinde kızartılan iri boy karidesler.',
    descEn: 'Marinated jumbo shrimp skewered and char-grilled until lightly caramelized.',
    unitTr: 'Tezgâh fiyatı / şiş',
    unitEn: 'Market price / skewer',
    tagsTr: ['Şiş', 'Popüler'],
    tagsEn: ['Skewer', 'Popular'],
    image: '/assets/processed/dish-karides-sis.jpg',
  },
  {
    id: 'fener-sis',
    category: 'skewers',
    nameTr: 'Fener Şiş',
    nameEn: 'Monkfish Skewers',
    descTr:
      'Kılçıksız, sıkı etli fener balığı küplerinin renkli biberlerle buluştuğu şef önerisi.',
    descEn: 'Boneless, meaty monkfish cubes alternated with crisp peppers over open flames.',
    unitTr: 'Tezgâh fiyatı / şiş',
    unitEn: 'Market price / skewer',
    tagsTr: ['Kılçıksız', 'Şef Önerisi'],
    tagsEn: ['Boneless', 'Chef Pick'],
    image: '/assets/processed/dish-fener-sis.jpg',
  },
  {
    id: 'somon-sis',
    category: 'skewers',
    nameTr: 'Somon Şiş',
    nameEn: 'Salmon Skewers',
    descTr:
      'Taze somon parçaları ve sebzelerle hazırlanan, çocukların ve yetişkinlerin favori şişi.',
    descEn: 'Succulent salmon cubes layered with colorful vegetables, grilled to order.',
    unitTr: 'Tezgâh fiyatı / şiş',
    unitEn: 'Market price / skewer',
    tagsTr: ['Şiş', 'Kılçıksız'],
    tagsEn: ['Skewer', 'Boneless'],
    image: '/assets/processed/dish-somon-sis.webp',
  },
  {
    id: 'balik-beyti',
    category: 'skewers',
    nameTr: 'Balık Beyti Sarma',
    nameEn: 'Seafood Beyti Wrap',
    descTr:
      'İnce lavaşa sarılı baharatlı balık harcının dilimlenerek sunulduğu özel tezgâh lezzeti.',
    descEn: 'House-spiced minced fish rolled in thin flatbread, sliced and gently toasted.',
    unitTr: 'Tezgâh fiyatı / porsiyon',
    unitEn: 'Market price / portion',
    tagsTr: ['Özel Üretim', 'Tezgâh'],
    tagsEn: ['House Specialty', 'Counter'],
    image: '/assets/processed/dish-balik-beyti.jpg',
  },
  {
    id: 'balik-patlican',
    category: 'skewers',
    nameTr: 'Balık Patlıcan Kebap',
    nameEn: 'Fish & Eggplant Kebab',
    descTr:
      'Taze patlıcan dilimleri ve balık filetolarının aynı şişte közlendiği özgün lezzet.',
    descEn: 'Fresh eggplant rounds and fish fillets roasted together on skewers.',
    unitTr: 'Tezgâh fiyatı / şiş',
    unitEn: 'Market price / skewer',
    tagsTr: ['Közde', 'Özel'],
    tagsEn: ['Char-Roasted', 'Special'],
    image: '/assets/processed/dish-balik-patlican.jpg',
  },

  // Mezeler & Salatalar
  {
    id: 'balli-mezesi',
    category: 'meze',
    nameTr: 'Ballı Mezesi',
    nameEn: 'Honey Walnut Meze',
    descTr:
      'Süzme yoğurt, ceviz ve doğal balın dengeli uyumuyla vitrinimizin en çok sorulan mezesi.',
    descEn: 'Silky strained yogurt topped with toasted walnuts and blossom honey from our cold showcase.',
    price: 300,
    unitTr: 'Tabak (Vitrin etiketi)',
    unitEn: 'Plate (Display tag)',
    tagsTr: ['Vitrin Mezesi', 'Vejetaryen'],
    tagsEn: ['Showcase Meze', 'Vegetarian'],
    featured: true,
    image: '/assets/processed/meze-vitrin-wide.jpg',
  },
  {
    id: 'esgili-patlican',
    category: 'meze',
    nameTr: 'Eşgili Patlıcan',
    nameEn: 'Tangy Roasted Eggplant',
    descTr:
      'Közlenmiş patlıcanın ekşili sos, sarımsak ve zeytinyağı ile harmanlandığı yöresel meze.',
    descEn: 'Smoky roasted eggplant tossed with tangy pomegranate-lemon dressing, garlic, and olive oil.',
    price: 290,
    unitTr: 'Tabak (Vitrin etiketi)',
    unitEn: 'Plate (Display tag)',
    tagsTr: ['Soğuk Meze', 'Zeytinyağlı'],
    tagsEn: ['Cold Meze', 'Olive Oil'],
    image: '/assets/processed/meze-tray-wide.jpg',
  },
  {
    id: 'pancar-ezme',
    category: 'meze',
    nameTr: 'Pancarlı & Biberli Ezme',
    nameEn: 'Roasted Beet & Pepper Dip',
    descTr:
      'Kavrulmuş fındık/badem kırıkları ve susamlı grissini ile servis edilen canlı meze.',
    descEn: 'Vibrant beet and red pepper spread finished with toasted nuts and sesame grissini.',
    unitTr: 'Güncel fiyat / tabak',
    unitEn: 'Current price / plate',
    tagsTr: ['Soğuk Meze', 'Özel Sunum'],
    tagsEn: ['Cold Meze', 'House Style'],
    image: '/assets/processed/beet-meze-wide.jpg',
  },
  {
    id: 'somon-fume',
    category: 'meze',
    nameTr: 'Somon Füme',
    nameEn: 'Smoked Salmon Plate',
    descTr:
      'İnce dilimlenmiş somon füme, kapari, kırmızı soğan halkaları ve özel hardal sosu ile.',
    descEn: 'Thinly sliced smoked salmon garnished with capers, red onion rings, and citrus-mustard dressing.',
    unitTr: 'Güncel fiyat / tabak',
    unitEn: 'Current price / plate',
    tagsTr: ['Deniz Mezesi', 'Şık Sunum'],
    tagsEn: ['Seafood Meze', 'Classic'],
    image: '/assets/processed/hero-feast.webp',
  },
  {
    id: 'zeytin-salatasi',
    category: 'meze',
    nameTr: 'Yeşil Zeytin Salatası',
    nameEn: 'Mediterranean Olive Salad',
    descTr:
      'Kırma yeşil zeytin, domates, taze yeşillik ve sızma zeytinyağı eşliğinde ferahlatıcı tabak.',
    descEn: 'Crushed green olives dressed with extra-virgin olive oil, herbs, and fresh cucumber.',
    unitTr: 'Güncel fiyat / tabak',
    unitEn: 'Current price / plate',
    tagsTr: ['Salata', 'Zeytinyağlı'],
    tagsEn: ['Salad', 'Olive Oil'],
    image: '/assets/processed/dish-olive-salad.webp',
  },

  // Tatlı & İkramlar
  {
    id: 'tatli-vitrin',
    category: 'dessert',
    nameTr: 'Günün Tatlı Vitrin Seçkisi',
    nameEn: 'Daily Showcase Desserts',
    descTr:
      'Soğuk tatlı dolabımızda günlük hazırlanan mevsimsel ve klasik tatlı alternatifleri.',
    descEn: 'Fresh daily selection of traditional and modern desserts from our chilled display.',
    unitTr: 'Güncel fiyat / dilim',
    unitEn: 'Current price / slice',
    tagsTr: ['Tatlı', 'Günlük'],
    tagsEn: ['Dessert', 'Daily'],
    image: '/assets/processed/dessert-vitrin-wide.jpg',
  },
  {
    id: 'ikram-cay-kahve',
    category: 'dessert',
    nameTr: 'Çay, Türk Kahvesi & Tatlı İkramı',
    nameEn: 'Complimentary Tea & Turkish Coffee',
    descTr:
      'Misafirlerimizin yorumlarında en sık övülen soframızın klasik finali: yemek sonrası sıcak çay, kahve ve ikram.',
    descEn:
      'A beloved hospitality tradition after every meal: freshly brewed Turkish tea, coffee, and sweet bites.',
    price: 0,
    unitTr: 'İkramımızdır',
    unitEn: 'Complimentary',
    tagsTr: ['İkram', 'Misafirperverlik'],
    tagsEn: ['House Hospitality', 'Free'],
    image: '/assets/processed/dish-ikram.jpg',
  },
];

export const VENUE_HIGHLIGHTS: VenueHighlight[] = [
  {
    id: 'tezgah',
    number: '01',
    title: 'Günlük Balık Tezgâhı',
    subtitle: 'Altınkum–Liman hattı tedarik güvencesi',
    description:
      'Her sabah buz yatağına serilen çipura, levrek, barbun, somon, kalkan ve taze deniz ürünlerini masanıza oturmadan önce tezgâhımızdan bizzat seçebilirsiniz.',
    image: '/assets/processed/fresh-counter.webp',
    alt: 'İşliyen Balık Evi taze günlük balık buz tezgâhı',
  },
  {
    id: 'izgara',
    number: '02',
    title: 'Izgara, Tava ve Taş Güveç',
    subtitle: 'Tam kıvamında pişirme',
    description:
      'Kömür ateşinde açım levrek simit, mısır ununda altın sarısı barbun ve hamsi tava, taş güveçte fokurdayan tereyağlı karides ve özel şiş çeşitleri anında hazırlanır.',
    image: '/assets/processed/grilled-levrek.webp',
    alt: 'Kömür ızgarada hazırlanmış levrek simit ve roka tabağı',
  },
  {
    id: 'meze',
    number: '03',
    title: 'Meze Vitrini ve İkram Geleneği',
    subtitle: 'Sofraya renk katan başlangıçlar',
    description:
      'Ballı mezesi, eşgili patlıcan, pancar ezme, karides söğüş ve zeytin salatalarıyla kurulan sofra; yemek sonunda sıcak çay, kahve ve tatlı ikramlarıyla tamamlanır.',
    image: '/assets/processed/meze-tray-wide.jpg',
    alt: 'Zengin renkli meze tabakları sunumu',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-feast',
    src: '/assets/processed/hero-feast.webp',
    alt: 'Turkuaz masa örtüsü üzerinde İşliyen Balık Evi meze ve balık sofrası',
    title: 'Akdeniz Sofrası',
    category: 'Lezzetler',
    aspect: 'wide',
  },
  {
    id: 'g-levrek',
    src: '/assets/processed/grilled-levrek.webp',
    alt: 'Izgara levrek simit, roka ve kırmızı soğan sunumu',
    title: 'Izgara Levrek Simit',
    category: 'Lezzetler',
    aspect: 'wide',
  },
  {
    id: 'g-vip-table',
    src: '/assets/processed/vip-table.webp',
    alt: 'Ahşap dalga duvarlı ve lacivert kadife sandalyeli VIP masa düzeni',
    title: 'VIP Masa Düzeni',
    category: 'Mekân & VIP',
    aspect: 'wide',
  },
  {
    id: 'g-vip-chandeliers',
    src: '/assets/processed/vip-chandeliers.jpg',
    alt: 'Üst kat avizeli grup ve toplantı salonu',
    title: 'Üst Kat Grup Salonu',
    category: 'Mekân & VIP',
    aspect: 'wide',
  },
  {
    id: 'g-guvec',
    src: '/assets/processed/guvec-spread.webp',
    alt: 'Taş güveçte deniz mahsulleri ve zeytin salatası',
    title: 'Taş Güveç & Mezeler',
    category: 'Lezzetler',
    aspect: 'wide',
  },
  {
    id: 'g-counter',
    src: '/assets/processed/fresh-counter.webp',
    alt: 'Buz üzerinde günlük çipura, levrek, barbun ve somon şişler',
    title: 'Buz Tezgâhı',
    category: 'Tezgâh',
    aspect: 'wide',
  },
  {
    id: 'g-skewers',
    src: '/assets/processed/skewers-wide.jpg',
    alt: 'Ahtapot şiş, karides şiş, fener şiş ve balık beyti tezgâhı',
    title: 'Özel Şiş Seçkisi',
    category: 'Tezgâh',
    aspect: 'wide',
  },
  {
    id: 'g-octopus',
    src: '/assets/processed/octopus-plate.jpg',
    alt: 'Sıcak demir plakada biber ve soğanla servis edilen ızgara ahtapot',
    title: 'Izgara Ahtapot',
    category: 'Lezzetler',
    aspect: 'wide',
  },
  {
    id: 'g-exterior',
    src: '/assets/processed/exterior-wide.jpg',
    alt: 'Gece ışıklarıyla İşliyen Balık Evi tabelası',
    title: 'Altınkum Giriş',
    category: 'Mekân & VIP',
    aspect: 'wide',
  },
  {
    id: 'g-meze-vitrin',
    src: '/assets/processed/meze-vitrin-wide.jpg',
    alt: 'Günlük hazırlanan soğuk meze vitrini',
    title: 'Meze Vitrini',
    category: 'Tezgâh',
    aspect: 'wide',
  },
  {
    id: 'g-beet',
    src: '/assets/processed/beet-meze-wide.jpg',
    alt: 'Grissini ve fındık kırıklı pancar mezesi',
    title: 'Pancarlı Meze',
    category: 'Lezzetler',
    aspect: 'wide',
  },
  {
    id: 'g-dessert',
    src: '/assets/processed/dessert-vitrin-wide.jpg',
    alt: 'Günlük tatlı vitrin dolabı',
    title: 'Tatlı Vitrini',
    category: 'Lezzetler',
    aspect: 'wide',
  },
];

export const REEL_ITEMS: ReelItem[] = [
  {
    id: 'reel-1',
    videoSrc:
      '/assets/aistudio/isliyenbalikevi_1786549566_3962187122994077528_48455996298_31b1a078.mp4',
    posterSrc: '/assets/processed/poster-reel-1.jpg',
    title: 'Mutfağımızdan ve Tezgâhtan',
    caption: 'Taş güveç karides, kalamar, taze balık seçimi ve akşam servisi.',
    duration: '0:15',
  },
  {
    id: 'reel-2',
    videoSrc:
      '/assets/aistudio/isliyenbalikevi_1787659464_3971497523946719105_48455996298_809d7d8c.mp4',
    posterSrc: '/assets/processed/poster-reel-2.jpg',
    title: 'Meze Vitrini ve Masa Keyfi',
    caption: 'Renkli meze tabakları, özel sunumlar, tatlı vitrini ve kutlamalar.',
    duration: '0:17',
  },
  {
    id: 'reel-3',
    videoSrc:
      '/assets/aistudio/isliyenbalikevi_1789660093_3988280146436409997_48455996298_e13c2fe9.mp4',
    posterSrc: '/assets/processed/poster-reel-3.jpg',
    title: 'Akşam Atmosferi & Üst Kat VIP',
    caption: 'Şiş tezgâhı, dolu akşam sofraları ve avizeli üst kat grup salonu.',
    duration: '0:21',
  },
];

export const REVIEW_HIGHLIGHTS = [
  {
    id: 'r1',
    title: 'Her Gün Taze Balık',
    detail:
      'Misafirlerimiz özellikle tezgâhtan seçerek pişirtilen çipura, levrek simit, barbun ve mevsim balıklarının tazeliğini öne çıkarıyor.',
  },
  {
    id: 'r2',
    title: 'Geniş Meze & Ara Sıcak Seçkisi',
    detail:
      'Vitrinde günlük hazırlanan mezelerden sıcak taş güveç karides ve kalamar tavaya kadar sofrada paylaşmalık seçenek çeşitliliği sıkça övülüyor.',
  },
  {
    id: 'r3',
    title: 'İlgi ve İkram Kültürü',
    detail:
      'Güler yüzlü servis ekibinin yanı sıra yemek sonunda sunulan çay, Türk kahvesi ve tatlı ikramları 2.601 yorumda en sevilen detaylar arasında.',
  },
];
