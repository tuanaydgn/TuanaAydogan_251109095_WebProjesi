const mysql = require("mysql2");

const express = require("express");

const bodyParser = require("body-parser");

const session = require("express-session");

const path = require("path");

const app = express();

/* EJS ayarı */
app.set("view engine", "ejs");

/* Hocam burada MySQL bağlantısı oluşturdum */
const db = mysql.createConnection({

    host: "127.0.0.1",

    user: "root",

    password: "",

    database: "251109095_kampdb",

    port: 3306

});



/* Veritabanı bağlantısı kontrolü */
db.connect((err) => {

    if(err){

        console.log(err);

    }

    else{

        console.log("MySQL bağlantısı başarılı");

    }

});



/* Hocam burada form verilerini okuyabilmek için body-parser kullandım */
app.use(bodyParser.urlencoded({ extended: true }));

app.use(bodyParser.json());

app.use(express.json());



/* Session sistemi */
app.use(session({

    secret: "kamprezervasyon",

    resave: false,

    saveUninitialized: true

}));



/* CSS ve görseller için */
app.use("/css", express.static(path.join(__dirname, "css")));

app.use("/images", express.static(path.join(__dirname, "images")));


/* Ana sayfa */
app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});



/* Hakkımızda */
app.get("/hakkimizda", (req, res) => {

    res.sendFile(path.join(__dirname, "hakkimizda.html"));

});



/* İletişim */
app.get("/iletisim", (req, res) => {

    res.sendFile(path.join(__dirname, "iletisim.html"));

});



/* Giriş */
app.get("/giris", (req, res) => {

    res.sendFile(path.join(__dirname, "giris.html"));

});



/* Kayıt */
app.get("/kayitol", (req, res) => {

    res.sendFile(path.join(__dirname, "kayit.html"));

});

/* Kullanıcı kayıt işlemi */
/* Veritabanına kayıt yap */
app.post("/251109095/kayitol", (req, res) => {
 


    const adsoyad = req.body.adsoyad;

    const email = req.body.email;

    const telefon = req.body.telefon;

    const sifre = req.body.sifre;

    const kamp_turu = req.body.kamp_turu;



    const sql = `
    
    INSERT INTO 251109095_kullanicilar
    (adsoyad, email, telefon, sifre, kamp_turu)

    VALUES (?, ?, ?, ?, ?)

    `;



    db.query(sql,

        [adsoyad, email, telefon, sifre, kamp_turu],

        (err, result) => {

            if(err){

                console.log(err);

                res.send("Kayıt başarısız");

            }

            else{

                res.send("Kayıt başarılı");

            }

        }

    );

});


/* Admin panel koruması */
app.get("/admin", (req, res) => {

    if(req.session.kullanici){

        /* Rezervasyonları veritabanından çekiyorum */
        const sql = `

        SELECT 

        251109095_rezervasyonlar.*,

        251109095_kamp_alanlari.fiyat

        FROM 251109095_rezervasyonlar

        INNER JOIN 251109095_kamp_alanlari

        ON 251109095_rezervasyonlar.kamp_alani = 251109095_kamp_alanlari.alan_adi

        `;

        db.query(sql, (err, result) => {

            if(err){

        console.log(err);

    }

    else{

        const toplamRezervasyon = result.length;



        const vipSayisi = result.filter((item) =>

            item.paket === "VIP Tur"

        ).length;



        const sql2 = "SELECT * FROM 251109095_kullanicilar";



        db.query(sql2, (err2, kullanicilar) => {

            if(err2){

                console.log(err2);

            }

            else{

                res.render("admin", {

                    rezervasyonlar: result,

                    toplamRezervasyon: toplamRezervasyon,

                    toplamKullanici: kullanicilar.length,

                    vipSayisi: vipSayisi,

                    kullaniciAdi: req.session.kullanici.adsoyad,

                    durum: req.query.durum

                });

            }

        });

    }

});

    }

    else{

        res.redirect("/giris");

    }

});


/* Giriş kontrol sistemi */
app.post("/251109095/girisKontrol", (req, res) => {

    const email = req.body.email;

    const sifre = req.body.sifre;



    const sql = `
    
    SELECT * FROM 251109095_kullanicilar
    
    WHERE email = ? AND sifre = ?
    
    `;



    db.query(sql,

        [email, sifre],

        (err, result) => {

            if(err){

                console.log(err);

                res.send("Giriş hatası");

            }

            else{

                if(result.length > 0){

                    req.session.kullanici = result[0];

                    res.redirect("/admin?durum=basarili");

                }

                else{

                    res.send("Email veya şifre yanlış");

                }

            }

        }

    );

});

/* Çıkış yap sistemi */
app.get("/cikis", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/giris");

    });

});

/* Rezervasyon ekleme sistemi */
app.post("/rezervasyonEkle", (req, res) => {

    const musteri_adi = req.body.musteri_adi;

    const kamp_alani = req.body.kamp_alani;

    const tarih = req.body.tarih;

    const paket = req.body.paket;



    const sql = `
    
    INSERT INTO 251109095_rezervasyonlar
    
    (musteri_adi, kamp_alani, tarih, paket)
    
    VALUES (?, ?, ?, ?)
    
    `;



    db.query(sql,

        [musteri_adi, kamp_alani, tarih, paket],

        (err, result) => {

            if(err){

                console.log(err);

                res.send("Rezervasyon eklenemedi");

            }

            else{

                res.redirect("/admin");

            }

        }

    );

});

/* Rezervasyon silme sistemi */
app.get("/api/251109095/sil/:id", (req, res) => {

    const id = req.params.id;



    const sql = `
    
    DELETE FROM 251109095_rezervasyonlar
    
    WHERE id = ?
    
    `;



    db.query(sql, [id], (err, result) => {

        if(err){

            console.log(err);

        }

        else{

            res.redirect("/admin");

        }

    });

});

/* Düzenleme sayfası */
app.get("/api/251109095/duzenle/:id", (req, res) => {

    const id = req.params.id;



    const sql = `
    
    SELECT * FROM 251109095_rezervasyonlar
    
    WHERE id = ?
    
    `;



    db.query(sql, [id], (err, result) => {

        if(err){

            console.log(err);

        }

        else{

            res.render("duzenle", {

                rezervasyon: result[0]

            });

        }

    });

});

/* Rezervasyon güncelleme */
app.post("/api/251109095/guncelle/:id", (req, res) => {

    const id = req.params.id;



    const {

        musteri_adi,

        kamp_alani,

        tarih,

        paket

    } = req.body;



    const sql = `
    
    UPDATE 251109095_rezervasyonlar
    
    SET
    
    musteri_adi = ?,

    kamp_alani = ?,

    tarih = ?,

    paket = ?

    WHERE id = ?
    
    `;



    db.query(

        sql,

        [

            musteri_adi,

            kamp_alani,

            tarih,

            paket,

            id

        ],

        (err, result) => {

            if(err){

                console.log(err);

            }

            else{

                res.redirect("/admin");

            }

        }

    );

});


/* Hocam burada rezervasyonları JSON olarak döndürdüm */

app.get("/api/251109095/rezervasyonlar", (req, res) => {

    const sql = "SELECT * FROM 251109095_rezervasyonlar";



    db.query(sql, (err, result) => {

        if(err){

            console.log(err);duzenle

        }

        else{

            res.json(result);

        }

    });

});

/* Hocam burada API üzerinden yeni veri eklenmesini sağladım */

app.post("/api/251109095/rezervasyonEkle", (req, res) => {

    const {

        musteri_adi,

        kamp_alani,

        tarih,

        paket

    } = req.body;



    const sql = `
    
    INSERT INTO 251109095_rezervasyonlar(
    
    musteri_adi,
    
    kamp_alani,
    
    tarih,
    
    paket
    
    )
    
    VALUES (?, ?, ?, ?)
    
    `;



    db.query(

        sql,

        [

            musteri_adi,

            kamp_alani,

            tarih,

            paket

        ],

        (err, result) => {

            if(err){

                console.log(err);

            }

            else{

                res.json({

                    mesaj: "Rezervasyon eklendi"

                });

            }

        }

    );

});

/* Hocam burada PUT isteğiyle güncelleme yaptım */

app.put("/api/251109095/guncelle/:id", (req, res) => {

    const id = req.params.id;



    const {

        musteri_adi,

        kamp_alani,

        tarih,

        paket

    } = req.body;



    const sql = `
    
    UPDATE 251109095_rezervasyonlar
    
    SET
    
    musteri_adi = ?,

    kamp_alani = ?,

    tarih = ?,

    paket = ?

    WHERE id = ?
    
    `;



    db.query(

        sql,

        [

            musteri_adi,

            kamp_alani,

            tarih,

            paket,

            id

        ],

        (err, result) => {

            if(err){

                console.log(err);

            }

            else{

                res.json({

                    mesaj: "Rezervasyon güncellendi"

                });

            }

        }

    );

});

/* Hocam burada DELETE endpoint'i oluşturdum */

app.delete("/api/251109095/sil/:id", (req, res) => {

    const id = req.params.id;



    const sql = `
    
    DELETE FROM 251109095_rezervasyonlar
    
    WHERE id = ?
    
    `;



    db.query(sql, [id], (err, result) => {

        if(err){

            console.log(err);

        }

        else{

            res.json({

                mesaj: "Rezervasyon silindi"

            });

        }

    });

});

/* Sunucuyu çalıştırma */
app.listen(3000, () => {

    console.log("Sunucu çalışıyor");

});

