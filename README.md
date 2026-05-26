# TuanaAydogan_251109095_WebProjesi

## Proje Bilgileri

Bu proje, CPP102 Web Programlama dersi için hazırlanmış bir fullstack web uygulamasıdır.

- Proje konusu: Doğa Gezisi Rezervasyon Sistemi
- Öğrenci numarası: 251109095
- Konu grubu: 4 veya 5
- Ana renkler: Yeşil / toprak tonları
- Teknoloji seçimi: B Grubu
- Backend: Node.js, Express.js
- Veritabanı: MySQL
- MySQL paketi: mysql2

## Proje Özeti

Doğa'da Bir Mola projesi, kullanıcıların doğa gezisi ve kamp rezervasyonu yapabilmesi için hazırlanmış bir rezervasyon sistemidir.

Kullanıcılar:

- Siteye kayıt olabilir.
- Sisteme giriş yapabilir.
- Kamp alanlarını ve paket bilgilerini görüntüleyebilir.
- İletişim formu üzerinden mesaj gönderebilir.

Admin paneli üzerinden:

- Rezervasyonlar listelenebilir.
- Yeni rezervasyon eklenebilir.
- Rezervasyon silinebilir.
- Rezervasyon güncellenebilir.

## Kullanılan Teknolojiler

Frontend:

- HTML5
- CSS3
- JavaScript
- FontAwesome
- iframe ile YouTube video
- iframe ile Google Maps harita

Backend:

- Node.js
- Express.js
- EJS
- express-session
- body-parser

Veritabanı:

- MySQL
- mysql2

## Proje Klasör Yapısı

```text
DogadaBirMolaProje/
├── css/
│   └── style.css
├── images/
├── views/
│   ├── admin.ejs
│   └── duzenle.ejs
├── giris.html
├── hakkimizda.html
├── iletisim.html
├── index.html
├── kayit.html
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Kurulum Adımları

1. Projeyi bilgisayarınıza indirin veya GitHub deposunu klonlayın.

```bash
git clone GITHUB_DEPO_LINKI
```

2. Proje klasörüne girin.

```bash
cd DogadaBirMolaProje
```

3. Gerekli Node.js paketlerini yükleyin.

```bash
npm install
```

4. MySQL üzerinde `251109095_kampdb` isimli veritabanını oluşturun.

```sql
CREATE DATABASE 251109095_kampdb CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE 251109095_kampdb;
```

5. Aşağıdaki tabloları oluşturun.

```sql
CREATE TABLE 251109095_kullanicilar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    adsoyad VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefon VARCHAR(20),
    sifre VARCHAR(100) NOT NULL,
    kamp_turu VARCHAR(100)
);

CREATE TABLE 251109095_kamp_alanlari (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alan_adi VARCHAR(150) NOT NULL UNIQUE,
    paket_turu VARCHAR(100) NOT NULL,
    sure VARCHAR(50) NOT NULL,
    fiyat DECIMAL(10,2) NOT NULL
);

CREATE TABLE 251109095_rezervasyonlar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    musteri_adi VARCHAR(100) NOT NULL,
    kamp_alani VARCHAR(150) NOT NULL,
    tarih DATE NOT NULL,
    paket VARCHAR(100) NOT NULL
);
```

6. Kamp alanları tablosuna örnek verileri ekleyin.

```sql
INSERT INTO 251109095_kamp_alanlari (alan_adi, paket_turu, sure, fiyat) VALUES
('Sapanca Göl Kampı', 'Standart Çadır', '1 Gece', 800.00),
('Derin Irmak Bungalov', 'Bungalov Konaklama', '1 Gece', 600.00),
('Onyx Camping Sapanca', 'Karavan Alanı', '1 Gece', 1000.00),
('Gölbaşı Aile Piknik ve Kamp Alanı', 'Aile Kamp Paketi', '1 Gece', 1000.00);
```

7. `server.js` dosyasındaki MySQL bağlantı bilgilerini kendi bilgisayarınıza göre kontrol edin.

```js
host: "127.0.0.1",
user: "root",
password: "",
database: "251109095_kampdb",
port: 3306
```

8. Projeyi çalıştırın.

```bash
node server.js
```

9. Tarayıcıdan projeyi açın.

```text
http://localhost:3000
```

## Sayfalar

- `/` Anasayfa
- `/hakkimizda` Hakkımızda
- `/iletisim` İletişim
- `/kayit` Kayıt Ol
- `/giris` Giriş Yap
- `/admin` Admin Paneli

## REST API Endpointleri

Rezervasyon listeleme:

```text
GET /api/251109095/rezervasyonlar
```

Rezervasyon ekleme:

```text
POST /api/251109095/rezervasyonEkle
```

Rezervasyon güncelleme:

```text
PUT /api/251109095/guncelle/:id
```

Rezervasyon silme:

```text
DELETE /api/251109095/sil/:id
```

## Projede Yer Alan Teknik Özellikler

- En az 3 sayfa
- Harici CSS dosyası
- Kapak görseli üzerinde yazı
- position ve z-index kullanımı
- nth-child ile tablo satırı renklendirme
- Select ve radio button içeren iletişim formu
- YouTube video iframe
- Google Maps iframe
- FontAwesome ikonları
- Kullanıcı kayıt sistemi
- Kullanıcı giriş sistemi
- express-session ile oturum yönetimi
- Admin paneli
- MySQL veritabanı bağlantısı
- 3 tablo kullanımı
- JOIN ile tablo ilişkisi
- REST API ile GET, POST, PUT ve DELETE işlemleri

## Teslim İçin Hazırlanacaklar

Teslim formuna aşağıdaki iki bağlantı eklenmelidir:

- GitHub public depo bağlantısı
- YouTube proje tanıtım videosu bağlantısı

Video kaydında gösterilmesi gerekenler:

- Anasayfa, içerik sayfaları ve admin paneli
- Kullanıcı kayıt işlemi
- Kullanıcı giriş işlemi
- Rezervasyon ekleme
- Rezervasyon silme
- Veritabanında verilerin göründüğü ekran

## Not

Bu projede CSS class isimleri öğrenci adının baş harfi olan `t` ile başlatılmış ve Türkçe tanımlar kullanılmıştır. API endpointlerinde ve veritabanı tablo adlarında öğrenci numarası olan `251109095` ön eki kullanılmıştır.
