# Alkım Yaşar Kurtuluş — Kişisel Web Sitesi

GitHub Pages üzerinde herhangi bir derleme (build) adımı gerektirmeden çalışan, çok sayfalı (EN/TR) ve Markdown destekli kişisel web sitesi.

---

## Klasör Yapısı

```text
.
├── index.html                        # Anasayfa (Hakkımda, Odak Alanları, Projeler, Yetkinlikler)
├── education.html                    # Eğitim, Deneyim, Dersler, Topluluklar, Diller
├── writings.html                     # Yazılar (Arama, dil filtresi ve Markdown okuyucu)
├── README.md                         # Kullanım ve bakım kılavuzu
├── assets/
│   ├── styles.css                    # Özel CSS ve Markdown (.article-prose) stilleri
│   ├── tailwind-config.js            # Tailwind renk paleti ve font yapılandırması
│   ├── data.js                       # Tüm içerik verisi (metinler, projeler, eğitim, yazı indeksi)
│   └── app.js                        # Ortak header/footer, tema, dil yönetimi ve sayfa mantığı
└── writings/                         # Markdown (.md) formatındaki tüm yazılar
    ├── yapi-muhendisliginde-kodlama.md
    ├── sonlu-elemanlar-sezgisi.md
    ├── bilim-ve-muhendislik-butunlugu.md
    └── sdof-response-spectra-note.md
```

---

## Yerelde (Bilgisayarda) Çalıştırma

Yazılar tarayıcıda `fetch()` ile `writings/` klasöründeki `.md` dosyalarından okunur. Bu nedenle HTML dosyalarına doğrudan çift tıklayarak (`file://`) açarsanız tarayıcı güvenlik politikası (CORS) nedeniyle yazılar yüklenmez. Yerelde test etmek için bir yerel sunucu kullanın:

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
  id: 'yeni-yazim',                      // Benzersiz kısa kimlik (dosya adıyla aynı olabilir)
  file: 'writings/yeni-yazim.md',        // .md dosyasının yolu
  lang: 'tr',                            // 'tr' veya 'en'
  date: '2026-12-05',                    // YYYY-AA-GG formatında tarih
  readMinutes: 4,                        // Tahmini okuma süresi (dk)
  topic: 'Yapı Mekaniği',                // Kategori etiketi
  title: 'Yazının Başlığı',
  excerpt: 'Yazılar listesinde görünecek 1-2 cümlelik kısa özet.',
},
```

#### Yazı düzenleme
- Metni değiştirmek için yalnızca `writings/<dosya-adi>.md` dosyasını düzenleyin.
- Başlık, tarih, özet veya kategori değiştirmek için `assets/data.js` içindeki ilgili kaydı güncelleyin.

#### Yazı silme
1. `assets/data.js` içindeki `SITE_DATA.articles` dizisinden ilgili `{ ... }` bloğunu silin.
2. `writings/` klasöründeki ilgili `.md` dosyasını silin.

> **Not:** Yazılar sayfasının altındaki şablon bilgi kutusunu kaldırmak isterseniz `assets/app.js` içindeki `renderWritingsPage()` fonksiyonunun sonundaki `starterNote` bloğunu silebilirsiniz.

---

### 2. Projeler (`assets/data.js`)

`SITE_DATA.projects` dizisine yeni bir nesne ekleyin veya mevcut bir nesneyi silin:

```javascript
{
  id: 'proje-kisa-ad',
  category: 'structural', // 'structural', 'infrastructure' veya 'software'
  year: '2026',
  location: { en: 'Ankara, Türkiye', tr: 'Ankara, Türkiye' },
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
  tags: ['Python', 'OpenSeesPy', 'Bridge Engineering'],
},
```

- `category` değeri filtre butonlarıyla eşleşir: `'structural'`, `'infrastructure'`, `'software'`.
- Yeni bir proje eklediğinizde hem EN hem TR alanlarını doldurun.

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

### 5. Tasarım, Renkler ve Fontlar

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