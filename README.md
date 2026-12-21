# Kişisel Portfolyo Web Sitesi

GitHub Pages üzerinde %100 statik (serverless) çalışan, HTML5 / CSS3 / Vanilla JS tabanlı iki dilli (TR/EN) kişisel portfolyo sitesi.

## 🔗 Canlı Ön İzleme

[bariscoskun.tech](https://bariscoskun.tech)

## ⚡ Mimari & Özellikler

### Performans & Video Loader
Arka plan videosu (~0.5 MB, 720p) yalnızca masaüstünde, JS ile sonradan yüklenir; mobilde, veri tasarrufu modunda ve `prefers-reduced-motion` durumunda sadece hafif WebP poster (~28 KB) gösterilir. Video yüklenirken CSS `skeleton shimmer` animasyonu devrededir ve `canplaythrough` olduğunda fade-in olur. Profil fotoğrafı ve proje görselleri WebP formatındadır.

### SVG İkonlar
Font Awesome CDN'i yerine yalnızca kullanılan ikonları içeren `assets/icons.svg` sprite dosyası kullanılır (`<svg><use href="assets/icons.svg#github"></use></svg>`). Yeni ikon eklemek için Font Awesome Free SVG'sinden ilgili `<symbol>` dosyaya eklenir.

### Medium Yazıları
Hedefler bölümündeki "Medium'daki Yazılarım" bloğu, Medium RSS akışını `rss2json` üzerinden çekip son 3 yazıyı kart olarak gösterir. İstek başarısız olursa veya yazı yoksa profil bağlantılı varsayılan kart görünür kalır.

### Scroll Animasyonları
`.content-area` scroll container'ına bağlı `IntersectionObserver` mimarisi. `animate-on-scroll` → `is-visible` sınıfları üzerinden donanım ivmeli (`will-change`) akıcı **fade-up** efektleri tetiklenir. Otomasyon testleri için düşük eşik: `threshold: 0.05`.

### JSON-Driven Projeler
Projeler ve modal içerikleri `script.js` içindeki TR/EN dizilerinden dinamik olarak DOM'a basılır. Her proje kapak görseli (`image`), teknoloji etiketleri (`chips`) ve GitHub bağlantısı içerir. Yeni proje eklemek için diziye obje ve `assets/projects/` altına 16:9 bir görsel eklemek yeterlidir.

### Premium Modallar
`display` yerine `opacity / visibility / pointer-events` ile yönetilen, **spring easing** (`cubic-bezier(0.16, 1, 0.3, 1)`) geçişli modallar. `ESC` tuşuyla kapatma ve backdrop tıklama desteği mevcuttur.

### Mobil UX
Sidebar yatay menüye dönüşür; `nav-links` üzerinde yatay kaydırma ipucu veren `mask-image` gradyanı vardır. Form alanları 16px (iOS otomatik yakınlaştırmayı önler), dokunma hedefleri ~44px, çentikli ekranlar için `safe-area-inset` boşlukları ve dokunmatik cihazlarda yapışkan hover efektlerinin kapatılması uygulanır. Mobilde `backdrop-filter` kapalıdır.

### Tema Senkronizasyonu
Dark / Light mod tercihi `localStorage` ile kalıcıdır ve `<head>` içindeki küçük bir script ile sayfa boyanmadan önce `<html>` öğesine uygulanır (tema yanıp sönmesi olmaz).

## 🛠️ Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Yapı | HTML5 (Semantic) |
| Stil | CSS3 (Custom Properties, Glassmorphism, `will-change`) |
| Mantık | Vanilla JavaScript (ES6+, IntersectionObserver, Fetch API) |
| İkonlar | Font Awesome Free 6 (SVG sprite) |
| Barındırma | GitHub Pages |

## 📂 Proje Yapısı

```text
├── index.html          # Ana sayfa (TR)
├── en.html             # İngilizce sayfa
├── style.css           # Tasarım, animasyonlar, responsive kurallar
├── script.js           # Proje verileri, observer, modal, tema, toast
└── assets/
    ├── Background.mp4  # Arka plan videosu (yalnızca masaüstü)
    ├── poster.webp     # Video poster karesi
    ├── avatar.webp/jpg # Profil fotoğrafı (400x400)
    ├── IMG.jpg         # Profil fotoğrafının orijinali
    ├── icons.svg       # SVG ikon sprite'ı
    ├── favicon.svg, favicon-32.png, apple-touch-icon.png
    ├── og-image.png    # Sosyal medya önizleme görseli
    ├── projects/       # Proje kapak görselleri
    ├── BARIŞ_COŞKUN_CV_TR.pdf
    └── BARIŞ_COŞKUN_CV_EN.pdf
```