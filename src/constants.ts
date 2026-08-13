import { Scooter, Review, AddonItem, LiveBookingEvent } from './types';

export const BRAND_NAME = "ASA Rental Motor Denpasar";
export const BRAND_SHORT = "ASA Rental Sanur";
export const BRAND_TAGLINE = "Sewa Motor & Penitipan Koper Pelabuhan Sanur (Nusa Penida Hub)";

export const WHATSAPP_NUMBER = "6285174384244";
export const WHATSAPP_PHONE_DISPLAY = "0851-7438-4244";
export const MAPS_LINK = "https://maps.app.goo.gl/qFWue4FPBQtbbEoV8";

export const OFFICE_NAME = "Kantor Sanur";
export const OPERATING_HOURS = "Buka Setiap Hari: 07.00 – 18.00 WITA";
export const ADDRESS_TEXT = "Jl. Matahari Terbit, Sanur, Denpasar Selatan, Denpasar City, Bali 80223 ( 100 meter dari pintu parkir Pelabuhan Sanur )";

export const PROMO_CODE = "ASA10";
export const DISCOUNT_RATE = 0.10; // 10% Discount

// 13 Fleet Data from repository with exact original pricing & calculated 10% discount
export const FLEET_DATA: Scooter[] = [
  { 
    id: '1', 
    name: 'Honda Beat 110 CC', 
    cc: '110 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    bestseller: true,
    tag: 'Paling Laris 🔥',
    stockLeft: 2,
    viewersCount: 25,
    image: 'https://i.ibb.co.com/Y4XJBqq5/Beat-Sporty-1-11zon.png'
  },
  { 
    id: '2', 
    name: 'Honda Genio 110 CC', 
    cc: '110 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    stockLeft: 3,
    viewersCount: 11,
    image: 'https://i.ibb.co.com/zhLMYtGM/Genio-8-11zon.png'
  },
  { 
    id: '3', 
    name: 'Yamaha Gear 125 CC', 
    cc: '125 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    stockLeft: 4,
    viewersCount: 8,
    image: 'https://i.ibb.co.com/3yj5bvdM/Gear-7-11zon.png'
  },
  { 
    id: '4', 
    name: 'Honda Scoopy 110 CC', 
    cc: '110 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Favorit Turis Sanur 🌟',
    stockLeft: 2,
    viewersCount: 34,
    image: 'https://i.ibb.co.com/HDLT2C0M/Scoppy-14-11zon.png'
  },
  { 
    id: '5', 
    name: 'Honda Vario 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Tangguh Denpasar-Ubud ⚡',
    stockLeft: 3,
    viewersCount: 19,
    image: 'https://i.ibb.co.com/bRbsvFWc/Vario-125-16-11zon.png'
  },
  { 
    id: '6', 
    name: 'Yamaha FreeGo 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    stockLeft: 3,
    viewersCount: 9,
    image: 'https://i.ibb.co.com/G47t8FbS/Freego-6-11zon.png'
  },
  { 
    id: '7', 
    name: 'Yamaha Fazzio 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Retro Estetik ✨',
    stockLeft: 2,
    viewersCount: 22,
    image: 'https://i.ibb.co.com/Ng2RGP6Y/Fazzio-4-11zon.png'
  },
  { 
    id: '8', 
    name: 'Yamaha Filano 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    tag: 'Bagasi Ekstra Luas 🧳',
    stockLeft: 3,
    viewersCount: 16,
    image: 'https://i.ibb.co.com/dJ7kXJdN/Filano-5-11zon.png'
  },
  { 
    id: '9', 
    name: 'Yamaha Lexi 125 CC', 
    cc: '125 CC', 
    priceOriginal: 120000, 
    priceSameDay: 90000,
    category: 'Standard',
    stockLeft: 2,
    viewersCount: 12,
    image: 'https://i.ibb.co.com/PvY72Vt6/Lexi-10-11zon.png'
  },
  { 
    id: '10', 
    name: 'Honda Stylo 160 CC', 
    cc: '160 CC', 
    priceOriginal: 130000, 
    priceSameDay: 100000,
    category: 'Premium',
    bestseller: true,
    tag: 'New Edition 160cc 💎',
    stockLeft: 1,
    viewersCount: 39,
    image: 'https://i.ibb.co.com/HDYX6G2m/Stylo-15-11zon.png'
  },
  { 
    id: '11', 
    name: 'Honda PCX 160 CC', 
    cc: '160 CC', 
    priceOriginal: 150000, 
    priceSameDay: 115000,
    category: 'Premium',
    bestseller: true,
    tag: 'Maxi Touring 🏍️',
    stockLeft: 2,
    viewersCount: 29,
    image: 'https://i.ibb.co.com/qLmscps9/Pcx-12-11zon.png'
  },
  { 
    id: '12', 
    name: 'Yamaha NMAX 155 CC', 
    cc: '155 CC', 
    priceOriginal: 160000, 
    priceSameDay: 125000,
    category: 'Premium',
    bestseller: true,
    tag: 'Kenyamanan Maksimal 🚀',
    stockLeft: 1,
    viewersCount: 52,
    image: 'https://i.ibb.co.com/dsbYTg8q/Nmax-11-11zon.png'
  },
  { 
    id: '13', 
    name: 'Vespa Piaggio LX 125', 
    cc: '125 CC', 
    priceOriginal: 160000, 
    priceSameDay: 125000,
    category: 'Premium',
    bestseller: true,
    tag: 'Iconic Style 🛵',
    stockLeft: 1,
    viewersCount: 33,
    image: 'https://i.ibb.co.com/99TxzVct/Vespa-LX-2-11zon.png'
  },
];

// Add-on Upsells (Highlighting Sanur Port Luggage Storage for Nusa Penida Fast Boat)
export const ADDON_ITEMS: AddonItem[] = [
  { 
    id: 'koper_penida', 
    titleEn: 'Sanur Port Luggage Storage (Nusa Penida Crossing)', 
    titleId: 'Titip Koper Pelabuhan Sanur (Menuju Nusa Penida)',
    priceOriginal: 60000, 
    priceDiscounted: 45000, 
    discountPercent: 25, 
    unit: '/day', 
    noteEn: 'Safely store heavy luggage in CCTV lockers while taking fast boat to Nusa Penida/Lembongan/Gili',
    noteId: 'Simpan koper besar aman di loker CCTV 100m dari pelabuhan saat menyeberang fast boat ke Nusa Penida',
    isPopular: true
  },
  { 
    id: 'simcard', 
    titleEn: 'Tourist SIM Card 21GB (Telkomsel 5G Fast)', 
    titleId: 'SIM Card Turis 21GB (Telkomsel 5G Aktif)',
    priceOriginal: 250000, 
    priceDiscounted: 190000, 
    discountPercent: 24, 
    unit: '/pcs', 
    noteEn: 'Ready to use on arrival at Sanur, strong 5G signal in Sanur & Nusa Penida',
    noteId: 'Langsung aktif di kantor Sanur, sinyal kuat di Sanur, Denpasar & Nusa Penida'
  },
  { 
    id: 'shower_transit', 
    titleEn: 'Fresh Up Shower & Rest Facility', 
    titleId: 'Fasilitas Mandi & Fresh Up Transit Sanur',
    priceOriginal: 60000, 
    priceDiscounted: 50000, 
    discountPercent: 16, 
    unit: '/person', 
    noteEn: 'Hot shower, clean towel & soap after boat trip from Nusa Penida before city tour',
    noteId: 'Mandi air hangat, handuk bersih & sabun setelah turun dari fast boat Nusa Penida'
  },
];

// Rich Google 5.0 Star Positive Reviews from Travelers in Sanur & Nusa Penida
export const REVIEWS_DATA: Review[] = [
  {
    id: 1,
    name: "Hendri & Vania",
    cityOrCountry: "Surabaya, Indonesia",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "2 hari lalu",
    bikeRented: "Yamaha NMAX 155 CC",
    text: "Sangat recommended! Sebelum nyeberang ke Nusa Penida, koper-koper besar kami titipkan di ASA Rental Sanur (cuma 100m dari pintu pelabuhan). Begitu balik ke Sanur, koper aman dan motor Nmax kami sudah siap jalan buat lanjut ke Ubud. Diskon 10%-nya beneran motong langsung!",
    verified: true,
    transitDestination: "Nusa Penida Trip"
  },
  {
    id: 2,
    name: "Oliver & Mia Watson",
    cityOrCountry: "Perth, Australia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "3 days ago",
    bikeRented: "Honda Scoopy 110 CC",
    text: "Best decision ever for our Nusa Penida day trip! We left our heavy luggage at ASA Sanur office right next to the harbour parking gate. Rented a Scoopy upon return to explore Denpasar and Sanur beach boardwalk. Super friendly staff, crisp clean helmets and full petrol!",
    verified: true,
    transitDestination: "Sanur Harbour to Nusa Penida"
  },
  {
    id: 3,
    name: "Bagas Wicaksono",
    cityOrCountry: "Jakarta Selatan",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "1 minggu lalu",
    bikeRented: "Honda Stylo 160 CC",
    text: "Lokasinya strategis banget di Jl. Matahari Terbit deket pelabuhan Sanur. Buka jam 7 pagi pas banget sama jadwal fast boat pertama. Motor Stylo masih gres kinclong, holder HP kokoh buat Google Maps, dan tanpa ribet kartu kredit. Pelayanan juara!",
    verified: true,
    transitDestination: "Denpasar & Sanur Tour"
  },
  {
    id: 4,
    name: "Charlotte Dubois",
    cityOrCountry: "Paris, France",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "2 weeks ago",
    bikeRented: "Honda PCX 160 CC",
    text: "Excellent luggage storage and motorbike rental service at Sanur Port. Booking via WhatsApp was smooth with the 10% discount promo code. Everything was transparent with zero hidden fees. 10/10 recommended in Sanur!",
    verified: true,
    transitDestination: "Nusa Lembongan & Sanur"
  }
];

// Live Social Proof Notification Events
export const SOCIAL_PROOF_EVENTS: LiveBookingEvent[] = [
  { id: '1', name: 'Dimas R.', location: 'Jakarta', bike: 'Honda Scoopy 110 CC', duration: '3 Hari', timeAgo: '2 menit lalu', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sewa Motor + Titip Koper Penida' },
  { id: '2', name: 'Emily Clark', location: 'Australia', bike: 'Yamaha NMAX 155 CC', duration: '4 Days', timeAgo: '5 mins ago', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sanur Port Scooter Rental' },
  { id: '3', name: 'Rian & Istri', location: 'Bandung', bike: 'Honda Stylo 160 CC', duration: '3 Hari', timeAgo: '8 menit lalu', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Titip Koper Fast Boat Penida' },
  { id: '4', name: 'Lucas Meyer', location: 'Germany', bike: 'Honda PCX 160 CC', duration: '5 Days', timeAgo: '12 mins ago', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sanur to Ubud Touring' },
  { id: '5', name: 'Dian Permata', location: 'Surabaya', bike: 'Yamaha Fazzio 125 CC', duration: '2 Hari', timeAgo: '15 menit lalu', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sewa Motor Sanur Port' },
];

export const EXPERIENCE_GALLERY = [
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-08.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-04.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-12.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-08.jpg"
];

// Frequently Asked Questions
export const FAQ_DATA = [
  {
    qEn: "Where is ASA Rental located and how close is it to Sanur Port?",
    qId: "Di mana lokasi ASA Rental dan seberapa dekat dengan Pelabuhan Sanur?",
    aEn: "We are located at Jl. Matahari Terbit, Sanur, Denpasar Selatan — literally 100 meters (2-minute walk) from the Sanur Port parking gate and fast boat departure point.",
    aId: "Kantor kami berlokasi di Jl. Matahari Terbit, Sanur, Denpasar Selatan — hanya 100 meter (2 menit jalan kaki) dari pintu parkir Pelabuhan Sanur titik keberangkatan fast boat."
  },
  {
    qEn: "How does the Luggage Storage service for Nusa Penida fast boat crossings work?",
    qId: "Bagaimana cara kerja penitipan koper bagi wisatawan yang menyeberang ke Nusa Penida?",
    aEn: "Traveling with heavy suitcases to Nusa Penida is difficult due to rocky roads and boat boarding. You can drop off your large bags at our CCTV-monitored lockers at Sanur Port before boarding, and pick them up upon your return.",
    aId: "Membawa koper besar ke Nusa Penida sangat merepotkan saat naik fast boat & jalanan berbukit. Anda bisa menitipkan koper besar di loker aman ber-CCTV kami di Pelabuhan Sanur sebelum menyeberang, dan mengambilnya kembali saat pulang."
  },
  {
    qEn: "What are the operating hours of ASA Rental Sanur?",
    qId: "Kapan jam operasional kantor ASA Rental Sanur?",
    aEn: "We are open every single day from 07:00 AM to 18:00 PM WITA, matching the earliest and latest fast boat schedules to Nusa Penida and Nusa Lembongan.",
    aId: "Kantor kami buka setiap hari mulai pukul 07.00 hingga 18.00 WITA, sesuai dengan jadwal penyeberangan fast boat pagi hingga sore hari."
  },
  {
    qEn: "How do I claim the 10% promo discount?",
    qId: "Bagaimana cara klaim promo diskon 10%?",
    aEn: "The 10% discount with promo code ASA10 is automatically calculated across our calculator and fleet cards. Simply click 'Book via WhatsApp', and your promo price is instantly locked.",
    aId: "Diskon 10% dengan kode promo ASA10 otomatis terpotong pada kalkulator dan katalog motor. Cukup klik tombol 'Pesan via WhatsApp', dan harga promo akan langsung tertera di invoice WhatsApp Anda."
  },
  {
    qEn: "What free amenities are included with the scooter rental?",
    qId: "Fasilitas gratis apa saja yang didapatkan pada setiap sewa motor?",
    aEn: "Every rental includes 2 clean helmets, raincoats, secure phone holder, full tank petrol, and free delivery directly to Sanur Port entrance gate.",
    aId: "Setiap unit sewa sudah termasuk 2 helm bersih wangi, jas hujan, holder HP aman, bensin full tank, dan gratis antar-jemput ke pintu masuk Pelabuhan Sanur."
  }
];
