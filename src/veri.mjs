// Sitedeki bütün içerik burada. Değiştirdikten sonra: node src/build.mjs
// Sayılar 22 Aralık 2026'da Google Play, Apify, Gumroad ve Roblox, 24 Aralık 2026'da YouTube sayfalarından alındı.
// İngilizcesi veri-en.mjs'te.

const play = id => `https://play.google.com/store/apps/details?id=${id}`;

export const web = [
  { id: 'recoproof', ad: 'RecoProof', url: 'https://recoproof.com', adres: 'recoproof.com', tur: 'Yapay zekâ görünürlüğü', metin: 'B2B yazılım markalarının yapay zekâ yanıtlarında nasıl anıldığını, kimlerin önerildiğini ve hangi kaynakların gösterildiğini ölçüyor.' },
  { id: 'qualiroster', ad: 'QualiRoster', url: 'https://qualiroster.com', adres: 'qualiroster.com', tur: 'Belge takibi', metin: 'ABD’deki tesisat, elektrik ve iklimlendirme ekiplerinin lisans ve sertifikalarını izliyor, süresi dolmadan hatırlatıyor.' },
  { id: 'herazur-price', ad: 'Herazur Price Intelligence', url: 'https://app.herazur.us', adres: 'app.herazur.us', tur: 'E-ticaret', metin: 'Shopify, WooCommerce, BigCommerce ve PrestaShop mağazaları için rakip fiyatlarını ve stokları her gün kontrol ediyor.' },
  { id: 'vertales', ad: 'Vertales', url: 'https://vertales.com', adres: 'vertales.com', tur: 'Webtoon', metin: 'Türkçe webtoon sitesi. Okuyucunun sunucu ve mobil kodu GitHub’da açık.', ek: { ad: 'Kaynak kodu', url: 'https://github.com/Herazur/vertales' } },
  { id: 'actra', ad: 'Actra', url: 'https://joinactra.com', adres: 'joinactra.com', tur: 'Sosyal', metin: 'Arkadaşlarla spor, farkındalık ve yaratıcılık üzerine günlük meydan okumalar.' }
];

export const uygulamalar = [
  { id: 'portionly', ad: 'Portionly', url: play('com.platelens.app'), indirme: '500+', metin: 'Tabağının fotoğrafını çek, kalorisini ve makrolarını gör.' },
  { id: 'hafiz-hoca', ad: 'Hafız Hoca', url: play('com.hafiz.hafiz_hoca'), indirme: '500+', metin: 'Sure ezberletiyor. Okuyuşunu dinleyip hatanı kelime kelime gösteriyor.' },
  { id: 'prompt-library', ad: 'Prompt Library', url: play('com.herazur.promptacademy'), indirme: '500+', metin: 'Mesleğe göre hazır yapay zekâ şablonları. Doldur, uygulamanın içinde çalıştır.' },
  { id: 'calm-planner', ad: 'Calm Planner', url: play('com.calmplanner.calm_planner'), indirme: '500+', metin: 'DEHB’li kullanıcılar için sakin bir günlük planlayıcı ve odak zamanlayıcısı.' },
  { id: 'aira', ad: 'Aira', url: play('com.herazur.landscapedesign_ai'), indirme: '100+', metin: 'Bahçenin fotoğrafından yeni bir peyzaj tasarlıyor; yalnızca seçtiğin yeri değiştiriyor.' },
  { id: 'recallo', ad: 'Recallo', url: play('com.recallo.flashcards'), indirme: '100+', metin: 'Ders notunun fotoğrafını kartlara çeviriyor, aralıklı tekrarla çalıştırıyor.' },
  { id: 'brushloop', ad: 'Brushloop', url: play('com.brushloop.app'), indirme: '100+', metin: 'Dört bölgeli, iki dakikalık diş fırçalama zamanlayıcısı.' },
  { id: 'ogg', ad: 'Geçtim ÖGG', url: play('com.gectim.ogg'), indirme: '100+', metin: 'Özel güvenlik sınavına açıklamalı sorular ve denemelerle hazırlık.' },
  { id: 'gectim', ad: 'Geçtim', url: play('com.gectim.ehliyet'), metin: 'Ehliyet sınavına gerçek düzeninde hazırlık: 50 soru, 45 dakika.' },
  { id: 'storybee', ad: 'StoryBee', url: play('com.storybuddy.ai.storybuddy_ai'), metin: 'Çocuğun adına, yaşına ve sevdiği konulara göre uyku masalı.' },
  { id: 'homerecall', ad: 'HomeRecall', url: play('com.homerecall.app'), metin: 'Eşyayı nereye koyduğunu söyle, bulamayınca uygulamaya sor.' },
  { id: 'stitch-atelier', ad: 'Stitch Atelier', url: play('com.hera.games.stitchatelierpuzzle'), metin: 'Eş düğmeleri birleştirip desen diktiğin sakin bir bulmaca.' },
  { id: 'matris', ad: 'Matris', url: play('com.azura.matris'), metin: 'Doğum tarihinden kısa numeroloji yorumları.' },
  { id: 'ikimiz', ad: 'İkimiz', url: play('com.herazur.ikimiz'), metin: 'Sevgiline fotoğraf, çizim ve not gönder; ana ekranındaki widget’a düşsün.' },
  { id: 'liferung', ad: 'Liferung', url: play('com.herazur.liferung'), metin: 'Alışkanlıkları göreve çeviren, seviye atlatan takip uygulaması.' },
  { id: 'slowroll', ad: 'Slowroll', url: play('com.slowroll.app'), metin: 'Dikkatini dağıtan uygulamayı açmadan önce seni bir an durduruyor.' },
  { id: 'gigguard', ad: 'GigGuard', url: play('com.gigguard.gig_guard'), metin: 'Serbest çalışma sözleşmesini tarayıp sorman gereken maddeleri işaretliyor.' },
  { id: 'subguard', ad: 'SubGuard', url: play('com.hera.subguard.subguard'), metin: 'Abonelikleri ve deneme sürelerini internetsiz takip ediyor.' },
  { id: 'pcos-lab', ad: 'PCOS Lab', url: play('com.pcoslab.app'), metin: 'PCOS için tahmin yürütmeyen döngü ve belirti günlüğü.' },
  { id: 'vertales-app', simge: 'vertales', ad: 'Vertales', url: play('com.vertales.app'), metin: 'Webtoonları indirip kaldığın yerden okumak için mobil okuyucu.' }
];

export const videolar = [
  { id: 'S_wYnKzc2Jk', izlenme: '127 bin', ad: '“Türkleri Atlayın” Emri Gerçek mi? Kunuri’de Türk Tugayı' },
  { id: 'RHTLFqa3sis', izlenme: '94 bin', ad: 'Fransız Ordusu Toroslar’da Nasıl Tuzağa Düştü?' },
  { id: 'ZoIh3D4Kck0', izlenme: '65 bin', ad: 'Dünyanın En Güçlü Devletlerinden Biri Nasıl Çöktü? SSCB' },
  { id: 'mqYKhG8FqrU', izlenme: '48 bin', ad: 'Çepniler Karadeniz’i Nasıl Türk Yurdu Yaptı?' },
  { id: 'FMegqZIATOc', izlenme: '45 bin', ad: 'Mustafa Kemal’in Muhafızı Neden Öldürüldü? Topal Osman' },
  { id: 'bPYwEMY3U9M', izlenme: '26 bin', ad: 'Hitler’in 300 Bin Askeri Nasıl Kuşatıldı? Stalingrad 1942' }
];

export const kanallar = [
  { ad: 'The Long Story', url: 'https://www.youtube.com/@TheLongStoryHistory', gorsel: 'c-longstory', sayi: '10 video, 33 Shorts', metin: 'Tarih belgesellerinin İngilizce kanalı.' },
  { ad: 'The Build Ledger', url: 'https://www.youtube.com/@TheBuildLedgerTV', gorsel: 'c-build', sayi: '5 video, 20 Shorts', metin: 'Sanayi ve mühendislik hikâyeleri, arşiv görüntüleriyle.' },
  { ad: 'Disaster Odds', url: 'https://www.youtube.com/@DisasterOdds', gorsel: 'c-odds', sayi: '10 video, 16 Shorts', metin: 'FEMA ve NOAA verisiyle afet nereyi, ne sıklıkta vuruyor.' },
  { ad: 'Yapay Ajanda', url: 'https://www.youtube.com/@YapayAjanda', gorsel: 'c-ajanda', sayi: '6 video, 19 Shorts', metin: 'Yapay zekâ gündemi, Türkçe.' },
  { ad: 'Motor Röntgen', url: 'https://www.youtube.com/@motorrontgen', gorsel: 'c-rontgen', sayi: 'Yeni kanal', metin: 'Arabanın içinde olup bitenler, 3B anlatımla.' },
  { ad: 'Motor Vision', url: 'https://www.youtube.com/@motorvision_3d', gorsel: 'c-vision', sayi: 'Yeni kanal', metin: 'Aynı serinin İngilizcesi.' },
  { ad: 'Eksik Parça', url: 'https://www.youtube.com/@eksikparca3d', gorsel: 'c-eksik', sayi: 'Yeni kanal', metin: 'Küçük dertlere 3B baskı fikirleri.' },
  { ad: 'Missing Part', url: 'https://www.youtube.com/@missingpart3d', gorsel: 'c-missing', sayi: 'Yeni kanal', metin: 'Aynı serinin İngilizcesi.' }
];

const seri = s => `https://vertales.com/seri/${s}`;
export const webtoonlar = [
  { s: 'son-boss-emekli-olmak-istiyor', ad: 'Son Boss Emekli Olmak İstiyor', tur: 'Zindan komedisi', metin: '612 yıldır kimse onu yenemedi. Görevden ayrılmasının tek yolu ise yenilmek.' },
  { s: 'kahraman-her-oldugunde', ad: 'Kahraman Her Öldüğünde', tur: 'Zaman döngüsü', metin: 'Kahraman öldükçe zaman geri sarılıyor. Bedelini başkasının ömrü ödüyor.' },
  { s: 'cehennemin-insan-kaynaklari-muduru', ad: 'Cehennemin İnsan Kaynakları Müdürü', tur: 'Fantastik ofis komedisi', metin: '3.417 kişiye “Sizi arayacağız” deyip aramayan birine cehennemden iş teklifi geliyor.' },
  { s: 'olum-bana-asik-oldu', ad: 'Ölüm Bana Âşık Oldu', tur: 'Doğaüstü romantik komedi', metin: 'Doksan dokuz kez ölmesi gereken bir aktüer, onu kimin kurtardığını görüyor.' },
  { s: 'herkesin-gelecegini-gorebiliyorum-kendiminki-haric', ad: 'Herkesin Geleceğini Görebiliyorum, Kendiminki Hariç', tur: 'Romantik gizem', metin: 'Bir itfaiyecinin gözüne bakıyor ve yalnızca kar görüyor.' },
  { s: 'kotu-adamin-kehaneti', ad: 'Kötü Adamın Kehaneti', tur: 'Fantastik dram', metin: 'Uydurduğu kehanet bir çocuğu kötü adam yaptı. Şimdi o adam yeni bir kehanet istiyor.' },
  { s: 'tanrilar-beni-npc-saniyor', ad: 'Tanrılar Beni NPC Sanıyor', tur: 'Oyun dünyası', metin: 'Rolünden çıkanın silindiği bir dünyada kendi görevini yazıyor.' },
  { s: 'kizimiz-82-yasinda', ad: 'Kızımız 82 Yaşında', tur: 'Doğaüstü aile gizemi', metin: 'On bir günlük evlilerin kapısını yaşlı bir kadın çalıyor: “Anne, baba…”' },
  { s: 'senin-cenazenden-geldim', ad: 'Senin Cenazenden Geldim', tur: 'İkinci şans', metin: 'İkisi de aynı evliliği hatırlıyor, ama aynı sonla değil.' },
  { s: 'son-yemegini-ben-pisirdim', ad: 'Son Yemeğini Ben Pişirdim', tur: 'Fantastik savaş dramı', metin: 'On iki tabureli lokantaya iki yüz kırk asker geliyor.' }
].map(w => ({ ...w, url: seri(w.s) }));

const gum = s => `https://azura41.gumroad.com/l/${s}`;
export const baskilar = [
  { g: 'b-11', ad: 'Mekanik sayaç', url: gum('manual-counter-00-99') },
  { g: 'b-21', ad: 'Dört gözlü döner küp', url: gum('four-swivel-trays') },
  { g: 'b-13', ad: 'SD kart kutusu', url: gum('six-slot-sd-case') },
  { g: 'b-04', ad: 'Çekmece düzenleyici', url: gum('narrow-drawer-trays') },
  { g: 'b-27', ad: 'Ayraç ve defter standı', url: gum('a6-bookmark-stand') },
  { g: 'b-14', ad: 'Dalga mekanizması' },
  { g: 'b-29', ad: 'Cenevre çarkı' },
  { g: 'b-20', ad: 'Dişli sırrı' },
  { g: 'b-24', ad: 'Çiçek kartlık' },
  { g: 'b-16', ad: 'Anahtar askısı' }
];

export const anlatimlar = [
  { id: 'turbo', seri: 'Otomotiv', ad: 'Turbo nasıl çalışıyor?', metin: 'Motor Röntgen serisinden. Arabanın içindeki mekanizmaları 30 kısa videoda açıyorum.' },
  { id: 'cenevre', seri: '3B baskı', ad: 'Bu çark neden duruyor?', metin: 'Cenevre çarkı: sürekli dönen bir kolu adım adım harekete çeviriyor. 30 parçalık serinin 29’uncusu.' },
  { id: 'sifon', seri: 'Evin görünmeyen içi', ad: 'Banyo neden lağım gibi kokar?', metin: 'Duvarın ve zeminin içini kesip tesisatı gösteren yeni serinin ilk videosu.' }
];

export const apify = [
  ['Reklam ve rakip', [['Facebook reklam takibi', 'facebook-ads-library-competitor-tracker'], ['Facebook reklam görselleri', 'facebook-ads-library-scraper-creatives'], ['Google marka reklamları', 'google-ads-brand-bidding-monitor'], ['TikTok rakip takibi', 'tiktok-competitor-viral-video-tracker'], ['YouTube yorum analizi', 'youtube-comments-analyzer']]],
  ['Fiyat ve e-ticaret', [['Google Shopping fiyatları', 'google-shopping-price-seller-monitor'], ['SKU fiyat ve stok', 'sku-price-stock-watch'], ['Rakip fiyat raporu', 'competitor-price-intelligence-service'], ['Amazon ürün araştırması', 'amazon-product-research-opportunity-finder'], ['Etsy niş bulucu', 'etsy-product-research-niche-finder'], ['Turo fiyatları', 'turo-price-availability-monitor']]],
  ['Yorum ve mağaza', [['G2 yorumları', 'g2-reviews-scraper-monitor'], ['Yelp şikâyetleri', 'yelp-reviews-scraper-monitor'], ['Google Play yorumları', 'google-play-reviews-regression-monitor'], ['ASO sıralaması', 'aso-keyword-rank-tracker']]],
  ['Müşteri ve ilan', [['Google Maps işletmeleri', 'google-maps-lead-finder-scorer'], ['İşe alım sinyalleri', 'hiring-signal-lead-finder'], ['Reddit alıcı niyeti', 'reddit-leads-buyer-intent-finder'], ['ATS iş ilanları', 'ats-jobs-scraper'], ['Kariyer sayfası değişiklikleri', 'career-board-change-feed'], ['Fuar katılımcıları', 'exhibitor-directory-export'], ['Fransa ve Norveç şirketleri', 'b2b-data-subscription-service']]],
  ['Kamu ve emlak', [['AB ihaleleri', 'eu-tenders-ted-scraper-monitor'], ['İngiltere sözleşmeleri', 'uk-contract-change-audit'], ['Londra imar onayları', 'uk-approved-developments-mep-leads'], ['SEC bildirimleri', 'sec-edgar-insider-trading-monitor'], ['New York emlak satışları', 'real-estate-data-subscription'], ['Alabama vergi borçları', 'alabama-tax-parcel-change-feed'], ['New York ve Cook tapu kayıtları', 'county-property-records-change-feed']]],
  ['Muhasebe ve temizlik', [['Fatura eşleştirme', 'invoice-three-way-match'], ['UPS ve FedEx faturaları', 'ups-fedex-parcel-invoice-reconciliation'], ['Airbnb ve Vrbo ödemeleri', 'airbnb-vrbo-payout-reconciliation'], ['HubSpot temizliği', 'hubspot-company-cleanup']]]
];

export const gumroad = [
  ['Müzik', 'Ableton için Max for Live araçları, çevrimdışı synth ve davul makinesi.', [['Chord Harbor', 'rorelo'], ['Fillshift', 'eoxeqy'], ['Counterlane', 'bqeta'], ['Tine Atlas', 'tine-atlas'], ['Sixlane Beat Lab', 'sixlane-beat-lab']]],
  ['Görüntü ve 3B', 'Blender eklentileri, renk profilleri ve desen üreticileri.', [['Orbit Bench', 'orbit-bench'], ['Baffle Works', 'baffle-works'], ['Chroma Kiln', 'chroma-kiln'], ['Ink Repeat Studio', 'ink-repeat-studio'], ['Tilt Rail', 'tilt-rail']]],
  ['Yazılımcılara', 'Yayın öncesi kontrol, hata ayıklama ve mülakat setleri.', [['Preflight Kit', 'preflight-kit'], ['Migration Seatbelt', 'migration-seatbelt'], ['Fault Trail', 'fault-trail'], ['Pitwall', 'pitwall'], ['Whiteboard Gym', 'design-gym']]],
  ['Ev ve gündelik hayat', 'Planlayıcılar, DEHB dostu kartlar ve çocuk etkinlikleri.', [['Clear Year 2027', 'clear-year-2027'], ['One Room Reset', 'one-room-reset'], ['What Can I Eat?', 'what-can-i-eat'], ['Calm Family', 'oiaypv'], ['Okula Hazırlık', 'okula_hazirlik_1_sinif']]]
].map(([a, m, l]) => [a, m, l.map(([x, s]) => [x, gum(s)])]);

export const yol = [
  ['2021', 'İlk kodlar', 'Python’la bir kaplumbağa yarışı, C#’la film çekilişi.'],
  ['2022', 'Sunucu ve bulut', 'Linux, Docker, Ansible, AWS ve Go çalıştım; notlarımı GitHub’a koydum.'],
  ['2024', 'Herazur LLC', 'Kendi ürünlerimi çıkarmak için şirketimi kurdum.'],
  ['2025', 'Google Play', 'Yapay zekâlı ilk uygulamaları yayımladım. Araya annem için bir dua koçu sıkıştırdım.'],
  ['2026', 'Apartman doldu', 'RecoProof, Roblox oyunu, YouTube kanalları ve Vertales aynı yıl yayına girdi.']
];

export const eskiler = [
  ['Dua Koçu', 'Annem için yaptığım dua koçu.', 'https://duakocu.vercel.app'],
  ['Kuran-ı Kerim Rehberi', 'Hafız Hoca’nın web’deki eşi.', 'https://hafizhoca-website.vercel.app'],
  ['Epic Life Forge', 'Hedefleri oyuna çeviren üretkenlik panosu.', 'https://epic-life-forge.vercel.app'],
  ['Uzun Yaşam Rehberi', 'Uyku, beslenme ve sağlıklı yaşlanma yazıları.', 'https://uzunyasamrehberi-com.vercel.app'],
  ['Kader Comics', 'Ekip projesi. Uygulamanın sohbet ve takip özelliklerinde çalıştım.', play('com.kadercomics.app')],
  ['Turtle Racing', '2021’den kalan kaplumbağa yarışı.', 'https://github.com/Herazur/Turtle-Racing']
];

export const baglantilar = [
  ['LinkedIn', 'https://www.linkedin.com/in/furkan-gokay'],
  ['GitHub', 'https://github.com/Herazur'],
  ['Google Play', 'https://play.google.com/store/apps/developer?id=herazur'],
  ['YouTube', 'https://www.youtube.com/@TheLongStoryTR'],
  ['Apify', 'https://apify.com/herazur'],
  ['Gumroad', 'https://azura41.gumroad.com'],
  ['Herazur LLC', 'https://herazur.us']
];

// Vakaların kaynakları: recoproof docs/adaptive-repetition.md, qualiroster docs/workers-paid-verification-2026-09-09.md
// ve docs/frontend-performance-2026-09-09.md, gectim docs/ASAMALAR.md ve docs/APP_STORE_GONDERIM.md
export const vakalar = [
  { id: 'vaka-recoproof', urun: 'RecoProof', url: 'https://recoproof.com', adres: 'recoproof.com',
    baslik: 'Yapay zekâ maliyetini faturayı görünce değil, tasarımda düşürdüm',
    sorun: 'Bir markanın yapay zekâ yanıtlarındaki yerini ölçmek için 30 soruyu üç modele üçer kez sormak gerekiyordu. Bu, denetim başına 270 çağrı demekti.',
    yaptim: 'Her soruyu önce bir kez soran bir tur kurdum. İkinci tur yalnızca modellerin çeliştiği, güvenin düşük kaldığı ve satın alma kararını etkileyen soruları tekrarlıyor. İşler küçük parçalarla ilerliyor, yarıda kalan denetim kaldığı yerden sürüyor.',
    sonuc: 'Denetim başına 105-120 çağrı ve 5 dolarlık maliyet hedefi. Sekiz haftada 202 commit, 127 test dosyası.',
    araclar: 'Next.js, TypeScript, Cloudflare Workers, D1, Drizzle, Stripe, Vercel AI Gateway' },
  { id: 'vaka-qualiroster', urun: 'QualiRoster', url: 'https://qualiroster.com', adres: 'qualiroster.com',
    baslik: '503 hatasının nedenini tahmin etmedim, kanıtladım',
    sorun: 'Site ara sıra açılmıyordu. Art arda gönderdiğim 96 isteğin 30’u 503 döndü, sonra hata kendiliğinden kayboldu.',
    yaptim: 'Hatayı yeniden üreten bir test yazdım ve sunucu kayıtlarını inceledim. Neden, ücretsiz planın 10 milisaniyelik işlemci sınırıydı. Çalışan kodu baştan yazmak yerine ayda 5 dolarlık plana geçtim ve aynı testi tekrarladım. Ardından açılış dosyalarını küçülttüm.',
    sonuc: '96 istekte sıfır hata. Açılıştaki CSS yüzde 51, JavaScript yüzde 22 daha küçük. 17 sayfanın otomatik WCAG 2.1 AA taramasında sıfır ihlal.',
    araclar: 'React 19, TypeScript, Cloudflare Workers, D1, R2, Stripe, OpenAI, beş dil' },
  { id: 'vaka-gectim', urun: 'Geçtim', url: play('com.gectim.ehliyet'), adres: 'Google Play’de Geçtim',
    baslik: 'Yanlış soruyu öğrenciden önce yakalayan bir hat kurdum',
    sorun: 'Ehliyet sınavına hazırlayan bir uygulamada tek yanlış cevap güveni bitirir. Telifsiz, özgün ve doğru yüzlerce soru gerekiyordu.',
    yaptim: 'Soruları yapay zekâ ajanlarıyla üretip cevabı bilmeyen ajanlara çözdürdüm. Çözüm tutmazsa soru geçmiyor. Sınav kurallarını koddan ayırdım; yeni bir sınav, yeni bir içerik paketi demek.',
    sonuc: '1.209 soru ve 1.313 otomatik test. Aynı altyapıdan ikinci bir ürün çıktı: 762 sorulu özel güvenlik sınavı uygulaması Geçtim ÖGG.',
    araclar: 'Flutter, Riverpod, SQLite, Firebase, RevenueCat, GitHub Actions' }
];

export const katki = [
  ['Baştan sona ürün çıkarırım', 'Tasarım, kod, ödeme, mağaza onayı ve bakım. 20 Android uygulamam ve 5 web ürünüm bugün canlıda.', '#uygulamalar', 'Uygulamalara bak'],
  ['Yapay zekâyı işe bağlarım', 'Model seçimi, maliyet sınırı, yapılandırılmış çıktı ve insan onayı. Belge okuyan, ses dinleyen ve görsel üreten ürünler yaptım.', '#web', 'Ürünlere bak'],
  ['Çalıştığını testle gösteririm', 'Roblox oyunumda 740, Geçtim’de 1.313 otomatik test var. Bir hatayı düzeltmeden önce yeniden üretirim.', '#vaka-qualiroster', 'Örneği oku'],
  ['Kullanıcıyı da düşünürüm', 'Portionly’yi 2.745 yorumu inceleyip baştan konumlandırdım. Türkçe tarih kanalımın uzun videoları 474 bin kez izlendi.', '#sinema', 'Kanala bak']
];
