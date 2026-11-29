import { BundleTier, Language, OrderRecord, RegionVariant } from '../../shared/types';

export const LANGUAGES: Array<{ code: Language; label: string; native: string }> = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'hi', label: 'हिं', native: 'हिन्दी' },
  { code: 'mr', label: 'म', native: 'मराठी' },
  { code: 'ta', label: 'த', native: 'தமிழ்' },
];

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    founderLink: string;
    storeLink: string;
    searchPlaceholder: string;
    hawanKitTitle: string;
    hawanKitCta: string;
    panditBookTitle: string;
    panditBookCta: string;
    allPoojas: string;
    inventoryTab: string;
    panditAi: string;
    vidhiBell: string;
    myOrders: string;
    poojasHeading: string;
    itemsCount: string;
    mins: string;
    openKit: string;
    checkoutTitle: string;
    alreadyHome: string;
    selectAll: string;
    clearAll: string;
    deliveryLabel: string;
    mapLabel: string;
    useGps: string;
    nityaLabel: string;
    nameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    confirmOrder: string;
    orderPlaced: string;
    done: string;
    pasteList: string;
    uploadFile: string;
    convertList: string;
    ringBell: string;
    downloadPdf: string;
    prevPage: string;
    nextPage: string;
    packagingTitle: string;
    bookPandit: string;
    callPandit: string;
    panditBooked: string;
    // Founder / #MY
    opsTitle: string;
    navOverview: string;
    navOrders: string;
    navStock: string;
    navWarehouses: string;
    navFinance: string;
    navStartup: string;
    revenue: string;
    grossMargin: string;
    aov: string;
    runway: string;
    burn: string;
    netProfit: string;
    ltvCac: string;
    spoilage: string;
    nityaMrr: string;
    advance: string;
    dispatched: string;
    lowStock: string;
    inStock: string;
    capacity: string;
    vendorsTitle: string;
    festivalsTitle: string;
    trendTitle: string;
    b2bTitle: string;
    panditBookingsTitle: string;
    vidhiBoxTitle: string;
  }
> = {
  en: {
    brand: 'Anushthan',
    founderLink: 'Founder Hub',
    storeLink: 'User Store',
    searchPlaceholder: 'Search 15 festivals or samagri...',
    hawanKitTitle: 'Hawan & Pooja Kit',
    hawanKitCta: 'Build / Upload',
    panditBookTitle: 'Book a Pandit',
    panditBookCta: 'Nearby Pandits',
    allPoojas: 'Poojas',
    inventoryTab: 'Items',
    panditAi: 'Pandit AI',
    vidhiBell: 'Vidhi',
    myOrders: 'Orders',
    poojasHeading: '15 Festival Combos',
    itemsCount: 'items',
    mins: 'min',
    openKit: 'Checkout',
    checkoutTitle: 'Checkout',
    alreadyHome: 'Removed',
    selectAll: 'All',
    clearAll: 'None',
    deliveryLabel: 'Standard Doorstep Delivery • Free',
    mapLabel: 'Pin Delivery Location',
    useGps: 'Use GPS',
    nityaLabel: 'Nitya Weekly (-10%)',
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    addressLabel: 'Address / Pin',
    confirmOrder: 'Confirm Order',
    orderPlaced: 'Order Confirmed',
    done: 'Continue',
    pasteList: 'Type or paste Panditji list...',
    uploadFile: 'Upload List',
    convertList: 'Build Kit',
    ringBell: 'Ghanti',
    downloadPdf: 'Vidhi PDF',
    prevPage: 'Prev',
    nextPage: 'Next',
    packagingTitle: 'Box-as-Vidhi Chowki',
    bookPandit: 'Book',
    callPandit: 'Call',
    panditBooked: 'Pandit Booked',
    opsTitle: 'Founder Command',
    navOverview: 'Overview',
    navOrders: 'Orders',
    navStock: 'Stock',
    navWarehouses: 'Warehouses',
    navFinance: 'Finance',
    navStartup: 'Startup & B2B',
    revenue: 'Revenue',
    grossMargin: 'Gross Margin',
    aov: 'Avg Order',
    runway: 'Runway',
    burn: 'Monthly Burn',
    netProfit: 'Contribution',
    ltvCac: 'LTV : CAC',
    spoilage: 'Spoilage',
    nityaMrr: 'Nitya MRR',
    advance: 'Advance',
    dispatched: 'Dispatched',
    lowStock: 'Low',
    inStock: 'OK',
    capacity: 'Load',
    vendorsTitle: 'Mandi & Vendors',
    festivalsTitle: 'Surge Calendar',
    trendTitle: '7D Revenue vs COGS',
    b2bTitle: 'Blinkit & Quick-Com Bulk',
    panditBookingsTitle: 'Pandit Bookings',
    vidhiBoxTitle: 'Vidhi-Box Packaging',
  },
  hi: {
    brand: 'अनुष्ठान',
    founderLink: 'संस्थापक हब',
    storeLink: 'ग्राहक स्टोर',
    searchPlaceholder: '१५ त्योहार या सामग्री खोजें...',
    hawanKitTitle: 'हवन व पूजा किट',
    hawanKitCta: 'चुनें / अपलोड',
    panditBookTitle: 'पंडित बुकिंग',
    panditBookCta: 'पास के पंडित',
    allPoojas: 'पूजा',
    inventoryTab: 'सामग्री',
    panditAi: 'पंडित AI',
    vidhiBell: 'विधि',
    myOrders: 'ऑर्डर',
    poojasHeading: '१५ पर्व कॉम्बो',
    itemsCount: 'सामग्री',
    mins: 'मिनट',
    openKit: 'चेकआउट',
    checkoutTitle: 'चेकआउट',
    alreadyHome: 'हटाया',
    selectAll: 'सभी',
    clearAll: 'कोई नहीं',
    deliveryLabel: 'स्टैंडर्ड होम डिलीवरी • मुफ़्त',
    mapLabel: 'गूगल मैप्स लोकेशन',
    useGps: 'GPS चुनें',
    nityaLabel: 'नित्य साप्ताहिक (-10%)',
    nameLabel: 'नाम',
    phoneLabel: 'फ़ोन',
    addressLabel: 'पता / पिन',
    confirmOrder: 'ऑर्डर पक्का करें',
    orderPlaced: 'ऑर्डर कन्फर्म',
    done: 'जारी रखें',
    pasteList: 'पंडितजी की सूची लिखें...',
    uploadFile: 'लिस्ट अपलोड',
    convertList: 'किट बनाएँ',
    ringBell: 'घंटी',
    downloadPdf: 'विधि PDF',
    prevPage: 'पिछला',
    nextPage: 'अगला',
    packagingTitle: 'बॉक्स-चौकी विधि',
    bookPandit: 'बुक करें',
    callPandit: 'कॉल',
    panditBooked: 'पंडित बुक हुए',
    opsTitle: 'संस्थापक डैशबोर्ड',
    navOverview: 'सारांश',
    navOrders: 'ऑर्डर',
    navStock: 'स्टॉक',
    navWarehouses: 'गोदाम',
    navFinance: 'वित्त',
    navStartup: 'स्टार्टअप व B2B',
    revenue: 'राजस्व',
    grossMargin: 'मार्जिन',
    aov: 'औसत ऑर्डर',
    runway: 'रनवे',
    burn: 'मासिक खर्च',
    netProfit: 'शुद्ध लाभ',
    ltvCac: 'LTV : CAC',
    spoilage: 'क्षति',
    nityaMrr: 'नित्य MRR',
    advance: 'आगे बढ़ाएँ',
    dispatched: 'भेजा गया',
    lowStock: 'कम',
    inStock: 'सही',
    capacity: 'भार',
    vendorsTitle: 'मंडी व विक्रेता',
    festivalsTitle: 'पर्व कैलेंडर',
    trendTitle: '7-दिन आय बनाम लागत',
    b2bTitle: 'ब्लिंकिट व थोक सप्लाई',
    panditBookingsTitle: 'पंडित बुकिंग',
    vidhiBoxTitle: 'विधि-बॉक्स पैकेजिंग',
  },
  mr: {
    brand: 'अनुष्ठान',
    founderLink: 'फाउंडर हब',
    storeLink: 'स्टोअर',
    searchPlaceholder: '१५ सण किंवा साहित्य शोधा...',
    hawanKitTitle: 'हवन व पूजा किट',
    hawanKitCta: 'निवडा / अपलोड',
    panditBookTitle: 'गुरुजी बुकिंग',
    panditBookCta: 'जवळचे गुरुजी',
    allPoojas: 'पूजा',
    inventoryTab: 'साहित्य',
    panditAi: 'पंडित AI',
    vidhiBell: 'विधी',
    myOrders: 'ऑर्डर',
    poojasHeading: '१५ सण कॉम्बो',
    itemsCount: 'साहित्य',
    mins: 'मि',
    openKit: 'चेकआउट',
    checkoutTitle: 'चेकआउट',
    alreadyHome: 'वगळले',
    selectAll: 'सर्व',
    clearAll: 'काही नाही',
    deliveryLabel: 'सिंगल होम डिलिव्हरी • मोफत',
    mapLabel: 'गूगल मॅप्स पत्ता',
    useGps: 'GPS',
    nityaLabel: 'नित्य साप्ताहिक (-10%)',
    nameLabel: 'नाव',
    phoneLabel: 'फोन',
    addressLabel: 'पत्ता',
    confirmOrder: 'ऑर्डर पक्की करा',
    orderPlaced: 'ऑर्डर नोंदवले',
    done: 'पुढे',
    pasteList: 'गुरुजींची यादी टाका...',
    uploadFile: 'यादी अपलोड',
    convertList: 'किट बनवा',
    ringBell: 'घंटा',
    downloadPdf: 'विधी PDF',
    prevPage: 'मागे',
    nextPage: 'पुढे',
    packagingTitle: 'बॉक्स-चौरंग विधी',
    bookPandit: 'बुक करा',
    callPandit: 'कॉल',
    panditBooked: 'गुरुजी बुक झाले',
    opsTitle: 'संस्थापक केंद्र',
    navOverview: 'आढावा',
    navOrders: 'ऑर्डर',
    navStock: 'साठा',
    navWarehouses: 'गोदामे',
    navFinance: 'अर्थ',
    navStartup: 'स्टार्टअप व B2B',
    revenue: 'महसूल',
    grossMargin: 'मार्जिन',
    aov: 'सरासरी ऑर्डर',
    runway: 'रनवे',
    burn: 'मासिक खर्च',
    netProfit: 'नफा',
    ltvCac: 'LTV : CAC',
    spoilage: 'नुकसान',
    nityaMrr: 'नित्य MRR',
    advance: 'पुढे न्या',
    dispatched: 'रवाना',
    lowStock: 'कमी',
    inStock: 'ठीक',
    capacity: 'क्षमता',
    vendorsTitle: 'मंडी व पुरवठादार',
    festivalsTitle: 'सण दिनदर्शिका',
    trendTitle: '7-दिवस उत्पन्न',
    b2bTitle: 'ब्लिंकिट व घाऊक',
    panditBookingsTitle: 'गुरुजी बुकिंग',
    vidhiBoxTitle: 'विधी-बॉक्स पॅकेजिंग',
  },
  ta: {
    brand: 'அனுஷ்டான்',
    founderLink: 'நிறுவனர் ஹப்',
    storeLink: 'பயனர் கடை',
    searchPlaceholder: '15 விழாக்கள் அல்லது பொருள்...',
    hawanKitTitle: 'ஹோமம் & பூஜை கிட்',
    hawanKitCta: 'உருவாக்கு',
    panditBookTitle: 'புரோகிதர் முன்பதிவு',
    panditBookCta: 'அருகிலுள்ளோர்',
    allPoojas: 'பூஜைகள்',
    inventoryTab: 'பொருட்கள்',
    panditAi: 'பண்டிட் AI',
    vidhiBell: 'விதி',
    myOrders: 'ஆர்டர்',
    poojasHeading: '15 விழா தொகுப்புகள்',
    itemsCount: 'பொருட்கள்',
    mins: 'நிமி',
    openKit: 'செக்அவுட்',
    checkoutTitle: 'செக்அவுட்',
    alreadyHome: 'நீக்கப்பட்டது',
    selectAll: 'அனைத்தும்',
    clearAll: 'ஏதுமில்லை',
    deliveryLabel: 'ஒற்றை வீட்டு விநியோகம் • இலவசம்',
    mapLabel: 'கூகுள் மேப்ஸ் இடம்',
    useGps: 'GPS',
    nityaLabel: 'நித்ய வாராந்திர (-10%)',
    nameLabel: 'பெயர்',
    phoneLabel: 'தொலைபேசி',
    addressLabel: 'முகவரி',
    confirmOrder: 'உறுதி செய்',
    orderPlaced: 'பதிவானது',
    done: 'தொடர்க',
    pasteList: 'பூஜை பட்டியலை ஒட்டவும்...',
    uploadFile: 'கோப்பு ஏற்றுக',
    convertList: 'கிட் உருவாக்கு',
    ringBell: 'மணி',
    downloadPdf: 'விதி PDF',
    prevPage: 'முன்',
    nextPage: 'அடுத்து',
    packagingTitle: 'பெட்டி-பீடம் விதி',
    bookPandit: 'முன்பதிவு',
    callPandit: 'அழைப்பு',
    panditBooked: 'முன்பதிவானது',
    opsTitle: 'நிறுவனர் மையம்',
    navOverview: 'சுருக்கம்',
    navOrders: 'ஆர்டர்கள்',
    navStock: 'இருப்பு',
    navWarehouses: 'கிடங்குகள்',
    navFinance: 'நிதி',
    navStartup: 'ஸ்டார்ட்அப் & B2B',
    revenue: 'வருவாய்',
    grossMargin: 'லாப விகிதம்',
    aov: 'சராசரி',
    runway: 'ரன்வே',
    burn: 'மாத செலவு',
    netProfit: 'நிகர பங்கு',
    ltvCac: 'LTV : CAC',
    spoilage: 'சேதம்',
    nityaMrr: 'நித்ய MRR',
    advance: 'முன்னேற்று',
    dispatched: 'அனுப்பப்பட்டது',
    lowStock: 'குறைவு',
    inStock: 'சரி',
    capacity: 'கொள்ளளவு',
    vendorsTitle: 'சந்தை & விற்பனையாளர்',
    festivalsTitle: 'விழா அட்டவணை',
    trendTitle: '7-நாள் வருவாய்',
    b2bTitle: 'Blinkit மொத்த விநியோகம்',
    panditBookingsTitle: 'புரோகிதர் முன்பதிவு',
    vidhiBoxTitle: 'விதி-பெட்டி பேக்கேஜிங்',
  },
};

export const RITUAL_NAMES: Record<string, Record<Language, string>> = {
  'diwali-lakshmi': {
    en: 'Diwali Lakshmi Pooja',
    hi: 'दीपावली महालक्ष्मी पूजा',
    mr: 'दिवाळी लक्ष्मी पूजन',
    ta: 'தீபாவளி லட்சுமி பூஜை',
  },
  'chhath-pooja': {
    en: 'Chhath Arghya Kit',
    hi: 'छठ महापर्व अर्घ्य',
    mr: 'छठ पूजा अर्घ्य',
    ta: 'சத் சூரிய பூஜை',
  },
  'harchat-halshashti': {
    en: 'Harchat / Halshashti',
    hi: 'हरछठ (हलषष्ठी) व्रत',
    mr: 'हरछठ व्रत पूजा',
    ta: 'ஹர்சத் விரத பூஜை',
  },
  'ganesh-chaturthi': {
    en: 'Ganesh Sthapana',
    hi: 'श्री गणेश स्थापना',
    mr: 'श्री गणेश स्थापना',
    ta: 'விநாயகர் சதுர்த்தி',
  },
  'navratri-kalash': {
    en: 'Navratri Kalash & Hawan',
    hi: 'नवरात्रि कलश व हवन',
    mr: 'नवरात्री घटस्थापना',
    ta: 'நவராத்திரி கலச ஹோமம்',
  },
  'holika-dahan': {
    en: 'Holika Dahan Pooja',
    hi: 'होलिका दहन पूजन',
    mr: 'होलिका दहन पूजा',
    ta: 'ஹோலிகா தஹன் பூஜை',
  },
  'satyanarayan-katha': {
    en: 'Satyanarayan Katha',
    hi: 'सत्यनारायण कथा हवन',
    mr: 'सत्यनारायण महापूजा',
    ta: 'சத்யநாராயண பூஜை',
  },
  mahashivratri: {
    en: 'Mahashivratri Rudrabhishek',
    hi: 'महाशिवरात्रि रुद्राभिषेक',
    mr: 'महाशिवरात्री रुद्राभिषेक',
    ta: 'மகாசிவராத்திரி ருத்ராபிஷேகம்',
  },
  janmashtami: {
    en: 'Krishna Janmashtami',
    hi: 'श्री कृष्ण जन्माष्टमी',
    mr: 'श्रीकृष्ण जन्माष्टमी',
    ta: 'கிருஷ்ண ஜெயந்தி',
  },
  'karwa-chauth': {
    en: 'Karwa Chauth Vrat',
    hi: 'करवा चौथ व्रत',
    mr: 'करवा चौथ व्रत',
    ta: 'கர்வா சௌத் விரதம்',
  },
  'makar-sankranti': {
    en: 'Makar Sankranti',
    hi: 'मकर संक्रांति',
    mr: 'मकर संक्रांती',
    ta: 'மகர சங்கராந்தி',
  },
  'vasant-panchami': {
    en: 'Vasant Panchami',
    hi: 'वसंत पंचमी सरस्वती',
    mr: 'वसंत पंचमी पूजा',
    ta: 'வசந்த பஞ்சமி',
  },
  'raksha-bandhan': {
    en: 'Raksha Bandhan',
    hi: 'रक्षाबंधन पूजन',
    mr: 'रक्षाबंधन पूजा',
    ta: 'ரக்ஷா பந்தன்',
  },
  'griha-pravesh': {
    en: 'Griha Pravesh Hawan',
    hi: 'गृह प्रवेश वास्तु हवन',
    mr: 'गृहप्रवेश वास्तुशांती',
    ta: 'கிரகப்பிரவேச ஹோமம்',
  },
  'durga-puja': {
    en: 'Durga Ashtami Pooja',
    hi: 'दुर्गाष्टमी संधि पूजा',
    mr: 'दुर्गाष्टमी पूजा',
    ta: 'துர்காஷ்டமி பூஜை',
  },
};

export const SHORT_ITEM_NAMES: Record<string, Record<Language, string>> = {
  'roli-kumkum': { en: 'Roli & Kumkum', hi: 'रोली / कुमकुम', mr: 'कुंकू / रोळी', ta: 'குங்குமம்' },
  'moli-kalava': { en: 'Moli Kalava', hi: 'मौली कलावा', mr: 'मौल्य धागा', ta: 'மௌலி நூல்' },
  'bhimseni-kapoor': { en: 'Bhimseni Kapoor', hi: 'भीमसेनी कपूर', mr: 'भीमसेनी कापूर', ta: 'பச்சை கற்பூரம்' },
  'akshat-rice': { en: 'Akshat Rice', hi: 'अक्षत चावल', mr: 'अक्षता तांदूळ', ta: 'அட்சதை அரிசி' },
  'haldi-sabut': { en: 'Sabut Haldi', hi: 'साबुत हल्दी', mr: 'हळकुंड', ta: 'விரலி மஞ்சள்' },
  'supari-laung-elaichi': { en: 'Supari & Laung', hi: 'सुपारी लौंग', mr: 'सुपारी लवंग', ta: 'பாக்கு கிராம்பு' },
  'janeu-jodi': { en: 'Cotton Janeu', hi: 'जनेऊ जोड़ी', mr: 'जानवे जोड', ta: 'பூணூல்' },
  'cow-ghee-a2': { en: 'A2 Cow Ghee', hi: 'शुद्ध गाय घी', mr: 'गाईचे तूप', ta: 'பசு நெய்' },
  'cotton-batti': { en: 'Cotton Batti', hi: 'रुई की बत्ती', mr: 'कापूस वाती', ta: 'பஞ்சு திரி' },
  'dhoop-agarbatti': { en: 'Dasangam Dhoop', hi: 'दशांग धूप', mr: 'दशांग धूप', ta: 'தசாங்கம் தூபம்' },
  'hawan-samagri-herbal': { en: 'Hawan & Wood', hi: 'हवन व आम लकड़ी', mr: 'हवन समिधा', ta: 'ஹோம சமித்து' },
  'panchmeva-pack': { en: 'Panchmeva Bhog', hi: 'पंचमेवा प्रसाद', mr: 'पंचमेवा नैवेद्य', ta: 'பஞ்சமேவா' },
  'kamalgatta-kaudi': { en: 'Kamalgatta Set', hi: 'कमलगट्टा कौड़ी', mr: 'कमळगट्टा कवडी', ta: 'தாமரை விதை' },
  'chana-jau-saptadhanya': { en: 'Jau Saptadhanya', hi: 'जौ सप्तधान्य', mr: 'जव सप्तधान्य', ta: 'நவதானியம்' },
  'gulal-chandan': { en: 'Chandan & Gulal', hi: 'चंदन व गुलाल', mr: 'चंदन गुलाल', ta: 'சந்தனம் குலால்' },
  'pasai-chawal-mahua': { en: 'Pasai & Mahua', hi: 'पसई व महुआ', mr: 'पसई तांदूळ', ta: 'பசாய் அரிசி' },
  'chhath-soop-daura': { en: 'Soop & Daura', hi: 'बाँस सूप दौरा', mr: 'सूप आणि दौरा', ta: 'மூங்கில் கூடை' },
  'ganna-banana-chhath': { en: 'Sugarcane & Haldi', hi: 'गन्ना व कच्ची हल्दी', mr: 'ऊस आणि हळद', ta: 'கரும்பு & மஞ்சள்' },
  'ganga-jal-copper': { en: 'Ganga Jal', hi: 'गंगाजल', mr: 'गंगाजल', ta: 'கங்கா ஜலம்' },
  'lal-peela-vastra': { en: 'Altar Vastra', hi: 'लाल पीला कपड़ा', mr: 'लाल पिवळे वस्त्र', ta: 'பூஜை வஸ்திரம்' },
  'kalash-matka-diya': { en: 'Kalash & Diyas', hi: 'कलश व दीये', mr: 'मातीचा कलश', ta: 'மண் கலசம்' },
  'nariyal-juta': { en: 'Pooja Nariyal', hi: 'जटा नारियल', mr: 'नारळ', ta: 'தேங்காய்' },
  'brass-pancharti-thali': { en: 'Brass Pancharti', hi: 'पीतल पंचारती', mr: 'पितळी पंचारती', ta: 'பித்தளை ஆரத்தி' },
  'fresh-dahi': { en: 'Fresh Dahi', hi: 'ताज़ा दही', mr: 'ताजे दही', ta: 'புதிய தயிர்' },
  'bhains-dahi-harchat': { en: 'Buffalo Curd', hi: 'भैंस का दही', mr: 'म्हशीचे दही', ta: 'எருமை தயிர்' },
  'panchamrit-raw-milk': { en: 'Milk & Honey', hi: 'कच्चा दूध शहद', mr: 'गाईचे दूध मध', ta: 'பசும்பால் தேன்' },
  'doobi-durva-21': { en: '21 Green Doobi', hi: '२१ हरी दूर्वा', mr: '२१ दूर्वा जुडी', ta: '21 அருகம்புல்' },
  'aam-patta-toran': { en: 'Mango & Paan', hi: 'आम व पान पत्ता', mr: 'आंब्याची पाने', ta: 'மாவிலை வெற்றிலை' },
  'genda-phool-mala': { en: 'Marigold Mala', hi: 'गेंदा माला', mr: 'झेंडू हार', ta: 'சாமந்தி மாலை' },
  'kusha-palash-harchat': { en: 'Kusha & Palash', hi: 'कुशा व पलाश', mr: 'दर्भ पळस', ta: 'தர்ப்பை புல்' },
  'modak-hibiscus-maharashtra': { en: 'Jaswand & Modak', hi: 'जास्वंद व मोदक', mr: 'जास्वंद व मोदक', ta: 'செம்பருத்தி மோதகம்' },
  'banana-leaf-arugampul-south': { en: 'Banana Leaf', hi: 'केला पत्ता', mr: 'केळीचे पान', ta: 'வாழை இலை' },
  'belpatra-bhasma-rudra': { en: 'Belpatra & Bhasma', hi: 'बेलपत्र व भस्म', mr: 'बेलपत्र व भस्म', ta: 'வில்வம் திருநீறு' },
  'til-gud-sankranti': { en: 'Til & Jaggery', hi: 'तिल व गुड़', mr: 'तीळ आणि गूळ', ta: 'எள் வெல்லம்' },
  'karwa-chalni-set': { en: 'Karwa & Chalni', hi: 'करवा व छलनी', mr: 'करवा व चाळणी', ta: 'கர்வா சல்லடை' },
  'rakhi-sutra-thali': { en: 'Resham Rakhi', hi: 'रेशम राखी', mr: 'रेशमी राखी', ta: 'ரக்ஷை நூல்' },
};

export const TIER_LABELS: Record<BundleTier, Record<Language, string>> = {
  essential: { en: 'Essential', hi: 'बेसिक', mr: 'आवश्यक', ta: 'அடிப்படை' },
  sampoorna: { en: 'Sampoorna', hi: 'सम्पूर्ण', mr: 'संपूर्ण', ta: 'சம்பூர்ணா' },
  yajman: { en: 'Yajman', hi: 'यजमान', mr: 'यजमान', ta: 'எஜமான்' },
};

export const REGION_LABELS: Record<RegionVariant, Record<Language, string>> = {
  all: { en: 'Vedic', hi: 'वैदिक', mr: 'वैदिक', ta: 'வேத' },
  north: { en: 'North', hi: 'उत्तर', mr: 'उत्तर', ta: 'வடக்கு' },
  bihar_purvanchal: { en: 'Purvanchal', hi: 'पूर्वांचल', mr: 'पूर्वांचल', ta: 'பூர்வாஞ்சல்' },
  maharashtra: { en: 'Maharashtra', hi: 'महाराष्ट्र', mr: 'महाराष्ट्र', ta: 'மகாராஷ்டிரா' },
  south: { en: 'South', hi: 'दक्षिण', mr: 'दक्षिण', ta: 'தெற்கு' },
};

export const STAGE_SHORT: Record<OrderRecord['statusStage'], Record<Language, string>> = {
  dry_kitted: { en: 'Dry Kit', hi: 'ड्राई किट', mr: 'ड्राय किट', ta: 'உலர் கிட்' },
  mandi_sourced: { en: 'Mandi', hi: 'मंडी', mr: 'मंडी', ta: 'சந்தை' },
  dairy_injected: { en: 'Dairy', hi: 'डेयरी', mr: 'दुग्ध', ta: 'பால்' },
  out_for_muhurat: { en: 'Out', hi: 'रवाना', mr: 'रवाना', ta: 'வெளியே' },
};
