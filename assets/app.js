// =========================================================================
// APP STATE
// =========================================================================
const state = {
  lang: 'en',
  route: document.body.dataset.page || 'home',
  theme: 'light',
  projectFilter: 'all',
  articleLangFilter: 'all',
  articleQuery: '',
  activeProjectId: null,
  activeArticleId: null,
};

try {
  const savedLang = localStorage.getItem('ayk_lang');
  if (savedLang === 'en' || savedLang === 'tr') state.lang = savedLang;
  const savedTheme = localStorage.getItem('ayk_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
} catch (e) {}

// =========================================================================
// SHARED LAYOUT SHELL (Header, Footer, Modals, Toast)
// =========================================================================
function renderLayoutShell() {
  document.getElementById('siteHeader').innerHTML = `
    <header class="sticky top-0 z-40 bg-canvas/90 dark:bg-darkCanvas/90 backdrop-blur-md border-b border-line dark:border-darkLine">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="index.html" class="flex items-center gap-3 text-left group focus:outline-none">
          <span class="w-9 h-9 rounded-lg bg-ink dark:bg-darkSteel text-canvas dark:text-darkCanvas font-mono text-xs font-semibold tracking-wider flex items-center justify-center transition-transform group-hover:scale-105">
            AYK
          </span>
          <div class="hidden sm:block">
            <div class="text-sm font-semibold tracking-tight leading-none">Alkım Yaşar Kurtuluş</div>
            <div id="brandSubtitle" class="text-[11px] text-muted dark:text-darkMuted mt-1 font-mono">Structural Engineering &amp; Code</div>
          </div>
        </a>

        <nav aria-label="Primary" class="hidden md:flex items-center gap-1">
          <a href="index.html" data-route="home" class="nav-link px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"></a>
          <a href="projects.html" data-route="projects" class="nav-link px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"></a>
          <a href="education.html" data-route="education" class="nav-link px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"></a>
          <a href="writings.html" data-route="writings" class="nav-link px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"></a>
        </nav>

        <div class="flex items-center gap-2">
          <div class="inline-flex items-center rounded-lg border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-0.5" role="group" aria-label="Language">
            <button type="button" id="langEnBtn" class="px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors">EN</button>
            <button type="button" id="langTrBtn" class="px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors">TR</button>
          </div>

          <button type="button" id="themeToggleBtn" aria-label="Toggle theme" class="w-9 h-9 rounded-lg border border-line dark:border-darkLine bg-surface dark:bg-darkSurface flex items-center justify-center text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk transition-colors">
            <i data-lucide="moon" class="w-4 h-4 block dark:hidden"></i>
            <i data-lucide="sun" class="w-4 h-4 hidden dark:block"></i>
          </button>

          <button type="button" id="mobileMenuBtn" aria-label="Open menu" class="md:hidden w-9 h-9 rounded-lg border border-line dark:border-darkLine bg-surface dark:bg-darkSurface flex items-center justify-center text-ink dark:text-darkInk">
            <i data-lucide="menu" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <div id="mobileNav" class="hidden md:hidden border-t border-line dark:border-darkLine bg-surface dark:bg-darkSurface px-4 py-3 space-y-1">
        <a href="index.html" data-route="home" class="mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"></a>
        <a href="projects.html" data-route="projects" class="mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"></a>
        <a href="education.html" data-route="education" class="mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"></a>
        <a href="writings.html" data-route="writings" class="mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"></a>
      </div>
    </header>
  `;

  document.getElementById('siteFooter').innerHTML = `
    <footer class="border-t border-line dark:border-darkLine bg-surface/60 dark:bg-darkSurface/40 mt-12">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted dark:text-darkMuted">
        <div class="space-y-1">
          <div class="font-medium text-ink dark:text-darkInk">Alkım Yaşar Kurtuluş</div>
          <div id="footerNote"></div>
        </div>
        <div class="flex flex-wrap items-center gap-4 font-mono">
          <button type="button" id="footerCopyEmail" class="inline-flex items-center gap-1.5 hover:text-steel dark:hover:text-darkSteel transition-colors">
            <i data-lucide="mail" class="w-3.5 h-3.5"></i>
            <span>${SITE_DATA.email}</span>
          </button>
          <a href="${SITE_DATA.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-steel dark:hover:text-darkSteel transition-colors">
            <i data-lucide="linkedin" class="w-3.5 h-3.5"></i>
            <span>LinkedIn</span>
          </a>
          <a href="${SITE_DATA.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-steel dark:hover:text-darkSteel transition-colors">
            <i data-lucide="github" class="w-3.5 h-3.5"></i>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  `;

  document.getElementById('siteOverlays').innerHTML = `
    <!-- Project Detail Modal -->
    <div id="projectModal" class="hidden fixed inset-0 z-50 bg-ink/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div class="bg-surface dark:bg-darkSurface border border-line dark:border-darkLine rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 bg-surface/95 dark:bg-darkSurface/95 backdrop-blur border-b border-line dark:border-darkLine px-6 py-4 flex items-center justify-between gap-4">
          <span id="modalProjectCategory" class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium"></span>
          <button type="button" id="closeProjectModalBtn" aria-label="Close" class="w-8 h-8 rounded-lg hover:bg-canvas dark:hover:bg-darkCanvas flex items-center justify-center text-muted dark:text-darkMuted">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div id="modalProjectBody" class="p-6 space-y-5"></div>
      </div>
    </div>

    <!-- Article Reader Modal -->
    <div id="articleModal" class="hidden fixed inset-0 z-50 bg-ink/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true">
      <div id="articleScrollContainer" class="bg-surface dark:bg-darkSurface border border-line dark:border-darkLine rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl fade-in relative">
        <div class="sticky top-0 z-10 bg-surface/95 dark:bg-darkSurface/95 backdrop-blur border-b border-line dark:border-darkLine">
          <div class="h-0.5 bg-line dark:bg-darkLine w-full">
            <div id="readingProgressBar" class="h-full bg-copper dark:bg-darkCopper transition-all duration-150" style="width: 0%;"></div>
          </div>
          <div class="px-6 py-3.5 flex items-center justify-between gap-4">
            <div id="modalArticleMetaTop" class="flex items-center gap-2 text-xs font-mono text-muted dark:text-darkMuted"></div>
            <button type="button" id="closeArticleModalBtn" aria-label="Close" class="w-8 h-8 rounded-lg hover:bg-canvas dark:hover:bg-darkCanvas flex items-center justify-center text-muted dark:text-darkMuted">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <article id="modalArticleBody" class="px-6 sm:px-10 py-8"></article>
      </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="hidden fixed bottom-5 right-5 z-50 bg-ink dark:bg-darkSteel text-canvas dark:text-darkCanvas px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2 fade-in">
      <i data-lucide="check" class="w-3.5 h-3.5"></i>
      <span id="toastText"></span>
    </div>
  `;
}

// =========================================================================
// UTILITIES
// =========================================================================
function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try { localStorage.setItem('ayk_theme', state.theme); } catch (e) {}
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('ayk_lang', lang); } catch (e) {}
  renderAll();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2400);
}

function copyEmail() {
  const text = SITE_DATA.email;
  const done = () => showToast(SITE_DATA.ui[state.lang].toastCopied);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  cb();
}

function formatDate(isoDate, lang) {
  const parts = isoDate.split('-').map(Number);
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// =========================================================================
// RENDER HEADER & NAVIGATION STATE
// =========================================================================
function renderChrome() {
  const lang = state.lang;
  const t = SITE_DATA.ui[lang];
  const fallbackProjectsLabel = lang === 'tr' ? 'Projeler' : 'Projects';

  document.getElementById('brandSubtitle').textContent = t.brandSubtitle;
  document.getElementById('footerNote').textContent = t.footerNote;

  document.querySelectorAll('.nav-link').forEach((link) => {
    const r = link.dataset.route;
    link.textContent = t.nav[r] || (r === 'projects' ? fallbackProjectsLabel : r);
    if (r === state.route) {
      link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-medium bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas transition-colors';
    } else {
      link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-medium text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk hover:bg-surface dark:hover:bg-darkSurface transition-colors';
    }
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    const r = link.dataset.route;
    link.textContent = t.nav[r] || (r === 'projects' ? fallbackProjectsLabel : r);
    if (r === state.route) {
      link.className = 'mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas transition-colors';
    } else {
      link.className = 'mobile-nav-link block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-muted dark:text-darkMuted hover:bg-canvas dark:hover:bg-darkCanvas transition-colors';
    }
  });

  const enBtn = document.getElementById('langEnBtn');
  const trBtn = document.getElementById('langTrBtn');
  if (state.lang === 'en') {
    enBtn.className = 'px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas transition-colors';
    trBtn.className = 'px-2.5 py-1 text-xs font-mono font-medium rounded-md text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk transition-colors';
  } else {
    trBtn.className = 'px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas transition-colors';
    enBtn.className = 'px-2.5 py-1 text-xs font-mono font-medium rounded-md text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk transition-colors';
  }
}

// =========================================================================
// PAGE 1: HOME (index.html)
// =========================================================================
function renderHomePage() {
  const lang = state.lang;
  const h = SITE_DATA.ui[lang].home;

  return `
    <div class="space-y-16 fade-in">
      <!-- Hero Section -->
      <section class="relative overflow-hidden rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface grid-blueprint p-7 sm:p-11">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine text-xs font-mono text-copper dark:text-darkCopper">
              <span class="w-1.5 h-1.5 rounded-full bg-copper dark:bg-darkCopper"></span>
              <span>${h.eyebrow}</span>
            </div>
            <h1 class="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.15] text-ink dark:text-darkInk">
              ${h.headline}
            </h1>
            <p class="text-sm sm:text-base text-muted dark:text-darkMuted leading-relaxed max-w-2xl">
              ${h.bio}
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a href="projects.html" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink dark:bg-darkSteel text-canvas dark:text-darkCanvas text-sm font-medium hover:opacity-90 transition-opacity">
                <span>${h.ctaProjects}</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a href="education.html" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line dark:border-darkLine bg-canvas dark:bg-darkCanvas text-sm font-medium text-ink dark:text-darkInk hover:border-steel dark:hover:border-darkSteel transition-colors">
                <span>${h.ctaEducation}</span>
              </a>
              <button type="button" id="heroCopyEmail" class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-muted dark:text-darkMuted hover:text-steel dark:hover:text-darkSteel transition-colors">
                <i data-lucide="copy" class="w-4 h-4"></i>
                <span>${h.copyEmail}</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-4 flex justify-center lg:justify-end">
            <div class="w-full max-w-[260px] rounded-2xl border border-line dark:border-darkLine bg-canvas/90 dark:bg-darkCanvas/90 p-5 space-y-4">
              <svg viewBox="0 0 220 140" class="w-full h-auto text-steel dark:text-darkSteel" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <line x1="14" y1="114" x2="206" y2="114" stroke="currentColor" stroke-width="2" />
                <line x1="36" y1="42" x2="184" y2="42" stroke="currentColor" stroke-width="2" />
                <line x1="14" y1="114" x2="36" y2="42" stroke="currentColor" stroke-width="1.6" />
                <line x1="206" y1="114" x2="184" y2="42" stroke="currentColor" stroke-width="1.6" />
                <polyline points="36,42 64,114 92,42 120,114 148,42 176,114 184,42" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.7" />
                <circle cx="36" cy="42" r="3.5" fill="#B85D3B" />
                <circle cx="92" cy="42" r="3.5" fill="currentColor" />
                <circle cx="148" cy="42" r="3.5" fill="currentColor" />
                <circle cx="184" cy="42" r="3.5" fill="#B85D3B" />
                <circle cx="14" cy="114" r="3.5" fill="currentColor" />
                <circle cx="64" cy="114" r="3.5" fill="currentColor" />
                <circle cx="120" cy="114" r="3.5" fill="currentColor" />
                <circle cx="176" cy="114" r="3.5" fill="currentColor" />
                <circle cx="206" cy="114" r="3.5" fill="currentColor" />
                <line x1="14" y1="128" x2="206" y2="128" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3 3" />
              </svg>
              <div class="border-t border-line dark:border-darkLine pt-3.5 space-y-1.5 font-mono text-[11px] text-muted dark:text-darkMuted">
                <div class="flex justify-between">
                  <span>BASE</span>
                  <span class="text-ink dark:text-darkInk font-medium">Ankara, TR</span>
                </div>
                <div class="flex justify-between">
                  <span>INSTITUTION</span>
                  <span class="text-ink dark:text-darkInk font-medium">METU / ODTÜ</span>
                </div>
                <div class="flex justify-between">
                  <span>FOCUS</span>
                  <span class="text-copper dark:text-darkCopper font-medium">Mechanics · Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Core Disciplines -->
      <section class="space-y-5">
        <h2 class="font-serif text-2xl font-semibold tracking-tight">${h.focusTitle}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${h.focusItems.map((item) => `
            <div class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 space-y-3">
              <div class="w-10 h-10 rounded-xl bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine flex items-center justify-center text-steel dark:text-darkSteel">
                <i data-lucide="${item.icon}" class="w-5 h-5"></i>
              </div>
              <h3 class="font-semibold text-base">${item.title}</h3>
              <p class="text-sm text-muted dark:text-darkMuted leading-relaxed">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Technical Stack -->
      <section class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 sm:p-8 space-y-6">
        <h2 class="font-serif text-2xl font-semibold tracking-tight">${h.skillsTitle}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${h.skillsGroups.map((g) => `
            <div class="space-y-3">
              <div class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium">${g.label}</div>
              <div class="flex flex-wrap gap-2">
                ${g.items.map((skill) => `
                  <span class="px-3 py-1.5 rounded-lg bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine text-xs font-medium text-ink dark:text-darkInk">${skill}</span>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

// =========================================================================
// PAGE 2: PROJECTS (projects.html)
// =========================================================================
function renderProjectsPage() {
  const lang = state.lang;
  const h = SITE_DATA.ui[lang].home;
  const pp = SITE_DATA.ui[lang].projectsPage || {
    eyebrow: lang === 'tr' ? 'Mühendislik ve Hesaplamalı Çalışmalar' : 'Engineering & Computational Work',
    title: h.projectsTitle,
    subtitle: h.projectsSubtitle,
  };

  const filteredProjects = SITE_DATA.projects.filter((p) => {
    if (state.projectFilter === 'all') return true;
    return p.category === state.projectFilter;
  });

  const filters = [
    { key: 'all', label: h.filterAll },
    { key: 'structural', label: h.filterStructural },
    { key: 'infrastructure', label: h.filterInfrastructure },
    { key: 'software', label: h.filterSoftware },
  ];

  return `
    <div class="space-y-10 fade-in">
      <!-- Page Header -->
      <section class="space-y-3 border-b border-line dark:border-darkLine pb-8">
        <div class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium">${pp.eyebrow}</div>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold tracking-tight">${pp.title}</h1>
        <p class="text-sm sm:text-base text-muted dark:text-darkMuted max-w-2xl leading-relaxed">${pp.subtitle}</p>
      </section>

      <!-- Filter Bar -->
      <div class="flex flex-wrap gap-1.5">
        ${filters.map((f) => {
          const active = state.projectFilter === f.key;
          return `
            <button type="button" data-project-filter="${f.key}" class="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              active
                ? 'bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas'
                : 'bg-surface dark:bg-darkSurface border border-line dark:border-darkLine text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk'
            }">${f.label}</button>
          `;
        }).join('')}
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${filteredProjects.map((p) => `
          <article class="group rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 flex flex-col justify-between gap-5 hover:border-steel dark:hover:border-darkSteel transition-colors">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs font-mono text-muted dark:text-darkMuted">
                <span class="text-copper dark:text-darkCopper">${p.location[lang]}</span>
                <span>${p.year}</span>
              </div>
              <h2 class="font-serif text-lg font-semibold leading-snug group-hover:text-steel dark:group-hover:text-darkSteel transition-colors">
                ${p.title[lang]}
              </h2>
              <p class="text-sm text-muted dark:text-darkMuted leading-relaxed">
                ${p.summary[lang]}
              </p>
            </div>
            <div class="space-y-4">
              <div class="flex flex-wrap gap-1.5">
                ${p.tags.map((tag) => `
                  <span class="px-2.5 py-0.5 rounded-md bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine text-[11px] font-mono text-muted dark:text-darkMuted">${tag}</span>
                `).join('')}
              </div>
              <button type="button" data-open-project="${p.id}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-steel dark:text-darkSteel hover:underline">
                <span>${h.viewDetails}</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

// =========================================================================
// PAGE 3: EDUCATION (education.html)
// =========================================================================
function renderEducationPage() {
  const lang = state.lang;
  const e = SITE_DATA.ui[lang].education;

  return `
    <div class="space-y-14 fade-in">
      <section class="space-y-3 border-b border-line dark:border-darkLine pb-8">
        <div class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium">${e.eyebrow}</div>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold tracking-tight">${e.title}</h1>
        <p class="text-sm sm:text-base text-muted dark:text-darkMuted max-w-2xl leading-relaxed">${e.subtitle}</p>
      </section>

      <section class="space-y-5">
        <h2 class="font-serif text-2xl font-semibold tracking-tight">${e.degreesTitle}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${SITE_DATA.degrees.map((d) => `
            <div class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs font-mono">
                <span class="px-2.5 py-0.5 rounded-md bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine text-copper dark:text-darkCopper font-medium">
                  ${lang === 'tr' ? d.periodTr : d.period}
                </span>
                <span class="text-muted dark:text-darkMuted">${d.location}</span>
              </div>
              <div>
                <h3 class="font-serif text-xl font-semibold">${d.degree[lang]}</h3>
                <div class="text-sm font-medium text-steel dark:text-darkSteel mt-0.5">${d.institution[lang]}</div>
              </div>
              <p class="text-sm text-muted dark:text-darkMuted leading-relaxed">${d.desc[lang]}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="space-y-5">
        <h2 class="font-serif text-2xl font-semibold tracking-tight">${e.experienceTitle}</h2>
        <div class="relative border-l-2 border-line dark:border-darkLine ml-2.5 pl-6 space-y-6">
          ${SITE_DATA.experience.map((item) => `
            <div class="relative rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-5 sm:p-6 space-y-2">
              <span class="absolute -left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-steel dark:bg-darkSteel ring-4 ring-canvas dark:ring-darkCanvas"></span>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono text-muted dark:text-darkMuted">
                <span class="text-copper dark:text-darkCopper font-medium">${lang === 'tr' ? item.periodTr : item.period}</span>
                <span>${item.location}</span>
              </div>
              <h3 class="font-semibold text-base">${item.role[lang]}</h3>
              <div class="text-sm font-medium text-steel dark:text-darkSteel">${item.org[lang]}</div>
              <p class="text-sm text-muted dark:text-darkMuted leading-relaxed pt-1">${item.desc[lang]}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="space-y-5">
        <h2 class="font-serif text-2xl font-semibold tracking-tight">${e.courseworkTitle}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${SITE_DATA.coursework.map((c) => `
            <div class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 space-y-4">
              <div class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium">${c.group[lang]}</div>
              <ul class="space-y-2.5">
                ${c.items.map((course) => `
                  <li class="flex items-start gap-2.5 text-sm">
                    <i data-lucide="check-circle-2" class="w-4 h-4 text-steel dark:text-darkSteel shrink-0 mt-0.5"></i>
                    <span>${course[lang]}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="md:col-span-2 rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 space-y-4">
          <h2 class="font-serif text-xl font-semibold">${e.activitiesTitle}</h2>
          <div class="space-y-4">
            ${SITE_DATA.activities.map((a) => `
              <div class="border-b last:border-b-0 border-line dark:border-darkLine pb-3.5 last:pb-0 space-y-1">
                <div class="text-xs font-mono text-copper dark:text-darkCopper">${lang === 'tr' ? a.periodTr : a.period}</div>
                <div class="text-sm font-semibold">${a.title[lang]}</div>
                <div class="text-xs text-muted dark:text-darkMuted">${a.detail[lang]}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 space-y-4">
          <h2 class="font-serif text-xl font-semibold">${e.languagesTitle}</h2>
          <div class="space-y-3">
            ${e.languages.map((l) => `
              <div class="flex items-center justify-between rounded-xl bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine px-4 py-3">
                <span class="text-sm font-medium">${l.name}</span>
                <span class="text-xs font-mono text-steel dark:text-darkSteel">${l.level}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

// =========================================================================
// PAGE 4: WRITINGS (writings.html)
// =========================================================================
function renderWritingsPage() {
  const lang = state.lang;
  const w = SITE_DATA.ui[lang].writings;
  const q = state.articleQuery.trim().toLowerCase();

  const filtered = SITE_DATA.articles.filter((a) => {
    if (state.articleLangFilter !== 'all' && a.lang !== state.articleLangFilter) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.topic.toLowerCase().includes(q)
    );
  });

  const langFilters = [
    { key: 'all', label: w.langAll },
    { key: 'tr', label: w.langTr },
    { key: 'en', label: w.langEn },
  ];

  return `
    <div class="space-y-10 fade-in">
      <section class="space-y-3 border-b border-line dark:border-darkLine pb-8">
        <div class="text-xs font-mono uppercase tracking-wider text-copper dark:text-darkCopper font-medium">${w.eyebrow}</div>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold tracking-tight">${w.title}</h1>
        <p class="text-sm sm:text-base text-muted dark:text-darkMuted max-w-2xl leading-relaxed">${w.subtitle}</p>
      </section>

      <section class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div class="relative flex-1 max-w-md">
          <i data-lucide="search" class="w-4 h-4 text-muted dark:text-darkMuted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input
            type="search"
            id="articleSearchInput"
            value="${state.articleQuery.replace(/"/g, '&quot;')}"
            placeholder="${w.searchPlaceholder}"
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface text-sm text-ink dark:text-darkInk placeholder:text-muted dark:placeholder:text-darkMuted focus:outline-none focus:border-steel dark:focus:border-darkSteel"
          />
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-mono text-muted dark:text-darkMuted">${w.langFilterLabel}</span>
          <div class="inline-flex items-center gap-1">
            ${langFilters.map((f) => {
              const active = state.articleLangFilter === f.key;
              return `
                <button type="button" data-article-lang="${f.key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-ink text-canvas dark:bg-darkSteel dark:text-darkCanvas'
                    : 'bg-surface dark:bg-darkSurface border border-line dark:border-darkLine text-muted dark:text-darkMuted hover:text-ink dark:hover:text-darkInk'
                }">${f.label}</button>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="space-y-4">
        ${filtered.length === 0 ? `
          <div class="rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-10 text-center space-y-3">
            <p class="text-sm text-muted dark:text-darkMuted">${w.emptyState}</p>
            <button type="button" id="resetArticleFiltersBtn" class="px-4 py-2 rounded-lg bg-ink dark:bg-darkSteel text-canvas dark:text-darkCanvas text-xs font-medium">
              ${w.resetFilters}
            </button>
          </div>
        ` : filtered.map((a) => `
          <article data-open-article="${a.id}" class="cursor-pointer group rounded-2xl border border-line dark:border-darkLine bg-surface dark:bg-darkSurface p-6 sm:p-7 hover:border-steel dark:hover:border-darkSteel transition-colors space-y-3">
            <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <span class="px-2 py-0.5 rounded font-semibold ${
                a.lang === 'tr'
                  ? 'bg-copper/10 text-copper dark:bg-darkCopper/15 dark:text-darkCopper'
                  : 'bg-steel/10 text-steel dark:bg-darkSteel/15 dark:text-darkSteel'
              }">${a.lang.toUpperCase()}</span>
              <span class="text-muted dark:text-darkMuted">${formatDate(a.date, lang)}</span>
              <span class="text-line dark:text-darkLine">·</span>
              <span class="text-muted dark:text-darkMuted">${a.readMinutes} ${w.minRead}</span>
              <span class="text-line dark:text-darkLine">·</span>
              <span class="text-steel dark:text-darkSteel">${a.topic}</span>
            </div>
            <h2 class="font-serif text-xl sm:text-2xl font-semibold leading-snug group-hover:text-steel dark:group-hover:text-darkSteel transition-colors">
              ${a.title}
            </h2>
            <p class="text-sm text-muted dark:text-darkMuted leading-relaxed max-w-3xl">
              ${a.excerpt}
            </p>
            <div class="pt-1">
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-steel dark:text-darkSteel group-hover:underline">
                <span>${w.readMore}</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </span>
            </div>
          </article>
        `).join('')}
      </section>

      <div class="rounded-xl border border-dashed border-line dark:border-darkLine px-4 py-3 text-xs text-muted dark:text-darkMuted flex items-center gap-2.5">
        <i data-lucide="info" class="w-4 h-4 shrink-0 text-steel dark:text-darkSteel"></i>
        <span>${w.starterNote}</span>
      </div>
    </div>
  `;
}

// =========================================================================
// MODALS
// =========================================================================
function openProjectModal(projectId) {
  const p = SITE_DATA.projects.find((item) => item.id === projectId);
  if (!p) return;
  state.activeProjectId = projectId;
  const lang = state.lang;
  const m = SITE_DATA.ui[lang].modal;

  document.getElementById('modalProjectCategory').textContent = p.location[lang] + ' · ' + p.year;
  document.getElementById('modalProjectBody').innerHTML = `
    <h2 class="font-serif text-2xl font-bold leading-snug">${p.title[lang]}</h2>
    <div class="space-y-2">
      <div class="text-xs font-mono uppercase tracking-wider text-muted dark:text-darkMuted">${m.scope}</div>
      <p class="text-sm sm:text-base text-muted dark:text-darkMuted leading-relaxed">${p.details[lang]}</p>
    </div>
    <div class="space-y-2.5 pt-2">
      <div class="text-xs font-mono uppercase tracking-wider text-muted dark:text-darkMuted">${m.tools}</div>
      <div class="flex flex-wrap gap-2">
        ${p.tags.map((tag) => `
          <span class="px-3 py-1 rounded-lg bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine text-xs font-mono">${tag}</span>
        `).join('')}
      </div>
    </div>
  `;
  document.getElementById('projectModal').classList.remove('hidden');
  lucide.createIcons();
}

function closeProjectModal() {
  state.activeProjectId = null;
  document.getElementById('projectModal').classList.add('hidden');
}

const articleCache = {};

async function openArticleModal(articleId) {
  const a = SITE_DATA.articles.find((item) => item.id === articleId);
  if (!a) return;
  state.activeArticleId = articleId;
  const lang = state.lang;
  const w = SITE_DATA.ui[lang].writings;

  const mismatchNotice =
    (lang === 'en' && a.lang === 'tr')
      ? `<div class="rounded-xl bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine px-4 py-2.5 text-xs text-muted dark:text-darkMuted flex items-center gap-2 mb-6"><i data-lucide="languages" class="w-4 h-4 text-copper dark:text-darkCopper"></i><span>${w.writtenInTrNotice}</span></div>`
      : (lang === 'tr' && a.lang === 'en')
      ? `<div class="rounded-xl bg-canvas dark:bg-darkCanvas border border-line dark:border-darkLine px-4 py-2.5 text-xs text-muted dark:text-darkMuted flex items-center gap-2 mb-6"><i data-lucide="languages" class="w-4 h-4 text-steel dark:text-darkSteel"></i><span>${w.writtenInEnNotice}</span></div>`
      : '';

  document.getElementById('modalArticleMetaTop').innerHTML = `
    <span class="px-2 py-0.5 rounded font-semibold ${
      a.lang === 'tr'
        ? 'bg-copper/10 text-copper dark:bg-darkCopper/15 dark:text-darkCopper'
        : 'bg-steel/10 text-steel dark:bg-darkSteel/15 dark:text-darkSteel'
    }">${a.lang.toUpperCase()}</span>
    <span>${formatDate(a.date, lang)}</span>
    <span>·</span>
    <span>${a.readMinutes} ${w.minRead}</span>
  `;

  const bodyEl = document.getElementById('modalArticleBody');
  const headerHtml = `
    ${mismatchNotice}
    <div class="text-xs font-mono uppercase tracking-wider text-steel dark:text-darkSteel mb-3">${a.topic}</div>
    <h1 class="font-serif text-2xl sm:text-3xl font-bold leading-tight mb-6">${a.title}</h1>
  `;

  const scroller = document.getElementById('articleScrollContainer');
  scroller.scrollTop = 0;
  document.getElementById('readingProgressBar').style.width = '0%';
  document.getElementById('articleModal').classList.remove('hidden');

  if (articleCache[a.id]) {
    bodyEl.innerHTML = `${headerHtml}<div class="article-prose text-sm sm:text-base text-ink/90 dark:text-darkInk/90">${articleCache[a.id]}</div>`;
    lucide.createIcons();
    return;
  }

  bodyEl.innerHTML = `${headerHtml}<p class="text-sm text-muted dark:text-darkMuted font-mono">${lang === 'tr' ? 'Yükleniyor...' : 'Loading...'}</p>`;
  lucide.createIcons();

  try {
    const res = await fetch(a.file);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const mdText = await res.text();
    const parsedHtml = window.marked ? window.marked.parse(mdText) : mdText;
    articleCache[a.id] = parsedHtml;

    if (state.activeArticleId === a.id) {
      bodyEl.innerHTML = `${headerHtml}<div class="article-prose text-sm sm:text-base text-ink/90 dark:text-darkInk/90">${parsedHtml}</div>`;
      lucide.createIcons();
    }
  } catch (err) {
    if (state.activeArticleId === a.id) {
      const errMsg = lang === 'tr'
        ? 'Yazı dosyası yüklenemedi. Yerelde test ediyorsanız dosyayı doğrudan açmak yerine yerel bir sunucu (ör. Live Server veya python -m http.server) kullanın.'
        : 'Could not load the article file. If testing locally, use a local server (e.g., Live Server or python -m http.server) instead of file://.';
      bodyEl.innerHTML = `${headerHtml}<div class="rounded-xl border border-copper/40 bg-copper/5 p-4 text-sm text-copper dark:text-darkCopper">${errMsg}</div>`;
    }
  }
}

function closeArticleModal() {
  state.activeArticleId = null;
  document.getElementById('articleModal').classList.add('hidden');
}

// =========================================================================
// MAIN RENDER & EVENT BINDING
// =========================================================================
function renderAll() {
  renderChrome();
  const main = document.getElementById('appMain');
  if (state.route === 'home') {
    main.innerHTML = renderHomePage();
  } else if (state.route === 'projects') {
    main.innerHTML = renderProjectsPage();
  } else if (state.route === 'education') {
    main.innerHTML = renderEducationPage();
  } else {
    main.innerHTML = renderWritingsPage();
  }

  bindPageEvents();

  if (state.activeProjectId) openProjectModal(state.activeProjectId);
  if (state.activeArticleId) openArticleModal(state.activeArticleId);

  lucide.createIcons();
}

function bindPageEvents() {
  const heroCopy = document.getElementById('heroCopyEmail');
  if (heroCopy) {
    heroCopy.addEventListener('click', copyEmail);
  }

  document.querySelectorAll('[data-project-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.dataset.projectFilter;
      renderAll();
    });
  });

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
  });

  const searchInput = document.getElementById('articleSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (ev) => {
      state.articleQuery = ev.target.value;
      const pos = ev.target.selectionStart;
      renderAll();
      const newInput = document.getElementById('articleSearchInput');
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(pos, pos);
      }
    });
  }

  document.querySelectorAll('[data-article-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.articleLangFilter = btn.dataset.articleLang;
      renderAll();
    });
  });

  document.querySelectorAll('[data-open-article]').forEach((card) => {
    card.addEventListener('click', () => openArticleModal(card.dataset.openArticle));
  });

  const resetBtn = document.getElementById('resetArticleFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.articleLangFilter = 'all';
      state.articleQuery = '';
      renderAll();
    });
  }
}

function bindShellEvents() {
  document.getElementById('langEnBtn').addEventListener('click', () => setLanguage('en'));
  document.getElementById('langTrBtn').addEventListener('click', () => setLanguage('tr'));
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    lucide.createIcons();
  });
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('hidden');
  });
  document.getElementById('footerCopyEmail').addEventListener('click', copyEmail);

  document.getElementById('closeProjectModalBtn').addEventListener('click', closeProjectModal);
  document.getElementById('projectModal').addEventListener('click', (ev) => {
    if (ev.target.id === 'projectModal') closeProjectModal();
  });

  document.getElementById('closeArticleModalBtn').addEventListener('click', closeArticleModal);
  document.getElementById('articleModal').addEventListener('click', (ev) => {
    if (ev.target.id === 'articleModal') closeArticleModal();
  });
  document.getElementById('articleScrollContainer').addEventListener('scroll', (ev) => {
    const el = ev.target;
    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100;
    document.getElementById('readingProgressBar').style.width = pct + '%';
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      closeProjectModal();
      closeArticleModal();
    }
  });
}

// =========================================================================
// INITIALIZE
// =========================================================================
renderLayoutShell();
bindShellEvents();
applyTheme();
document.documentElement.lang = state.lang;
renderAll();