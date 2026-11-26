/* Personalize the profile details below before publishing. */
const PROFILE = {
  name: "[Nama Kamu]",
  email: "emailkamu@example.com",
  school: "[Nama Sekolah]",
  major: "SMK · Pengembangan Perangkat Lunak dan Gim (PPLG)",
  studyPeriod: "[Tahun masuk] — [Tahun lulus]",
  github: "https://github.com/",
  location: "Indonesia",
  focus: "Front-end development"
};

const translations = {
  id: {
    "nav.about":"Tentang","nav.skills":"Keahlian","nav.projects":"Proyek","nav.journey":"Perjalanan","nav.contact":"Kontak",
    "hero.status":"Terbuka untuk kesempatan belajar","hero.eyebrow":"PORTFOLIO SISWA PPLG <span>·</span> 2025—2026","hero.title":"Membangun hal<br>bermakna, <span>satu baris</span><br>kode demi satu.","hero.description":'Halo, saya <strong>[Nama Kamu]</strong> — calon web developer yang senang mengubah ide menjadi pengalaman digital yang sederhana dan berguna.',"hero.explore":"Jelajahi Karya","hero.contact":"Hubungi Saya","hero.avatar":"SEDANG BELAJAR & BERTUMBUH","hero.scroll":"GULIR UNTUK MENJELAJAH",
    "about.label":"TENTANG SAYA","about.title":"Masih belajar.<br><span>Selalu penasaran.</span>","about.lead":"Saya siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim (PPLG), tertarik pada cara teknologi memecahkan masalah sehari-hari.","about.body":"Saat ini saya membangun fondasi dalam pengembangan web, mempelajari cara menulis kode yang rapi, dan mencoba ide-ide kecil menjadi proyek yang bisa digunakan. Portfolio ini adalah catatan perjalanan belajar saya — bukan daftar klaim keahlian.","about.link":"Lihat perjalanan saya","about.fact1":"FOKUS SAAT INI","about.fact2":"PENDIDIKAN","about.fact3":"PROGRAM KEAHLIAN","about.fact4":"TUJUAN","about.goal":"Bertumbuh sebagai developer","about.note":"Sedikit demi sedikit, asal konsisten.","stats.projects":"konsep proyek demo","stats.technical":"topik teknis dipelajari","stats.soft":"soft skill dikembangkan","stats.languages":"bahasa portfolio",
    "skills.label":"YANG SAYA PELAJARI","skills.title":"Alat di dalam<br><span>toolbox saya.</span>","skills.intro":"Level berikut adalah gambaran belajar saat ini, bukan sertifikasi atau klaim profesional. Silakan sesuaikan dengan kemampuanmu.","skills.technical":"Teknis","skills.soft":"Nonteknis","skills.database":"Database","skills.note":"Indikator adalah estimasi pribadi yang dapat diedit langsung pada file HTML.","level.learning":"Aktif belajar","level.basic":"Dasar","level.exploring":"Mengenal","soft.communication":"Komunikasi","soft.teamwork":"Kerja tim","soft.problem":"Pemecahan masalah","soft.time":"Manajemen waktu",
    "projects.label":"PROYEK PILIHAN","projects.title":"Belajar lewat<br><span>membuat sesuatu.</span>","projects.intro":"Proyek di bawah ini bertanda DEMO karena merupakan contoh awal. Ganti dengan karya asli saat siap.","projects.search":"Cari proyek...","projects.empty":"Tidak ada proyek yang cocok. Coba kata kunci atau filter lain.","filter.all":"Semua","filter.web":"Web","filter.mobile":"Mobile","filter.game":"Game","filter.uiux":"UI/UX","project.category":"WEB DEVELOPMENT","project.description":"Konsep dashboard sederhana untuk membantu pelajar mengatur tugas dan sesi belajar.","project.demo":"Live Demo","project.source":"Source Code",
    "detail.label":"CATATAN PROYEK · DEMO","detail.badge":"Konsep belajar mandiri","detail.backgroundTitle":"Latar & tujuan","detail.background":"Contoh proyek untuk mengeksplorasi bagaimana antarmuka web dapat membantu pelajar melihat tugas dan rutinitas belajar dalam satu tempat. Ini adalah konsep demo, bukan layanan yang sudah dirilis.","detail.problemTitle":"Masalah & pendekatan","detail.problem":"Informasi tugas sering tersebar. Tujuannya adalah membuat ringkasan visual yang mudah dipindai; proses awal berfokus pada struktur halaman, hierarki informasi, dan tampilan responsif.","detail.processTitle":"Proses & teknologi","detail.process":"Dibuat sebagai prototipe front-end statis dengan HTML semantik, CSS, dan JavaScript vanilla. Konten contoh membantu menguji tata letak pada layar kecil maupun besar.","detail.challengeTitle":"Tantangan & solusi","detail.challenge":"Tantangan utamanya adalah menjaga informasi tetap jelas di ruang terbatas. Saya mengatasinya dengan membagi konten menjadi bagian ringkas dan menggunakan kontras visual yang konsisten.","detail.outcomeTitle":"Hasil & pembelajaran","detail.outcome":"Hasilnya adalah konsep dashboard statis yang dapat dikembangkan lebih lanjut. Saya belajar tentang responsive layout, struktur konten, dan pentingnya menguji pengalaman pengguna.","detail.stackTitle":"Teknologi",
    "journey.label":"PERJALANAN","journey.title":"Sedang dalam<br><span>proses bertumbuh.</span>","journey.intro":"Ruang ini disiapkan untuk pengalaman, pelatihan, sertifikasi, lomba, dan hal-hal yang akan dipelajari berikutnya.","journey.type1":"PENDIDIKAN","journey.description1":"Siswa SMK · Program Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG). Perbarui nama sekolah dan tanggal sesuai informasi sebenarnya.","journey.current":"Sedang berlangsung","journey.type2":"PELATIHAN · SERTIFIKASI · LOMBA","journey.emptyTitle":"Pengalaman berikutnya dimulai di sini.","journey.emptyBody":"Tambahkan kegiatan yang benar-benar pernah diikuti, beserta penyelenggara dan bukti bila tersedia. Belum ada? Bagian ini siap diisi nanti.","journey.share":"Bagikan kabar",
    "education.label":"PENDIDIKAN & SERTIFIKAT","education.title":"Fondasi untuk<br><span>langkah selanjutnya.</span>","education.current":"PENDIDIKAN SAAT INI","education.major":"SMK · Pengembangan Perangkat Lunak dan Gim (PPLG)","education.certificates":"SERTIFIKAT & PENGHARGAAN","education.emptyTitle":"Belum ada yang ditampilkan.","education.emptyBody":"Tambahkan gambar sertifikat yang benar-benar dimiliki ke assets/images/, lalu ganti placeholder ini dengan nama, penerbit, dan tanggal.",
    "contact.label":"ADA IDE ATAU PERTANYAAN?","contact.title":"Mari mulai<br><span>percakapan.</span>","contact.intro":"Saya terbuka untuk berdiskusi, berkolaborasi, atau sekadar bertukar cerita tentang belajar teknologi.","contact.formTitle":"Kirim pesan","contact.formNote":"Form ini membuka aplikasi email kamu — tidak ada data yang disimpan di website.","contact.name":"Nama","contact.namePlaceholder":"Nama kamu","contact.email":"Email","contact.message":"Pesan","contact.messagePlaceholder":"Ceritakan apa yang ingin kamu diskusikan...","contact.send":"Buka aplikasi email","footer.rights":"Dibuat dengan rasa ingin tahu.","footer.cv":"Unduh CV PDF"
  },
  en: {
    "nav.about":"About","nav.skills":"Skills","nav.projects":"Projects","nav.journey":"Journey","nav.contact":"Contact",
    "hero.status":"Open to learning opportunities","hero.eyebrow":"PPLG STUDENT PORTFOLIO <span>·</span> 2025—2026","hero.title":"Building things<br>that matter, <span>one line</span><br>of code at a time.","hero.description":'Hi, I’m <strong>[Your Name]</strong> — an aspiring web developer who enjoys turning ideas into simple, useful digital experiences.',"hero.explore":"Explore My Work","hero.contact":"Contact Me","hero.avatar":"LEARNING & GROWING","hero.scroll":"SCROLL TO EXPLORE",
    "about.label":"ABOUT ME","about.title":"Still learning.<br><span>Always curious.</span>","about.lead":"I’m a vocational high school student studying Software and Game Development (PPLG), interested in how technology can solve everyday problems.","about.body":"I’m building my web development foundations, learning to write clear code, and turning small ideas into usable projects. This portfolio is a record of my learning journey — not a list of expertise claims.","about.link":"Explore my journey","about.fact1":"CURRENT FOCUS","about.fact2":"EDUCATION","about.fact3":"STUDY PROGRAM","about.fact4":"GOAL","about.goal":"Grow as a developer","about.note":"A little progress, consistently.","stats.projects":"demo project concept","stats.technical":"technical topics explored","stats.soft":"people skills developing","stats.languages":"portfolio languages",
    "skills.label":"WHAT I’M LEARNING","skills.title":"Tools in my<br><span>toolbox.</span>","skills.intro":"These levels reflect my current learning, not certifications or professional claims. Edit them to match your experience.","skills.technical":"Technical","skills.soft":"People skills","skills.database":"Database","skills.note":"These indicators are personal estimates you can edit directly in the HTML file.","level.learning":"Learning","level.basic":"Beginner","level.exploring":"Exploring","soft.communication":"Communication","soft.teamwork":"Teamwork","soft.problem":"Problem solving","soft.time":"Time management",
    "projects.label":"SELECTED PROJECTS","projects.title":"Learning by<br><span>making things.</span>","projects.intro":"The project below is marked DEMO as an initial example. Replace it with your own work when ready.","projects.search":"Search projects...","projects.empty":"No matching projects. Try another search or filter.","filter.all":"All","filter.web":"Web","filter.mobile":"Mobile","filter.game":"Game","filter.uiux":"UI/UX","project.category":"WEB DEVELOPMENT","project.description":"A simple dashboard concept to help students organize tasks and study sessions.","project.demo":"Live Demo","project.source":"Source Code",
    "detail.label":"PROJECT NOTES · DEMO","detail.badge":"Independent learning concept","detail.backgroundTitle":"Background & goal","detail.background":"An example project exploring how a web interface can help students see tasks and study routines in one place. This is a demo concept, not a released service.","detail.problemTitle":"Problem & approach","detail.problem":"Task information can be scattered. The goal is a scannable visual overview; the initial process focused on page structure, information hierarchy, and responsive presentation.","detail.processTitle":"Process & technology","detail.process":"Built as a static front-end prototype with semantic HTML, CSS, and vanilla JavaScript. Sample content helps test the layout on both small and large screens.","detail.challengeTitle":"Challenge & solution","detail.challenge":"The main challenge was keeping information clear in limited space. I addressed it by grouping content into concise sections and using consistent visual contrast.","detail.outcomeTitle":"Outcome & learning","detail.outcome":"The result is a static dashboard concept that can be developed further. I learned about responsive layouts, content structure, and the importance of testing user experience.","detail.stackTitle":"Technology",
    "journey.label":"JOURNEY","journey.title":"A work<br><span>in progress.</span>","journey.intro":"This space is ready for experiences, training, certifications, competitions, and whatever comes next.","journey.type1":"EDUCATION","journey.description1":"Vocational high school student · Software and Game Development (PPLG). Update the school name and dates with accurate information.","journey.current":"In progress","journey.type2":"TRAINING · CERTIFICATIONS · COMPETITIONS","journey.emptyTitle":"The next experience starts here.","journey.emptyBody":"Add activities you have actually participated in, with organizer and evidence where available. Nothing yet? This space is ready for later.","journey.share":"Get in touch",
    "education.label":"EDUCATION & CERTIFICATES","education.title":"A foundation for<br><span>what comes next.</span>","education.current":"CURRENT EDUCATION","education.major":"Vocational high school · Software and Game Development (PPLG)","education.certificates":"CERTIFICATES & AWARDS","education.emptyTitle":"Nothing to display yet.","education.emptyBody":"Add an actual certificate image to assets/images/, then replace this placeholder with its name, issuer, and date.",
    "contact.label":"HAVE AN IDEA OR QUESTION?","contact.title":"Let’s start a<br><span>conversation.</span>","contact.intro":"I’m open to a discussion, collaboration, or simply exchanging stories about learning technology.","contact.formTitle":"Send a message","contact.formNote":"This form opens your email app — no data is stored on this website.","contact.name":"Name","contact.namePlaceholder":"Your name","contact.email":"Email","contact.message":"Message","contact.messagePlaceholder":"Tell me what you’d like to discuss...","contact.send":"Open email app","footer.rights":"Made with curiosity.","footer.cv":"Download CV PDF"
  }
};

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
function renderIcons() {
  if (window.lucide) window.lucide.createIcons();
}

// Theme preference is stored locally; the operating-system preference is the default.
const themeToggle = document.querySelector("#theme-toggle");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.innerHTML = theme === "dark" ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
  const isIndonesian = document.documentElement.lang !== "en";
  themeToggle.setAttribute("aria-label", theme === "dark"
    ? (isIndonesian ? "Ganti ke tema terang" : "Switch to light theme")
    : (isIndonesian ? "Ganti ke tema gelap" : "Switch to dark theme"));
  renderIcons();
}
const preferredTheme = localStorage.getItem("portfolio-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
setTheme(preferredTheme);
themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

let currentLanguage = localStorage.getItem("portfolio-language") || "id";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  const theme = document.documentElement.dataset.theme;
  themeToggle.setAttribute("aria-label", theme === "dark"
    ? (language === "id" ? "Ganti ke tema terang" : "Switch to light theme")
    : (language === "id" ? "Ganti ke tema gelap" : "Switch to dark theme"));
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = translations[language][element.dataset.i18n];
    if (text !== undefined) element.textContent = text;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const text = translations[language][element.dataset.i18nHtml];
    if (text !== undefined) element.innerHTML = text;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const text = translations[language][element.dataset.i18nPlaceholder];
    if (text !== undefined) element.placeholder = text;
  });
  document.querySelector("#language-toggle").textContent = language === "id" ? "EN" : "ID";
  document.querySelector("#language-toggle").setAttribute("aria-label", language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
  document.querySelector("#menu-toggle").setAttribute("aria-label", document.querySelector("#primary-nav").classList.contains("open")
    ? (language === "id" ? "Tutup navigasi" : "Close navigation")
    : (language === "id" ? "Buka navigasi" : "Open navigation"));
  document.title = language === "id" ? "[Nama Kamu] — Aspiring Developer" : "[Your Name] — Aspiring Developer";
  localStorage.setItem("portfolio-language", language);
}
setLanguage(currentLanguage);
document.querySelector("#language-toggle").addEventListener("click", () => setLanguage(currentLanguage === "id" ? "en" : "id"));

const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
function closeMenu() {
  primaryNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", currentLanguage === "id" ? "Buka navigasi" : "Open navigation");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  renderIcons();
}
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? (currentLanguage === "id" ? "Tutup navigasi" : "Close navigation") : (currentLanguage === "id" ? "Buka navigasi" : "Open navigation"));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  renderIcons();
});
primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

// Filter and search share one renderer so the two controls always stay in sync.
let activeFilter = "all";
const searchInput = document.querySelector("#project-search");
function updateProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;
  document.querySelectorAll(".project-card").forEach((card) => {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchMatches = card.dataset.search.toLocaleLowerCase().includes(query);
    card.hidden = !(categoryMatches && searchMatches);
    if (!card.hidden) visibleCount++;
  });
  document.querySelector("#empty-projects").hidden = visibleCount > 0;
}
document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-button").forEach((filter) => filter.classList.toggle("active", filter === button));
  updateProjects();
}));
searchInput.addEventListener("input", updateProjects);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && primaryNav.classList.contains("open")) closeMenu();
});

document.querySelectorAll(".project-action").forEach((button) => button.addEventListener("click", () => {
  const message = currentLanguage === "id"
    ? "Tautan ini masih placeholder. Ganti URL proyek di index.html setelah proyek tersedia."
    : "This is a placeholder link. Add your project URL in index.html when it is available.";
  showToast(message);
}));

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio contact — ${formData.get("name")}`);
  const body = encodeURIComponent(`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`);
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  document.querySelector("#form-feedback").textContent = currentLanguage === "id"
    ? "Aplikasi email terbuka jika tersedia. Jika tidak, kirim langsung ke alamat email di samping."
    : "Your email app should open. If it does not, send your message to the address shown.";
});

// Build a small one-page PDF locally, without uploading profile information.
function makePdf(lines) {
  const escapePdf = (value) => value.replace(/[^\x20-\x7E]/g, "?").replace(/([\\()])/g, "\\$1");
  const commands = ["BT", "/F1 18 Tf", "50 790 Td", `(${escapePdf(lines[0])}) Tj`, "/F1 10 Tf"];
  lines.slice(1).forEach((line) => commands.push("0 -22 Td", `(${escapePdf(line)}) Tj`));
  commands.push("ET");
  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}
document.querySelector("#download-cv").addEventListener("click", () => {
  const isEnglish = currentLanguage === "en";
  const lines = [
    PROFILE.name,
    isEnglish ? "Aspiring Web Developer | PPLG Student" : "Calon Web Developer | Siswa PPLG",
    `Email: ${PROFILE.email}`,
    `GitHub: ${PROFILE.github}`,
    `Location: ${PROFILE.location}`,
    "",
    isEnglish ? "PROFILE" : "PROFIL",
    isEnglish ? "Vocational student learning web development and software fundamentals." : "Siswa SMK yang sedang belajar pengembangan web dan dasar-dasar perangkat lunak.",
    "",
    isEnglish ? "EDUCATION" : "PENDIDIKAN",
    PROFILE.school,
    PROFILE.major,
    PROFILE.studyPeriod,
    "",
    isEnglish ? "SKILLS — EDIT TO MATCH YOUR EXPERIENCE" : "KEAHLIAN — SESUAIKAN DENGAN PENGALAMAN",
    "HTML, CSS, JavaScript, Python, PHP, Git & GitHub, Database",
    "",
    isEnglish ? "PROJECT" : "PROYEK",
    "Studyspace (DEMO / PLACEHOLDER) — HTML, CSS, JavaScript",
    "",
    isEnglish ? "Note: Replace all bracketed and placeholder details before sharing." : "Catatan: Ganti semua informasi placeholder sebelum membagikan CV ini."
  ];
  const url = URL.createObjectURL(makePdf(lines));
  const download = document.createElement("a");
  download.href = url;
  download.download = "cv-placeholder.pdf";
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(isEnglish ? "CV placeholder PDF downloaded. Customize your details before sharing." : "CV PDF placeholder diunduh. Sesuaikan informasi sebelum dibagikan.");
});

const backToTop = document.querySelector("#back-to-top");
function onScroll() {
  backToTop.classList.toggle("visible", window.scrollY > 420);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".stat-number").forEach((counter) => {
        const target = Number(counter.dataset.count);
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          counter.textContent = String(target).padStart(2, "0");
          return;
        }
        const start = performance.now();
        const duration = 700;
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          counter.textContent = String(Math.round(target * progress)).padStart(2, "0");
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelector("#current-year").textContent = new Date().getFullYear();
window.addEventListener("load", () => {
  setTimeout(() => document.querySelector("#page-loader").classList.add("is-hidden"), 220);
}, { once: true });
renderIcons();
