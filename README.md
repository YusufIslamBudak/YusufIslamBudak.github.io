# yusufislambudak.github.io

Yusuf İslam Budak'ın kişisel portfolyo sitesi — https://yusufislambudak.github.io

Statik bir GitHub Pages sitesi. Tema: [Editorial by HTML5 UP](https://html5up.net/editorial) (CCA 3.0, bkz. `LICENSE.txt` / `README.txt`).

## İçeriği güncelleme

Dinamik içerik (kısa profil, beceriler, kariyer zaman çizelgesi, sertifikalar, yayınlar, referanslar, ana sayfadaki öne çıkanlar) tek bir dosyadan gelir:

```
portfolio-data.js
```

Düzenledikten sonra içeriği HTML'e gömmek için:

```bash
node tools/prerender.js          # sayfaları günceller
node tools/prerender.js --check  # güncel değilse 1 ile çıkar (commit öncesi kontrol)
```

Prerender adımı, içeriğin JavaScript çalıştırmayan arama motorlarında ve LinkedIn/WhatsApp link önizlemelerinde görünmesini sağlar. Sayfalar aynı veriyi tarayıcıda da yeniden oluşturduğu için bu adım unutulsa bile ziyaretçiler güncel içeriği görür.

`projeler.html` ve `teknofest.html` sayfalarındaki uzun proje anlatımları doğrudan HTML içinde yazılıdır.

## Yapı

| Dosya | Görev |
|---|---|
| `portfolio-data.js` | Tüm dinamik içerik (TR/EN) |
| `assets/js/render.js` | Veriyi HTML'e çeviren saf fonksiyonlar (tarayıcı + Node) |
| `assets/js/site.js` | Tema, galeri/lightbox, akordeonlar, scroll animasyonu, derin linkler |
| `assets/js/global-lang.js` | TR/EN dil değiştirme (`data-tr` / `data-en` öznitelikleri) |
| `assets/js/dynamic-bg.js` | Arka plan parçacık animasyonu (`prefers-reduced-motion` ile kapanır) |
| `assets/css/premium.css` | Temanın üzerine eklenen stiller |
| `tools/prerender.js` | `portfolio-data.js` içeriğini HTML sayfalarına gömer |
| `Sertifikalar/`, `Resimler/`, `Logolar/` | Belge PDF'leri ve görseller |

Yeni fotoğraf eklerken uzun kenarı en fazla ~1600 px olacak şekilde küçültün; telefon fotoğrafları 3–4 MB olabiliyor.

## Yerelde çalıştırma

```bash
python -m http.server 8000
# http://localhost:8000
```
