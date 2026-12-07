// =========================================================================
// EDITABLE SITE CONTENT (Easy to maintain for GitHub Pages deployment)
// =========================================================================
const SITE_DATA = {
  email: 'alkimyasarkurtulus@gmail.com',
  linkedin: 'https://linkedin.com/in/alkimyasarkurtulus/',
  github: 'https://github.com/',

  ui: {
    en: {
      brandSubtitle: 'M.Sc. Structural Engineer',
      nav: {
        home: 'Home',
        education: 'Education',
        writings: 'Writings',
      },
      footerNote: 'Pulsanti Aperietur',
      toastCopied: 'Email address copied to clipboard',
      home: {
        eyebrow: 'M.Sc. Civil/Structural Engineer · Ph.D. Student - Structural Mechanics',
        headline: 'Understanding structures, exploring ideas, and questioning what lies beneath.',
        bio: 'I am a structural engineer and Ph.D. student in Structural Mechanics at Middle East Technical University. My work revolves around structural behaviour, bridge engineering, and research. Beyond engineering, I enjoy reading, writing, and exploring philosophy, history, and the intersections of science and thought.',
        ctaProjects: 'Explore Projects',
        ctaEducation: 'Academic Background',
        ctaWritings: 'Read Writings',
        copyEmail: 'Copy Email',
        focusTitle: 'Core Disciplines',
        focusItems: [
          {
            icon: 'drafting-compass',
            title: 'Structural Mechanics',
            desc: 'FEM, SHM, structural analysis, structural behavior',
          },
          {
            icon: 'code-2',
            title: 'Software Development',
            desc: 'Engineering tools and numerical scripts in Python, C#, and MATLAB, including interactive GUI workflows.',
          },
          {
            icon: 'book-open-text',
            title: 'Philosophy & History',
            desc: 'An interest in philosophical thought, religious traditions, and the history of ideas.',
          },
        ],
        projectsTitle: 'Selected Projects',
        projectsSubtitle: 'Engineering design studies and computational tools developed across academic and applied settings.',
        filterAll: 'All',
        filterStructural: 'Structural',
        filterInfrastructure: 'Infrastructure',
        filterSoftware: 'Computational',
        viewDetails: 'View details',
        skillsTitle: 'Technical Stack',
        skillsGroups: [
          { label: 'Structural & Modeling', items: ['LARSA 4D', 'AutoCAD', 'BIM', 'FEM', 'Advanced Structural Analysis', 'Digital Twin','Bridges'] },
          { label: 'Programming & Analysis', items: ['Python', 'C#', 'MATLAB', 'Numerical Analysis', 'Statistics', 'Optimization', 'GUI'] },
        ],
      },
      education: {
        eyebrow: 'Academic & Professional Path',
        title: 'Education & Experience',
        subtitle: 'Formal training in civil engineering and structural mechanics.',
        degreesTitle: 'Degrees',
        experienceTitle: 'Experience',
        courseworkTitle: 'Selected Advanced Coursework',
        activitiesTitle: 'Leadership & Extracurriculars',
        languagesTitle: 'Languages',
        languages: [
          { name: 'Turkish', level: 'Native' },
          { name: 'English', level: 'Advanced' },
          { name: 'German', level: 'Beginner' },
        ],
      },
      writings: {
        eyebrow: 'Notes, Essays & Technical Reflections',
        title: 'Writings',
        subtitle: 'Long-form essays and engineering notes. Most articles are written in Turkish, with selected technical pieces in English.',
        searchPlaceholder: 'Search articles by title, topic, or keyword...',
        langFilterLabel: 'Article language:',
        langAll: 'All',
        langTr: 'Türkçe',
        langEn: 'English',
        readMore: 'Read article',
        emptyState: 'No articles match your current filter.',
        resetFilters: 'Reset filters',
        starterNote: 'Starter layout with sample essays — replace items in SITE_DATA.articles to publish your own pieces.',
        writtenInTrNotice: 'This article is written in Turkish.',
        writtenInEnNotice: 'This article is written in English.',
        minRead: 'min read',
      },
      modal: {
        location: 'Location',
        scope: 'Scope & Methods',
        tools: 'Tools & Focus',
      },
    },
    tr: {
      brandSubtitle: 'Yüksek İnşaat Mühendisi',
      nav: {
        home: 'Anasayfa',
        education: 'Eğitim',
        writings: 'Yazılar',
      },
      footerNote: 'Pulsanti Aperietur',
      toastCopied: 'E-posta adresi panoya kopyalandı',
      home: {
        eyebrow: 'Yüksek İnşaat / Yapı Mühendisi · Yapı Mekaniği Doktora Öğrencisi',
        headline: 'Yapıları anlamak, fikirleri keşfetmek ve yüzeyin altındakini sorgulamak.',
        bio: 'Orta Doğu Teknik Üniversitesi (ODTÜ) Yapı Mekaniği alanında doktora öğrencisi ve yapı mühendisiyim. Çalışmalarım yapı davranışı, köprü mühendisliği ve akademik araştırma ekseninde şekilleniyor. Mühendisliğin ötesinde okumaktan, yazmaktan; felsefe, tarih ile bilim ve düşüncenin kesişim noktalarını keşfetmekten keyif alıyorum.',
        ctaProjects: 'Projeleri İncele',
        ctaEducation: 'Eğitim Geçmişi',
        ctaWritings: 'Yazıları Oku',
        copyEmail: 'E-postayı Kopyala',
        focusTitle: 'Odak Alanları',
        focusItems: [
          {
            icon: 'drafting-compass',
            title: 'Yapı Mekaniği',
            desc: 'Sonlu elemanlar yöntemi (FEM), yapı sağlığı izleme (SHM), yapı analizi ve yapısal davranış.',
          },
          {
            icon: 'code-2',
            title: 'Yazılım Geliştirme',
            desc: 'Python, C# ve MATLAB ile mühendislik araçları, sayısal betikler ve etkileşimli grafik arayüz (GUI) çözümleri.',
          },
          {
            icon: 'book-open-text',
            title: 'Felsefe ve Tarih',
            desc: 'Felsefi düşünce, dinî gelenekler ve fikirler tarihine yönelik okumalar ve araştırmalar.',
          },
        ],
        projectsTitle: 'Seçili Projeler',
        projectsSubtitle: 'Akademik ve uygulamalı çalışmalarda geliştirilen mühendislik tasarımları ve hesaplama araçları.',
        filterAll: 'Tümü',
        filterStructural: 'Yapı',
        filterInfrastructure: 'Altyapı',
        filterSoftware: 'Hesaplamalı',
        viewDetails: 'Detayları gör',
        skillsTitle: 'Teknik Yetkinlikler',
        skillsGroups: [
          { label: 'Yapı ve Modelleme', items: ['LARSA 4D', 'AutoCAD', 'BIM', 'FEM', 'İleri Yapı Analizi', 'Dijital İkiz', 'Köprüler'] },
          { label: 'Programlama ve Analiz', items: ['Python', 'C#', 'MATLAB', 'Sayısal Analiz', 'İstatistik', 'Optimizasyon', 'GUI'] },
        ],
      },
      education: {
        eyebrow: 'Akademik ve Mesleki Yolculuk',
        title: 'Eğitim ve Deneyim',
        subtitle: 'İnşaat mühendisliği ve yapı mekaniği alanındaki akademik eğitim.',
        degreesTitle: 'Akademik Dereceler',
        experienceTitle: 'Deneyim',
        courseworkTitle: 'Seçili İleri Düzey Dersler',
        activitiesTitle: 'Topluluk ve Liderlik',
        languagesTitle: 'Yabancı Diller',
        languages: [
          { name: 'Türkçe', level: 'Anadil' },
          { name: 'İngilizce', level: 'İleri Düzey' },
          { name: 'Almanca', level: 'Başlangıç' },
        ],
      },
      writings: {
        eyebrow: 'Notlar, Denemeler ve Teknik Yazılar',
        title: 'Yazılar',
        subtitle: 'Mühendislik, bilim ve yazılım üzerine yazılar. Yazıların büyük çoğunluğu Türkçe olup seçili teknik notlar İngilizce olarak paylaşılmaktadır.',
        searchPlaceholder: 'Başlık, konu veya anahtar kelime ile ara...',
        langFilterLabel: 'Yazı dili:',
        langAll: 'Tümü',
        langTr: 'Türkçe',
        langEn: 'English',
        readMore: 'Yazıyı oku',
        emptyState: 'Seçili filtrelere uyan yazı bulunamadı.',
        resetFilters: 'Filtreleri sıfırla',
        starterNote: 'Örnek yazılarla hazırlanmış şablon — kendi yazılarınızı yayınlamak için SITE_DATA.articles dizisini güncelleyebilirsiniz.',
        writtenInTrNotice: 'Bu yazı Türkçe olarak kaleme alınmıştır.',
        writtenInEnNotice: 'Bu yazı İngilizce olarak kaleme alınmıştır.',
        minRead: 'dk okuma',
      },
      modal: {
        location: 'Konum',
        scope: 'Kapsam ve Yöntem',
        tools: 'Araçlar ve Odak',
      },
    },
  },

  projects: [
    {
      id: 'usak-bridges',
      category: 'structural',
      year: '2022',
      location: { en: 'Uşak, TÜRKİYE', tr: 'Uşak, TÜRKİYE' },
      title: {
        en: 'Fatigue Life Assessment of a Railway Bridge',
        tr: 'Demiryolu Köprüsünün Yorulma Ömrü Tayini',
      },
      summary: {
        en: 'Fatigue life assessment of an 1896 railway bridge via field testing, digital twin calibration, and Eurocode-based reliability analysis.',
        tr: '1896 yapımı demiryolu köprüsünün saha testleri, dijital ikiz kalibrasyonu ve Eurocode esaslı güvenilirlik analiziyle yorulma ömrü değerlendirmesi.',
      },
      details: {
        en: 'The fatigue life of a railway bridge built around 1896 was assessed. The project included field testing, digital twin calibration, and Eurocode-based reliability index and fatigue calculations.',
        tr: '1896 civarında inşa edilen bir demiryolu köprüsünün yorulma ömrü değerlendirildi. Proje kapsamında saha testleri, dijital ikiz kalibrasyonu ile Eurocode esaslı güvenilirlik indeksi ve yorulma hesaplamaları gerçekleştirildi.',
      },
      tags: ['Eurocode', 'Fatigue Assessment', 'Structural Health Monitoring', 'Reliability Index', 'Digital Twin'],
    },
    {
      id: 'sabiha-gokcen',
      category: 'structural',
      year: '2022',
      location: { en: 'Uşak, TÜRKİYE', tr: 'Uşak, TÜRKİYE' },
      title: {
        en: 'Fatigue Life Assessment of a Railway Bridge',
        tr: 'Demiryolu Köprüsünün Yorulma Ömrü Tayini',
      },
      summary: {
        en: 'Fatigue life assessment of an 1896 railway bridge via field testing, digital twin calibration, and Eurocode-based reliability analysis.',
        tr: '1896 yapımı demiryolu köprüsünün saha testleri, dijital ikiz kalibrasyonu ve Eurocode esaslı güvenilirlik analiziyle yorulma ömrü değerlendirmesi.',
      },
      details: {
        en: 'The fatigue life of a railway bridge built around 1896 was assessed. The project included field testing, digital twin calibration, and Eurocode-based reliability index and fatigue calculations.',
        tr: '1896 civarında inşa edilen bir demiryolu köprüsünün yorulma ömrü değerlendirildi. Proje kapsamında saha testleri, dijital ikiz kalibrasyonu ile Eurocode esaslı güvenilirlik indeksi ve yorulma hesaplamaları gerçekleştirildi.',
      },
      tags: ['Eurocode', 'Fatigue Assessment', 'Structural Health Monitoring', 'Reliability Index', 'Digital Twin'],
    },
  ],

  degrees: [
    {
      period: '2025 – Present',
      periodTr: '2025 – Devam Ediyor',
      degree: { en: 'Ph.D. in Structural Mechanics', tr: 'Yapı Mekaniği Doktora (Ph.D.)' },
      institution: { en: 'Middle East Technical University (METU)', tr: 'Orta Doğu Teknik Üniversitesi (ODTÜ)' },
      location: 'Ankara, Türkiye',
      desc: {
        en: 'Graduate studies centered on structural mechanics.',
        tr: 'Yapı mekaniği üzerine lisansüstü çalışmalar.',
      },
    },
    {
      period: '2022 – 2025',
      periodTr: '2022 – 2025',
      degree: { en: 'M.Sc. in Civil Engineering', tr: 'İnşaat Mühendisliği Yüksek Lisans (M.Sc.)' },
      institution: { en: 'Middle East Technical University (METU)', tr: 'Orta Doğu Teknik Üniversitesi (ODTÜ)' },
      location: 'Ankara, Türkiye',
      desc: {
        en: 'Thesis: Impact of Developed Train Models and Historical Traffic Modeling on the Fatigue Life of a 19th Century Truss Railway Bridge Member',
        tr: 'Tez: Geliştirilen Tren Modelleri ve Tarihsel Trafik Modellemesinin 19. Yüzyıl Yapımı Bir Kafes Demiryolu Köprüsü Elemanının Yorulma Ömrüne Tesiri',
      },
    },
    {
      period: '2017 – 2022',
      periodTr: '2022 – 2025',
      degree: { en: 'B.Sc. in Civil Engineering', tr: 'İnşaat Mühendisliği Lisans (B.Sc.)' },
      institution: { en: 'Middle East Technical University (METU)', tr: 'Orta Doğu Teknik Üniversitesi (ODTÜ)' },
      location: 'Ankara, Türkiye',
      desc: {
        en: 'CGPA: 3.10',
        tr: 'CGPA: 3.10',
      },
    },
  ],

  experience: [
    {
      period: 'Oct 2022 – Present',
      periodTr: 'Kas 2022 – Devam Ediyor',
      role: { en: 'Structural Engineer & Software Developer', tr: 'Yapı Mühendisi ve Yazılım Geliştiricisi' },
      org: { en: 'Bridgewiz International Engineering & Consulting', tr: 'Bridgewiz Mühendislik' },
      location: 'Ankara',
      desc: {
        en: 'Actively involved in structural engineering, Operational Modal Analysis (OMA), field testing, design consultancy, and structural health monitoring and assessment.',
        tr: 'Yapı mühendisliği, Operasyonel Modal Analiz (OMA), saha testleri, tasarım danışmanlığı ile yapı sağlığı izleme ve değerlendirme alanlarında aktif olarak çalışıyorum.',
      },
    },
    {
      period: 'Mar 2022 – Jul 2022',
      periodTr: 'Mar 2022 – Tem 2020',
      role: { en: 'Undergraduate Teaching Assistant', tr: 'Lisans Öğrenim Asistanı' },
      org: { en: 'Middle East Technical University (METU)', tr: 'Orta Doğu Teknik Üniversitesi (ODTÜ)' },
      location: 'Ankara',
      desc: {
        en: 'CE461: Computer Applications in Foundation Engineering Undergraduate Teaching Assistant',
        tr: 'CE461: Computer Applications in Foundation Engineering Öğrenim Asistanı',
      },
    },
    {
      period: 'Aug 2021 – Oct 2021',
      periodTr: 'Ağu 2021 – Eyl 2021',
      role: { en: 'Civil Engineering Intern', tr: 'İnşaat Mühendisliği Stajyeri' },
      org: { en: 'Avrasya Consult Joint Venture — Yüksel Proje', tr: 'Avrasya Consult Ortak Girişimi — Yüksel Proje' },
      location: 'İstanbul (Marmaray Project Office)',
      desc: {
        en: 'Office internship in the Marmaray Project Office.',
        tr: 'Marmaray Proje Ofisi bünyesinde ofis stajı tamamlandı.',
      },
    },
    {
      period: 'Jul 2021 – Sep 2021',
      periodTr: 'Tem 2021 – Eyl 2021',
      role: { en: 'Civil Engineering Intern', tr: 'İnşaat Mühendisliği Stajyeri' },
      org: { en: 'General Directorate of Highways (KGM)', tr: 'Karayolları Genel Müdürlüğü (KGM)' },
      location: 'Konya – Antalya Highway (Alacabel Tunnel)',
      desc: {
        en: 'Field engineering internship on the Alacabel Highway Tunnel construction along the Konya–Antalya corridor.',
        tr: 'Konya–Antalya karayolu üzerindeki Alacabel Tüneli inşaatında saha mühendisliği stajı tamamlandı.',
      },
    },
    {
      period: 'Jul 2020 – Aug 2020',
      periodTr: 'Tem 2020 – Ağu 2020',
      role: { en: 'Civil Engineering Intern', tr: 'İnşaat Mühendisliği Stajyeri' },
      org: { en: 'BCT Construction Architecture Engineering Consultancy', tr: 'BCT İnşaat Mimarlık Mühendislik Danışmanlık' },
      location: 'Konya',
      desc: {
        en: 'Participated in construction consultancy and site supervision on the Selçuk University dormitory project.',
        tr: 'Selçuk Üniversitesi yurt inşaatı danışmanlık ve saha kontrol süreçlerinde yer alındı.',
      },
    },
  ],

  coursework: [
    {
      group: { en: 'Structural & Computational', tr: 'Yapı ve Hesaplamalı Yöntemler' },
      items: [
        { en: 'Non-linear Structural Analysis', tr: 'Doğrusal Olmayan Yapı Analizi' },
        { en: 'Behavior of RC Members & Structures', tr: 'Betonarme Yapı ve Elemanların Davranışı' },
        { en: 'Earthquake Engineering', tr: 'Deprem Mühendisliği' },
        { en: 'Structural Dynamics', tr: 'Yapı Dinamiği' },
        { en: 'Highway and Railroad Infrastructures', tr: 'Karayolu ve Demiryolu Altyapıları' },
        { en: 'Structural Health Monitoring', tr: 'Yapı Sağlığı İzleme' },
        { en: 'Seismic Base Isolation', tr: 'Sismik Temel İzolasyonu' },
      ],
    },
    {
      group: { en: 'Statistical & Mathematical', tr: 'İstatistik & Matematiksel' },
      items: [
        { en: 'Structural Reliability', tr: 'Yapı Güvenirliği' },
        { en: 'Structural Optimization', tr: 'Yapı Optimizasyonu' },
        { en: 'Finite Element Method', tr: 'Sonlu Elemanlar Metodu' },
      ],
    },
  ],

  activities: [
    {
      period: 'Oct 2025 – Present',
      periodTr: 'Eki 2025 – Günümüz',
      title: { en: 'Executive Board Member · METU Mythology Team', tr: 'Yönetim Kurulu Üyesi · ODTÜ Mitoloji Topluluğu' },
      detail: { en: 'Executive and Inspecting Board Member', tr: 'Yönetim ve Denetim Kurulu Üyeliği' },
    },
    {
      period: 'Oct 2021 – Jun 2022',
      periodTr: 'Eki 2021 – Haz 2022',
      title: { en: 'Executive Board Member · METU Civil Engineering Sustainability Team', tr: 'Yönetim Kurulu Üyesi · ODTÜ İnşaat Mühendisliği Sürdürülebilirlik Topluluğu' },
      detail: { en: 'President of Social Media & Design Commission', tr: 'Sosyal Medya ve Tasarım Komisyonu Başkanı' },
    },
    {
      period: '2018',
      periodTr: '2018',
      title: { en: 'Amateur Actor · Türk Halk Bilimi Topluluğu', tr: 'Amatör Oyuncu · Türk Halk Bilimi Topluluğu' },
      detail: { en: 'Stage performances and cultural ensemble participation at METU', tr: 'ODTÜ bünyesinde sahne çalışmaları ve kültürel etkinlikler' },
    },
  ],

  articles: [
    {
      id: 'yapi-muhendisliginde-kodlama',
      file: 'writings/yapi-muhendisliginde-kodlama.md',
      lang: 'tr',
      date: '2026-11-18',
      readMinutes: 5,
      topic: 'Mühendislik & Yazılım',
      title: 'Lorem ipsum',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
  ],
};