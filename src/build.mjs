// node src/build.mjs  →  docs/index.html (Türkçe) ve docs/en/index.html (İngilizce)
// GitHub Pages docs klasörünü yayımlar. Sayfadaki sabit metinler t('türkçe', 'english') ile yan yana durur.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as tr from './veri.mjs';
import * as en from './veri-en.mjs';

const ADRES = 'https://herazur.github.io/';
const oku = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const k = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const d = 'target="_blank" rel="noopener"';
const videoGorseli = id => 'v-' + id.toLowerCase().replaceAll('_', '').replace(/^-+|-+$/g, '');

// Türkçe veriye İngilizce metinleri bindirir; eksik çeviride durur.
const ingilizce = () => {
  const al = (o, a) => { if (o?.[a] === undefined) throw new Error(`İngilizcesi eksik: ${a}`); return o[a]; };
  const esit = (a, b, ad) => { if (a.length !== b.length) throw new Error(`Sayı tutmuyor: ${ad}`); };
  esit(tr.gumroad, en.gumroad, 'gumroad'); esit(tr.katki, en.katki, 'katki'); esit(tr.yol, en.yol, 'yol'); esit(tr.eskiler, en.eskiler, 'eskiler'); esit(tr.apify, en.apify.gruplar, 'apify');
  return {
    ...tr,
    web: tr.web.map(u => { const e = al(en.web, u.id); return { ...u, tur: e.tur, metin: e.metin, ek: u.ek && { ...u.ek, ad: al(e, 'ek') } }; }),
    uygulamalar: tr.uygulamalar.map(u => ({ ...u, metin: al(en.uygulamalar, u.id) })),
    videolar: tr.videolar.map(x => ({ ...x, ad: al(en.videolar, x.id), izlenme: x.izlenme.replace(' bin', 'K') })),
    kanallar: tr.kanallar.map(c => { const [metin, sayi] = al(en.kanallar, c.ad); return { ...c, metin, sayi }; }),
    webtoonlar: tr.webtoonlar.map(w => { const [ad, tur, metin] = al(en.webtoonlar, w.s); return { ...w, ad, tur, metin }; }),
    anlatimlar: en.anlatimlar,
    baskilar: tr.baskilar.map(x => ({ ...x, ad: al(en.baskilar, x.g) })),
    apify: tr.apify.map(([, l], i) => [en.apify.gruplar[i], l.map(([, s]) => [al(en.apify.araclar, s), s])]),
    gumroad: tr.gumroad.map(([, , l], i) => [...en.gumroad[i], l.map(([a, u]) => [en.urunAdi[a] ?? a, u])]),
    vakalar: tr.vakalar.map(x => ({ ...x, ...al(en.vakalar, x.id) })),
    katki: tr.katki.map(([, , h], i) => [en.katki[i][0], en.katki[i][1], h, en.katki[i][2]]),
    yol: tr.yol.map(([y], i) => [y, ...en.yol[i]]),
    eskiler: tr.eskiler.map(([, , u], i) => [...en.eskiler[i], u])
  };
};

const sayfa = dil => {
const EN = dil === 'en';
const t = (a, b) => EN ? b : a;
const v = EN ? ingilizce() : tr;
const KOK = t('', '../');
const BU = ADRES + t('', 'en/');
const CV = KOK + t('Furkan-Gokay-Toluc-CV.pdf', 'Furkan-Gokay-Toluc-CV-EN.pdf');
const POSTA = 'mailto:furkan@herazur.us?subject=' + encodeURIComponent(t('İş görüşmesi', 'Interview'));
const img = (ad, alt, w, h, ek = 'loading="lazy"') => `<img src="${KOK}img/${ad}.webp" alt="${k(alt)}" width="${w}" height="${h}" ${ek} decoding="async">`;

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
  'vaka-recoproof': `${img('p-recoproof', t('RecoProof ana sayfası', 'RecoProof home page'), 1280, 790)}<div class="olcum"><h4>${t(`Denetim başına model çağrısı`, `Model calls per audit`)}</h4>${cubuk(t('Önce', 'Before'), '270', 100, 'eski')}${cubuk(t('Şimdi', 'Now'), t('en çok 120', 'max 120'), 44)}</div>`,
  'vaka-qualiroster': `${img('p-qualiroster', t('QualiRoster ana sayfası ve belge takip ekranı', 'QualiRoster home page with the credential tracking screen'), 1280, 790)}<div class="olcum"><h4>${t(`96 istekte 503 hatası`, `503 errors in 96 requests`)}</h4>${cubuk(t('Önce', 'Before'), '30', 31, 'eski')}${cubuk(t('Sonra', 'After'), '0', 0)}</div>`,
  'vaka-gectim': `<div class="telefonlar">${img('p-gectim-1', t('Geçtim’de gerçek düzende deneme sınavı', 'A practice exam in the real format in Geçtim'), 540, 960)}${img('p-gectim-2', t('Geçtim’de cevabın nedenini anlatan açıklama', 'An explanation of why the answer is correct in Geçtim'), 540, 960)}</div><ol class="hat"><li>${t('Yazım', 'Write')}</li><li>${t('Kör çözüm ve doğruluk', 'Blind solve and fact check')}</li><li>${t('Dil kontrolü', 'Language check')}</li><li>${t('İkinci kör çözüm', 'Second blind solve')}</li><li>${t('Yayın', 'Publish')}</li></ol>`
};

return `<!doctype html>
<html lang="${dil}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Furkan Gökay Toluç, ${t('yazılım geliştirici', 'software developer')}</title>
<meta name="description" content="${t(`Web, mobil ve yapay zekâ ürünleri geliştiren Furkan Gökay Toluç: canlıda 5 web ürünü ve 20 Android uygulaması, ölçülmüş üç vaka ve CV.`, `Furkan Gökay Toluç builds web, mobile and AI products: 5 web products and 20 Android apps live, three measured case studies and a CV.`)}">
<link rel="canonical" href="${BU}">
<link rel="alternate" hreflang="tr" href="${ADRES}">
<link rel="alternate" hreflang="en" href="${ADRES}en/">
<link rel="alternate" hreflang="x-default" href="${ADRES}">
<meta property="og:type" content="profile">
<meta property="og:locale" content="${t('tr_TR', 'en_US')}">
<meta property="og:url" content="${BU}">
<meta property="og:title" content="Furkan Gökay Toluç, ${t('yazılım geliştirici', 'software developer')}">
<meta property="og:description" content="${t(`Web, mobil ve yapay zekâ ürünlerini fikirden yayına taşıyorum. Vakalar, canlı ürünler ve CV.`, `I take web, mobile and AI products from idea to launch. Case studies, live products and CV.`)}">
<meta property="og:image" content="${ADRES}${t('paylasim', 'paylasim-en')}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#9bd8ea">
<link rel="icon" href="${KOK}simge.svg" type="image/svg+xml">
<link rel="preload" href="${KOK}fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>{let t;try{t=localStorage.getItem('tema')}catch{}document.documentElement.dataset.tema=t||(matchMedia('(prefers-color-scheme:dark)').matches?'gece':'gunduz')}</script>
<link rel="stylesheet" href="${KOK}stil.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Furkan Gökay Toluç', url: ADRES, image: ADRES + 'img/furkan.webp', jobTitle: t('Yazılım Geliştirici', 'Software Developer'), worksFor: { '@type': 'Organization', name: 'Herazur LLC', url: 'https://herazur.us' }, sameAs: v.baglantilar.map(b => b[1]) })}</script>
</head>
<body>
<a class="atla" href="#ben">${t(`İçeriğe geç`, `Skip to content`)}</a>
<header class="ust"><a class="marka" href="#giris">Furkan Gökay Toluç</a>
<nav aria-label="${t('Bölümler', 'Sections')}"><a href="#vakalar">${t('Vakalar', 'Case studies')}</a><a href="#katki">${t('Ne katarım', 'What I bring')}</a><a href="#ben">${t('Ben', 'About')}</a><a href="#web">${t('Ürünler', 'Products')}</a><a href="#uygulamalar">${t('Uygulamalar', 'Apps')}</a><a href="#oyunlar">${t('Oyunlar', 'Games')}</a><a href="#sinema">YouTube</a><a href="#iletisim">${t('İletişim', 'Contact')}</a></nav><div class="sag"><a class="dil" id="dil" href="${t('en/', '../')}" hreflang="${t('en', 'tr')}" lang="${t('en', 'tr')}">${t('English', 'Türkçe')}</a><a class="cv" href="${CV}" ${d}>CV</a></div></header>

<main>
<section class="giris" id="giris">
  <button class="gok" id="tema" type="button" aria-label="${t('Gece ve gündüz arasında geçiş yap', 'Switch between day and night')}" data-gece="${t('Gece yap', 'Make it night')}" data-gunduz="${t('Gündüz yap', 'Make it day')}"><i></i></button>
  <i class="bulut b1"></i><i class="bulut b2"></i>
  <svg class="ufuk" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path class="tepe" d="M0 150C180 60 330 70 520 130S860 40 1080 90s360 10 520 60v110H0z"/>
    <g class="uzak"><path d="M40 260v-96h70v96zM126 260V120h54v140zM196 260v-76h84v76zM318 260V136h60v124zM396 260v-64h92v64zM520 260V150h66v110zM610 260v-84h50v84zM690 260V128h72v132zM780 260v-70h96v70zM900 260V142h58v118zM976 260v-88h80v88zM1080 260V118h62v142zM1160 260v-72h90v72zM1272 260V146h64v114zM1356 260v-92h54v92zM1430 260V130h70v130zM1516 260v-68h84v68z"/><path d="M1204 188a26 26 0 0 1 52 0zM1262 188v-78l4-16 4 16v78z"/></g>
  </svg>
  <div class="giris-ic">
    <div class="soz">
      <h1>Furkan Gökay Toluç</h1>
      <p>${t(`Yazılım geliştiriciyim. Web, mobil ve yapay zekâ ürünlerini fikirden ödeme almaya kadar tek başıma çıkarıyorum. Bu apartmandaki her pencere, bugün kullanabileceğin bir ürün.`, `I’m a software developer. I build web, mobile and AI products on my own, from the idea to the first payment. Every window in this building is a product you can use today.`)}</p>
      <p class="dugmeler"><a class="dugme" href="#vakalar">${t(`Neyi nasıl çözdüm?`, `See what I solved`)}</a><a class="dugme ikinci" href="${CV}" ${d}>${t(`CV’yi aç (PDF)`, `Open my CV (PDF)`)}</a></p>
      <p class="uygun">${t(`Uzaktan ya da Kocaeli’de hibrit çalışırım.`, `I work remotely, or hybrid in Kocaeli, Türkiye.`)}</p>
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
      <p class="tabela">${t(`Toluç Apartmanı`, `Toluç Apartments`)}</p>
      <div class="zemin">
        ${dukkan('sinema', t('Sinema', 'Cinema'), 'v-swynkzc2jk', 'kirmizi')}
        ${dukkan('kitapci', t('Kitapçı', 'Bookshop'), 'w-son-boss-emekli-olmak-istiyor', 'yesil')}
        <a class="kapi" href="#ben" aria-label="${t('Ben kimim?', 'Who am I?')}"><span></span></a>
        ${dukkan('oyunlar', t('Oyunlar', 'Games'), 'g-metal', 'sari')}
        ${dukkan('atolye', t('Atölye', 'Workshop'), 'b-29', 'mavi')}
      </div>
    </div>
  </div>
  <div class="yol-kenari" aria-hidden="true"></div>
</section>

<section class="bant" id="vakalar"><div class="ic">
  <div class="baslik"><h2>${t(`Üç sorun, üç ölçülmüş çözüm`, `Three problems, three measured fixes`)}</h2><p>${t(`Sayıların hepsi projelerin kendi test ve ölçüm kayıtlarından.`, `Every number comes from the projects’ own records.`)}</p></div>
  ${v.vakalar.map(x => `<article class="vaka" id="${x.id}"><div class="anlat"><p class="urun">${k(x.urun)}</p><h3>${k(x.baslik)}</h3><dl><dt>${t('Sorun', 'Problem')}</dt><dd>${k(x.sorun)}</dd><dt>${t('Yaptığım', 'What I did')}</dt><dd>${k(x.yaptim)}</dd><dt>${t('Sonuç', 'Result')}</dt><dd class="sonuc">${k(x.sonuc)}</dd></dl><p class="araclar">${k(x.araclar)}</p><p><a class="canli" href="${x.url}" ${d}>${k(x.adres)}</a></p></div><div class="goster">${gorseller[x.id]}</div></article>`).join('')}
</div></section>

<section class="bant mercan" id="katki"><div class="ic">
  <h2>${t(`Ekibinize ne katarım?`, `What would I bring to your team?`)}</h2>
  <ul class="katki">${v.katki.map(([a, m, h, l]) => `<li><h3>${a}</h3><p>${m}</p><a href="${h}">${l}</a></li>`).join('')}</ul>
  <div class="cagri"><p><b>${t(`Aradığım iş:`, `What I’m looking for:`)}</b>${t(` full stack, web, mobil ya da yapay zekâ otomasyonu. Uzaktan veya Kocaeli’de hibrit.`, ` full-stack, web, mobile or AI automation work. Remote, or hybrid in Kocaeli, Türkiye.`)}</p><p class="dugmeler"><a class="dugme" href="${POSTA}">${t(`Görüşme ayarla`, `Set up an interview`)}</a><a class="dugme ikinci" href="${CV}" ${d}>${t(`CV’yi aç (PDF)`, `Open my CV (PDF)`)}</a></p></div>
</div></section>

<section class="bant ben" id="ben"><div class="ic">
  <div class="tanis">
    <div class="portre">${img('furkan', t('Furkan’ın gece şehir manzarası önünde çizilmiş portresi', 'Illustrated portrait of Furkan in front of a city at night'), 720, 720)}</div>
    <div>
      <h2>${t(`Merhaba, ben Furkan`, `Hi, I’m Furkan`)}</h2>
      <p>${t(`Afyon Kocatepe Üniversitesi’nde bilgisayar teknolojisi okudum. GitHub’ımda duran en eski proje, 2021’de Python’la yazdığım bir kaplumbağa yarışı. Bugün kendi ürünlerimi Herazur LLC adıyla çıkarıyorum.`, `I studied computer technology at Afyon Kocatepe University. The oldest project still on my GitHub is a turtle race I wrote in Python in 2021. Today I release my own products as Herazur LLC.`)}</p>
      <p>${t(`Araştırma, tasarım, kod, ödeme altyapısı, mağaza sayfası ve yayın: bir ürünün bütün adımlarını kendim yürütüyorum. Kodda, 3B’de ve videoda yapay zekâ ajanlarıyla çalışıyorum; yönü ben veriyor, çıkan işi ben denetliyorum.`, `Research, design, code, payments, store page and release: I run every step of a product myself. I work with AI agents on code, 3D and video. I set the direction and I review what comes out.`)}</p>
      <p>${t(`Başlamadan önce veriye bakarım. Pazarı anlamak için kendi yazdığım araçlarla 15.900 Meta reklamı topladım.`, `I look at data before I start. To understand the market, I collected 15,900 Meta ads with tools I wrote.`)}</p>
      <p class="aletler"><b>${t(`Kullandıklarım`, `What I use`)}</b> Flutter, TypeScript, Next.js, Python, Luau, Kotlin, Cloudflare Workers, Firebase, Stripe, Unity, Blender</p>
    </div>
  </div>
  <ol class="yol">${v.yol.map(([y, a, m]) => `<li><b>${y}</b><h3>${a}</h3><p>${m}</p></li>`).join('')}</ol>
</div></section>

<section class="bant" id="web"><div class="ic">
  <div class="baslik"><h2>${t(`Beş web ürünü`, `Five web products`)}</h2><p>${t(`En üst katta oturanlar. İlk üçü işletmelere abonelikle çalışıyor.`, `They live on the top floor. The first three are subscription products for businesses.`)}</p></div>
  <ul class="urunler">${v.web.map(u => `<li id="${u.id}">${img('i-' + u.id, '', 72, 72)}<div><h3>${k(u.ad)}</h3><p class="tur">${u.tur}</p></div><p>${k(u.metin)}</p><p class="git"><a href="${u.url}" ${d}>${u.adres}</a>${u.ek ? `<a href="${u.ek.url}" ${d}>${u.ek.ad}</a>` : ''}</p></li>`).join('')}</ul>
</div></section>

<section class="bant fistik" id="uygulamalar"><div class="ic">
  <div class="baslik"><h2>${t(`Google Play’de 20 uygulama`, `20 apps on Google Play`)}</h2><p>${t(`Çoğu Flutter ile yazıldı. Mağazada görünen indirme basamaklarının toplamı 2.600’ün üzerinde.`, `Most are written in Flutter. The install counts shown in the store add up to more than 2,600.`)}</p></div>
  <ul class="daireler">${v.uygulamalar.map(u => `<li id="${u.id}"><a href="${u.url}" ${d}>${img('i-' + (u.simge ?? u.id), '', 64, 64)}<span><strong>${k(u.ad)}</strong>${u.indirme ? `<em>${u.indirme} ${t('indirme', 'installs')}</em>` : ''}<span class="acik">${k(u.metin)}</span></span></a></li>`).join('')}</ul>
</div></section>

<section class="bant gunes" id="oyunlar"><div class="ic">
  <div class="baslik"><h2>${t('Oyunlar', 'Games')}</h2><p>${t(`İkisi Roblox’ta oynanıyor, biri bilgisayar için hazırlanıyor.`, `Two are playable on Roblox and one is in the works for PC.`)}</p></div>
  <article class="oyun"><div class="kolaj">${img('g-metal', t('Metal Detector Simulator: plajda hazine sandığı bulan iki karakter', 'Metal Detector Simulator: two characters finding a treasure chest on a beach'), 1400, 788)}${img('g-kesit', t('Toprağın altındaki eşyaları gösteren kesit', 'Cutaway showing items buried underground'), 800, 450)}${img('g-lunapark', t('Oyunun gece lunaparkı', 'The game’s amusement park at night'), 800, 450)}</div>
    <div><h3>Metal Detector Simulator</h3><p>${t(`Dedektörle gez, sinyali bul, kaz, çamurunu temizle ve müzende sergile. Eşyalar Blender’da modellendi, oyun Luau ile yazıldı. Her saat başı yeni bir etkinlik var.`, `Sweep with your detector, find the signal, dig, clean off the mud and show the find in your museum. Items are modeled in Blender and the game is written in Luau. A new event starts every hour.`)}</p><a class="dugme" href="https://www.roblox.com/games/76405873974545" ${d}>${t(`Roblox’ta oyna`, `Play on Roblox`)}</a></div></article>
  <article class="oyun ters"><div class="kolaj">${img('g-kent', t('Çağların Ocağı: nehir kıyısında kiremit çatılı bir kent', 'Çağların Ocağı: a riverside city with tiled roofs'), 1200, 675)}${img('g-kis', t('Aynı oyunda karlı bir köy', 'A snowy village in the same game'), 800, 450)}${img('g-gece', t('Sanayi çağında gece', 'Night in the industrial age'), 800, 450)}</div>
    <div><h3>${t('Çağların Ocağı', 'Çağların Ocağı (Hearth of Ages)')}</h3><p class="durum">${t(`Yapım aşamasında`, `In development`)}</p><p>${t(`Bir kabileyi beş çağ boyunca kente dönüştürdüğün şehir kurma oyunu. Unity 6 ile yapıyorum. Sırada oyuncu denemesi var.`, `A city builder where you grow a tribe into a city across five ages. I’m making it in Unity 6. Player testing is next.`)}</p></div></article>
  <p class="not"><a href="https://www.roblox.com/games/80300231584336" ${d}>LAST TILE</a>${t(` da Roblox’ta: kısa turlu, çok oyunculu bir parti oyunu.`, ` is on Roblox too: a multiplayer party game with short rounds.`)}</p>
</div></section>

<section class="bant salon" id="sinema"><div class="ic">
  <div class="gise"><p class="rakam">${t('474 bin', '474K')}</p><div><h2>${t(`izlenme, 33 uzun tarih videosunda`, `views on 33 long history videos`)}</h2><p>${t(`The Long Story Türkçe’nin toplamı. Dokuz kanalımda 64 uzun video ve 157 Shorts yayında.`, `That is The Long Story Türkçe alone. My nine channels have 64 long videos and 157 Shorts online.`)}</p><a class="dugme" href="https://www.youtube.com/@TheLongStoryTR" ${d}>${t(`Kanala git`, `Visit the channel`)}</a></div></div>
  <ul class="perde">${v.videolar.map(x => `<li><a href="https://www.youtube.com/watch?v=${x.id}" ${d}>${img(videoGorseli(x.id), '', 720, 405)}<strong>${k(x.ad)}</strong><span>${x.izlenme} ${t('izlenme', 'views')}</span></a></li>`).join('')}</ul>
  <h3 class="ara">${t(`Diğer kanallar`, `Other channels`)}</h3>
  <ul class="kanallar">${v.kanallar.map(c => `<li><a href="${c.url}" ${d}>${img(c.gorsel, '', 640, 360)}<strong>${c.ad}</strong><span>${c.metin}</span><em>${c.sayi}</em></a></li>`).join('')}</ul>
</div></section>

<section class="bant sahne" id="anlatimlar"><div class="ic">
  <div class="baslik"><h2>${t(`3B anlatım videoları`, `3D explainer videos`)}</h2><p>${t(`Üç seriden birer örnek. Türkçe ve sesli.`, `One example from each of three series, narrated in English.`)}</p></div>
  <ul class="oynat">${v.anlatimlar.map(a => `<li><video controls playsinline preload="none" width="720" height="1280" poster="${KOK}img/k-${a.id}.webp" aria-label="${k(a.ad)}"><source src="${KOK}video/${a.id}.mp4" type="video/mp4"></video><em>${a.seri}</em><h3>${k(a.ad)}</h3><p>${k(a.metin)}</p></li>`).join('')}</ul>
</div></section>

<section class="bant raf" id="kitapci"><div class="ic">
  <div class="baslik"><h2>${t(`On webtoon serisi`, `Ten webtoon series`)}</h2><p>${t('Hepsi Türkçe, hepsi', 'All in Turkish, published chapter by chapter on')} <a href="https://vertales.com" ${d}>Vertales</a>${t('’te bölüm bölüm yayımlanıyor.', '.')}</p></div>
  <ul class="seriler">${v.webtoonlar.map(w => `<li><a href="${w.url}" ${d}>${img('w-' + w.s, '', 480, 640)}<em>${w.tur}</em><strong>${k(w.ad)}</strong><span>${k(w.metin)}</span></a></li>`).join('')}</ul>
</div></section>

<section class="bant tezgah" id="atolye"><div class="ic">
  <div class="baslik"><h2>${t('Atölye', 'Workshop')}</h2><p>${t(`Bastığın, indirdiğin ya da çalıştırdığın küçük işler.`, `Small things to print, download or run.`)}</p></div>
  <h3>${t(`3B baskı tasarımları`, `3D print designs`)}</h3>
  <p class="genis">${t(`Masa düzeni ve mekanizmalar üzerine 30 parçalık bir seri hazırladım. Beşinin baskı dosyası Gumroad’da.`, `I made a series of 30 pieces about tidy desks and mechanisms. Print files for five of them are on Gumroad.`)}</p>
  <ul class="baskilar">${v.baskilar.map(b => `<li>${b.url ? `<a href="${b.url}" ${d}>` : '<div>'}${img(b.g, '', 400, 711)}<strong>${b.ad}</strong>${b.url ? `<span>${t('Dosyayı al', 'Get the file')}</span></a>` : '</div>'}</li>`).join('')}</ul>
  <div class="iki">
    <div><h3>${t(`Apify’da 33 veri aracı`, `33 data tools on Apify`)}</h3><p>${t(`Reklamları, fiyatları, yorumları ve kamu kayıtlarını izleyen TypeScript araçları.`, `TypeScript tools that watch ads, prices, reviews and public records.`)}</p>
      ${v.apify.map(([g, l]) => `<h4>${g}</h4><p class="liste">${l.map(([a, s]) => `<a href="https://apify.com/herazur/${s}" ${d}>${a}</a>`).join('')}</p>`).join('')}</div>
    <div><h3>${t(`Gumroad’da 99 dijital ürün`, `99 digital products on Gumroad`)}</h3><p>${t(`Müzik eklentisinden okul öncesi etkinliğe kadar. Her raftan birkaç örnek:`, `From music devices to preschool activities. A few from each shelf:`)}</p>
      ${v.gumroad.map(([g, m, l]) => `<h4>${g}</h4><p>${m}</p><p class="liste">${l.map(([a, u]) => `<a href="${u}" ${d}>${a}</a>`).join('')}</p>`).join('')}
      <a class="dugme" href="https://azura41.gumroad.com" ${d}>${t(`Bütün ürünler`, `All products`)}</a></div>
  </div>
</div></section>

<section class="bant" id="eskiler"><div class="ic">
  <div class="baslik"><h2>${t(`Bodrum kattan çıkanlar`, `Found in the basement`)}</h2><p>${t(`Eski, küçük ya da ekipçe yapılmış işler.`, `Older, smaller or team projects.`)}</p></div>
  <ul class="bodrum">${v.eskiler.map(([a, m, u]) => `<li><a href="${u}" ${d}><strong>${k(a)}</strong><span>${k(m)}</span></a></li>`).join('')}</ul>
</div></section>
</main>

<footer class="bant son" id="iletisim"><div class="ic">
  <h2>${t(`Ekibinizde bana göre bir iş mi var?`, `Is there a job for me on your team?`)}</h2>
  <p>${t(`Vakaların ayrıntılarını görüşmede konuşabiliriz.`, `We can go through the case studies in an interview.`)}</p>
  <p class="posta"><a href="${POSTA}">furkan@herazur.us</a></p>
  <p class="liste">${v.baglantilar.map(([a, u]) => `<a href="${u}" ${d}>${a}</a>`).join('')}</p>
  <p class="kucuk">${t(`Mağaza ve ürün sayıları 22, YouTube sayıları 24 Aralık 2026’da alındı. İzlenmeler YouTube’un yuvarladığı değerlerin toplamı.`, `Store and product numbers were taken on December 22, 2026, and YouTube numbers on December 24. Views are the sum of YouTube’s rounded figures.`)}</p>
</div></footer>
<script src="${KOK}site.js" defer></script>
</body>
</html>
`;
};


const docs = new URL('../docs/', import.meta.url);
mkdirSync(new URL('en/', docs), { recursive: true });
const cikti = { tr: sayfa('tr'), en: sayfa('en') };
writeFileSync(new URL('index.html', docs), cikti.tr);
writeFileSync(new URL('en/index.html', docs), cikti.en);
writeFileSync(new URL('stil.css', docs), oku('fonts.css') + oku('stil.css'));
writeFileSync(new URL('site.js', docs), oku('site.js'));
writeFileSync(new URL('.nojekyll', docs), '');
writeFileSync(new URL('robots.txt', docs), `User-agent: *\nAllow: /\nSitemap: ${ADRES}sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', docs), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ADRES}</loc></url><url><loc>${ADRES}en/</loc></url></urlset>\n`);
writeFileSync(new URL('simge.svg', docs), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#9bd8ea"/><path d="M14 14h36v50H14z" fill="#f2967a"/><path d="M42 14h8v50h-8z" fill="#d97a60"/><path d="M11 10h42v6H11z" fill="#fff"/><g fill="#0d5c63"><path d="M20 22h8v9h-8zM36 22h8v9h-8zM20 37h8v9h-8z"/></g><path d="M36 37h8v9h-8z" fill="#ffcf56"/><path d="M27 52h10v12H27z" fill="#1c2326"/></svg>');
console.log(`tr ${(cikti.tr.length / 1024).toFixed(1)} KB, en ${(cikti.en.length / 1024).toFixed(1)} KB`);
