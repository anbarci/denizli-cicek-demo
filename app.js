const SITE = 'https://denizlicicekdukkani.com/urunler/';

// id: [ad, fiyat, eski sitedeki adres]
const U = {
  '11-kirmizi-gul': ['11 kırmızı gül buketi', 1500, '11-kirmizi-gul-buketi-1111'],
  '15-kirmizi-gul': ['15 kırmızı gül buketi', 2400, '15-kirmizi-gul-buketi'],
  '41-kirmizi-gul': ['41 kırmızı gül buketi', 4800, '41-adet-kirimizi-gul-buketi'],
  'renkli-gerbera': ['Renkli gerbera buketi', 1500, 'renkli-gerberalar'],
  'kirmizi-gerbera': ['Kırmızı gerbera buketi', 1000, 'kirmizi-gerbera-buketi'],
  'kasimpati': ['Kasımpatı buketi', 1500, 'kasimpati-buketi-2'],
  'kasimpati-xl': ['Kasımpatı buketi XL', 2500, 'kasimpati-buketi-xl'],
  'ayicikli-guller': ['Ayıcıklı kırmızı güller', 4800, 'sevimli-ayicikli-guller'],
  'tek-dal-beyaz-orkide': ['Tek dallı beyaz orkide', 1400, 'tekdal-beyaz-orkide'],
  'cift-dal-beyaz-orkide': ['Çift dallı beyaz orkide', 1750, 'cift-dalli-beyaz-orkide'],
  'mavi-orkide': ['Mavi orkide', 2500, 'mavi-orkide-asaleti--24'],
  '7-pembe-gul': ['7 pembe gül buketi', 1200, '7-pembe-gul-buketi'],
  '15-pembe-gul': ['15 pembe gül buketi', 2400, '15-pembe-gul-buketi'],
  '21-pembe-gul': ['21 pembe gül buketi', 3000, '21-adet-pembe-gul-buketi'],
  '7-beyaz-gul': ['7 beyaz gül buketi', 1200, '7-beyaz-gul-buketi--1111111'],
  '11-beyaz-gul': ['11 beyaz gül buketi', 1500, '11-beyaz-gul-buketi-123'],
  '21-beyaz-gul': ['21 beyaz gül buketi', 3000, '21-adet-beyaz-gul-buketi'],
  'papatya-gul-vazo': ['Cam vazoda papatya ve güller', 1500, 'cam-vazoda-papatya-ve-guller'],
  'saksida-lilyum': ['Saksıda lilyum', 2000, 'saksida-lilyum'],
  'spatafilyum': ['Spatifilyum', 1200, 'spatafilyum'],
  'antaryum': ['Saksıda antoryum', 1500, 'saksida-antaryum'],
  'kaucuk': ['Kauçuk', 1250, 'saksi-kaucuk-cicegi--11111'],
  'difenbahya': ['Difenbahya', 1750, 'difenbahya-11111'],
  '2li-marginata': ['İkili marginata', 1750, '2li-marginata-11111'],
  '2li-yukka': ['İkili yukka', 3000, '2li-yukka-cicegi-11111'],
  '3lu-yukka': ['Üçlü yukka', 3500, '3lu-yukka-cicegi-11111'],
  'pakira': ['Pakira', 6000, 'pakhira-cicegi-222'],
  'cenaze-standart': ['Kırmızı beyaz cenaze çelengi', 2750, 'standart-kirmizi-beyaz-cenaze-celenk-1111111'],
  'cenaze-2': ['Kırmızı beyaz cenaze çelengi, büyük', 3300, 'kirmizi-beyaz-cenaze-2-1111111'],
  'cenaze-1': ['Kırmızı beyaz cenaze çelengi, iki katlı', 5000, 'kirmizi-beyaz-cenaze-celenk-1-11111'],
  'tekli-duvak': ['Kırmızı beyaz tekli duvak', 2750, 'kirmizi-beyaz-tekli-duvak--11111'],
  'ozel-duvak': ['Kırmızı tekli duvak, özel tasarım', 3000, 'ozel-tasarim-kirmizi-tekli-duvak-111222'],
  'cifli-duvak': ['Kırmızı beyaz çiftli duvak', 4500, 'kirmizi-beyaz-cifli-duvak-11111'],
  'kutuda-kokina': ['Kutuda kokina aranjmanı', 1200, 'kutuda-kokina-arajmani-2737'],
  'cam-vazo-kokina': ['Cam vazoda güllü kokina', 1750, 'cam-vazoda-kokina-arajmani-gullu-2636'],
  'kraft-kokina': ['Kraft kâğıtta kokina buketi', 2000, 'kraft-kagitta-kokina-buketi-3263'],
  'kokina-sepeti': ['Kokina sepeti, büyük', 2500, 'kokina-sepeti-buyuk-mix-1234'],
  'cikolatali-kokina': ['Çikolatalı kokina buketi', 2500, 'cikolatali-kokina-buketi-kocaman---234'],
  'kokina-xl': ['Kokina buketi XL', 2500, 'kokina-buketi-xl-1234'],
  'ayicikli-kokina': ['Ayıcıklı kokina buketi', 3000, 'ayicikli-kokina-buketi-buyuk-2535'],
  'melek-kanadi': ['Melek kanadı kokina', 3500, 'melek-kanadi-kokina--11111'],
};

// amaç: [etiket, ikon, [uygun, önerilen, gösterişli], neden]
const AMAC = {
  sevgili: ['Sevgiliye', 'heart', ['11-kirmizi-gul', '15-kirmizi-gul', '41-kirmizi-gul'], 'Kırmızı gül, tek renk. Söz büyüdükçe adet artar.'],
  dogum: ['Doğum günü', 'cake', ['renkli-gerbera', 'kasimpati-xl', 'ayicikli-guller'], 'Renkli ve neşeli; gerbera da kasımpatı da vazoda uzun dayanır.'],
  gecmis: ['Geçmiş olsun', 'bandaids', ['tek-dal-beyaz-orkide', 'cift-dal-beyaz-orkide', 'mavi-orkide'], 'Kokusu hafif, haftalarca açık kalır. Yoğun bakıma çiçek alınmaz; servise önce sorun.'],
  bebek: ['Yeni bebek', 'baby', ['7-pembe-gul', 'papatya-gul-vazo', '21-pembe-gul'], 'Açık renk, hafif koku.'],
  acilis: ['Açılış', 'storefront', ['2li-marginata', '2li-yukka', 'pakira'], 'Saksı bitkisi yıllarca dükkânda kalır, kurdelede sizin adınız durur.'],
  taziye: ['Taziye', 'flower-lotus', ['cenaze-standart', 'cenaze-2', 'cenaze-1'], 'Kırmızı beyaz çelenk; kurdeleye gönderenin adı yazılır.'],
  ozur: ['Özür', 'chat-teardrop-text', ['7-beyaz-gul', '11-beyaz-gul', '21-beyaz-gul'], 'Beyaz gül barış demek.'],
  yildonumu: ['Yıldönümü', 'calendar-heart', ['15-pembe-gul', '21-pembe-gul', '41-kirmizi-gul'], 'Pembe gül teşekkür, kırmızı gül aşk.'],
  anne: ['Anneye', 'flower-tulip', ['kasimpati', 'saksida-lilyum', 'kasimpati-xl'], 'Bol çiçekli ve uzun ömürlü; lilyum saksıda yeniden açar.'],
  ofis: ['İş yerine', 'briefcase', ['kaucuk', 'difenbahya', '3lu-yukka'], 'Az su, az ışık ister. Masada da köşede de yaşar.'],
  yilbasi: ['Yılbaşı', 'tree-evergreen', ['kutuda-kokina', 'kokina-xl', 'melek-kanadi'], 'Kokina yeni yılda şans getirir; kuruyunca da rengini korur.'],
  nikah: ['Nikâh, düğün', 'diamond', ['tekli-duvak', 'ozel-duvak', 'cifli-duvak'], 'Gelin duvağı ferforje salon girişine konur, kurdelede adınız yazar.'],
};

const GUN = {
  yilbasi: ['kutuda-kokina', 'cam-vazo-kokina', 'kraft-kokina', 'kokina-sepeti', 'cikolatali-kokina', 'kokina-xl', 'ayicikli-kokina', 'melek-kanadi'],
  sevgililer: ['kirmizi-gerbera', '11-kirmizi-gul', '15-kirmizi-gul', '21-pembe-gul', '41-kirmizi-gul', 'ayicikli-guller'],
  kadinlar: ['7-pembe-gul', 'renkli-gerbera', 'papatya-gul-vazo', 'kasimpati', 'saksida-lilyum', 'tek-dal-beyaz-orkide'],
  anneler: ['kasimpati', 'papatya-gul-vazo', 'cift-dal-beyaz-orkide', 'saksida-lilyum', 'kasimpati-xl', '21-pembe-gul'],
  ogretmenler: ['7-beyaz-gul', 'spatafilyum', 'kaucuk', 'tek-dal-beyaz-orkide', 'antaryum', 'renkli-gerbera'],
};

const tl = n => n.toLocaleString('tr-TR') + ' TL';
const img = id => `img/urun/${id}.jpg`;
const href = id => SITE + U[id][2] + '.html';
const ikon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

// shortcut: dükkânın gerçek sepetine bağlanmadan yalnız sayaç tutar; tam kodlamada WooCommerce sepeti
let sepet = 0;
function sepeteEkle(btn) {
  sepet++;
  document.querySelectorAll('[data-sepet]').forEach(e => { e.textContent = sepet; e.hidden = false; });
  btn.classList.add('eklendi');
  btn.querySelector('span').textContent = 'Sepette';
}

function kart(id) {
  const [ad, fiyat] = U[id];
  return `<li class="kart">
    <a href="${href(id)}" class="kart-foto"><img src="${img(id)}" alt="${ad}" width="360" height="360" loading="lazy" decoding="async"></a>
    <h3><a href="${href(id)}">${ad}</a></h3>
    <p class="kart-fiyat">${tl(fiyat)}</p>
    <button type="button" class="dugme dugme-kucuk" data-ekle>${ikon('shopping-bag')}<span>Sepete ekle</span></button>
  </li>`;
}

const sec = document.querySelector('.secici');
const sonuc = document.querySelector('.sonuc');

sec.innerHTML = Object.entries(AMAC).map(([k, [ad, ik]]) =>
  `<li><button type="button" class="amac" data-amac="${k}" aria-pressed="false">${ikon(ik)}<span>${ad}</span></button></li>`).join('');

function goster(amac, idx = 1) {
  const [, , liste, neden] = AMAC[amac];
  const id = liste[idx];
  const [ad, fiyat] = U[id];
  sec.querySelectorAll('.amac').forEach(b => b.setAttribute('aria-pressed', b.dataset.amac === amac));
  const digerleri = liste.map((x, i) => [x, i]).filter(([, i]) => i !== idx);
  sonuc.innerHTML = `
    <figure class="sonuc-foto">
      <svg class="leke leke-${idx}" aria-hidden="true"><use href="#leke"/></svg>
      <img src="${img(id)}" alt="${ad}" width="560" height="560">
    </figure>
    <div class="sonuc-bilgi">
      <p class="neden">${neden}</p>
      <h3><a href="${href(id)}">${ad}</a></h3>
      <p class="sonuc-fiyat">${tl(fiyat)}</p>
      <button type="button" class="dugme" data-ekle>${ikon('shopping-bag')}<span>Sepete ekle</span><small>Bugün teslim</small></button>
      <a class="wp-sor" href="https://wa.me/905068520429?text=${encodeURIComponent(ad + ' hakkında bilgi almak istiyorum')}" rel="noopener">${ikon('whatsapp-logo')}WhatsApp'tan sor</a>
      <ul class="diger" aria-label="Aynı amaç için diğer seçenekler">
        ${digerleri.map(([x, i]) => `<li><button type="button" data-diger="${i}">
          <img src="${img(x)}" alt="" width="72" height="72" loading="lazy">
          <span><b>${U[x][0]}</b>${tl(U[x][1])}</span></button></li>`).join('')}
      </ul>
    </div>`;
  sonuc.dataset.amac = amac;
  sonuc.classList.remove('gir'); void sonuc.offsetWidth; sonuc.classList.add('gir');
}

sec.addEventListener('click', e => {
  const b = e.target.closest('[data-amac]');
  if (!b) return;
  goster(b.dataset.amac);
  if (innerWidth < 1024) sonuc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});
sonuc.addEventListener('click', e => {
  const d = e.target.closest('[data-diger]');
  if (d) goster(sonuc.dataset.amac, +d.dataset.diger);
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ekle]');
  if (b && !b.classList.contains('eklendi')) sepeteEkle(b);
});

const raf = document.querySelector('.raf');
function rafGoster(gun) {
  raf.innerHTML = GUN[gun].map(kart).join('');
  document.querySelectorAll('[data-gun]').forEach(b => b.setAttribute('aria-selected', b.dataset.gun === gun));
}
document.querySelector('.takvim').addEventListener('click', e => {
  const b = e.target.closest('[data-gun]');
  if (b) rafGoster(b.dataset.gun);
});

const ay = new Date().getMonth();
const mevsim = ay === 11 || ay === 0 ? 'yilbasi' : ay === 1 ? 'sevgili' : ay === 4 ? 'anne' : 'dogum';
goster(mevsim);
rafGoster({ yilbasi: 'yilbasi', sevgili: 'sevgililer', anne: 'anneler' }[mevsim] || 'yilbasi');

document.querySelector('.ara').addEventListener('submit', e => {
  e.preventDefault();
  const q = e.target.q.value.trim().toLocaleLowerCase('tr');
  if (!q) return;
  const bul = Object.keys(U).filter(id => U[id][0].toLocaleLowerCase('tr').includes(q));
  raf.innerHTML = bul.length ? bul.map(kart).join('') : `<li class="bos">"${e.target.q.value}" için ürün bulunamadı. <a href="https://wa.me/905068520429">WhatsApp'tan sorun</a>, dükkânda varsa hazırlayalım.</li>`;
  document.querySelectorAll('[data-gun]').forEach(b => b.setAttribute('aria-selected', false));
  document.getElementById('gunler').scrollIntoView({ block: 'start' });
});

const menuBtn = document.querySelector('.menu-ac');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const acik = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', !acik);
  menu.classList.toggle('acik', !acik);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) menuBtn.click(); });

// öz denetim: her amaç ve gün gerçek ürüne bağlı
for (const [k, v] of Object.entries(AMAC)) console.assert(v[2].length === 3 && v[2].every(id => U[id]), 'amaç eksik ürün', k);
for (const [k, v] of Object.entries(GUN)) console.assert(v.every(id => U[id]), 'gün eksik ürün', k);
