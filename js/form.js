// =============================================
// form.js - Tur kayıt formu ve doğrulama (kayit-formu.html)
// Detay sayfasından gelinirse tur ve tarih otomatik seçilir:
// kayit-formu.html?id=2&tarih=2027-04-02
// =============================================

const form = document.getElementById("kayitFormu");
const turSecim = document.getElementById("tur");
const tarihSecim = document.getElementById("tarih");
const kisiInput = document.getElementById("kisiSayisi");
const ozetKutu = document.getElementById("ozetKutu");
const basariMesaji = document.getElementById("basariMesaji");

// Oda tipine göre kişi başı ek ücret / indirim
const ODA_FARKI = { "Tek Kişilik": 1500, "Çift Kişilik": 0, "Üç Kişilik": -500 };

// ---------- Tur seçeneklerini doldur ----------
TURLAR.forEach(function (tur) {
  const option = document.createElement("option");
  option.value = tur.id;
  option.textContent = tur.ad;
  turSecim.appendChild(option);
});

// Seçilen tura göre tarih seçeneklerini doldur
function tarihleriDoldur() {
  const tur = turBul(turSecim.value);
  tarihSecim.innerHTML = "";

  if (!tur) {
    tarihSecim.innerHTML = '<option value="">-- Önce tur seçiniz --</option>';
    tarihSecim.disabled = true;
    return;
  }

  tarihSecim.disabled = false;
  tarihSecim.innerHTML = '<option value="">-- Tarih seçiniz --</option>';
  tur.tarihler.forEach(function (t) {
    const kalan = t.kontenjan - doluKisiSayisi(tur.id, t.baslangic);
    const option = document.createElement("option");
    option.value = t.baslangic;
    option.textContent =
      tarihFormatla(t.baslangic) + " – " + paraFormatla(t.fiyat) +
      (kalan > 0 ? " (" + kalan + " yer)" : " (DOLU)");
    option.disabled = kalan <= 0;
    tarihSecim.appendChild(option);
  });
}

// ---------- Sayfalar arası veri: URL parametrelerini oku ----------
const gelenId = urlParametresi("id");
const gelenTarih = urlParametresi("tarih");
if (turBul(gelenId)) {
  turSecim.value = gelenId;
  tarihleriDoldur();
  if (gelenTarih) tarihSecim.value = gelenTarih;
}

// ---------- Canlı özet ----------
function secilenOdaTipi() {
  const secili = document.querySelector('input[name="odaTipi"]:checked');
  return secili ? secili.value : null;
}

function toplamHesapla() {
  const tur = turBul(turSecim.value);
  if (!tur || !tarihSecim.value) return null;
  const tarih = tur.tarihler.find(function (t) { return t.baslangic === tarihSecim.value; });
  const kisi = Number(kisiInput.value) || 0;
  const kisiBasi = tarih.fiyat + (ODA_FARKI[secilenOdaTipi()] || 0);
  return { tur: tur, tarih: tarih, kisi: kisi, kisiBasi: kisiBasi, toplam: kisiBasi * kisi };
}

function ozetiGuncelle() {
  const h = toplamHesapla();
  if (!h) {
    ozetKutu.innerHTML = '<h3>Rezervasyon Özeti</h3><p class="bos">Tur ve tarih seçtiğinizde özet burada görünecek.</p>';
    return;
  }
  ozetKutu.innerHTML = `
    <h3>Rezervasyon Özeti</h3>
    <img class="ozet-gorsel" src="${h.tur.resimler[0].src}" alt="${h.tur.resimler[0].alt}">
    <p><strong>${h.tur.ad}</strong></p>
    <p>📅 ${tarihFormatla(h.tarih.baslangic)} – ${tarihFormatla(h.tarih.bitis)}</p>
    <p>🛏️ ${secilenOdaTipi()}</p>
    <hr>
    <p class="ozet-satir"><span>Kişi başı</span><span>${paraFormatla(h.kisiBasi)}</span></p>
    <p class="ozet-satir"><span>Kişi sayısı</span><span>× ${h.kisi}</span></p>
    <p class="ozet-satir toplam"><span>Toplam</span><span>${paraFormatla(h.toplam)}</span></p>
  `;
}

turSecim.addEventListener("change", function () { tarihleriDoldur(); ozetiGuncelle(); });
form.addEventListener("input", ozetiGuncelle);
form.addEventListener("change", ozetiGuncelle);
ozetiGuncelle();

// ---------- Form doğrulama ----------
function hataGoster(input, mesaj) {
  const grup = input.closest(".form-grup");
  grup.classList.add("gecersiz");
  grup.querySelector(".hata").textContent = mesaj;
}

function hataTemizle(input) {
  const grup = input.closest(".form-grup");
  grup.classList.remove("gecersiz");
  grup.querySelector(".hata").textContent = "";
}

// T.C. kimlik numarası algoritma kontrolü
function tcGecerliMi(tc) {
  if (!/^[1-9][0-9]{10}$/.test(tc)) return false;
  const d = tc.split("").map(Number);
  const tekler = d[0] + d[2] + d[4] + d[6] + d[8];
  const ciftler = d[1] + d[3] + d[5] + d[7];
  const hane10 = ((tekler * 7 - ciftler) % 10 + 10) % 10;
  const hane11 = d.slice(0, 10).reduce(function (a, b) { return a + b; }, 0) % 10;
  return d[9] === hane10 && d[10] === hane11;
}

function yasHesapla(dogumStr) {
  const dogum = new Date(dogumStr);
  const bugun = new Date();
  let yas = bugun.getFullYear() - dogum.getFullYear();
  const ayFarki = bugun.getMonth() - dogum.getMonth();
  if (ayFarki < 0 || (ayFarki === 0 && bugun.getDate() < dogum.getDate())) yas--;
  return yas;
}

function formuDogrula() {
  let gecerli = true;
  const alanlar = {
    tur: turSecim,
    tarih: tarihSecim,
    kisi: kisiInput,
    ad: document.getElementById("ad"),
    soyad: document.getElementById("soyad"),
    tc: document.getElementById("tc"),
    dogum: document.getElementById("dogumTarihi"),
    eposta: document.getElementById("eposta"),
    telefon: document.getElementById("telefon"),
    sozlesme: document.getElementById("sozlesme")
  };

  // Önce tüm hataları temizle
  Object.values(alanlar).forEach(hataTemizle);

  function hata(input, mesaj) { hataGoster(input, mesaj); gecerli = false; }

  if (!alanlar.tur.value) hata(alanlar.tur, "Lütfen bir tur seçin.");
  if (!alanlar.tarih.value) hata(alanlar.tarih, "Lütfen bir tarih seçin.");

  const kisi = Number(alanlar.kisi.value);
  if (!Number.isInteger(kisi) || kisi < 1 || kisi > 10) {
    hata(alanlar.kisi, "Kişi sayısı 1 ile 10 arasında olmalı.");
  } else if (alanlar.tur.value && alanlar.tarih.value) {
    const tur = turBul(alanlar.tur.value);
    const t = tur.tarihler.find(function (x) { return x.baslangic === alanlar.tarih.value; });
    const kalan = t.kontenjan - doluKisiSayisi(tur.id, t.baslangic);
    if (kisi > kalan) hata(alanlar.kisi, "Bu tarihte yalnızca " + kalan + " kişilik yer kaldı.");
  }

  const isimRegex = /^[a-zA-ZçÇğĞıİöÖşŞüÜ\s]{2,30}$/;
  if (!isimRegex.test(alanlar.ad.value.trim())) hata(alanlar.ad, "Ad en az 2 harf olmalı, rakam içermemeli.");
  if (!isimRegex.test(alanlar.soyad.value.trim())) hata(alanlar.soyad, "Soyad en az 2 harf olmalı, rakam içermemeli.");

  if (!tcGecerliMi(alanlar.tc.value.trim())) hata(alanlar.tc, "Geçerli bir T.C. kimlik numarası girin.");

  if (!alanlar.dogum.value) {
    hata(alanlar.dogum, "Doğum tarihinizi girin.");
  } else if (yasHesapla(alanlar.dogum.value) < 18) {
    hata(alanlar.dogum, "Kayıt yapan kişi 18 yaşından büyük olmalı.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(alanlar.eposta.value.trim())) {
    hata(alanlar.eposta, "Geçerli bir e-posta adresi girin.");
  }

  const telefon = alanlar.telefon.value.replace(/\s/g, "");
  if (!/^05\d{9}$/.test(telefon)) hata(alanlar.telefon, "Telefon 05XX XXX XX XX formatında olmalı.");

  if (!alanlar.sozlesme.checked) hata(alanlar.sozlesme, "Devam etmek için sözleşmeyi kabul edin.");

  return gecerli;
}

// ---------- Gönderim ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!formuDogrula()) {
    const ilkHata = document.querySelector(".gecersiz");
    if (ilkHata) ilkHata.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const h = toplamHesapla();
  const kayit = {
    kayitNo: "GZ" + Date.now().toString().slice(-6),
    turId: h.tur.id,
    turAdi: h.tur.ad,
    tarih: h.tarih.baslangic,
    kisiSayisi: h.kisi,
    odaTipi: secilenOdaTipi(),
    adSoyad: document.getElementById("ad").value.trim() + " " + document.getElementById("soyad").value.trim(),
    eposta: document.getElementById("eposta").value.trim(),
    toplam: h.toplam
  };

  // Kaydı localStorage'a ekle -> tablo sayfasında görünür
  const kayitlar = kayitlariGetir();
  kayitlar.push(kayit);
  localStorage.setItem("turKayitlari", JSON.stringify(kayitlar));

  basariMesaji.innerHTML = `
    <h2>🎉 Kaydınız alındı!</h2>
    <p>Sayın <strong>${kayit.adSoyad}</strong>, <strong>${kayit.turAdi}</strong> turu için
    ${tarihFormatla(kayit.tarih)} tarihli kaydınız oluşturuldu.</p>
    <p>Kayıt No: <strong>${kayit.kayitNo}</strong> · Toplam: <strong>${paraFormatla(kayit.toplam)}</strong></p>
    <a href="tarihler-fiyatlar.html" class="btn">Kayıtlarımı Gör</a>
    <a href="index.html" class="btn btn-ikincil">Diğer Turlar</a>
  `;
  basariMesaji.classList.remove("gizli");
  form.reset();
  tarihleriDoldur();
  ozetiGuncelle();
  basariMesaji.scrollIntoView({ behavior: "smooth" });
});
