// =============================================
// detay.js - Tur detayı ve programı (tur-detay.html)
// Seçilen tur URL'den gelir: tur-detay.html?id=3
// =============================================

const detayAlani = document.getElementById("turDetay");
const tur = turBul(urlParametresi("id"));

if (!tur) {
  detayAlani.innerHTML = `
    <div class="bos">
      <h2>Tur bulunamadı</h2>
      <p>Lütfen <a href="index.html">tur listesinden</a> bir tur seçin.</p>
    </div>`;
} else {
  document.title = tur.ad + " | Çukurova Turizm";

  // Dahil / hariç listeleri
  const dahilHTML = tur.dahil.map(function (m) { return "<li>✅ " + m + "</li>"; }).join("");
  const haricHTML = tur.haric.map(function (m) { return "<li>❌ " + m + "</li>"; }).join("");

  // Gün gün program (zaman çizelgesi)
  const programHTML = tur.program.map(function (p) {
    return `
      <div class="program-gun">
        <div class="gun-no">${p.gun}. Gün</div>
        <div class="gun-icerik">
          <h4>${p.baslik}</h4>
          <p>${p.aciklama}</p>
        </div>
      </div>`;
  }).join("");

  // Fotoğraf galerisi
  const galeriHTML = tur.resimler.map(function (r, i) {
    return `<figure><img src="${r.src}" alt="${r.alt}" data-index="${i}"><figcaption>${r.alt}</figcaption></figure>`;
  }).join("");

  // Yaklaşan tarihler - her biri forma tur ve tarih bilgisini taşır
  const tarihHTML = tur.tarihler.map(function (t) {
    const kalan = t.kontenjan - doluKisiSayisi(tur.id, t.baslangic);
    return `
      <li>
        <span>📅 ${tarihFormatla(t.baslangic)} – ${tarihFormatla(t.bitis)}</span>
        <strong>${paraFormatla(t.fiyat)}</strong>
        <span class="${kalan > 0 ? "musait" : "dolu"}">${kalan > 0 ? kalan + " kişilik yer" : "Dolu"}</span>
        ${kalan > 0
          ? `<a class="btn btn-kucuk" href="kayit-formu.html?id=${tur.id}&tarih=${t.baslangic}">Kayıt Ol</a>`
          : ""}
      </li>`;
  }).join("");

  detayAlani.innerHTML = `
    <section class="detay-ust" style="background-image:linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.1)), url('${tur.resimler[0].src}')">
      <div>
        <span class="etiket">${tur.kategori}</span>
        <h1>${tur.ad}</h1>
        <p>📍 ${tur.bolge} · 🕒 ${tur.sure} gün / ${tur.sure - 1} gece</p>
      </div>
    </section>

    <div class="detay-duzen">
      <div>
        <section class="kutu">
          <h2>Tur Hakkında</h2>
          <p>${tur.aciklama}</p>
        </section>

        <section class="kutu">
          <h2>Fotoğraflar</h2>
          <div class="galeri">${galeriHTML}</div>
        </section>

        <section class="kutu">
          <h2>Tur Programı</h2>
          <div class="program">${programHTML}</div>
        </section>

        <section class="kutu iki-sutun">
          <div><h3>Fiyata Dahil</h3><ul class="liste">${dahilHTML}</ul></div>
          <div><h3>Fiyata Dahil Değil</h3><ul class="liste">${haricHTML}</ul></div>
        </section>
      </div>

      <aside class="kutu yan-kutu">
        <small>Kişi başı</small>
        <div class="buyuk-fiyat">${paraFormatla(tur.fiyat)}'den</div>
        <h3>Tur Tarihleri</h3>
        <ul class="tarih-listesi">${tarihHTML}</ul>
        <a href="kayit-formu.html?id=${tur.id}" class="btn btn-buyuk">Hemen Kayıt Ol</a>
        <a href="tarihler-fiyatlar.html?tur=${tur.id}" class="ikincil-link">Tüm tarih ve fiyatları gör →</a>
      </aside>
    </div>
  `;
}

// ---------- Lightbox: fotoğrafa tıklayınca büyük göster ----------
if (tur) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox gizli";
  lightbox.innerHTML = `
    <button class="lb-kapat" aria-label="Kapat">✕</button>
    <button class="lb-ok lb-onceki" aria-label="Önceki">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-ok lb-sonraki" aria-label="Sonraki">›</button>`;
  document.body.appendChild(lightbox);

  let aktif = 0;
  function goster(i) {
    aktif = (i + tur.resimler.length) % tur.resimler.length;
    lightbox.querySelector("img").src = tur.resimler[aktif].src;
    lightbox.querySelector("img").alt = tur.resimler[aktif].alt;
    lightbox.querySelector("figcaption").textContent = tur.resimler[aktif].alt;
    lightbox.classList.remove("gizli");
  }
  function kapat() { lightbox.classList.add("gizli"); }

  document.querySelector(".galeri").addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") goster(Number(e.target.dataset.index));
  });
  lightbox.querySelector(".lb-kapat").addEventListener("click", kapat);
  lightbox.querySelector(".lb-onceki").addEventListener("click", function () { goster(aktif - 1); });
  lightbox.querySelector(".lb-sonraki").addEventListener("click", function () { goster(aktif + 1); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) kapat(); });
  document.addEventListener("keydown", function (e) {
    if (lightbox.classList.contains("gizli")) return;
    if (e.key === "Escape") kapat();
    if (e.key === "ArrowLeft") goster(aktif - 1);
    if (e.key === "ArrowRight") goster(aktif + 1);
  });
}
