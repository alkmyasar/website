# Alkım Yaşar Kurtuluş — Kişisel Web Sitesi

GitHub Pages üzerinde herhangi bir derleme (build) adımı gerektirmeden çalışan, çok sayfalı (EN/TR) ve Markdown destekli kişisel portfolyo ve yazı arşivi.

---

## Klasör Yapısı

```text
.
├── index.html                        # Anasayfa (Hakkımda, Odak Alanları, Teknik Yetkinlikler)
├── projects.html                     # Projeler (Dinamik kategori filtreleri ve detay penceresi)
├── education.html                    # Eğitim, Deneyim, Dersler, Topluluklar, Diller
├── writings.html                     # Yazılar (Arama, dil filtresi ve Markdown okuyucu)
├── README.md                         # Kullanım ve bakım kılavuzu
├── assets/
│   ├── styles.css                    # Özel CSS ve Markdown (.article-prose) stilleri
│   ├── tailwind-config.js            # Tailwind renk paleti ve font yapılandırması
│   ├── data.js                       # Tüm içerik verisi (metinler, projeler, kategoriler, eğitim, yazı indeksi)
│   └── app.js                        # Ortak header/footer, tema, dil yönetimi ve sayfa mantığı
└── writings/                         # Markdown (.md) formatındaki tüm yazılar
    ├── yapi-muhendisliginde-kodlama.md
    ├── sonlu-elemanlar-sezgisi.md
    ├── bilim-ve-muhendislik-butunlugu.md
    └── sdof-response-spectra-note.md
```

---

## Yerelde (Bilgisayarda) Çalıştırma

Yazılar tarayıcıda `fetch()` ile `writings/` klasöründeki `.md` dosyalarından okunur. Bu nedenle HTML dosyalarına doğrudan çift tıklayarak (`file://`) açarsanız tarayıcı güvenlik politikası (CORS) nedeniyle yazılar yüklenmez. Yerelde önizleme yapmak için proje klasöründe yerel bir sunucu başlatın:

**Seçenek 1 — Python ile:**
```bash
python -m http.server 8000
```
Tarayıcıda `http://localhost:8000` adresini açın.

**Seçenek 2 — VS Code Live Server:**
VS Code içinde `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğini seçin.

---

## İçerik Ekleme, Düzenleme ve Silme

### 1. Yazılar (`writings/` ve `assets/data.js`)

#### Yeni yazı ekleme
1. `writings/` klasörüne Türkçe karakter ve boşluk içermeyen bir `.md` dosyası ekleyin (ör. `writings/yeni-yazim.md`).
2. Yazıyı standart Markdown ile yazın:
   - Alt başlıklar: `## Başlık`, `### Alt Başlık`
   - Vurgu: `**kalın**`, `*italik*`
   - Listeler: `- madde` veya `1. madde`
   - Alıntı: `> Alıntı metni`
   - Kod: `` `satır içi kod` `` veya üç ters tırnaklı kod blokları
   - Görsel: `![Açıklama](assets/images/gorsel.png)`
   - Bağlantı: `[Metin](https://ornek.com)`
3. `assets/data.js` içindeki `SITE_DATA.articles` dizisinin **en üstüne** aşağıdaki kaydı ekleyin:

```javascript
{
  id: 'yeni-yazim',                      // Benzersiz kısa kimlik
  file: 'writings/yeni-yazim.md',        // .md dosyasının yolu
  lang: 'tr',                            // 'tr' veya 'en'
  date: '2026-12-05',                    // YYYY-AA-GG formatında tarih
  readMinutes: 4,                        // Tahmini okuma süresi (dk)
  topic: 'Yapı Mekaniği',                // Kategori etiketi
  title: 'Yazının Başlığı',
  excerpt: 'Yazılar listesinde görünecek 1-2 cümlelik kısa özet.',
},
```

#### Yazı düzenleme ve silme
- **Metni düzenlemek için:** Yalnızca `writings/<dosya-adi>.md` dosyasını güncelleyin.
- **Başlık/tarih/özet düzenlemek için:** `assets/data.js` içindeki ilgili kaydı güncelleyin.
- **Yazıyı silmek için:** Hem `SITE_DATA.articles` içindeki `{ ... }` bloğunu hem de `writings/` klasöründeki `.md` dosyasını silin.

> **Not:** Yazılar sayfasının altındaki şablon bilgi kutusunu kaldırmak için `assets/app.js` içindeki `renderWritingsPage()` fonksiyonunun sonundaki `starterNote` bloğunu silebilirsiniz.

---

### 2. Projeler ve Dinamik Kategori Yönetimi (`projects.html` ve `assets/data.js`)

Projeler sayfasındaki filtre butonları ve proje kartlarının tamamı `assets/data.js` dosyasından yönetilir; kategori eklemek veya değiştirmek için `assets/app.js` dosyasına dokunmanıza gerek yoktur.

#### Kategorileri düzenleme / yeni kategori ekleme
`assets/data.js` içindeki `SITE_DATA.projectCategories` dizisini düzenleyin:

```javascript
projectCategories: [
  { key: 'all', label: { en: 'All', tr: 'Tümü' } },
  { key: 'bridges', label: { en: 'Bridges', tr: 'Köprüler' } },
  { key: 'retrofitting', label: { en: 'Seismic Retrofitting', tr: 'Deprem Güçlendirme' } },
  { key: 'shm', label: { en: 'SHM & Field Testing', tr: 'SHM ve Saha Testleri' } },
],
```

- `key: 'all'` her zaman ilk sırada kalmalıdır (tüm projeleri gösterir).
- Yeni bir kategori eklemek için `{ key: 'benzersiz-anahtar', label: { en: '...', tr: '...' } }` satırı eklemeniz yeterlidir.
- Filtre barını tamamen kaldırmak isterseniz `assets/app.js` içindeki `renderProjectsPage()` fonksiyonundan `<!-- Filter Bar -->` bloğunu silebilirsiniz.

#### Yeni proje ekleme / çıkarma
`assets/data.js` içindeki `SITE_DATA.projects` dizisine yeni bir nesne ekleyin veya mevcut bir nesneyi silin:

```javascript
{
  id: 'proje-kisa-ad',
  category: 'bridges', // Tek kategori: 'bridges' | Birden fazla kategori: ['bridges', 'shm']
  year: '2026',
  location: { en: 'Ankara, TÜRKİYE', tr: 'Ankara, TÜRKİYE' },
  title: {
    en: 'Project Title in English',
    tr: 'Projenin Türkçe Başlığı',
  },
  summary: {
    en: 'Short card summary in English.',
    tr: 'Kart üzerinde görünecek kısa Türkçe özet.',
  },
  details: {
    en: 'Detailed explanation shown inside the project modal.',
    tr: 'Detay penceresinde (modal) görünecek uzun açıklama.',
  },
  tags: ['Eurocode', 'SHM', 'LARSA 4D'],
},
```

- `category` değeri `projectCategories` içindeki `key` değerleriyle birebir eşleşmelidir.
- Bir projenin birden fazla filtrede görünmesi için `category` alanını dizi olarak yazabilirsiniz: `category: ['bridges', 'shm']`.
- **Sayfa üst başlığı ve alt açıklaması:** `SITE_DATA.ui.en.projectsPage` ve `SITE_DATA.ui.tr.projectsPage` altından düzenlenir.

---

### 3. Eğitim, Deneyim, Dersler ve Topluluklar (`assets/data.js`)

Tüm akademik ve mesleki veriler iki dilli (`en` / `tr`) olarak `assets/data.js` içinde tutulur:

| Bölüm | `assets/data.js` Konumu |
|---|---|
| Akademik Dereceler | `SITE_DATA.degrees` |
| İş / Asistanlık / Staj Deneyimleri | `SITE_DATA.experience` |
| Seçili İleri Düzey Dersler | `SITE_DATA.coursework` |
| Topluluk ve Liderlik | `SITE_DATA.activities` |
| Yabancı Diller | `SITE_DATA.ui.en.education.languages` ve `SITE_DATA.ui.tr.education.languages` |

**Yeni deneyim ekleme örneği (`SITE_DATA.experience`):**
```javascript
{
  period: 'Jan 2023 – Present',
  periodTr: 'Oca 2023 – Devam Ediyor',
  role: { en: 'Structural Engineer', tr: 'Yapı Mühendisi' },
  org: { en: 'Company Name', tr: 'Şirket Adı' },
  location: 'Ankara',
  desc: {
    en: 'Short description of responsibilities.',
    tr: 'Görev ve sorumlulukların kısa açıklaması.',
  },
},
```

---

### 4. Kişisel Bilgiler, Biyografi ve Yetkinlikler (`assets/data.js`)

- **İletişim ve sosyal bağlantılar:** Dosyanın en üstündeki `email`, `linkedin` ve `github` alanlarını düzenleyin.
- **Anasayfa başlığı, biyografi ve odak alanları:** `SITE_DATA.ui.en.home` ve `SITE_DATA.ui.tr.home` altından düzenleyin.
- **Teknik yetkinlikler:** `SITE_DATA.ui.en.home.skillsGroups` ve `SITE_DATA.ui.tr.home.skillsGroups` dizilerini güncelleyin.

---

### 5. İkonlar, Logo, Favicon ve Tasarım

#### Arayüz ikonları (Lucide Icons)
Sitedeki tüm ikonlar [lucide.dev/icons](https://lucide.dev/icons) kütüphanesini kullanır.
- **Anasayfa "Odak Alanları" ikonları:** `assets/data.js` içinde hem `en` hem `tr` altındaki `focusItems` dizisindeki `icon` adını değiştirin (ör. `'drafting-compass'`, `'code-2'`, `'book-open-text'`).
- **Menü, footer ve buton ikonları:** `assets/app.js` içinde `data-lucide="..."` değerlerini değiştirin.

#### Özel logo, görsel ve favicon
- **Sol üstteki `AYK` logosu:** `assets/app.js` içindeki `renderLayoutShell()` fonksiyonunda `AYK` yazan `<span>` bloğunu kendi `<img src="assets/images/logo.svg" ...>` veya `<svg>` kodunuzla değiştirebilirsiniz.
- **Anasayfadaki köprü kafes (truss) çizimi:** `assets/app.js` içindeki `renderHomePage()` fonksiyonunda `<svg viewBox="0 0 220 140" ...>` bloğunu başka bir SVG veya profil fotoğrafıyla değiştirebilirsiniz.
- **Favicon (sekme ikonu):** `assets/favicon.svg` (veya `.png`) dosyasını ekleyip tüm HTML dosyalarının (`index.html`, `projects.html`, `education.html`, `writings.html`) `<head>` etiketine şu satırı ekleyin:
  ```html
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />
  ```

#### Renkler, fontlar ve varsayılan dil
- **Renk paleti ve fontlar:** `assets/tailwind-config.js` dosyasındaki `theme.extend.colors` ve `theme.extend.fontFamily` alanlarını düzenleyin.
- **Markdown yazı stilleri ve animasyonlar:** `assets/styles.css` dosyasını düzenleyin.
- **Varsayılan dil:** `assets/app.js` başındaki `state.lang` değerini `'en'` veya `'tr'` olarak değiştirebilirsiniz (kullanıcının seçtiği dil tarayıcıda `localStorage` ile hatırlanır).

---

### 6. Yeni Bir HTML Sayfası Ekleme (Örn. `publications.html`)

1. `education.html` dosyasını kopyalayıp `publications.html` olarak adlandırın.
2. Yeni dosyada `<title>` etiketini güncelleyin ve `<body>` etiketini şu şekilde değiştirin:
   ```html
   <body data-page="publications" ...>
   ```
3. `assets/data.js` içinde `SITE_DATA.ui.en.nav` ve `SITE_DATA.ui.tr.nav` altına yeni sayfa adını ekleyin:
   ```javascript
   publications: 'Publications', // TR için: 'Yayınlar'
   ```
4. `assets/app.js` içindeki `renderLayoutShell()` fonksiyonunda hem masaüstü (`<nav>`) hem mobil (`#mobileNav`) menüye link ekleyin:
   ```html
   <a href="publications.html" data-route="publications" class="nav-link ..."></a>
   ```
5. `assets/app.js` içine `renderPublicationsPage()` fonksiyonunu yazıp `renderAll()` içindeki yönlendirme bloğuna ekleyin:
   ```javascript
   else if (state.route === 'publications') {
     main.innerHTML = renderPublicationsPage();
   }
   ```

---

## GitHub Pages Yayınlama ve Güncelleme

### İlk kurulum
1. Tüm dosyaları GitHub deponuza yükleyin.
2. Depo ayarlarında **Settings → Pages** bölümüne gidin.
3. **Build and deployment → Source** kısmında **Deploy from a branch** seçin.
4. Dal olarak `main`, klasör olarak `/ (root)` seçip **Save** butonuna tıklayın.

### Günlük güncelleme akışı
Yeni yazı, proje veya düzenleme yaptıktan sonra terminalde şu komutları çalıştırmanız yeterlidir:

```bash
git add .
git commit -m "Yeni yazi / icerik guncellemesi"
git push origin main
```

Değişiklikler genellikle 1–2 dakika içinde yayına yansır.