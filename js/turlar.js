// =============================================
// turlar.js - Liste sayfası (index.html)
// =============================================

const turListesi = document.getElementById("turListesi");
const aramaKutusu = document.getElementById("aramaKutusu");
const kategoriSecimi = document.getElementById("kategoriSecimi");
const siralama = document.getElementById("siralama");
const sonucSayisi = document.getElementById("sonucSayisi");

// Kategori seçeneklerini verilerden otomatik oluştur
const kategoriler = [...new Set(TURLAR.map(function (t) { return t.kategori; }))];
kategoriler.forEach(function (kategori) {
  const option = document.createElement("option");
  option.value = kategori;
  option.textContent = kategori;
  kategoriSecimi.appendChild(option);
});

// Bir tur için kart HTML'i oluşturur
function kartOlustur(tur) {
  const kart = document.createElement("article");
  kart.className = "tur-kart";
  kart.innerHTML = `
    <div class="kart-gorsel" style="background:${tur.renk}">
      <img src="${tur.resimler[0].src}" alt="${tur.resimler[0].alt}" loading="lazy">
      <span class="etiket">${tur.kategori}</span>
    </div>
    <div class="kart-icerik">
      <h3>${tur.ad}</h3>
      <p class="kart-bolge">📍 ${tur.bolge} · 🕒 ${tur.sure} gün</p>
      <p>${tur.kisaAciklama}</p>
      <div class="kart-alt">
        <div>
          <small>Kişi başı</small>
          <strong>${paraFormatla(tur.fiyat)}'den</strong>
        </div>
        <a href="tur-detay.html?id=${tur.id}" class="btn">Detayları Gör</a>
      </div>
    </div>
  `;
  return kart;
}

// Filtre ve sıralamaya göre listeyi yeniden çizer
function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr-TR");
  const kategori = kategoriSecimi.value;

  let sonuc = TURLAR.filter(function (tur) {
    const isimUygun =
      tur.ad.toLocaleLowerCase("tr-TR").includes(aranan) ||
      tur.bolge.toLocaleLowerCase("tr-TR").includes(aranan);
    const kategoriUygun = kategori === "Tümü" || tur.kategori === kategori;
    return isimUygun && kategoriUygun;
  });

  if (siralama.value === "fiyatArtan") sonuc.sort(function (a, b) { return a.fiyat - b.fiyat; });
  if (siralama.value === "fiyatAzalan") sonuc.sort(function (a, b) { return b.fiyat - a.fiyat; });
  if (siralama.value === "sure") sonuc.sort(function (a, b) { return a.sure - b.sure; });

  turListesi.innerHTML = "";
  if (sonuc.length === 0) {
    turListesi.innerHTML = '<p class="bos">Aramanıza uygun tur bulunamadı.</p>';
  } else {
    sonuc.forEach(function (tur) {
      turListesi.appendChild(kartOlustur(tur));
    });
  }
  sonucSayisi.textContent = sonuc.length + " tur listeleniyor";
}

aramaKutusu.addEventListener("input", listeyiGuncelle);
kategoriSecimi.addEventListener("change", listeyiGuncelle);
siralama.addEventListener("change", listeyiGuncelle);

listeyiGuncelle();
