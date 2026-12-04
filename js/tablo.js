// =============================================
// tablo.js - Tur tarihleri ve fiyatları (tarihler-fiyatlar.html)
// =============================================

const tabloGovde = document.getElementById("tabloGovde");
const kayitGovde = document.getElementById("kayitGovde");
const turFiltre = document.getElementById("turFiltre");
const ayFiltre = document.getElementById("ayFiltre");
const sadeceMusait = document.getElementById("sadeceMusait");
const istatistikler = document.getElementById("istatistikler");

// Tüm turların tüm tarihlerini tek bir düz listeye çevir (her satır = 1 tarih)
function satirlariOlustur() {
  const satirlar = [];
  TURLAR.forEach(function (tur) {
    tur.tarihler.forEach(function (t) {
      const dolu = doluKisiSayisi(tur.id, t.baslangic);
      satirlar.push({
        turId: tur.id,
        ad: tur.ad,
        bolge: tur.bolge,
        sure: tur.sure,
        baslangic: t.baslangic,
        bitis: t.bitis,
        fiyat: t.fiyat,
        kontenjan: t.kontenjan,
        kalan: t.kontenjan - dolu
      });
    });
  });
  return satirlar;
}

// ---------- Filtre seçeneklerini doldur ----------
TURLAR.forEach(function (tur) {
  turFiltre.innerHTML += `<option value="${tur.id}">${tur.ad}</option>`;
});

const aylar = [...new Set(satirlariOlustur().map(function (s) { return s.baslangic.slice(0, 7); }))].sort();
aylar.forEach(function (ay) {
  const ad = new Date(ay + "-01T00:00:00").toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
  ayFiltre.innerHTML += `<option value="${ay}">${ad}</option>`;
});

// Detay sayfasından gelinirse o tur seçili gelsin: ?tur=3
if (turBul(urlParametresi("tur"))) turFiltre.value = urlParametresi("tur");

// ---------- Sıralama ----------
let siralamaAlani = "baslangic";
let artan = true;

document.querySelectorAll("th[data-sirala]").forEach(function (th) {
  th.addEventListener("click", function () {
    const alan = th.dataset.sirala;
    artan = siralamaAlani === alan ? !artan : true;
    siralamaAlani = alan;
    tabloyuCiz();
  });
});

// ---------- Ana tablo ----------
function tabloyuCiz() {
  let satirlar = satirlariOlustur();

  if (turFiltre.value !== "Tümü") {
    satirlar = satirlar.filter(function (s) { return s.turId === Number(turFiltre.value); });
  }
  if (ayFiltre.value !== "Tümü") {
    satirlar = satirlar.filter(function (s) { return s.baslangic.startsWith(ayFiltre.value); });
  }
  if (sadeceMusait.checked) {
    satirlar = satirlar.filter(function (s) { return s.kalan > 0; });
  }

  satirlar.sort(function (a, b) {
    let sonuc;
    if (typeof a[siralamaAlani] === "number") sonuc = a[siralamaAlani] - b[siralamaAlani];
    else sonuc = String(a[siralamaAlani]).localeCompare(String(b[siralamaAlani]), "tr");
    return artan ? sonuc : -sonuc;
  });

  if (satirlar.length === 0) {
    tabloGovde.innerHTML = '<tr><td colspan="9" class="bos">Filtreye uygun tarih bulunamadı.</td></tr>';
  } else {
    tabloGovde.innerHTML = satirlar.map(function (s) {
      const oran = Math.round(((s.kontenjan - s.kalan) / s.kontenjan) * 100);
      let durum = '<span class="rozet musait">Müsait</span>';
      if (s.kalan <= 0) durum = '<span class="rozet dolu">Dolu</span>';
      else if (s.kalan <= 5) durum = '<span class="rozet az">Son ' + s.kalan + ' yer</span>';

      return `
        <tr>
          <td><a href="tur-detay.html?id=${s.turId}">${s.ad}</a></td>
          <td>${s.bolge}</td>
          <td>${tarihFormatla(s.baslangic)}</td>
          <td>${tarihFormatla(s.bitis)}</td>
          <td>${s.sure} gün</td>
          <td class="fiyat">${paraFormatla(s.fiyat)}</td>
          <td>
            <div class="doluluk"><div style="width:${oran}%"></div></div>
            <small>${s.kontenjan - s.kalan}/${s.kontenjan}</small>
          </td>
          <td>${durum}</td>
          <td>${s.kalan > 0 ? `<a class="btn btn-kucuk" href="kayit-formu.html?id=${s.turId}&tarih=${s.baslangic}">Kayıt</a>` : ""}</td>
        </tr>`;
    }).join("");
  }

  istatistikleriCiz();
}

// ---------- Özet kartları ----------
function istatistikleriCiz() {
  const satirlar = satirlariOlustur();
  const fiyatlar = satirlar.map(function (s) { return s.fiyat; });
  const kayitlar = kayitlariGetir();

  istatistikler.innerHTML = `
    <div class="istatistik"><span>${TURLAR.length}</span>Farklı Tur</div>
    <div class="istatistik"><span>${satirlar.length}</span>Tur Tarihi</div>
    <div class="istatistik"><span>${paraFormatla(Math.min(...fiyatlar))}</span>En Düşük Fiyat</div>
    <div class="istatistik"><span>${kayitlar.length}</span>Kaydınız</div>
  `;
}

// ---------- Kullanıcının kayıtları (localStorage) ----------
function kayitlariCiz() {
  const kayitlar = kayitlariGetir();
  if (kayitlar.length === 0) {
    kayitGovde.innerHTML =
      '<tr><td colspan="7" class="bos">Henüz kaydınız yok. <a href="index.html">Bir tur seçin</a>.</td></tr>';
    return;
  }
  kayitGovde.innerHTML = kayitlar.map(function (k, i) {
    return `
      <tr>
        <td>${k.adSoyad}</td>
        <td><a href="tur-detay.html?id=${k.turId}">${k.turAdi}</a></td>
        <td>${tarihFormatla(k.tarih)}</td>
        <td>${k.kisiSayisi}</td>
        <td>${k.odaTipi}</td>
        <td class="fiyat">${paraFormatla(k.toplam)}</td>
        <td><button class="btn btn-kucuk btn-sil" data-index="${i}">İptal</button></td>
      </tr>`;
  }).join("");
}

// Kayıt iptali
kayitGovde.addEventListener("click", function (e) {
  if (!e.target.classList.contains("btn-sil")) return;
  if (!confirm("Bu kaydı iptal etmek istediğinize emin misiniz?")) return;
  const kayitlar = kayitlariGetir();
  kayitlar.splice(Number(e.target.dataset.index), 1);
  localStorage.setItem("turKayitlari", JSON.stringify(kayitlar));
  kayitlariCiz();
  tabloyuCiz();
});

turFiltre.addEventListener("change", tabloyuCiz);
ayFiltre.addEventListener("change", tabloyuCiz);
sadeceMusait.addEventListener("change", tabloyuCiz);

tabloyuCiz();
kayitlariCiz();

// ---------- Fotoğraf kaynakları ----------
document.getElementById("krediler").innerHTML = FOTO_KREDILERI.map(function (k) {
  return `<li>${k.aciklama}: <a href="${k.kaynak}" target="_blank" rel="noopener">${k.yazar}</a>, ${k.lisans}, Wikimedia Commons</li>`;
}).join("");
