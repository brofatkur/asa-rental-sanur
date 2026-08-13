import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.fleet': 'Fleet',
    'nav.calc': 'Calculator',
    'nav.storage': 'Luggage Hub',
    'nav.location': 'Contact & Map',
    'nav.whatsapp': 'Book WA',

    // Promo
    'promo.flash_badge': 'FLASH SALE 10% OFF',
    'promo.banner_title': 'Sanur Port Special: 10% OFF Scooter & Luggage Storage Today!',
    'promo.code_badge': 'CODE: ASA10',
    'promo.timer_label': 'Promo Expires In:',

    // Hero
    'hero.badge': '100m from Sanur Harbour Parking Gate',
    'hero.google_badge': 'Google 5.0 (820+ Top Reviews)',
    'hero.title_p1': 'Traveling to Nusa Penida or Denpasar?',
    'hero.title_p2': 'Rent Scooter & Store Luggage at Sanur Port!',
    'hero.subtitle': 'ASA Rental Motor Denpasar - The premier scooter rental & safe luggage storage hub at Sanur Port. Drop your bags before your fast boat crossing to Nusa Penida or ride away to explore Denpasar, Sanur & Ubud. Free gate pickup & full tank.',
    'hero.cta_calc': '⚡ Calculate Price & Claim 10% OFF',
    'hero.cta_wa': '💬 Chat WhatsApp (07.00 - 18.00)',
    'hero.benefit_delivery': 'Free Sanur Port Gate Delivery',
    'hero.benefit_helmets': '2 Clean Helmets + Raincoats',
    'hero.benefit_fuel': 'Full Tank Petrol',
    'hero.benefit_nocc': 'No Credit Card Required (COD)',
    'hero.stock_warning': '⚠️ High Demand: Limited scooter & locker availability for today\'s Sanur fast boats!',

    // Special Sanur Highlight
    'penida.badge': 'NUSA PENIDA & LEMBONGAN TRAVELER ESSENTIAL',
    'penida.title': 'Going to Nusa Penida? Leave Your Heavy Bags at Sanur Port!',
    'penida.desc': 'Dragging heavy luggage onto fast boats and bumpy island roads is exhausting. Store your big suitcases safely in our CCTV-monitored lockers 100m from the boarding gate, and travel lightweight!',
    'penida.f1': '24/7 CCTV Monitored Lockers',
    'penida.f2': 'Open Daily 07:00 - 18:00 WITA',
    'penida.f3': 'Only 2-Min Walk to Fast Boat Boarding',
    'penida.f4': 'Scooter Ready Upon Return to Sanur',

    // Proof
    'proof.live_badge': 'Real-Time Sanur Activity',
    'proof.booked': 'just booked',
    'proof.for': 'for',
    'proof.viewers': 'travelers are viewing Sanur Port availability right now',

    // Calc
    'calc.title': 'Sanur Scooter & Luggage Calculator',
    'calc.subtitle': 'Transparent calculation with 10% promo discount automatically applied on final price!',
    'calc.step1': '1. Choose Scooter Model',
    'calc.tab_all': 'All Fleet',
    'calc.tab_standard': 'Standard Matic (110-125cc)',
    'calc.tab_premium': 'Maxi / Premium (155-160cc)',
    'calc.step2': '2. Select Rental Duration',
    'calc.type_24h': 'Per 24 Hours Rate',
    'calc.type_24h_sub': 'Full 24 Hours / Day',
    'calc.type_sameday': 'Same Day Package',
    'calc.type_sameday_sub': 'Max 8 Hours (Save More)',
    'calc.days_label': 'Number of Rental Days:',
    'calc.step3': '3. Pick-up & Return Date & Time',
    'calc.pickup_time': 'Pick-up Time:',
    'calc.return_time': 'Estimated Return Time:',
    'calc.step4': '4. Optional Sanur Add-ons (Discounted)',
    'calc.summary_title': 'ASA Invoice Summary & 10% Promo',
    'calc.unit_label': 'Selected Model:',
    'calc.duration_label': 'Rental Duration:',
    'calc.rate_normal': 'Normal Rate:',
    'calc.subtotal_normal': 'Total Normal Price:',
    'calc.discount_applied': 'Flash Sale Discount (10%):',
    'calc.addons_total': 'Sanur Add-ons Total:',
    'calc.final_total': 'TOTAL PAY ON ARRIVAL (COD):',
    'calc.save_amount': '🎉 You save ',
    'calc.save_sub': 'with today\'s 10% ASA promo!',
    'calc.btn_book_wa': 'CLAIM 10% OFF & BOOK VIA WHATSAPP',
    'calc.cta_guarantee': '🔒 Guaranteed Reservation · 07.00 - 18.00 WITA Fast Support · Pay on Handover',

    // Fleet
    'fleet.title': 'Our Well-Maintained Scooter Fleet',
    'fleet.subtitle': 'All bikes serviced regularly at official workshops, reliable engines, thick tires & full petrol.',
    'fleet.filter_all': 'All Models',
    'fleet.filter_std': 'Standard Matic',
    'fleet.filter_prem': 'Maxi / Premium',
    'fleet.day': '/day (24 Hours)',
    'fleet.sameday_badge': '8-Hour Package Available',
    'fleet.book_now': 'Select This Bike',
    'fleet.low_stock': 'Low Stock Alert',

    // Sanur Hub Services
    'services.title': 'Sanur Port Transit & Storage Hub',
    'services.subtitle': 'Conveniently located at Jl. Matahari Terbit, 100m from Sanur harbour gate.',
    'services.luggage_title': 'Luggage Safe Storage (Nusa Penida Hub)',
    'services.luggage_desc': 'Store suitcases safely with 24/7 CCTV surveillance while taking the fast boat across.',
    'services.cctv_title': '24/7 CCTV & Key Locker Security',
    'services.cctv_desc': 'Personal keys and high-definition CCTV monitoring ensure your luggage remains 100% safe.',
    'services.proximity_title': '100m from Harbour Parking Gate',
    'services.proximity_desc': 'Walk only 2 minutes to the fast boat ticket counters and boarding pier.',
    'services.delivery_title': 'Free Sanur Port Gate Delivery',
    'services.delivery_desc': 'Our staff brings the scooter right to the harbour parking gate for free.',

    // Reviews
    'reviews.title': 'Trusted by 820+ Happy Travelers',
    'reviews.subtitle': 'Flawless 5.0 Star Rating on Google Maps from travelers touring Denpasar, Sanur & Nusa Penida.',
    'reviews.google_rating': '5.0 Star Rating',
    'reviews.google_verified': 'Google Verified Business',
    'reviews.criteria_motor': 'Pristine Bike Condition',
    'reviews.criteria_service': 'Instant WhatsApp Support',
    'reviews.criteria_ontime': 'On-Time Port Handover',

    // Location
    'location.title': 'HUBUNGI KAMI / CONTACT & LOCATION',
    'location.subtitle': 'Kantor Sanur — Buka Setiap Hari (07.00 – 18.00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Matahari Terbit, Sanur, Denpasar Selatan, Denpasar City, Bali 80223 ( 100 meter dari pintu parkir Pelabuhan Sanur )',
    'location.gmaps_btn': 'Open in Google Maps',
    'location.pay_title': 'Flexible Payment (COD):',
    'location.pay_desc': 'Pay in cash, QRIS, credit/debit card, or bank transfer upon handover.',

    // FAQ
    'faq.title': 'Frequently Asked Questions (FAQ)',
    'faq.subtitle': 'Everything you need to know about renting scooters and storing luggage at Sanur Port.',

    // Footer
    'footer.copyright': '© 2026 ASA Rental Motor Denpasar. All rights reserved. The premier Sanur Port Scooter & Luggage Transit Hub.',
    'footer.tagline': 'Walk 100m from Sanur Port Gate · Ride & Transit Comfortably in Bali!',
  },

  id: {
    'nav.home': 'Beranda',
    'nav.fleet': 'Armada',
    'nav.calc': 'Kalkulator',
    'nav.storage': 'Titip Koper',
    'nav.location': 'Lokasi & Kontak',
    'nav.whatsapp': 'Booking WA',

    'promo.flash_badge': 'FLASH SALE DISKON 10%',
    'promo.banner_title': 'Promo Spesial Pelabuhan Sanur: Diskon 10% Sewa Motor & Titip Koper!',
    'promo.code_badge': 'KODE: ASA10',
    'promo.timer_label': 'Promo Berakhir Dalam:',

    'hero.badge': '100m dari Pintu Parkir Pelabuhan Sanur',
    'hero.google_badge': 'Google 5.0 (820+ Ulasan Puas)',
    'hero.title_p1': 'Mau Menyeberang ke Nusa Penida atau Keliling Denpasar?',
    'hero.title_p2': 'Sewa Motor & Titip Koper di Pelabuhan Sanur!',
    'hero.subtitle': 'ASA Rental Motor Denpasar - Solusi sewa motor prima & penitipan koper aman di Pelabuhan Sanur. Titipkan koper besar sebelum naik fast boat ke Nusa Penida atau langsung gas keliling Sanur, Denpasar, dan Ubud. Gratis antar gate pelabuhan & bensin full.',
    'hero.cta_calc': '⚡ Hitung Harga & Klaim Diskon 10%',
    'hero.cta_wa': '💬 Chat WhatsApp (07.00 - 18.00 WITA)',
    'hero.benefit_delivery': 'Gratis Antar Gate Pelabuhan Sanur',
    'hero.benefit_helmets': '2 Helm Bersih + Jas Hujan',
    'hero.benefit_fuel': 'Bensin Full Tank',
    'hero.benefit_nocc': 'Tanpa Kartu Kredit (COD)',
    'hero.stock_warning': '⚠️ Perhatian: Slot armada & loker koper terbatas untuk jadwal fast boat hari ini!',

    'penida.badge': 'PENTING UNTUK WISATAWAN NUSA PENIDA & LEMBONGAN',
    'penida.title': 'Mau ke Nusa Penida? Titipkan Koper Berat Anda di Pelabuhan Sanur!',
    'penida.desc': 'Membawa koper besar ke Nusa Penida sangat merepotkan saat naik-turun fast boat dan jalanan berbukit. Titipkan koper aman di loker CCTV kami hanya 100m dari pintu pelabuhan, jalan-jalan ke pulau jadi ringan dan bebas repot!',
    'penida.f1': 'Loker Aman Pantauan CCTV 24 Jam',
    'penida.f2': 'Buka Setiap Hari 07.00 - 18.00 WITA',
    'penida.f3': 'Hanya 2 Menit Jalan ke Dermaga Fast Boat',
    'penida.f4': 'Motor Siap Pakai Saat Pulang ke Sanur',

    'proof.live_badge': 'Aktivitas Pelabuhan Sanur Real-Time',
    'proof.booked': 'baru saja pesan',
    'proof.for': 'selama',
    'proof.viewers': 'wisatawan sedang melihat ketersediaan armada di Sanur saat ini',

    'calc.title': 'Kalkulator Sewa Motor & Titip Koper Sanur',
    'calc.subtitle': 'Hitung estimasi biaya transparan. Diskon 10% terpotong otomatis tanpa biaya tersembunyi!',
    'calc.step1': '1. Pilih Model Motor',
    'calc.tab_all': 'Semua Unit',
    'calc.tab_standard': 'Matic Standard (110-125cc)',
    'calc.tab_premium': 'Maxi / Premium (155-160cc)',
    'calc.step2': '2. Pilih Durasi Sewa',
    'calc.type_24h': 'Hitungan Per 24 Jam',
    'calc.type_24h_sub': 'Full 24 Jam / Hari',
    'calc.type_sameday': 'Paket Same Day',
    'calc.type_sameday_sub': 'Maksimal 8 Jam (Lebih Hemat)',
    'calc.days_label': 'Jumlah Hari Sewa:',
    'calc.step3': '3. Waktu Ambil & Kembali',
    'calc.pickup_time': 'Waktu Ambil:',
    'calc.return_time': 'Estimasi Waktu Kembali:',
    'calc.step4': '4. Layanan Tambahan Sanur (Diskon Promo)',
    'calc.summary_title': 'Rincian Tagihan ASA & Promo 10%',
    'calc.unit_label': 'Unit Motor Dipilih:',
    'calc.duration_label': 'Durasi Sewa:',
    'calc.rate_normal': 'Tarif Normal:',
    'calc.subtotal_normal': 'Total Harga Normal:',
    'calc.discount_applied': 'Potongan Diskon Flash Sale (10%):',
    'calc.addons_total': 'Layanan Tambahan Sanur:',
    'calc.final_total': 'TOTAL BAYAR DI TEMPAT (COD):',
    'calc.save_amount': '🎉 Selamat! Anda hemat ',
    'calc.save_sub': 'dengan promo Flash Sale ASA hari ini!',
    'calc.btn_book_wa': 'AMBIL DISKON 10% & PESAN VIA WA',
    'calc.cta_guarantee': '🔒 Garansi Unit Siap Pakai · Respon Cepat 07.00 - 18.00 WITA · Bayar di Tempat',

    'fleet.title': 'Pilihan Armada Motor Terbaru ASA Sanur',
    'fleet.subtitle': 'Semua motor diservis rutin di bengkel resmi, mesin prima, ban tebal & bensin full tank.',
    'fleet.filter_all': 'Semua Unit',
    'fleet.filter_std': 'Matic Standard',
    'fleet.filter_prem': 'Maxi / Premium',
    'fleet.day': '/hari (24 Jam)',
    'fleet.sameday_badge': 'Tersedia Paket 8 Jam',
    'fleet.book_now': 'Pilih Unit Ini',
    'fleet.low_stock': 'Sisa Unit Terbatas',

    'services.title': 'Pusat Transit & Loker Pelabuhan Sanur',
    'services.subtitle': 'Lokasi strategis di Jl. Matahari Terbit, 100m dari pintu parkir Pelabuhan Sanur.',
    'services.luggage_title': 'Penitipan Koper Aman (Hub Nusa Penida)',
    'services.luggage_desc': 'Loker diawasi CCTV 24 jam. Titip koper aman saat menyeberang fast boat ke Nusa Penida/Lembongan.',
    'services.cctv_title': 'Keamanan CCTV 24 Jam & Kunci Loker',
    'services.cctv_desc': 'Loker berpintu khusus dengan pengawasan kamera CCTV menjamin koper Anda aman 100%.',
    'services.proximity_title': '100m dari Pintu Parkir Pelabuhan',
    'services.proximity_desc': 'Cukup jalan 2 menit ke loket tiket fast boat dan dermaga keberangkatan Sanur.',
    'services.delivery_title': 'Gratis Antar Gate Pelabuhan Sanur',
    'services.delivery_desc': 'Staf kami mengantarkan motor langsung di titik penjemputan gate pelabuhan.',

    'reviews.title': 'Dipercaya 820+ Wisatawan di Sanur & Denpasar',
    'reviews.subtitle': 'Rating 5.0 Sempurna di Google Maps dari pelancong domestik & mancanegara.',
    'reviews.google_rating': '5.0 Rating Sempurna',
    'reviews.google_verified': 'Google Verified Business',
    'reviews.criteria_motor': 'Kondisi Motor Prima',
    'reviews.criteria_service': 'Respon WhatsApp Cepat',
    'reviews.criteria_ontime': 'Tepat Waktu di Pelabuhan',

    'location.title': 'HUBUNGI KAMI & LOKASI KANTOR SANUR',
    'location.subtitle': 'Kantor Sanur — Buka Setiap Hari (07.00 – 18.00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Matahari Terbit, Sanur, Denpasar Selatan, Denpasar City, Bali 80223 ( 100 meter dari pintu parkir Pelabuhan Sanur )',
    'location.gmaps_btn': 'Petunjuk via Google Maps',
    'location.pay_title': 'Metode Pembayaran Fleksibel (COD):',
    'location.pay_desc': 'Bayar langsung saat serah terima dan cek fisik motor di tempat.',

    'faq.title': 'Pertanyaan yang Sering Diajukan (FAQ)',
    'faq.subtitle': 'Informasi seputar sewa motor & titip koper di Pelabuhan Sanur.',

    'footer.copyright': '© 2026 ASA Rental Motor Denpasar. All rights reserved. Solusi Sewa Motor & Titip Koper Pelabuhan Sanur.',
    'footer.tagline': 'Jalan 100m dari Pintu Pelabuhan Sanur · Langsung Gas & Titip Koper Nyaman!',
  },

  cn: {
    'nav.home': '首页',
    'nav.fleet': '车队',
    'nav.calc': '计算器',
    'nav.storage': '沙努尔行李寄存',
    'nav.location': '位置与联系',
    'nav.whatsapp': '微信/WA预订',

    'promo.flash_badge': '限时特惠 9折优惠 (10% OFF)',
    'promo.banner_title': '沙努尔码头特惠：今日租车与行李寄存立享 10% 折扣！',
    'promo.code_badge': '优惠码: ASA10',
    'promo.timer_label': '优惠倒计时:',

    'hero.badge': '距离沙努尔码头停车场入口仅100米',
    'hero.google_badge': '谷歌 5.0 星 (820+ 条好评)',
    'hero.title_p1': '前往佩尼达岛或畅游登巴萨？',
    'hero.title_p2': '在沙努尔码头租摩托车与寄存行李！',
    'hero.subtitle': 'ASA Rental Motor Denpasar - 距离沙努尔码头仅100米。搭乘快艇前往佩尼达岛前安全寄存大行李箱，或骑上崭新摩托车游览沙努尔与登巴萨。免费送至码头入口，无需信用卡，支持现场付款。',
    'hero.cta_calc': '⚡ 计算价格并领取 10% 折扣',
    'hero.cta_wa': '💬 WhatsApp 咨询客服 (07:00-18:00)',
    'hero.benefit_delivery': '免费送至沙努尔码头入口',
    'hero.benefit_helmets': '2顶清洁头盔 + 雨衣',
    'hero.benefit_fuel': '满油箱交付',
    'hero.benefit_nocc': '无需信用卡 (到付)',
    'hero.stock_warning': '⚠️ 热度提醒：今日沙努尔快艇余车与储物柜有限，请尽快预订！',

    'penida.badge': '佩尼达岛与蓝梦岛游客必备',
    'penida.title': '去佩尼达岛？把沉重行李安全留在沙努尔码头！',
    'penida.desc': '携带笨重大行李箱上下快艇并在崎岖海岛骑行非常累人。将行李安全存放在距码头仅100米的24小时监控储物柜中，轻装畅游海岛！',
    'penida.f1': '24小时CCTV全天候监控储物柜',
    'penida.f2': '每日营业 07:00 - 18:00 WITA',
    'penida.f3': '步行2分钟直达快艇登船码头',
    'penida.f4': '返回沙努尔时摩托车已准备就绪',

    'proof.live_badge': '沙努尔码头实时动态',
    'proof.booked': '刚刚预订了',
    'proof.for': '租期',
    'proof.viewers': '位旅客正在查看沙努尔可用车辆与储物柜',

    'calc.title': '沙努尔租车与行李寄存计算器',
    'calc.subtitle': '透明化报价，9折优惠自动抵扣，无隐形费用！',
    'calc.step1': '1. 选择摩托车型号',
    'calc.tab_all': '全部车型',
    'calc.tab_standard': '标准踏板车 (110-125cc)',
    'calc.tab_premium': '豪华大踏板 (155-160cc)',
    'calc.step2': '2. 选择租期模式',
    'calc.type_24h': '按 24 小时计费',
    'calc.type_24h_sub': '整整 24 小时/天',
    'calc.type_sameday': '当日还车套餐',
    'calc.type_sameday_sub': '最多8小时 (更划算)',
    'calc.days_label': '租车天数:',
    'calc.step3': '3. 取还车时间',
    'calc.pickup_time': '取车时间:',
    'calc.return_time': '预计还车时间:',
    'calc.step4': '4. 沙努尔增值服务 (特惠)',
    'calc.summary_title': 'ASA 费用明细与 10% 优惠',
    'calc.unit_label': '所选车型:',
    'calc.duration_label': '租期:',
    'calc.rate_normal': '原价租金:',
    'calc.subtotal_normal': '总原价:',
    'calc.discount_applied': '限时特惠折扣 (10%):',
    'calc.addons_total': '增值服务费用:',
    'calc.final_total': '现场到付总额 (COD):',
    'calc.save_amount': '🎉 恭喜！您已立省 ',
    'calc.save_sub': '今日 ASA 限时特惠专属折扣！',
    'calc.btn_book_wa': '领取 9折 优惠并通过 WA 预订',
    'calc.cta_guarantee': '🔒 保证留车 · 营业时间 07:00-18:00 · 验车后再付款',

    'fleet.title': 'ASA 精选高品质车队',
    'fleet.subtitle': '所有车辆定期官方保养，性能卓越，配手机支架与满油箱。',
    'fleet.filter_all': '全部',
    'fleet.filter_std': '标准踏板',
    'fleet.filter_prem': '豪华踏板',
    'fleet.day': '/天 (24小时)',
    'fleet.sameday_badge': '支持8小时短租',
    'fleet.book_now': '预订此车',
    'fleet.low_stock': '库存紧张',

    'services.title': '沙努尔码头中转与行李中心',
    'services.subtitle': '位于 Jl. Matahari Terbit，距离码头仅100米。',
    'services.luggage_title': '安全行李寄存 (佩尼达岛中转)',
    'services.luggage_desc': '24小时监控大容量储物柜，轻松前往佩尼达岛。',
    'services.cctv_title': '24小时CCTV与专属储物柜',
    'services.cctv_desc': '高清水下与室内CCTV监控，专属钥匙，保障行李100%安全。',
    'services.proximity_title': '距码头入口仅100米',
    'services.proximity_desc': '步行2分钟直达快艇售票处与码头。',
    'services.delivery_title': '码头入口免费送车',
    'services.delivery_desc': '工作人员在沙努尔码头停车场准时交付车辆。',

    'reviews.title': '820+ 位游客的真实好评',
    'reviews.subtitle': '谷歌地图 5.0 满分好评，畅游登巴萨与佩尼达岛的首选。',
    'reviews.google_rating': '5.0 满分好评',
    'reviews.google_verified': '谷歌认证商家',
    'reviews.criteria_motor': '车况崭新整洁',
    'reviews.criteria_service': '客服秒级回复',
    'reviews.criteria_ontime': '码头准时交付',

    'location.title': 'HUBUNGI KAMI / 联系与位置',
    'location.subtitle': 'Kantor Sanur — 营业时间：每天 07:00 – 18:00 WITA',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Matahari Terbit, Sanur, Denpasar Selatan, Denpasar City, Bali 80223 ( 100 meter dari pintu parkir Pelabuhan Sanur )',
    'location.gmaps_btn': '打开谷歌地图导航',
    'location.pay_title': '灵活付款 (现场付款):',
    'location.pay_desc': '支持现金、QRIS、刷卡或银行转账。',

    'faq.title': '常见问题解答 (FAQ)',
    'faq.subtitle': '关于沙努尔码头租车与行李寄存的详细说明。',

    'footer.copyright': '© 2026 ASA Rental Motor Denpasar. 版权所有。',
    'footer.tagline': '沙努尔码头步行100米 · 即刻租车与安心寄存行李！',
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.fleet': 'الأسطول',
    'nav.calc': 'الحاسبة',
    'nav.storage': 'حفظ الأمتعة',
    'nav.location': 'الموقع والاتصال',
    'nav.whatsapp': 'واتساب',

    'promo.flash_badge': 'خصم خاص 10%',
    'promo.banner_title': 'عرض ميناء سانور: خصم 10% على تأجير الدراجات وحفظ الأمتعة اليوم!',
    'promo.code_badge': 'الكود: ASA10',
    'promo.timer_label': 'ينتهي العرض خلال:',

    'hero.badge': '100 متر من بوابة مواقف ميناء سانور',
    'hero.google_badge': 'تقييم جوجل 5.0 (أكثر من 820 تقييم)',
    'hero.title_p1': 'مسافر إلى نوسا بينيدا أو دينباسار؟',
    'hero.title_p2': 'استأجر دراجة واحفظ أمتعتك في ميناء سانور!',
    'hero.subtitle': 'ASA Rental Motor Denpasar - الخيار الأفضل لتأجير الدراجات وحفظ الأمتعة بأمان في ميناء سانور. اترك حقائبك قبل ركوب القارب السريع إلى نوسا بينيدا أو انطلق لاستكشاف سانور ودينباسار وأوبود.',
    'hero.cta_calc': '⚡ احسب السعر واحصل على خصم 10%',
    'hero.cta_wa': '💬 تواصل عبر واتساب (07:00-18:00)',
    'hero.benefit_delivery': 'توصيل مجاني لبوابة ميناء سانور',
    'hero.benefit_helmets': 'خوذتان نظيفتان + معطف مطر',
    'hero.benefit_fuel': 'خزان وقود ممتلئ',
    'hero.benefit_nocc': 'بدون بطاقة ائتمان (الدفع عند الاستلام)',
    'hero.stock_warning': '⚠️ تنبيه: عدد الدراجات والخزائن المتبقية محدود لرحلات القوارب اليوم!',

    'penida.badge': 'مهم للمسافرين إلى نوسا بينيدا',
    'penida.title': 'ذاهب إلى نوسا بينيدا؟ اترك أمتعتك الثقيلة في ميناء سانور!',
    'penida.desc': 'حمل الحقائب الكبيرة على القارب السريع والتنقل بها في الجزيرة مرهق للغاية. احفظ حقائبك في خزائننا المراقبة بالكاميرات على بعد 100 متر فقط من بوابة الصعود!',
    'penida.f1': 'خزائن مراقبة بالكاميرات 24 ساعة',
    'penida.f2': 'مفتوح يومياً 07:00 - 18:00 WITA',
    'penida.f3': 'دقيقتان سيراً إلى رصيف القوارب السريعة',
    'penida.f4': 'دراجتك جاهزة فور عودتك إلى سانور',

    'proof.live_badge': 'نشاط ميناء سانور المباشر',
    'proof.booked': 'قام للتو بحجز',
    'proof.for': 'لمدة',
    'proof.viewers': 'مسافر يشاهدون توفر الدراجات في سانور الآن',

    'calc.title': 'حاسبة تأجير الدراجات وحفظ الأمتعة في سانور',
    'calc.subtitle': 'حساب شفاف مع تطبيق خصم 10% تلقائياً وبدون رسوم خفية!',
    'calc.step1': '1. اختر نوع الدراجة',
    'calc.tab_all': 'الكل',
    'calc.tab_standard': 'عادي (110-125 سي سي)',
    'calc.tab_premium': 'بريميوم (155-160 سي سي)',
    'calc.step2': '2. اختر مدة الإيجار',
    'calc.type_24h': 'سعر لكل 24 ساعة',
    'calc.type_24h_sub': '24 ساعة كاملة / يوم',
    'calc.type_sameday': 'باقة نفس اليوم',
    'calc.type_sameday_sub': 'بحد أقصى 8 ساعات (توفير أكبر)',
    'calc.days_label': 'عدد أيام الإيجار:',
    'calc.step3': '3. وقت الاستلام والإرجاع',
    'calc.pickup_time': 'وقت الاستلام:',
    'calc.return_time': 'وقت الإرجاع المتوقع:',
    'calc.step4': '4. خدمات سانور الإضافية',
    'calc.summary_title': 'تفاصيل السعر وخصم 10%',
    'calc.unit_label': 'الدراجة المختارة:',
    'calc.duration_label': 'مدة الإيجار:',
    'calc.rate_normal': 'السعر الأصلي:',
    'calc.subtotal_normal': 'الإجمالي الأصلي:',
    'calc.discount_applied': 'خصم العرض السريع (10%):',
    'calc.addons_total': 'الخدمات الإضافية:',
    'calc.final_total': 'الإجمالي للدفع عند الاستلام:',
    'calc.save_amount': '🎉 وفرت ',
    'calc.save_sub': 'مع عرض ASA اليوم!',
    'calc.btn_book_wa': 'احصل على الخصم واحجز عبر واتساب',
    'calc.cta_guarantee': '🔒 حجز مضمون · دعم 07:00-18:00 · الدفع بعد الفحص',

    'fleet.title': 'أسطول دراجات ASA في سانور',
    'fleet.subtitle': 'صيانة دورية معتمدة، محركات بحالة ممتازة وخزان ممتلئ.',
    'fleet.filter_all': 'جميع الموديلات',
    'fleet.filter_std': 'عادي',
    'fleet.filter_prem': 'بريميوم',
    'fleet.day': '/يوم (24 ساعة)',
    'fleet.sameday_badge': 'باقة 8 ساعات متاحة',
    'fleet.book_now': 'اختر هذه الدراجة',
    'fleet.low_stock': 'الكمية محدودة',

    'services.title': 'مركز ترانزيت وحفظ الأمتعة بميناء سانور',
    'services.subtitle': 'موقع مميز على بعد 100 متر من بوابة ميناء سانور.',
    'services.luggage_title': 'حفظ الأمتعة بأمان (مركز نوسا بينيدا)',
    'services.luggage_desc': 'خزائن مراقبة بالكاميرات على مدار 24 ساعة.',
    'services.cctv_title': 'حراسة وكاميرات مراقبة 24/7',
    'services.cctv_desc': 'خزائن مؤمنة ومراقبة مستمرة بالكاميرات لضمان سلامة أمتعتك بنسبة 100%.',
    'services.proximity_title': '100 متر من بوابة الميناء',
    'services.proximity_desc': 'دقيقتان سيراً إلى شباك التذاكر ورصيف القوارب.',
    'services.delivery_title': 'توصيل مجاني لبوابة الميناء',
    'services.delivery_desc': 'فريقنا بانتظارك عند بوابة مواقف الميناء.',

    'reviews.title': 'موثوق به من أكثر من 820 مسافر',
    'reviews.subtitle': 'تقييم 5.0 نجوم على خرائط جوجل من زوار سانور ودينباسار ونوسا بينيدا.',
    'reviews.google_rating': 'تقييم 5.0 ممتاز',
    'reviews.google_verified': 'نشاط تجاري موثق في جوجل',
    'reviews.criteria_motor': 'دراجات بحالة ممتازة',
    'reviews.criteria_service': 'رد سريع على واتساب',
    'reviews.criteria_ontime': 'التزام دقيق بالمواعيد في الميناء',

    'location.title': 'HUBUNGI KAMI / الموقع وطرق الدفع',
    'location.subtitle': 'Kantor Sanur — مفتوح يومياً (07:00 – 18:00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Matahari Terbit, Sanur, Denpasar Selatan, Denpasar City, Bali 80223 ( 100 meter dari pintu parkir Pelabuhan Sanur )',
    'location.gmaps_btn': 'فتح في خرائط جوجل',
    'location.pay_title': 'طرق دفع مرنة (عند الاستلام):',
    'location.pay_desc': 'نقداً، QRIS، بطاقات ائتمان أو تحويل بنكي.',

    'faq.title': 'الأسئلة الشائعة (FAQ)',
    'faq.subtitle': 'كل ما تحتاج لمعرفته حول خدمات تأجير الدراجات وحفظ الأمتعة في ميناء سانور.',

    'footer.copyright': '© 2026 ASA Rental Motor Denpasar. جميع الحقوق محفوظة.',
    'footer.tagline': '100 متر من ميناء سانور · انطلق بدراجتك واحفظ أمتعتك بأمان!',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('asa_lang') as Language;
    if (saved && ['id', 'en', 'cn', 'ar'].includes(saved)) {
      setLanguage(saved);
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
    } else {
      setLanguage('en');
      document.documentElement.dir = 'ltr';
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('asa_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const t = (key: string): string => {
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
