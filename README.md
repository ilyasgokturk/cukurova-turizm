# Çukurova Turizm – Seyahat Acentesi Sitesi

CEN227 Internet Programming Midterm Project

Birbirine bağlı dört sayfadan oluşan bir seyahat acentesi web sitesi. HTML, CSS ve saf JavaScript ile yapılmıştır.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Liste | `index.html` | Turlar (arama, kategori filtresi, sıralama) |
| Detay | `tur-detay.html` | Tur detayı ve gün gün program |
| Form | `kayit-formu.html` | Tur kayıt formu (JavaScript ile doğrulama) |
| Tablo | `tarihler-fiyatlar.html` | Tur tarihleri ve fiyatları, kayıtlarım |

## Sayfalar arası veri aktarımı

- Seçilen tur ve tarih URL parametresi ile taşınır: `tur-detay.html?id=3`, `kayit-formu.html?id=3&tarih=2027-07-15`
- Yapılan kayıtlar `localStorage` içinde saklanır; kontenjanlar ve tablo buna göre güncellenir.

## Çalıştırma

`index.html` dosyasını tarayıcıda açmanız yeterlidir.

## Dosya yapısı

```
index.html
tur-detay.html
kayit-formu.html
tarihler-fiyatlar.html
css/style.css
js/data.js     -> tur verileri ve ortak fonksiyonlar
js/turlar.js   -> liste sayfası
js/detay.js    -> detay sayfası
js/form.js     -> form ve doğrulama
js/tablo.js    -> tablo sayfası
```

## Fotoğraf kaynakları

Tüm fotoğraflar [Wikimedia Commons](https://commons.wikimedia.org)'tan alınmıştır. Yazar ve lisans bilgileri `js/data.js` içindeki `FOTO_KREDILERI` listesinde ve "Tarihler & Fiyatlar" sayfasının altında yer alır.
