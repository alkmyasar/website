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
        projects: 'Projects',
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
      // en:
      projectsPage: {
      eyebrow: 'Engineering & Computational Work',
      title: 'Selected Projects',
      subtitle: 'Engineering design studies, bridge assessments, and computational tools developed across academic and applied settings.',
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
        projects: 'Projeler',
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
      // tr:
      projectsPage: {
      eyebrow: 'Mühendislik ve Hesaplamalı Çalışmalar',
      title: 'Seçili Projeler',
      subtitle: 'Akademik ve uygulamalı çalışmalarda geliştirilen mühendislik tasarımları, köprü değerlendirmeleri ve hesaplama araçları.',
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
  projectCategories: [
      { key: 'all', label: { en: 'All', tr: 'Tümü' } },
      { key: 'structural', label: { en: 'Structural', tr: 'Yapısal' } },
      { key: 'monitoring', label: { en: 'SHM', tr: 'YSİ' } },
      { key: 'software', label: { en: 'Software', tr: 'Yazılım' } },
    ],
  projects: [
    {
      id: 'usak-bridges',
      category: 'structural',
      year: '2022-2023',
      location: { en: 'Uşak, TÜRKİYE', tr: 'Uşak, TÜRKİYE' },
      title: {
        en: 'Fatigue Life Assessment of Railway Bridges in Uşak',
        tr: 'Uşak\'ta Bulunan Demiryolu Köprüsülerinin Yorulma Ömrü Tayini',
      },
      summary: {
        en: 'Fatigue life assessment of 1896 railway bridges via field testing, digital twin calibration, and Eurocode-based reliability analysis.',
        tr: '1896 yapımı demiryolu köprülerinin saha testleri, dijital ikiz kalibrasyonu ve Eurocode esaslı güvenilirlik analiziyle yorulma ömrü değerlendirmesi.',
      },
      details: {
        en: 'The fatigue life of three railway bridges built around 1896 was assessed. The project included field testing, digital twin calibration, and Eurocode-based reliability index and fatigue calculations.',
        tr: '1896 civarında inşa edilen üç demiryolu köprüsünün yorulma ömrü değerlendirildi. Proje kapsamında saha testleri, dijital ikiz kalibrasyonu ile Eurocode esaslı güvenilirlik indeksi ve yorulma hesaplamaları gerçekleştirildi.',
      },
      tags: ['Eurocode', 'Fatigue Assessment', 'Structural Health Monitoring', 'Reliability Index', 'Digital Twin', 'LARSA'],
    },
    {
      id: 'sabiha-gokcen',
      category: 'structural',
      year: '2023',
      location: { en: 'Istanbul, TÜRKİYE', tr: 'İstanbul, TÜRKİYE' },
      title: {
        en: 'Seismic Retrofitting - Hanger Structures of TEC',
        tr: 'Sismik Güçlendirme - TEC Askı Yapıları',
      },
      summary: {
        en: 'Seismic performance assessment and retrofitting design of engine hanger structures at TEC, covering field investigations and structural modeling.',
        tr: 'TEC bünyesindeki motor askı yapılarının saha incelemeleri, yapısal modelleme ve sismik performans değerlendirmesi ile güçlendirme tasarımı.',
      },
      details: {
        en: 'Seismic performance assessment and structural strengthening of the engine hanger structures at Turkish Engine Center (TEC) were conducted. The project encompassed on-site field investigations, finite element modeling, seismic performance evaluation, and the design of retrofitting solutions to ensure compliance with seismic safety requirements.',
        tr: 'Türk Motor Merkezi (TEC) bünyesindeki motor askı yapılarının deprem performansı değerlendirmesi ve yapısal güçlendirmesi gerçekleştirildi. Proje kapsamında saha incelemeleri, sonlu elemanlar modellemesi, sismik performans analizi ve deprem güvenliği gereksinimlerini karşılamaya yönelik güçlendirme tasarımı yapıldı.',
      },
      tags: ['Seismic Performance Evaluation', 'Retrofitting', 'LARSA'],
    },
    {
      id: 'karababa-bridge',
      category: 'structural',
      year: '2023-2024',
      location: { en: 'Adıyaman, TÜRKİYE', tr: 'Adıyaman, TÜRKİYE' },
      title: {
        en: 'Construction Consultancy - Balanced Cantilever Karababa Bridge',
        tr: 'Yapım Danışmanlığı - Dengeli Konsol Karababa Köprüsü',
      },
      summary: {
        en: 'Construction engineering consultancy and geometry (camber) control for the balanced cantilever Karababa Bridge over the Euphrates River.',
        tr: 'Fırat Nehri üzerindeki dengeli konsol Karababa Köprüsü için yapım mühendisliği danışmanlığı ve ano kurulum kotu (geometri) kontrolü.',
      },
      details: {
        en: 'Provided construction engineering consultancy for the Karababa Bridge, a balanced cantilever prestressed concrete bridge spanning the Euphrates River between Adıyaman and Şanlıurfa. The scope included staged construction analysis, camber calculations, and geometry control to determine segment casting and erection elevations.',
        tr: 'Adıyaman ve Şanlıurfa arasında Fırat Nehri üzerinde yer alan dengeli konsol öngerilmeli betonarme Karababa Köprüsü için yapım mühendisliği danışmanlığı verildi. Çalışma kapsamında aşamalı yapım analizi, ters sehim hesaplamaları ve anoların döküm/kurulum kotlarının tayinine yönelik geometri kontrolü gerçekleştirildi.',
      },
      tags: ['Balanced Cantilever Bridge', 'Consultancy', 'LARSA'],
    },
    {
      id: 'beylerderesi-bridge',
      category: 'structural',
      year: '2023',
      location: { en: 'Malatya, TÜRKİYE', tr: 'Malatya, TÜRKİYE' },
      title: {
        en: 'Seismic Retrofitting - Beylerderesi Bridge',
        tr: 'Sismik Güçlendirme - Beylerderesi Köprüsü',
      },
      summary: {
        en: 'Post-earthquake seismic retrofitting of the damaged piers and Structural Health Monitoring (SHM) system design for the Beylerderesi Masonry Bridge in Malatya.',
        tr: 'Malatya\'daki yığma Beylerderesi Köprüsü\'nün deprem hasarlı ayakları için sismik güçlendirme ve Yapı Sağlığı İzleme (SHM) sistemi tasarımı.',
      },
      details: {
        en: 'Seismic retrofitting of the Beylerderesi Masonry Bridge in Malatya. Following earthquake-induced damage to the bridge piers, retrofitting measures were designed to restore structural integrity and extend the bridge\'s operational life. Additionally, a Structural Health Monitoring (SHM) system was designed for the bridge based on an ANSYS finite element model, although the monitoring implementation phase was later cancelled.',
        tr: 'Malatya\'daki yığma Beylerderesi Köprüsü\'nün sismik güçlendirmesi gerçekleştirildi. Deprem nedeniyle hasar gören köprü ayakları, yapının bütünlüğünü yeniden sağlamak ve hizmet ömrünü sürdürmek amacıyla güçlendirildi. Ayrıca ANSYS\'te oluşturulan model kullanılarak köprü için bir Yapı Sağlığı İzleme (SHM) sistemi tasarlandı, ancak izleme uygulamasının hayata geçirilmesi daha sonra iptal edildi.',
      },
      tags: ['Seismic Retrofitting', 'Structural Health Monitoring', 'ANSYS'],
    },
    {
      id: 'esenler-bridge',
      category: 'structural',
      year: '2023',
      location: { en: 'Istanbul, TÜRKİYE', tr: 'İstanbul, TÜRKİYE' },
      title: {
        en: 'Design Review of Esenler Bus Terminal Bridges Seismic Retrofitting',
        tr: 'Esenler Otogarı Köprüleri Sismik Güçlendirme Proje Kontrolü',
      },
      summary: {
        en: 'Independent design review and technical verification of the seismic retrofitting project for the Esenler Bus Terminal bridges.',
        tr: 'Esenler Otogarı köprülerinin sismik güçlendirme projesi için bağımsız proje kontrolü ve teknik doğrulama.',
      },
      details: {
        en: 'Conducted an independent technical design review for the seismic retrofitting project of the Esenler Bus Terminal bridges. The scope involved verifying structural analysis models, checking design calculations, and reviewing the proposed retrofitting details for compliance with relevant seismic codes and engineering standards.',
        tr: 'Esenler Otogarı köprülerinin sismik güçlendirme projesi kapsamında bağımsız teknik proje kontrolü gerçekleştirildi. Çalışma; yapısal analiz modellerinin doğrulanmasını, tasarım hesaplarının kontrol edilmesini ve önerilen güçlendirme detaylarının ilgili deprem yönetmelikleri ile mühendislik standartlarına uygunluğunun incelenmesini kapsadı.',
      },
      tags: ['Seismic Retrofitting', 'Design Review', 'Code Compliance'],
    },
    {
      id: 'golbasi-bridge',
      category: 'structural',
      year: '2023',
      location: { en: 'Ankara, TÜRKİYE', tr: 'Ankara, TÜRKİYE' },
      title: {
        en: 'Cable Force Identification and Retensioning of Gölbaşı Pedestrian-Cycling Bridge',
        tr: 'Gölbaşı Bisiklet-Yaya Köprüsü Kablo Kuvveti Tayini ve Yeniden Germe İşlemleri',
      },
      summary: {
        en: 'Vibration-based cable tension identification via accelerometer measurements and FFT analysis, followed by cable re-tensioning for the Gölbaşı Pedestrian-Cycling Bridge.',
        tr: 'Gölbaşı Bisiklet-Yaya Köprüsü kablolarında ivmeölçer ölçümleri ve FFT analiziyle eksenel kuvvet tayini ve yeniden germe uygulamaları.',
      },
      details: {
        en: 'Conducted vibration-based cable force identification and re-tensioning operations for the Gölbaşı Pedestrian and Cycling Bridge. Acceleration measurements were recorded on the bridge cables using accelerometers, and Fast Fourier Transform (FFT) analyses were performed to extract natural frequencies. Based on the identified axial tension forces, cable re-tensioning adjustments were carried out to achieve the target design force distribution.',
        tr: 'Gölbaşı Bisiklet ve Yaya Köprüsü\'nde titreşim esaslı kablo kuvveti tayini ve yeniden germe çalışmaları gerçekleştirildi. Köprü kablolarından ivmeölçerler yardımıyla titreşim ölçümleri alınarak doğal frekansların belirlenmesi için Hızlı Fourier Dönüşümü (FFT) analizleri yapıldı. Elde edilen eksenel yük değerleri doğrultusunda, hedeflenen tasarım kuvvet dağılımını sağlamak amacıyla kablolarda yeniden germe işlemleri uygulandı.',
      },
      tags: ['Cable Force Identification', 'FFT Analysis', 'Field Testing'],
    },
    {
      id: 'kazan-soda',
      category: 'structural',
      year: '2023',
      location: { en: 'Ankara, TÜRKİYE', tr: 'Ankara, TÜRKİYE' },
      title: {
        en: 'Damper Effectiveness Testing and Vibration Analysis at Kazan Soda Plant',
        tr: 'Kazan Soda Fabrika Binası Damper Etkinliği Testleri ve Titreşim Analizi',
      },
      summary: {
        en: 'Field testing and accelerometer-based vibration analysis to quantify damper effectiveness and vibration reduction at the Kazan Soda factory building.',
        tr: 'Kazan Soda fabrika binasında ivmeölçer ölçümleri ve titreşim analizleriyle damperlerin titreşim azaltma etkinliğinin belirlenmesi.',
      },
      details: {
        en: 'Conducted on-site vibration testing and dynamic data analysis to evaluate the effectiveness of structural dampers installed in the Kazan Soda factory building. Acceleration responses were recorded using accelerometers under operational conditions, and signal processing analyses were performed to quantify the level of vibration attenuation achieved by the damping system.',
        tr: 'Kazan Soda fabrika binasında yer alan sönümleyicilerin (damperlerin) etkinliğini değerlendirmek amacıyla saha titreşim testleri ve dinamik veri analizleri gerçekleştirildi. İvmeölçerler yardımıyla işletme koşulları altında ivme verileri toplanarak, uygulanan sinyal işleme analizleriyle damper sisteminin yapısal titreşimleri ne ölçüde azalttığı nicel olarak ortaya konuldu.',
      },
      tags: ['Vibration Monitoring', 'Damper Performance', 'Field Testing', 'Signal Processing', 'Industrial Structures'],
    },
    {
      id: 'karabuk-bridges',
      category: 'structural',
      year: '2023',
      location: { en: 'Karabük, TÜRKİYE', tr: 'Karabük, TÜRKİYE' },
      title: {
        en: 'Rail Stress Monitoring and Field Testing on 13 Railway Bridges in Karabük',
        tr: 'Karabük\'teki 13 Demiryolu Köprüsünde Ray Gerilimi İzleme ve Saha Testleri',
      },
      summary: {
        en: 'Field testing of acceleration and braking induced rail stresses across 13 railway bridges in Karabük using personally fabricated strain gauges under varying active and inactive locomotive configurations.',
        tr: 'Karabük\'teki 13 demiryolu köprüsünde bizzat ürettiğim strain gauge\'ler kullanılarak, farklı aktif/pasif lokomotif konfigürasyonlarında ivmelenme ve frenleme kaynaklı ray gerilimlerinin saha testleriyle incelenmesi.',
      },
      details: {
        en: 'Conducted field testing across 13 railway bridges in Karabük to investigate rail stresses induced by locomotive acceleration and braking. Strain gauges that I personally fabricated were installed directly onto the rails to capture real-time longitudinal stress responses. Comparative tests were performed under different traction configurations—specifically 4 active (powered) locomotives versus 2 active and 2 inactive (unpowered) locomotives—to evaluate the impact of traction and braking forces on rail behavior.',
        tr: 'Karabük\'teki 13 adet demiryolu köprüsünde lokomotiflerin ivmelenme ve frenleme hareketleri sırasında raylarda oluşan gerilimleri incelemek amacıyla saha testleri gerçekleştirildi. Gerçek zamanlı boyuna gerilim tepkilerini ölçmek için bizzat tarafımdan üretilen gerinim ölçerler (strain gauge) doğrudan raylara monte edildi. Çekiş ve frenleme kuvvetlerinin ray davranışı üzerindeki etkisini değerlendirmek amacıyla, 4 aktif (sıcak) lokomotif ile 2 aktif ve 2 pasif (soğuk) lokomotif konfigürasyonları altında karşılaştırmalı testler yürütüldü.',
      },
      tags: ['Railway Bridges', 'Strain Gauges', 'Field Testing', 'Rail Stress', 'Custom Instrumentation', 'Track-Bridge Interaction'],
    },
    {
      id: 'dubai-software',
      category: 'software',
      year: '2023',
      location: { en: 'Dubai, UAE', tr: 'Dubai, BAE' },
      title: {
        en: 'Bridge Inventory Management Software for Dubai Roads and Transport Authority (RTA)',
        tr: 'Dubai Yol ve Ulaşım Otoritesi (RTA) İçin Köprü Envanter Yönetim Yazılımı',
      },
      summary: {
        en: 'Development of a bridge inventory management software for Dubai RTA, initially built on Android with Kotlin and later migrated to Windows using C# and .NET.',
        tr: 'Dubai RTA için başlangıçta Kotlin ile Android tabanlı geliştirilen, ardından C# ve .NET ile Windows platformuna taşınan köprü envanter yönetim yazılımı.',
      },
      details: {
        en: 'Developed a bridge inventory management software platform for the Dubai Roads and Transport Authority (RTA) to organize, track, and manage structural asset data. The application was initially developed for Android devices using Kotlin to support field operations, and was subsequently migrated to a Windows desktop platform built with C# and .NET to enhance performance, workflow integration, and scalability.',
        tr: 'Dubai Yol ve Ulaşım Otoritesi (RTA) için yapısal varlık verilerini düzenlemek, takip etmek ve yönetmek amacıyla bir köprü envanter yönetim yazılımı geliştirildi. Saha operasyonlarını desteklemek üzere başlangıçta Kotlin kullanılarak Android tabanlı geliştirilen uygulama, ilerleyen süreçte performans, iş akışı entegrasyonu ve ölçeklenebilirliği artırmak amacıyla C# ve .NET teknolojileriyle Windows masaüstü platformuna taşındı.',
      },
      tags: ['Bridge Inventory Management', 'Software Development', 'C#,', '.NET', 'Kotlin', 'Asset Management'],
    },
    {
      id: 'german-bridge',
      category: 'structural',
      year: '2024',
      location: { en: 'Adıyaman, TÜRKİYE', tr: 'Adıyaman, TÜRKİYE' },
      title: {
        en: 'Operational Modal Analysis and Field Testing of Alman Bridge',
        tr: 'Alman Köprüsü Operasyonel Modal Analizi ve Saha Testleri',
      },
      summary: {
        en: 'Structural characterization of the Alman Bridge through on-site field testing, LVDT and accelerometer measurements, signal processing, and Operational Modal Analysis (OMA).',
        tr: 'Alman Köprüsü\'nün LVDT ve ivmeölçer ölçümleri, sinyal işleme ve Operasyonel Modal Analiz (OMA) yöntemleriyle yapısal karakteristiğinin belirlenmesi.',
      },
      details: {
        en: 'Conducted field testing and Operational Modal Analysis (OMA) on the Alman Bridge to characterize its structural behavior. Using accelerometers and Linear Variable Differential Transformers (LVDTs), ambient and operational response data were collected on-site. Through signal processing and modal identification techniques, the bridge\'s dynamic properties—such as natural frequencies, mode shapes, and displacement responses—were determined to establish an accurate understanding of its structural condition.',
        tr: 'Alman Köprüsü\'nün yapısal karakteristiğini belirlemek amacıyla saha testleri ve Operasyonel Modal Analiz (OMA) çalışmaları gerçekleştirildi. İvmeölçerler ve doğrusal yer değiştirme sensörleri (LVDT) kullanılarak köprü üzerinden çevresel ve operasyonel tepki verileri toplandı. Uygulanan sinyal işleme ve modal tanımlama analizleri sonucunda köprünün doğal frekansları, mod şekilleri ve yer değiştirme davranışları tespit edilerek mevcut yapısal durumu ortaya konuldu.',
      },
      tags: ['Operational Modal Analysis (OMA)', 'Field Testing', 'Signal Processing', 'Structural Identification'],
    },
    {
      id: 'varda-bridge',
      category: 'structural',
      year: '2024',
      location: { en: 'Adana, TÜRKİYE', tr: 'Adana, TÜRKİYE' },
      title: {
        en: 'Operational Modal Analysis and Field Testing of Varda Bridge',
        tr: 'Varda Köprüsü Operasyonel Modal Analizi ve Saha Testleri',
      },
      summary: {
        en: 'Field testing, LVDT and accelerometer measurements, signal processing, and Operational Modal Analysis (OMA) to determine the structural characteristics of the Varda Bridge.',
        tr: 'Varda Köprüsü\'nün yapısal karakteristiğini belirlemek amacıyla yapılan LVDT ve ivmeölçer ölçümleri, sinyal işleme ve Operasyonel Modal Analiz (OMA) çalışmaları.',
      },
      details: {
        en: 'Performed on-site field testing and Operational Modal Analysis (OMA) on the Varda Bridge to evaluate its dynamic characteristics and structural behavior. Ambient and operational vibration and displacement data were acquired using accelerometers and Linear Variable Differential Transformers (LVDTs). Subsequent signal processing and modal analysis identified the bridge\'s natural frequencies, mode shapes, and structural responses, providing a clear assessment of its current condition.',
        tr: 'Varda Köprüsü\'nün dinamik özelliklerini ve yapısal davranışını değerlendirmek amacıyla saha testleri ve Operasyonel Modal Analiz (OMA) gerçekleştirildi. İvmeölçerler ve doğrusal yer değiştirme sensörleri (LVDT) aracılığıyla çevresel ve operasyonel titreşim ile yer değiştirme verileri toplandı. Yapılan sinyal işleme ve modal analizler neticesinde köprünün doğal frekansları, mod şekilleri ve yapısal tepkileri belirlenerek mevcut durumu ortaya konuldu.',
      },
      tags: ['Operational Modal Analysis (OMA)', 'Field Testing', 'Signal Processing', 'Structural Identification'],
    },
    {
      id: 'great-meander-bridge',
      category: 'structural',
      year: '2024',
      location: { en: 'Denizli, TÜRKİYE', tr: 'Denizli, TÜRKİYE' },
      title: {
        en: 'Fatigue Life and Reliability Assessment of Büyük Menderes Through-Girder Bridge',
        tr: 'Büyük Menderes Köprüsü Yorulma Ömrü ve Güvenilirlik Değerlendirmesi',
      },
      summary: {
        en: 'Field testing, Operational Modal Analysis (OMA), reliability index calculation, and fatigue life verification of the through-girder Büyük Menderes Bridge.',
        tr: 'Through-girder tipteki Büyük Menderes Köprüsü\'nün saha testleri, Operasyonel Modal Analiz (OMA), güvenilirlik indisi hesabı ve yorulma tahkiki.',
      },
      details: {
        en: 'Conducted a comprehensive fatigue life and structural reliability assessment for the Büyük Menderes Bridge, a through-girder type bridge. On-site field testing and Operational Modal Analysis (OMA) were performed to capture the bridge\'s actual dynamic behavior and calibrate its structural representation. Based on the experimental findings, reliability index calculations and fatigue verifications were carried out to evaluate the bridge\'s remaining service life and structural safety.',
        tr: 'Alttan tabliyeli kirişli (through-girder) tipteki Büyük Menderes Köprüsü için kapsamlı yorulma ömrü ve yapısal güvenilirlik değerlendirmesi gerçekleştirildi. Köprünün gerçek dinamik davranışını belirlemek amacıyla saha testleri ve Operasyonel Modal Analiz (OMA) çalışmaları yapıldı. Elde edilen deneysel veriler doğrultusunda güvenilirlik indisi hesaplamaları ve yorulma tahkikleri yapılarak köprünün kalan hizmet ömrü ve yapısal güvenliği ortaya konuldu.',
      },
      tags: ['Fatigue Life Assessment', 'Reliability Index', 'Operational Modal Analysis (OMA)', 'Field Testing', 'Through-Girder Bridge'],
    },
    {
      id: 'baspinar-girders',
      category: 'structural',
      year: '2024-2025',
      location: { en: 'Gaziantep, TÜRKİYE', tr: 'Gaziantep, TÜRKİYE' },
      title: {
        en: 'Condition Assessment and Reusability Evaluation of 350 Idle Beams at Başpınar OIZ',
        tr: 'Başpınar OSB\'deki 350 Atıl Kirişin Durum Tespiti ve Yeniden Kullanılabilirlik Değerlendirmesi',
      },
      summary: {
        en: 'Structural condition verification and reusability assessment of 350 idle beams at Başpınar OIZ using LVDT and accelerometer measurements.',
        tr: 'Başpınar OSB\'de atıl durumdaki 350 kirişin LVDT ve ivmeölçer ölçümleriyle mevcut durum tahkiki ve yeniden kullanılabilirlik değerlendirmesi.',
      },
      details: {
        en: 'Conducted a structural condition assessment to evaluate the reusability of 350 idle beams at the Başpınar Organized Industrial Zone (OIZ). Using Linear Variable Differential Transformers (LVDTs) and accelerometers, field tests were performed to measure displacement and dynamic responses. The collected data were analyzed to verify the current structural integrity and stiffness of the beams, determining their suitability for reuse.',
        tr: 'Başpınar Organize Sanayi Bölgesi\'nde (OSB) atıl durumda bulunan 350 adet kirişin yeniden kullanılabilirliğini değerlendirmek amacıyla yapısal durum tespiti gerçekleştirildi. Doğrusal yer değiştirme sensörleri (LVDT) ve ivmeölçerler kullanılarak kirişlerin yer değiştirme ve dinamik tepkilerini ölçmeye yönelik saha testleri yapıldı. Elde edilen verilerin analiziyle kirişlerin mevcut yapısal bütünlüğü ve rijitliği tahkik edilerek yeniden kullanıma uygunlukları belirlendi.',
      },
      tags: ['Condition Assessment', 'Field Testing', 'Signal Processing', 'Reusability Evaluation', 'Structural Verification'],
    },
    {
      id: 'maras-bridge',
      category: 'structural',
      year: '2024-2025',
      location: { en: 'Maraş, TÜRKİYE', tr: 'Maraş, TÜRKİYE' },
      title: {
        en: 'Load Transfer Verification and Field Testing of a Repaired Truss Bridge in Kahramanmaraş',
        tr: 'Kahramanmaraş\'taki Onarılmış Kafes Köprüde Yük Aktarımı Doğrulaması ve Saha Testleri',
      },
      summary: {
        en: 'Field testing of a repaired truss bridge in Kahramanmaraş using personally fabricated strain gauges to verify proper load transfer across newly replaced structural members.',
        tr: 'Kahramanmaraş\'ta eleman değişimi yapılan kafes köprüde ürettiğim strain gauge\'ler ile saha testleri yapılarak yeni elemanlarda yük akışının doğrulanması.',
      },
      details: {
        en: 'Conducted field testing on a truss bridge in Kahramanmaraş where existing structural members were cut out and replaced with newly connected elements. Using strain gauges that I personally fabricated and installed on the critical members, real-time strain responses were measured under loading. The experimental data were analyzed to verify whether proper load transfer and continuous load paths were effectively established across the newly replaced members.',
        tr: 'Kahramanmaraş\'ta mevcut yapısal elemanları kesilerek yeni elemanlarla değiştirilen bir kafes köprüde saha testleri gerçekleştirildi. Bizzat ürettiğim gerinim ölçerlerin (strain gauge) kritik elemanlara monte edilmesiyle yükleme altındaki gerçek zamanlı gerinim tepkileri ölçüldü. Elde edilen deneysel veriler analiz edilerek, yeni bağlanan elemanlar üzerinden doğru yük akışının ve yük aktarımının sağlanıp sağlanmadığı doğrulandı.',
      },
      tags: ['Truss Bridge', 'Load Path Verification', 'Strain Gauges', 'Field Testing', 'Custom Instrumentation'],
    },
    {
      id: 'kocaeli-culvert',
      category: 'monitoring',
      year: '2025-2026',
      location: { en: 'Kocaeli, TÜRKİYE', tr: 'Kocaeli, TÜRKİYE' },
      title: {
        en: 'Structural Health Monitoring (SHM) Installation and Monthly Reporting for a Railway Culvert in Kocaeli',
        tr: 'Kocaeli\'deki Demiryolu Menfezi İçin SHM Sistemi Kurulumu ve Aylık Veri Raporlaması',
      },
      summary: {
        en: 'LVDT and Structural Health Monitoring (SHM) system installation, accompanied by monthly data evaluation and reporting for a railway culvert in Kocaeli.',
        tr: 'Kocaeli\'deki bir demiryolu menfezinde LVDT ve Yapı Sağlığı İzleme (SHM) sistemi kurulumu ile aylık SHM verilerinin değerlendirilmesi ve raporlanması.',
      },
      details: {
        en: 'Installed a Structural Health Monitoring (SHM) system equipped with Linear Variable Differential Transformers (LVDTs) on a culvert carrying a railway line in Kocaeli. The scope included on-site sensor instrumentation, continuous data acquisition setup, and the ongoing monthly evaluation and engineering reporting of SHM data to track structural performance and detect potential anomalies under operational railway loads.',
        tr: 'Kocaeli ilinde üzerinden demiryolu hattı geçen bir menfezde doğrusal yer değiştirme sensörleri (LVDT) içeren Yapı Sağlığı İzleme (SHM) sistemi kurulumu gerçekleştirildi. Proje kapsamında saha sensör montajı, sürekli veri toplama altyapısının oluşturulması ve işletme altındaki yapısal performansın takibi ile olası anormalliklerin tespiti amacıyla SHM verilerinin aylık olarak değerlendirilip raporlanması süreçleri yürütüldü.',
      },
      tags: ['Structural Health Monitoring (SHM)', 'Railway Culvert', 'Data Analysis', 'Condition Reporting'],
    },
    {
      id: 't26-tunnel',
      category: 'monitoring',
      year: '2025-2026',
      location: { en: 'Maraş, TÜRKİYE', tr: 'Maraş, TÜRKİYE' },
      title: {
        en: 'Structural Health Monitoring (SHM) of Inter-Segment Movements in T26 Tunnel',
        tr: 'T26 Tüneli Segmentler Arası Hareketliliklerin Yapı Sağlığı İzleme (SHM) ve Raporlaması',
      },
      summary: {
        en: 'Structural Health Monitoring (SHM) and reporting of inter-segment movements in the T26 Tunnel using tiltmeters, LVDTs, and personally fabricated strain gauges.',
        tr: 'T26 Tüneli\'nde tiltmetre, LVDT ve bizzat ürettiğim strain gauge\'ler kullanılarak tünel segmentleri arası hareketliliklerin izlenmesi ve raporlanması.',
      },
      details: {
        en: 'Monitored and reported relative movements between tunnel lining segments in the T26 Tunnel using a comprehensive Structural Health Monitoring (SHM) setup. Instrumentation included tiltmeters, Linear Variable Differential Transformers (LVDTs), and strain gauges that I personally fabricated. Continuous measurement data were analyzed and compiled into periodic engineering reports to track inter-segment displacements, tilt variations, and structural behavior.',
        tr: 'T26 Tüneli\'nde tünel segmentleri arasındaki göreceli hareketlilikler kapsamlı bir Yapı Sağlığı İzleme (SHM) sistemiyle izlendi ve raporlandı. Enstrümantasyon kapsamında tiltmetreler, doğrusal yer değiştirme sensörleri (LVDT) ve bizzat tarafımdan üretilen gerinim ölçerler (strain gauge) kullanıldı. Elde edilen sürekli ölçüm verileri analiz edilerek segmentler arası yer değiştirmelerin, eğim değişimlerinin ve yapısal davranışın takibi amacıyla düzenli mühendislik raporları hazırlandı.',
      },
      tags: ['Structural Health Monitoring (SHM)', 'Tunnel Monitoring', 'Data Analysis', 'Custom Instrumentation'],
    },
    {
      id: 'yht-bridge',
      category: 'structural',
      year: '2025-2026',
      location: { en: 'Çorum, TÜRKİYE', tr: 'Çorum, TÜRKİYE' },
      title: {
        en: 'Design and Construction Consultancy for High-Speed Railway Bridges on the Delice–Çorum Line',
        tr: 'Delice–Çorum Hızlı Tren Hattı Köprüleri Proje ve Yapım Danışmanlığı',
      },
      summary: {
        en: 'Design and construction consultancy, structural modeling, and Eurocode-based verifications for multiple high-speed railway bridges on the Delice–Çorum line.',
        tr: 'Delice–Çorum hattındaki birçok hızlı tren köprüsü için proje ve yapım danışmanlığı, yapısal modelleme ve Eurocode tabanlı kontroller.',
      },
      details: {
        en: 'Provided design and construction engineering consultancy for multiple high-speed railway bridges along the Delice–Çorum line. The scope included developing detailed structural analysis models, reviewing design and construction stages, and performing Eurocode-based structural checks and verifications to ensure compliance with high-speed railway loading and safety requirements.',
        tr: 'Delice–Çorum hızlı tren hattı üzerindeki birçok demiryolu köprüsü için proje ve yapım mühendisliği danışmanlığı verildi. Çalışma kapsamında detaylı yapısal analiz modellerinin oluşturulması, tasarım ve yapım aşamalarının incelenmesi ile yüksek hızlı tren yükleme ve güvenlik gereksinimlerine uygunluğun sağlanması amacıyla Eurocode tabanlı yapısal kontroller ve tahkikler gerçekleştirildi.',
      },
      tags: ['High-Speed Railway', 'Bridge Engineering', 'Design & Construction Consultancy', 'Structural Modeling', 'Eurocode'],
    },
    {
      id: 'aso-bridge',
      category: 'structural',
      year: '2026',
      location: { en: 'Ankara, TÜRKİYE', tr: 'Ankara, TÜRKİYE' },
      title: {
        en: 'Root cause investigation, on-site field measurements, vibration evaluation, and engineering mitigation recommendations for the Ankara Chamber of Industry (ASO) bridges.',
        tr: 'Ankara Sanayi Odası (ASO) köprülerindeki titreşim probleminin sebeplerinin irdelenmesi, saha ölçümleriyle değerlendirilmesi ve çözüm önerilerinin sunulması.',
      },
      summary: {
        en: 'Seismic performance evaluation of reinforced concrete industrial buildings at the Afşin-Elbistan Thermal Power Plant.',
        tr: 'Afşin-Elbistan Termik Santrali\'ndeki betonarme endüstriyel binaların sismik performans değerlendirmesi.',
      },
      details: {
        en: 'Investigated excessive vibration issues on the Ankara Chamber of Industry (ASO) bridges to identify their underlying causes. On-site vibration measurements were conducted under operational conditions, and the collected data were analyzed to evaluate the severity and dynamic characteristics of the vibrations. Based on the experimental findings, engineering mitigation strategies and practical solutions were proposed to resolve the vibration problem.',
        tr: 'Ankara Sanayi Odası (ASO) köprülerinde yaşanan titreşim problemlerinin temel nedenlerini belirlemek amacıyla kapsamlı bir inceleme gerçekleştirildi. İşletme koşulları altında yapılan saha ölçümleriyle elde edilen veriler analiz edilerek titreşimlerin şiddeti ve dinamik özellikleri değerlendirildi. Deneysel bulgular doğrultusunda titreşim problemini gidermeye yönelik mühendislik çözümleri ve iyileştirme önerileri sunuldu.',
      },
      tags: ['Vibration Analysis', 'Field Measurements', 'Root Cause Investigation', 'Vibration Mitigation'],
    },
    {
      id: 'afsin-building',
      category: 'structural',
      year: '2026',
      location: { en: 'Kahramanmaraş, TÜRKİYE', tr: 'Kahramanmaraş, TÜRKİYE' },
      title: {
        en: 'Seismic Performance Assessment of Afşin-Elbistan Thermal Power Plant Buildings',
        tr: 'Afşin-Elbistan Termik Santrali Binaları Sismik Performans Değerlendirmesi',
      },
      summary: {
        en: 'Seismic performance evaluation of reinforced concrete industrial buildings at the Afşin-Elbistan Thermal Power Plant.',
        tr: 'Afşin-Elbistan Termik Santrali\'ndeki betonarme endüstriyel binaların sismik performans değerlendirmesi.',
      },
      details: {
        en: 'Conducted seismic performance assessments for two reinforced concrete (RC) industrial buildings at the Afşin-Elbistan Thermal Power Plant. Detailed three-dimensional finite element models were developed in SAP2000 to analyze the structural behavior under earthquake loading and evaluate the buildings\' overall seismic performance and safety.',
        tr: 'Afşin-Elbistan Termik Santrali bünyesindeki iki betonarme endüstriyel binanın sismik performans değerlendirmesi gerçekleştirildi. Yapıların deprem yükleri altındaki davranışını analiz etmek ve genel sismik performans ile güvenlik düzeylerini incelemek amacıyla SAP2000 yazılımında detaylı üç boyutlu sonlu elemanlar modelleri oluşturuldu.',
      },
      tags: ['Seismic Performance Assessment', 'Industrial Structures', 'Reinforced Concrete', 'SAP2000'],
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