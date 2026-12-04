// =============================================
// data.js - Tüm sayfaların kullandığı tur verileri
// =============================================

const TURLAR = [
  {
    id: 1,
    resimler: [
      { src: "images/kapadokya-1.jpg", alt: "Göreme üzerinde sıcak hava balonları" },
      { src: "images/kapadokya-2.jpg", alt: "Kızıl Vadi ve balon" }
    ],
    ad: "Kapadokya Balon Turu",
    bolge: "İç Anadolu",
    kategori: "Kültür",
    sure: 3,
    fiyat: 7500,
    emoji: "🎈",
    renk: "linear-gradient(135deg, #f6a04d, #e2574c)",
    kisaAciklama: "Peri bacaları, yeraltı şehirleri ve gün doğumunda balon keyfi.",
    aciklama:
      "Kapadokya'nın eşsiz doğasını 3 gün boyunca keşfedin. Göreme Açık Hava Müzesi, Derinkuyu Yeraltı Şehri ve Uçhisar Kalesi'ni ziyaret ederken gün doğumunda sıcak hava balonuyla unutulmaz bir deneyim yaşayın.",
    dahil: ["2 gece mağara otel konaklama", "Sabah kahvaltıları", "Balon turu", "Profesyonel rehber", "Müze giriş ücretleri"],
    haric: ["Öğle ve akşam yemekleri", "Kişisel harcamalar"],
    program: [
      { gun: 1, baslik: "Varış ve Göreme", aciklama: "Otele yerleşme, Göreme Açık Hava Müzesi ve Paşabağ vadisi gezisi." },
      { gun: 2, baslik: "Balon ve Yeraltı Şehri", aciklama: "Gün doğumunda balon turu, ardından Derinkuyu Yeraltı Şehri ve Ihlara Vadisi yürüyüşü." },
      { gun: 3, baslik: "Uçhisar ve Dönüş", aciklama: "Uçhisar Kalesi, Avanos çömlek atölyesi ziyareti ve dönüş." }
    ],
    tarihler: [
      { baslangic: "2027-03-12", bitis: "2027-03-14", fiyat: 7500, kontenjan: 20 },
      { baslangic: "2027-04-09", bitis: "2027-04-11", fiyat: 8200, kontenjan: 15 },
      { baslangic: "2027-05-21", bitis: "2027-05-23", fiyat: 8900, kontenjan: 25 }
    ]
  },
  {
    id: 2,
    resimler: [
      { src: "images/pamukkale-1.jpg", alt: "Pamukkale travertenleri" },
      { src: "images/pamukkale-2.jpg", alt: "Efes Celsus Kütüphanesi" }
    ],
    ad: "Pamukkale & Efes Turu",
    bolge: "Ege",
    kategori: "Tarih",
    sure: 4,
    fiyat: 9200,
    emoji: "🏛️",
    renk: "linear-gradient(135deg, #5ec2d6, #2f6fd1)",
    kisaAciklama: "Beyaz travertenler, Hierapolis ve antik Efes kenti.",
    aciklama:
      "Pamukkale'nin bembeyaz travertenlerinde yürüyüş, Hierapolis antik kenti ve Kleopatra havuzu. Ardından dünyanın en iyi korunmuş antik kentlerinden Efes ve Meryem Ana Evi ziyareti.",
    dahil: ["3 gece otel konaklama", "Yarım pansiyon", "Klimalı otobüs ile ulaşım", "Rehberlik hizmeti"],
    haric: ["Kleopatra havuzu girişi", "Öğle yemekleri"],
    program: [
      { gun: 1, baslik: "Denizli'ye Varış", aciklama: "Otele yerleşme ve termal havuzlarda dinlenme." },
      { gun: 2, baslik: "Pamukkale", aciklama: "Travertenler, Hierapolis antik kenti ve müze ziyareti." },
      { gun: 3, baslik: "Efes", aciklama: "Efes antik kenti, Celsus Kütüphanesi ve Meryem Ana Evi." },
      { gun: 4, baslik: "Şirince ve Dönüş", aciklama: "Şirince köyü gezisi, şarap tadımı ve dönüş." }
    ],
    tarihler: [
      { baslangic: "2027-04-02", bitis: "2027-04-05", fiyat: 9200, kontenjan: 30 },
      { baslangic: "2027-05-07", bitis: "2027-05-10", fiyat: 9800, kontenjan: 30 },
      { baslangic: "2027-09-17", bitis: "2027-09-20", fiyat: 9500, kontenjan: 25 }
    ]
  },
  {
    id: 3,
    resimler: [
      { src: "images/karadeniz-1.jpg", alt: "Uzungöl" },
      { src: "images/karadeniz-2.jpg", alt: "Ayder Yaylası" }
    ],
    ad: "Karadeniz Yaylaları",
    bolge: "Karadeniz",
    kategori: "Doğa",
    sure: 5,
    fiyat: 11400,
    emoji: "🌲",
    renk: "linear-gradient(135deg, #5bbf7a, #1f7a4d)",
    kisaAciklama: "Uzungöl, Ayder, Sümela Manastırı ve yeşilin her tonu.",
    aciklama:
      "Karadeniz'in yemyeşil yaylalarında 5 günlük doğa turu. Uzungöl, Ayder Yaylası, Zil Kale ve Sümela Manastırı'nı görecek, yöresel lezzetleri tadacaksınız.",
    dahil: ["4 gece otel konaklama", "Sabah ve akşam yemekleri", "Yayla transferleri", "Rehberlik hizmeti"],
    haric: ["Uçak bileti", "Müze girişleri"],
    program: [
      { gun: 1, baslik: "Trabzon", aciklama: "Havalimanında karşılama, Boztepe ve şehir turu." },
      { gun: 2, baslik: "Sümela ve Uzungöl", aciklama: "Sümela Manastırı ziyareti, öğleden sonra Uzungöl." },
      { gun: 3, baslik: "Ayder Yaylası", aciklama: "Ayder'e geçiş, kaplıca ve yayla yürüyüşü." },
      { gun: 4, baslik: "Zil Kale ve Fırtına Vadisi", aciklama: "Fırtına Deresi kenarında rafting (isteğe bağlı) ve Zil Kale." },
      { gun: 5, baslik: "Rize ve Dönüş", aciklama: "Çay bahçesi ziyareti ve havalimanına transfer." }
    ],
    tarihler: [
      { baslangic: "2027-06-10", bitis: "2027-06-14", fiyat: 11400, kontenjan: 20 },
      { baslangic: "2027-07-15", bitis: "2027-07-19", fiyat: 12600, kontenjan: 20 },
      { baslangic: "2027-08-19", bitis: "2027-08-23", fiyat: 12600, kontenjan: 18 }
    ]
  },
  {
    id: 4,
    resimler: [
      { src: "images/mardin-1.jpg", alt: "Eski Mardin" },
      { src: "images/mardin-2.jpg", alt: "Mardin manzarası" }
    ],
    ad: "Mardin & Midyat Turu",
    bolge: "Güneydoğu Anadolu",
    kategori: "Kültür",
    sure: 3,
    fiyat: 6800,
    emoji: "🕌",
    renk: "linear-gradient(135deg, #d9b27c, #9a6a3a)",
    kisaAciklama: "Taş evler, tarihi çarşılar ve Mezopotamya manzarası.",
    aciklama:
      "Taş mimarisiyle büyüleyen Mardin, Midyat'ın telkari ustaları ve Dara Antik Kenti. Mezopotamya ovasına karşı gün batımı ve yöresel mutfak sizi bekliyor.",
    dahil: ["2 gece butik otel", "Sabah kahvaltıları", "Bölge içi ulaşım", "Rehberlik hizmeti"],
    haric: ["Uçak bileti", "Akşam yemekleri"],
    program: [
      { gun: 1, baslik: "Eski Mardin", aciklama: "Kasımiye Medresesi, Ulu Cami ve tarihi çarşı gezisi." },
      { gun: 2, baslik: "Midyat ve Mor Gabriel", aciklama: "Midyat konakları, telkari atölyesi ve Mor Gabriel Manastırı." },
      { gun: 3, baslik: "Dara Antik Kenti", aciklama: "Dara antik kenti ziyareti ve dönüş." }
    ],
    tarihler: [
      { baslangic: "2027-03-26", bitis: "2027-03-28", fiyat: 6800, kontenjan: 16 },
      { baslangic: "2027-10-08", bitis: "2027-10-10", fiyat: 7200, kontenjan: 16 }
    ]
  },
  {
    id: 5,
    resimler: [
      { src: "images/bodrum-1.jpg", alt: "Bodrum Kalesi" },
      { src: "images/bodrum-2.jpg", alt: "Koyda demirli gulet" }
    ],
    ad: "Bodrum Mavi Yolculuk",
    bolge: "Ege",
    kategori: "Deniz",
    sure: 6,
    fiyat: 18500,
    emoji: "⛵",
    renk: "linear-gradient(135deg, #4fc3f7, #1a4f8b)",
    kisaAciklama: "Gulet teknesiyle koy koy Ege'nin turkuaz suları.",
    aciklama:
      "Bodrum'dan başlayan 6 günlük mavi yolculukta Gökova Körfezi'nin saklı koylarını keşfedin. Her gün farklı bir koyda yüzme, şnorkel ve teknede taze deniz ürünleri.",
    dahil: ["5 gece kabinli gulet konaklama", "Tam pansiyon", "Kaptan ve mürettebat", "Şnorkel ekipmanı"],
    haric: ["İçecekler", "Marina giriş ücretleri"],
    program: [
      { gun: 1, baslik: "Bodrum Marina", aciklama: "Tekneye biniş ve Orak Adası'na seyir." },
      { gun: 2, baslik: "Cedrus Adası", aciklama: "Kleopatra Plajı ve antik kalıntılar." },
      { gun: 3, baslik: "English Harbour", aciklama: "Yüzme molaları ve koyda gece konaklaması." },
      { gun: 4, baslik: "Sedir Koyu", aciklama: "Şnorkel ve doğa yürüyüşü." },
      { gun: 5, baslik: "Akyaka", aciklama: "Azmak nehri gezisi ve köy ziyareti." },
      { gun: 6, baslik: "Bodrum'a Dönüş", aciklama: "Kahvaltı sonrası marinaya dönüş." }
    ],
    tarihler: [
      { baslangic: "2027-06-05", bitis: "2027-06-10", fiyat: 18500, kontenjan: 12 },
      { baslangic: "2027-07-03", bitis: "2027-07-08", fiyat: 21000, kontenjan: 12 },
      { baslangic: "2027-08-07", bitis: "2027-08-12", fiyat: 21000, kontenjan: 12 }
    ]
  },
  {
    id: 6,
    resimler: [
      { src: "images/roma-1.jpg", alt: "Kolezyum, Roma" },
      { src: "images/roma-2.jpg", alt: "Floransa Duomo" }
    ],
    ad: "Roma & Floransa",
    bolge: "Yurt Dışı - İtalya",
    kategori: "Yurt Dışı",
    sure: 5,
    fiyat: 32000,
    emoji: "🍝",
    renk: "linear-gradient(135deg, #c86dd7, #3023ae)",
    kisaAciklama: "Kolezyum, Vatikan, Rönesans sanatı ve İtalyan mutfağı.",
    aciklama:
      "İtalya'nın iki büyük şehrinde 5 gün. Roma'da Kolezyum ve Vatikan, Floransa'da Uffizi Galerisi ve Duomo. Toskana'da bir öğleden sonra ve yerel lezzetler.",
    dahil: ["Gidiş-dönüş uçak bileti", "4 gece 4* otel", "Sabah kahvaltıları", "Hızlı tren bileti", "Türkçe rehber"],
    haric: ["Vize ücreti", "Müze girişleri", "Şehir vergileri"],
    program: [
      { gun: 1, baslik: "Roma'ya Varış", aciklama: "Otele transfer ve akşam Trevi Çeşmesi yürüyüşü." },
      { gun: 2, baslik: "Antik Roma", aciklama: "Kolezyum, Roma Forumu ve Pantheon." },
      { gun: 3, baslik: "Vatikan", aciklama: "Vatikan Müzeleri, Sistine Şapeli ve St. Peter Bazilikası." },
      { gun: 4, baslik: "Floransa", aciklama: "Hızlı trenle Floransa, Duomo ve Ponte Vecchio." },
      { gun: 5, baslik: "Uffizi ve Dönüş", aciklama: "Uffizi Galerisi ziyareti ve havalimanına transfer." }
    ],
    tarihler: [
      { baslangic: "2027-04-21", bitis: "2027-04-25", fiyat: 32000, kontenjan: 25 },
      { baslangic: "2027-09-29", bitis: "2027-10-03", fiyat: 34500, kontenjan: 25 }
    ]
  }
];

// ---------- Yardımcı fonksiyonlar (tüm sayfalar kullanır) ----------

// id'ye göre tur bulur
function turBul(id) {
  return TURLAR.find(function (tur) {
    return tur.id === Number(id);
  });
}

// 7500 -> "7.500 ₺"
function paraFormatla(sayi) {
  return sayi.toLocaleString("tr-TR") + " ₺";
}

// "2027-03-12" -> "12 Mart 2027"
function tarihFormatla(tarihStr) {
  const tarih = new Date(tarihStr + "T00:00:00");
  return tarih.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

// URL'deki parametreyi okur: tur-detay.html?id=3 -> "3"
function urlParametresi(ad) {
  return new URLSearchParams(window.location.search).get(ad);
}

// localStorage'daki kayıtları getirir
function kayitlariGetir() {
  return JSON.parse(localStorage.getItem("turKayitlari")) || [];
}

// Belirli bir tur + tarih için yapılmış toplam kişi sayısı
function doluKisiSayisi(turId, baslangic) {
  return kayitlariGetir()
    .filter(function (k) {
      return k.turId === Number(turId) && k.tarih === baslangic;
    })
    .reduce(function (toplam, k) {
      return toplam + k.kisiSayisi;
    }, 0);
}

// Fotoğraf kaynakları (Wikimedia Commons) - lisanslar yazar adı belirtilmesini gerektirir
const FOTO_KREDILERI = [
  { dosya: "kapadokya-1.jpg", aciklama: "Göreme üzerinde sıcak hava balonları", yazar: "Adam Jones from Kelowna, BC, Canada", lisans: "CC BY-SA 2.0", kaynak: "https://commons.wikimedia.org/wiki/File:Balloons_in_Flight_over_Goreme_-_Cappadocia_-_Turkey_-_02_(5761025929).jpg" },
  { dosya: "kapadokya-2.jpg", aciklama: "Kızıl Vadi ve balon", yazar: "Aquinoxmedia", lisans: "CC BY-SA 4.0", kaynak: "https://commons.wikimedia.org/wiki/File:Cappadocia_Goreme_red_valley_cave_with_balloon_in_background.jpg" },
  { dosya: "pamukkale-1.jpg", aciklama: "Pamukkale travertenleri", yazar: "A.Savin", lisans: "FAL", kaynak: "https://commons.wikimedia.org/wiki/File:TR_Pamukkale_White_Terraces_asv2020-02_img16.jpg" },
  { dosya: "pamukkale-2.jpg", aciklama: "Efes Celsus Kütüphanesi", yazar: "Bernard Gagnon", lisans: "CC BY-SA 3.0", kaynak: "https://commons.wikimedia.org/wiki/File:Ephesus_-_Celsus_Library.jpg" },
  { dosya: "karadeniz-1.jpg", aciklama: "Uzungöl", yazar: "Hamdigumus", lisans: "CC0", kaynak: "https://commons.wikimedia.org/wiki/File:Uzung%C3%B6l,_Trabzon_2014.jpg" },
  { dosya: "karadeniz-2.jpg", aciklama: "Ayder Yaylası", yazar: "Dr. Zeynel Cebeci", lisans: "CC BY-SA 3.0", kaynak: "https://commons.wikimedia.org/wiki/File:Ayder_Plateau_@_Rize-Turkey.JPG" },
  { dosya: "mardin-1.jpg", aciklama: "Eski Mardin", yazar: "Radosław Botev", lisans: "CC BY 3.0 pl", kaynak: "https://commons.wikimedia.org/wiki/File:Mardin_old_city.jpg" },
  { dosya: "mardin-2.jpg", aciklama: "Mardin manzarası", yazar: "Adam Jones from Kelowna, BC, Canada", lisans: "CC BY-SA 2.0", kaynak: "https://commons.wikimedia.org/wiki/File:Old_City_View_with_Birds_Swooping_-_Mardin_-_Turkey_(5789547856).jpg" },
  { dosya: "bodrum-1.jpg", aciklama: "Bodrum Kalesi", yazar: "David Broad", lisans: "CC BY 3.0", kaynak: "https://commons.wikimedia.org/wiki/File:Bodrum_Turkey_-_Castle_of_St._Peter_-_panoramio.jpg" },
  { dosya: "bodrum-2.jpg", aciklama: "Koyda demirli gulet", yazar: "Chris Mitchell", lisans: "CC BY-SA 4.0", kaynak: "https://commons.wikimedia.org/wiki/File:Bodrum_02.jpg" },
  { dosya: "roma-1.jpg", aciklama: "Kolezyum, Roma", yazar: "Diliff", lisans: "CC BY-SA 2.5", kaynak: "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg" },
  { dosya: "roma-2.jpg", aciklama: "Floransa Duomo", yazar: "Petar Milošević", lisans: "CC BY-SA 4.0", kaynak: "https://commons.wikimedia.org/wiki/File:Florence_Duomo_from_Michelangelo_hill.jpg" }
];
