// node src/build.mjs  →  docs/index.html (GitHub Pages docs klasörünü yayımlar)
import { readFileSync, writeFileSync } from 'node:fs';
import * as v from './veri.mjs';

const ADRES = 'https://herazur.github.io/';
const CV = 'Furkan-Gokay-Toluc-CV.pdf';
const POSTA = 'mailto:furkan@herazur.us?subject=' + encodeURIComponent('İş görüşmesi');
const oku = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const k = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const d = 'target="_blank" rel="noopener"';
const img = (ad, alt, w, h, ek = 'loading="lazy"') => `<img src="img/${ad}.webp" alt="${k(alt)}" width="${w}" height="${h}" ${ek} decoding="async">`;
const videoGorseli = id => 'v-' + id.toLowerCase().replaceAll('_', '').replace(/^-+|-+$/g, '');

// Apartman: en üstte web ürünleri, altında 20 uygulama.
const daireler = [...v.web, ...v.uygulamalar];
const pencere = (u, i) => {
  const kat = Math.floor(i / 5), sutun = i % 5;
  const balkon = (sutun === 1 || sutun === 3) && kat > 0 ? ' balkon' : '';
  const susler = ['', '<i class="saksi"></i>', '', '<i class="camasir"></i>', '<i class="tente"></i>'];
  const sus = susler[(i * 7 + kat) % 5];
  return `<a class="pencere${balkon}" href="#${u.id}" data-ad="${k(u.ad)}" aria-label="${k(u.ad)}"><span class="cam">${img('i-' + (u.simge ?? u.id), '', 96, 96, '')}</span>${sus}</a>`;
};
const dukkan = (h, ad, g, c) => `<a class="dukkan ${c}" href="#${h}"><b>${ad}</b><i class="golgelik"></i><span class="vitrin">${img(g, '', 200, 112, '')}</span></a>`;

const cubuk = (ad, deger, yuzde, c = '') => `<div class="cubuk ${c}"><span>${ad}</span><i><b style="width:${yuzde}%"></b></i><strong>${deger}</strong></div>`;
const gorseller = {
  'vaka-recoproof': `${img('p-recoproof', 'RecoProof ana sayfası', 1280, 790)}<div class="olcum"><h4>Denetim başına model çağrısı</h4>${cubuk('Önce', '270', 100, 'eski')}${cubuk('Şimdi', 'en çok 120', 44)}</div>`,
  'vaka-qualiroster': `${img('p-qualiroster', 'QualiRoster ana sayfası ve belge takip ekranı', 1280, 790)}<div class="olcum"><h4>96 istekte 503 hatası</h4>${cubuk('Önce', '30', 31, 'eski')}${cubuk('Sonra', '0', 0)}</div>`,
  'vaka-gectim': `<div class="telefonlar">${img('p-gectim-1', 'Geçtim’de gerçek düzende deneme sınavı', 540, 960)}${img('p-gectim-2', 'Geçtim’de cevabın nedenini anlatan açıklama', 540, 960)}</div><ol class="hat"><li>Yazım</li><li>Kör çözüm ve doğruluk</li><li>Dil kontrolü</li><li>İkinci kör çözüm</li><li>Yayın</li></ol>`
};

const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Furkan Gökay Toluç, yazılım geliştirici</title>
<meta name="description" content="Web, mobil ve yapay zekâ ürünleri geliştiren Furkan Gökay Toluç: canlıda 5 web ürünü ve 20 Android uygulaması, ölçülmüş üç vaka ve CV.">
<link rel="canonical" href="${ADRES}">
<meta property="og:type" content="profile">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${ADRES}">
<meta property="og:title" content="Furkan Gökay Toluç, yazılım geliştirici">
<meta property="og:description" content="Web, mobil ve yapay zekâ ürünlerini fikirden yayına taşıyorum. Vakalar, canlı ürünler ve CV.">
<meta property="og:image" content="${ADRES}paylasim.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#9bd8ea">
<link rel="icon" href="simge.svg" type="image/svg+xml">
<link rel="preload" href="fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>{let t;try{t=localStorage.getItem('tema')}catch{}document.documentElement.dataset.tema=t||(matchMedia('(prefers-color-scheme:dark)').matches?'gece':'gunduz')}</script>
<link rel="stylesheet" href="stil.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Furkan Gökay Toluç', url: ADRES, image: ADRES + 'img/furkan.webp', jobTitle: 'Yazılım Geliştirici', worksFor: { '@type': 'Organization', name: 'Herazur LLC', url: 'https://herazur.us' }, sameAs: v.baglantilar.map(b => b[1]) })}</script>
</head>
<body>
<a class="atla" href="#ben">İçeriğe geç</a>
<header class="ust"><a class="marka" href="#giris">Furkan Gökay Toluç</a>
<nav aria-label="Bölümler"><a href="#vakalar">Vakalar</a><a href="#katki">Ne katarım</a><a href="#ben">Ben</a><a href="#web">Ürünler</a><a href="#uygulamalar">Uygulamalar</a><a href="#oyunlar">Oyunlar</a><a href="#sinema">YouTube</a><a href="#iletisim">İletişim</a></nav><a class="cv" href="${CV}" ${d}>CV</a></header>

<main>
<section class="giris" id="giris">
  <button class="gok" id="tema" type="button" aria-label="Gece ve gündüz arasında geçiş yap"><i></i></button>
  <i class="bulut b1"></i><i class="bulut b2"></i>
  <svg class="ufuk" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path class="tepe" d="M0 150C180 60 330 70 520 130S860 40 1080 90s360 10 520 60v110H0z"/>
    <g class="uzak"><path d="M40 260v-96h70v96zM126 260V120h54v140zM196 260v-76h84v76zM318 260V136h60v124zM396 260v-64h92v64zM520 260V150h66v110zM610 260v-84h50v84zM690 260V128h72v132zM780 260v-70h96v70zM900 260V142h58v118zM976 260v-88h80v88zM1080 260V118h62v142zM1160 260v-72h90v72zM1272 260V146h64v114zM1356 260v-92h54v92zM1430 260V130h70v130zM1516 260v-68h84v68z"/><path d="M1204 188a26 26 0 0 1 52 0zM1262 188v-78l4-16 4 16v78z"/></g>
  </svg>
  <div class="giris-ic">
    <div class="soz">
      <h1>Furkan Gökay Toluç</h1>
      <p>Yazılım geliştiriciyim. Web, mobil ve yapay zekâ ürünlerini fikirden ödeme almaya kadar tek başıma çıkarıyorum. Bu apartmandaki her pencere, bugün kullanabileceğin bir ürün.</p>
      <p class="dugmeler"><a class="dugme" href="#vakalar">Neyi nasıl çözdüm?</a><a class="dugme ikinci" href="${CV}" ${d}>CV’yi aç (PDF)</a></p>
      <p class="uygun">Uzaktan ya da Kocaeli’de hibrit çalışırım.</p>
    </div>
    <div class="apt">
      <svg class="cati" viewBox="0 0 560 84" aria-hidden="true">
        <path class="metal" d="M66 84V22M50 30h32M54 40h24M58 50h16" fill="none" stroke-width="3"/>
        <g><path class="depo" d="M132 40h74v34h-74z"/><path class="depo-g" d="M180 40h26v34h-26z"/><ellipse class="depo-u" cx="169" cy="40" rx="37" ry="8"/><path class="metal" d="M140 74v10M198 74v10" stroke-width="4"/></g>
        <g><path class="panel" d="M262 80l26-42h84l-26 42z"/><path class="panel-c" d="M290 80l26-42M318 80l26-42M275 59h84" fill="none"/></g>
        <g><circle class="canak" cx="446" cy="46" r="24"/><path class="canak-g" d="M463 29a24 24 0 0 1-34 34z"/><path class="metal" d="M446 46l-18-14M446 68v16" fill="none" stroke-width="3"/></g>
        <path class="kedi" d="M496 84c-2-14 4-24 14-26l-3-10 7 4h6l7-4-2 12c8 6 9 14 8 24zM533 84c10-2 10-14 4-20" />
        <path class="sacak" d="M0 76h560v8H0z"/>
      </svg>
      <div class="cephe">${daireler.map(pencere).join('')}</div>
      <p class="tabela">Toluç Apartmanı</p>
      <div class="zemin">
        ${dukkan('sinema', 'Sinema', 'v-swynkzc2jk', 'kirmizi')}
        ${dukkan('kitapci', 'Kitapçı', 'w-son-boss-emekli-olmak-istiyor', 'yesil')}
        <a class="kapi" href="#ben" aria-label="Ben kimim?"><span></span></a>
        ${dukkan('oyunlar', 'Oyunlar', 'g-metal', 'sari')}
        ${dukkan('atolye', 'Atölye', 'b-29', 'mavi')}
      </div>
    </div>
  </div>
  <div class="yol-kenari" aria-hidden="true"></div>
</section>

<section class="bant" id="vakalar"><div class="ic">
  <div class="baslik"><h2>Üç sorun, üç ölçülmüş çözüm</h2><p>Sayıların hepsi projelerin kendi test ve ölçüm kayıtlarından.</p></div>
  ${v.vakalar.map(x => `<article class="vaka" id="${x.id}"><div class="anlat"><p class="urun">${k(x.urun)}</p><h3>${k(x.baslik)}</h3><dl><dt>Sorun</dt><dd>${k(x.sorun)}</dd><dt>Yaptığım</dt><dd>${k(x.yaptim)}</dd><dt>Sonuç</dt><dd class="sonuc">${k(x.sonuc)}</dd></dl><p class="araclar">${k(x.araclar)}</p><p><a class="canli" href="${x.url}" ${d}>${k(x.adres)}</a></p></div><div class="goster">${gorseller[x.id]}</div></article>`).join('')}
</div></section>

<section class="bant mercan" id="katki"><div class="ic">
  <h2>Ekibinize ne katarım?</h2>
  <ul class="katki">${v.katki.map(([a, m, h, l]) => `<li><h3>${a}</h3><p>${m}</p><a href="${h}">${l}</a></li>`).join('')}</ul>
  <div class="cagri"><p><b>Aradığım iş:</b> full stack, web, mobil ya da yapay zekâ otomasyonu. Uzaktan veya Kocaeli’de hibrit.</p><p class="dugmeler"><a class="dugme" href="${POSTA}">Görüşme ayarla</a><a class="dugme ikinci" href="${CV}" ${d}>CV’yi aç (PDF)</a></p></div>
</div></section>

<section class="bant ben" id="ben"><div class="ic">
  <div class="tanis">
    <div class="portre">${img('furkan', 'Furkan’ın gece şehir manzarası önünde çizilmiş portresi', 720, 720)}</div>
    <div>
      <h2>Merhaba, ben Furkan</h2>
      <p>Afyon Kocatepe Üniversitesi’nde bilgisayar teknolojisi okudum. GitHub’ımda duran en eski proje, 2021’de Python’la yazdığım bir kaplumbağa yarışı. Bugün kendi ürünlerimi Herazur LLC adıyla çıkarıyorum.</p>
      <p>Araştırma, tasarım, kod, ödeme altyapısı, mağaza sayfası ve yayın: bir ürünün bütün adımlarını kendim yürütüyorum. Kodda, 3B’de ve videoda yapay zekâ ajanlarıyla çalışıyorum; yönü ben veriyor, çıkan işi ben denetliyorum.</p>
      <p>Başlamadan önce veriye bakarım. Pazarı anlamak için kendi yazdığım araçlarla 15.900 Meta reklamı topladım.</p>
      <p class="aletler"><b>Kullandıklarım</b> Flutter, TypeScript, Next.js, Python, Luau, Kotlin, Cloudflare Workers, Firebase, Stripe, Unity, Blender</p>
    </div>
  </div>
  <ol class="yol">${v.yol.map(([y, a, m]) => `<li><b>${y}</b><h3>${a}</h3><p>${m}</p></li>`).join('')}</ol>
</div></section>

<section class="bant" id="web"><div class="ic">
  <div class="baslik"><h2>Beş web ürünü</h2><p>En üst katta oturanlar. İlk üçü işletmelere abonelikle çalışıyor.</p></div>
  <ul class="urunler">${v.web.map(u => `<li id="${u.id}">${img('i-' + u.id, '', 72, 72)}<div><h3>${k(u.ad)}</h3><p class="tur">${u.tur}</p></div><p>${k(u.metin)}</p><p class="git"><a href="${u.url}" ${d}>${u.adres}</a>${u.ek ? `<a href="${u.ek.url}" ${d}>${u.ek.ad}</a>` : ''}</p></li>`).join('')}</ul>
</div></section>

<section class="bant fistik" id="uygulamalar"><div class="ic">
  <div class="baslik"><h2>Google Play’de 20 uygulama</h2><p>Çoğu Flutter ile yazıldı. Mağazada görünen indirme basamaklarının toplamı 2.600’ün üzerinde.</p></div>
  <ul class="daireler">${v.uygulamalar.map(u => `<li id="${u.id}"><a href="${u.url}" ${d}>${img('i-' + (u.simge ?? u.id), '', 64, 64)}<span><strong>${k(u.ad)}</strong>${u.indirme ? `<em>${u.indirme} indirme</em>` : ''}<span class="acik">${k(u.metin)}</span></span></a></li>`).join('')}</ul>
</div></section>

<section class="bant gunes" id="oyunlar"><div class="ic">
  <div class="baslik"><h2>Oyunlar</h2><p>İkisi Roblox’ta oynanıyor, biri bilgisayar için hazırlanıyor.</p></div>
  <article class="oyun"><div class="kolaj">${img('g-metal', 'Metal Detector Simulator: plajda hazine sandığı bulan iki karakter', 1400, 788)}${img('g-kesit', 'Toprağın altındaki eşyaları gösteren kesit', 800, 450)}${img('g-lunapark', 'Oyunun gece lunaparkı', 800, 450)}</div>
    <div><h3>Metal Detector Simulator</h3><p>Dedektörle gez, sinyali bul, kaz, çamurunu temizle ve müzende sergile. Eşyalar Blender’da modellendi, oyun Luau ile yazıldı. Her saat başı yeni bir etkinlik var.</p><a class="dugme" href="https://www.roblox.com/games/76405873974545" ${d}>Roblox’ta oyna</a></div></article>
  <article class="oyun ters"><div class="kolaj">${img('g-kent', 'Çağların Ocağı: nehir kıyısında kiremit çatılı bir kent', 1200, 675)}${img('g-kis', 'Aynı oyunda karlı bir köy', 800, 450)}${img('g-gece', 'Sanayi çağında gece', 800, 450)}</div>
    <div><h3>Çağların Ocağı</h3><p class="durum">Yapım aşamasında</p><p>Bir kabileyi beş çağ boyunca kente dönüştürdüğün şehir kurma oyunu. Unity 6 ile yapıyorum. Sırada oyuncu denemesi var.</p></div></article>
  <p class="not"><a href="https://www.roblox.com/games/80300231584336" ${d}>LAST TILE</a> da Roblox’ta: kısa turlu, çok oyunculu bir parti oyunu.</p>
</div></section>

<section class="bant salon" id="sinema"><div class="ic">
  <div class="gise"><p class="rakam">474 bin</p><div><h2>izlenme, 32 uzun tarih videosunda</h2><p>The Long Story Türkçe’nin toplamı. Altı kanalda 73 uzun video ve 160 Shorts yayımladım.</p><a class="dugme" href="https://www.youtube.com/@TheLongStoryTR" ${d}>Kanala git</a></div></div>
  <ul class="perde">${v.videolar.map(x => `<li><a href="https://www.youtube.com/watch?v=${x.id}" ${d}>${img(videoGorseli(x.id), '', 720, 405)}<strong>${k(x.ad)}</strong><span>${x.izlenme} izlenme</span></a></li>`).join('')}</ul>
  <h3 class="ara">Diğer kanallar</h3>
  <ul class="kanallar">${v.kanallar.map(c => `<li><a href="${c.url}" ${d}>${img(c.gorsel, '', 640, 360)}<strong>${c.ad}</strong><span>${c.metin}</span><em>${c.sayi}</em></a></li>`).join('')}</ul>
</div></section>

<section class="bant sahne" id="anlatimlar"><div class="ic">
  <div class="baslik"><h2>3B anlatım videoları</h2><p>Üç seriden birer örnek. Türkçe ve sesli.</p></div>
  <ul class="oynat">${v.anlatimlar.map(a => `<li><video controls playsinline preload="none" width="720" height="1280" poster="img/k-${a.id}.webp" aria-label="${k(a.ad)}"><source src="video/${a.id}.mp4" type="video/mp4"></video><em>${a.seri}</em><h3>${k(a.ad)}</h3><p>${k(a.metin)}</p></li>`).join('')}</ul>
</div></section>

<section class="bant raf" id="kitapci"><div class="ic">
  <div class="baslik"><h2>On webtoon serisi</h2><p>Hepsi Türkçe, hepsi <a href="https://vertales.com" ${d}>Vertales</a>’te bölüm bölüm yayımlanıyor.</p></div>
  <ul class="seriler">${v.webtoonlar.map(w => `<li><a href="${w.url}" ${d}>${img('w-' + w.s, '', 480, 640)}<em>${w.tur}</em><strong>${k(w.ad)}</strong><span>${k(w.metin)}</span></a></li>`).join('')}</ul>
</div></section>

<section class="bant tezgah" id="atolye"><div class="ic">
  <div class="baslik"><h2>Atölye</h2><p>Bastığın, indirdiğin ya da çalıştırdığın küçük işler.</p></div>
  <h3>3B baskı tasarımları</h3>
  <p class="genis">Masa düzeni ve mekanizmalar üzerine 30 parçalık bir seri hazırladım. Beşinin baskı dosyası Gumroad’da.</p>
  <ul class="baskilar">${v.baskilar.map(b => `<li>${b.url ? `<a href="${b.url}" ${d}>` : '<div>'}${img(b.g, '', 400, 711)}<strong>${b.ad}</strong>${b.url ? '<span>Dosyayı al</span></a>' : '</div>'}</li>`).join('')}</ul>
  <div class="iki">
    <div><h3>Apify’da 33 veri aracı</h3><p>Reklamları, fiyatları, yorumları ve kamu kayıtlarını izleyen TypeScript araçları.</p>
      ${v.apify.map(([g, l]) => `<h4>${g}</h4><p class="liste">${l.map(([a, s]) => `<a href="https://apify.com/herazur/${s}" ${d}>${a}</a>`).join('')}</p>`).join('')}</div>
    <div><h3>Gumroad’da 99 dijital ürün</h3><p>Müzik eklentisinden okul öncesi etkinliğe kadar. Her raftan birkaç örnek:</p>
      ${v.gumroad.map(([g, m, l]) => `<h4>${g}</h4><p>${m}</p><p class="liste">${l.map(([a, u]) => `<a href="${u}" ${d}>${a}</a>`).join('')}</p>`).join('')}
      <a class="dugme" href="https://azura41.gumroad.com" ${d}>Bütün ürünler</a></div>
  </div>
</div></section>

<section class="bant" id="eskiler"><div class="ic">
  <div class="baslik"><h2>Bodrum kattan çıkanlar</h2><p>Eski, küçük ya da ekipçe yapılmış işler.</p></div>
  <ul class="bodrum">${v.eskiler.map(([a, m, u]) => `<li><a href="${u}" ${d}><strong>${k(a)}</strong><span>${k(m)}</span></a></li>`).join('')}</ul>
</div></section>
</main>

<footer class="bant son" id="iletisim"><div class="ic">
  <h2>Ekibinizde bana göre bir iş mi var?</h2>
  <p>Vakaların ayrıntılarını görüşmede konuşabiliriz.</p>
  <p class="posta"><a href="${POSTA}">furkan@herazur.us</a></p>
  <p class="liste">${v.baglantilar.map(([a, u]) => `<a href="${u}" ${d}>${a}</a>`).join('')}</p>
  <p class="kucuk">Mağaza, kanal ve ürün sayıları 22 Aralık 2026’da alındı. İzlenmeler YouTube’un yuvarladığı değerlerin toplamı.</p>
</div></footer>
<script src="site.js" defer></script>
</body>
</html>
`;

const docs = new URL('../docs/', import.meta.url);
writeFileSync(new URL('index.html', docs), html);
writeFileSync(new URL('stil.css', docs), oku('fonts.css') + oku('stil.css'));
writeFileSync(new URL('site.js', docs), oku('site.js'));
writeFileSync(new URL('.nojekyll', docs), '');
writeFileSync(new URL('robots.txt', docs), `User-agent: *\nAllow: /\nSitemap: ${ADRES}sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', docs), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ADRES}</loc></url></urlset>\n`);
writeFileSync(new URL('simge.svg', docs), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#9bd8ea"/><path d="M14 14h36v50H14z" fill="#f2967a"/><path d="M42 14h8v50h-8z" fill="#d97a60"/><path d="M11 10h42v6H11z" fill="#fff"/><g fill="#0d5c63"><path d="M20 22h8v9h-8zM36 22h8v9h-8zM20 37h8v9h-8z"/></g><path d="M36 37h8v9h-8z" fill="#ffcf56"/><path d="M27 52h10v12H27z" fill="#1c2326"/></svg>');
console.log(`index.html ${(html.length / 1024).toFixed(1)} KB, ${daireler.length} pencere`);
