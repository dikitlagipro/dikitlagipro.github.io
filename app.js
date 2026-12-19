(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------ */
  /* Strings                                                             */
  /* ------------------------------------------------------------------ */
  var T = {
    en: {
      skip: "Skip to content", city: "Jakarta",
      role: "Senior Product Manager · Jakarta",
      lede: "I find where work gets stuck, build the fix, and measure it.",
      sub: "13+ years in tech, about 5 as a PM. B2B SaaS, B2C, fintech. I prototype my own PRDs.",
      mailShort: "Email", copyLabel: "Copy email address", noMail: "No mail app found. Address copied.", copiedStatus: "Email address copied to clipboard",
      scanCap: "Most problems show up in the data before anyone names them.",
      hlH: "Event Command Centre", hlBefore: "Before", hlAfter: "After", hlFlowH: "How it works",
      hlFieldH: "What the site taught me", hlDecH: "A product call in the PRD", hlTlH: "Timeline",
      casesH: "More problems solved",
      kP: "Problem", kF: "Fix", before: "Before", after: "After",
      methodH: "How I work",
      buildsH: "Built hands-on",
      buildsNote: "Client names withheld. Code at <a href=\"https://github.com/dikitlagipro\" target=\"_blank\" rel=\"noopener\">github.com/dikitlagipro</a> and <a href=\"https://github.com/archiepro\" target=\"_blank\" rel=\"noopener\">archiepro</a>, mostly private.",
      pathH: "Path",
      edu: "B.Sc. Information Systems, BINUS University",
      kitH: "Toolkit", kitRecent: "Used in the last 30 days", kitEarlier: "Earlier",
      closeH: "Got a problem nobody has named yet?",
      closeP: "Open to Senior PM and product lead roles, and freelance MVP work.",
      mail: "Email me",
      themeLight: "Switch to light theme", themeDark: "Switch to dark theme"
    },
    id: {
      skip: "Langsung ke konten", city: "Jakarta",
      role: "Senior Product Manager · Jakarta",
      lede: "Saya cari titik di mana kerja macet, bangun solusinya, lalu ukur hasilnya.",
      sub: "13+ tahun di teknologi, sekitar 5 tahun sebagai PM. B2B SaaS, B2C, fintech. Saya bikin prototipe untuk PRD saya sendiri.",
      mailShort: "Email", copyLabel: "Salin alamat email", noMail: "Aplikasi email tidak ditemukan. Alamat disalin.", copiedStatus: "Alamat email disalin",
      scanCap: "Kebanyakan masalah sudah terlihat di data sebelum ada yang menamainya.",
      hlH: "Event Command Centre", hlBefore: "Sebelum", hlAfter: "Sesudah", hlFlowH: "Cara kerjanya",
      hlFieldH: "Pelajaran dari lapangan", hlDecH: "Keputusan produk di PRD", hlTlH: "Linimasa",
      casesH: "Masalah lain yang diselesaikan",
      kP: "Masalah", kF: "Solusi", before: "Sebelum", after: "Sesudah",
      methodH: "Cara kerja",
      buildsH: "Dibangun sendiri",
      buildsNote: "Nama klien disamarkan. Kode di <a href=\"https://github.com/dikitlagipro\" target=\"_blank\" rel=\"noopener\">github.com/dikitlagipro</a> dan <a href=\"https://github.com/archiepro\" target=\"_blank\" rel=\"noopener\">archiepro</a>, sebagian besar privat.",
      pathH: "Perjalanan",
      edu: "S1 Sistem Informasi, Universitas Bina Nusantara",
      kitH: "Perangkat", kitRecent: "Dipakai 30 hari terakhir", kitEarlier: "Sebelumnya",
      closeH: "Punya masalah yang belum ada namanya?",
      closeP: "Terbuka untuk peran Senior PM, product lead, dan proyek freelance MVP.",
      mail: "Kirim email",
      themeLight: "Ganti ke tema terang", themeDark: "Ganti ke tema gelap"
    }
  };

  /* ------------------------------------------------------------------ */
  /* Cases — every figure from the CV                                    */
  /* viz: cmp (before/after bars) | share (n of 100) | count (n squares) */
  /* ------------------------------------------------------------------ */
  var CASES = [
    {
      t: { en: "Replaced a paid survey vendor", id: "Mengganti vendor survei berbayar" },
      w: "AngketJS · Populix · 2026",
      p: { en: "USD 22K a year to a third-party survey tool.", id: "USD 22K per tahun untuk tool survei pihak ketiga." },
      f: { en: "Built AngketJS in-house. Launched Q3 2026.", id: "Bangun AngketJS in-house. Rilis Q3 2026." },
      big: "USD 22K", bigL: { en: "vendor cost removed / year", id: "biaya vendor hilang / tahun" },
      viz: { type: "cmp", a: 4, b: 17, unit: { en: "projects/mo", id: "proyek/bln" } },
      tags: ["Build vs buy", "0→1"]
    },
    {
      t: { en: "Survey launch: 3 days to 1", id: "Launch survei: 3 hari jadi 1" },
      w: "Populix · 2026",
      p: { en: "Client questionnaires re-typed into surveys by hand.", id: "Kuesioner klien diketik ulang manual jadi survei." },
      f: { en: "AI converts the document. Team reviews, not retypes.", id: "AI mengonversi dokumen. Tim cukup review." },
      big: "−67%", bigL: { en: "launch lead time", id: "lead time launch" },
      viz: { type: "cmp", a: 3, b: 1, unit: { en: "days", id: "hari" } },
      tags: ["Applied AI", "Ops"]
    },
    {
      t: { en: "Scaled a respondent platform", id: "Membesarkan platform responden" },
      w: "Responova · Populix · 2023–2026",
      p: { en: "Supply had to grow across many survey partners without losing oversight.", id: "Supply harus tumbuh lewat banyak partner survei tanpa kehilangan kontrol." },
      f: { en: "4 partners integrated. Ops monitoring via data warehouse + Metabase. 600K+ users.", id: "4 partner terintegrasi. Monitoring via data warehouse + Metabase. 600K+ pengguna." },
      big: "+87%", bigL: { en: "monthly revenue", id: "revenue bulanan" },
      viz: { type: "cmp", a: 127, b: 238, pre: "IDR ", unit: { en: "M / mo", id: "jt / bln" } },
      tags: ["B2C", "Marketplace", "Data"]
    },
    {
      t: { en: "Self-serve survey SaaS, 0→1", id: "SaaS survei self-serve, 0→1" },
      w: "Poplite → PopSurvey · Populix · 2022–2026",
      p: { en: "Ship a self-serve product, pricing and payment in 12 months.", id: "Rilis produk self-serve, pricing, dan pembayaran dalam 12 bulan." },
      f: { en: "Discovery and usability tests across the funnel. Revenue hit IDR 580M/mo (Oct 2026).", id: "Discovery dan uji usability di seluruh funnel. Revenue Rp580 jt/bln (Okt 2026)." },
      big: "+55%", bigL: { en: "paid launches / month", id: "launch berbayar / bulan" },
      viz: { type: "cmp", a: 118, b: 183, unit: { en: "launches", id: "launch" } },
      tags: ["SaaS", "Pricing", "Growth"]
    },
    {
      t: { en: "Analytics as a paid add-on", id: "Analytics jadi add-on berbayar" },
      w: "Enterprise & SIR · Populix · 2023–2026",
      p: { en: "100+ projects spread over tools: quotas, QC, incentives, reporting.", id: "100+ proyek tersebar di banyak tool: kuota, QC, insentif, reporting." },
      f: { en: "One platform for the workflow, plus client-facing analytics with BD.", id: "Satu platform untuk alur kerja, plus analytics untuk klien bersama BD." },
      big: "~40%", bigL: { en: "of won projects buy analytics", id: "proyek menang ambil analytics" },
      viz: { type: "share", n: 40 },
      tags: ["B2B", "Monetization"]
    },
    {
      t: { en: "Prototype first, PRD second", id: "Prototipe dulu, PRD kemudian" },
      w: "Platform Squad · Populix · 2026",
      p: { en: "Specs agreed on paper, disputed on screen. 5 products, 20+ stakeholders.", id: "Spek disetujui di kertas, diperdebatkan di layar. 5 produk, 20+ stakeholder." },
      f: { en: "AI-built working prototypes before engineering. Docs via Claude Code.", id: "Prototipe fungsional berbasis AI sebelum engineering. Dokumen via Claude Code." },
      big: "−50%", bigL: { en: "documentation effort", id: "beban dokumentasi" },
      viz: { type: "cmp", a: 100, b: 50, unit: { en: "index", id: "indeks" } },
      tags: ["Discovery", "AI workflow"]
    },
    {
      t: { en: "23 stores, zero-day ready", id: "23 toko, siap di hari pertama" },
      w: "Gill Capital Group · 2016–2019",
      p: { en: "A store fails day one if POS, network or inventory isn't ready.", id: "Toko gagal di hari pertama kalau POS, jaringan, atau inventori belum siap." },
      f: { en: "Led servers, network, database, POS and hardware end-to-end.", id: "Pegang server, jaringan, database, POS, dan hardware end-to-end." },
      big: "23", bigL: { en: "store openings delivered", id: "pembukaan toko" },
      viz: { type: "count", n: 23 },
      tags: ["Retail", "Infrastructure"]
    }
  ];

  var PIPE = [
    { h: { en: "Observe", id: "Amati" }, d: { en: "Data, tickets, the ops floor.", id: "Data, tiket, lantai operasional." } },
    { h: { en: "Frame", id: "Rumuskan" }, d: { en: "Cause, not symptom.", id: "Penyebab, bukan gejala." } },
    { h: { en: "Prototype", id: "Prototipe" }, d: { en: "Working screen before spec.", id: "Layar jalan sebelum spek." } },
    { h: { en: "Measure", id: "Ukur" }, d: { en: "No moved number, not done.", id: "Angka tak bergerak, belum selesai." } }
  ];

  var BUILDS = [
    { n: { en: "Mine survey platform", id: "Platform survei tambang" }, f: { en: "state-owned mining company", id: "BUMN pertambangan" },
      d: { en: "Geospatial catalog, map view, 3 GiB resumable upload, work tracker with evaluator sign-off.", id: "Katalog geospasial, map view, upload 3 GiB yang bisa dilanjut, work tracker dengan validasi evaluator." },
      s: ["TypeScript", "PostgreSQL", "GIS"] },
    { n: { en: "Brand-tracker dashboards", id: "Dashboard brand tracker" }, f: { en: "market research clients", id: "klien riset pasar" },
      d: { en: "Upload a client's Excel export, get a no-login share link. Rejects files missing question codes; each wave appends and is read against the last.", id: "Upload ekspor Excel klien, dapat link tanpa login. File yang kurang kode pertanyaan ditolak; tiap wave ditambahkan dan dibandingkan dengan wave sebelumnya." },
      s: ["Next.js", "TypeScript", "Vitest"] },
    { n: "Project Cost Ledger", f: { en: "research pricing tool", id: "alat pricing riset" },
      d: { en: "Turned a costing spreadsheet into a calculator: side-by-side pricing options, margin checks that flag approval, PDF export.", id: "Mengubah spreadsheet costing jadi kalkulator: opsi harga berdampingan, cek margin yang menandai butuh approval, ekspor PDF." },
      s: ["HTML", "JavaScript"] },
    { n: { en: "Earned-wage-access MVP", id: "MVP Earned Wage Access" }, f: { en: "fintech, freelance PM", id: "fintech, freelance PM" },
      d: { en: "BRD, build proposal and a clickable PRD prototype.", id: "BRD, proposal build, dan prototipe PRD yang bisa diklik." },
      s: ["BRD", "PRD"] },
    { n: "Rogue Survey Builder", f: { en: "own product", id: "produk sendiri" },
      d: { en: "Hypotheses link to the questions that measure them. Test-data generator, QC analytics.", id: "Hipotesis terhubung ke pertanyaan pengukurnya. Generator data uji, analitik QC." },
      s: ["Cloudflare Workers", "Firebase"] },
    { n: "GOAT Arena", f: { en: "own product", id: "produk sendiri" }, url: "https://goat-arena-delta.vercel.app",
      d: { en: "Padel club back office plus player portal with live scoring and leaderboards.", id: "Back office klub padel plus portal pemain dengan live scoring dan leaderboard." },
      s: ["Next.js", "Supabase"] },
    { n: "FPL Decision Room", f: { en: "own product", id: "produk sendiri" },
      d: { en: "3/5-gameweek projections, three agents, grades its own predictions (MAE, RMSE).", id: "Proyeksi 3/5 gameweek, tiga agen, menilai akurasi prediksinya sendiri (MAE, RMSE)." },
      s: ["Python", "FastAPI"] },
    { n: "Buku Kas Keluarga", f: { en: "own product", id: "produk sendiri" },
      d: { en: "Family cash book built on pockets and allocations.", id: "Buku kas keluarga berbasis kantong dan alokasi." },
      s: ["React", "Prisma"] },
    { n: "Arra Residence", f: { en: "boarding-house operator", id: "pengelola kos" },
      d: { en: "Rooms, tenants, contracts that auto-generate monthly bills.", id: "Kamar, penyewa, kontrak yang otomatis membuat tagihan bulanan." },
      s: ["TypeScript"] }
  ];

  var Y0 = 2013, Y1 = 2027;
  var PATH = [
    { r: "Product Manager", c: "Populix", a: 2022, b: 2026.99, now: true },
    { r: "Product Associate, CX", c: "Modalku", a: 2019, b: 2022 },
    { r: "System Engineer", c: "Gill Capital / Hindo", a: 2016.4, b: 2019 },
    { r: "IT Infra Engineer", c: "Karir.com", a: 2016, b: 2016.4 },
    { r: "IT Business Analyst", c: "ISMAYA Group", a: 2014, b: 2016 },
    { r: "IT Business Analyst", c: "Mitra Adiperkasa", a: 2013, b: 2014 }
  ];

  /* Tools seen in repos pushed and Claude Code sessions, 20 Nov – 20 Dec 2026 */
  var KIT_RECENT = [
    { k: { en: "AI & agents", id: "AI & agen" }, v: ["Claude Code", "Hermes Agent", "Cursor", "ChatGPT", "Gemini API", "YOLO (ONNX Runtime, OpenVINO)"] },
    { k: { en: "Build", id: "Build" }, v: ["React", "Vite", "TypeScript", "Python", "FastAPI", "Express", "Zod", "Zustand", "Tailwind", "shadcn/ui"] },
    { k: { en: "Data & infra", id: "Data & infra" }, v: ["SQLite", "PostgreSQL", "PGlite", "Firebase", "Cloudflare Workers", "go2rtc", "Docker"] },
    { k: { en: "Quality", id: "Kualitas" }, v: ["Playwright", "axe-core", "Vitest", "pytest", "Sentry", "PostHog"] },
    { k: { en: "Docs & delivery", id: "Dokumen & delivery" }, v: ["Jira", "Confluence", "Notion", "Remotion", "ExcelJS", "PDFKit"] }
  ];
  var KIT_EARLIER = "SQL, BigQuery, Metabase, CleverTap, Looker Studio, Power BI, Figma, Linear, n8n, Make, Supabase, Vercel, MongoDB, SQL Server, SAP Basis, Windows Server, Cisco, POS";

  /* Highlight: Event Command Centre. Facts from the PRD (28 Oct 2026), the field checklist and the repo. */
  var HL = {
    meta: { en: "Event production company · stadium event, Jakarta · Oct–Dec 2026", id: "Perusahaan produksi event · event stadion, Jakarta · Okt–Des 2026" },
    claim: { en: "Ran it at a live stadium event first, wrote the PRD from what broke, then rebuilt it as one app.", id: "Dijalankan dulu di event stadion sungguhan, PRD ditulis dari apa yang rusak, lalu dibangun ulang jadi satu app." },
    pains: [
      { p: { en: "Event setup lived in spreadsheets, chat and paper.", id: "Setup event tersebar di spreadsheet, chat, dan kertas." },
        f: { en: "One event workspace, Draft → Live → Closed.", id: "Satu workspace per event, Draft → Live → Closed." } },
      { p: { en: "Downtime was found when an operator saw a blank screen.", id: "Kamera mati baru ketahuan saat operator lihat layar kosong." },
        f: { en: "Network scan and live status on the floor plan.", id: "Network scan dan status live di atas denah." } },
      { p: { en: "Patrol log handwritten, no photo, slow to report.", id: "Log patroli ditulis tangan, tanpa foto, lama direkap." },
        f: { en: "AI patrol logs facts with snapshots every 5 min.", id: "Patroli AI mencatat fakta + snapshot tiap 5 menit." } },
      { p: { en: "Devices went missing at loading-out.", id: "Perangkat hilang saat loading-out." },
        f: { en: "Per-event inventory, reconciled on the way out.", id: "Inventaris per event, dicocokkan saat bongkar." } }
    ],
    flow: {
      src: { h: { en: "Cameras", id: "Kamera" }, d: "121 · RTSP" },
      edge: { h: { en: "Edge node", id: "Edge node" }, d: { en: "go2rtc on venue LAN, works offline", id: "go2rtc di LAN venue, jalan tanpa internet" } },
      out: [
        { h: { en: "Floor plan · PTZ", id: "Denah · PTZ" }, d: { en: "multi-view + video to 8 smart TVs", id: "multi-view + video ke 8 smart TV" } },
        { h: { en: "AI patrol", id: "Patroli AI" }, d: { en: "every 5 min → logbook", id: "tiap 5 menit → logbook" } },
        { h: { en: "Vision analytics", id: "Analitik visual" }, d: { en: "people & vehicle counts, heatmap, door in/out", id: "hitung orang & kendaraan, heatmap, keluar-masuk pintu" } },
        { h: { en: "Reports", id: "Laporan" }, d: "PDF · Excel" }
      ]
    },
    field: [
      { n: 103, t: { en: "cameras re-mapped to real IPs from the venue's own inventory", id: "kamera dipetakan ulang ke IP asli dari inventaris venue" } },
      { n: 8, t: { en: "stale IPs were pointing at the wrong camera. Cleared to 'unconfigured' instead of showing a wrong feed.", id: "IP lama menunjuk ke kamera yang salah. Dikosongkan jadi 'belum dikonfigurasi', bukan menampilkan feed yang salah." } },
      { n: 14, t: { en: "cameras had no IP at all. Flagged to the network team.", id: "kamera tidak punya IP sama sekali. Diteruskan ke tim jaringan." } },
      { n: 14, t: { en: "cameras weren't on the official layout. Left unplotted rather than guessed.", id: "kamera tidak ada di layout resmi. Dibiarkan tanpa titik, bukan ditebak." } }
    ],
    decision: {
      h: { en: "Recording: how much video to keep?", id: "Rekaman: berapa banyak video disimpan?" },
      note: { en: "100 cameras, 12 h/day. Log scale.", id: "100 kamera, 12 jam/hari. Skala log." },
      opts: [
        { k: "A", l: { en: "Live + snapshots", id: "Live + snapshot" }, gb: 5, v: "≈5 GB" },
        { k: "B", l: { en: "Incident clips", id: "Klip insiden" }, gb: 5.5, v: { en: "≈5 GB + 90 MB/clip", id: "≈5 GB + 90 MB/klip" }, pick: true },
        { k: "C", l: { en: "Continuous NVR", id: "NVR kontinu" }, gb: 2200, v: "≈2.2 TB" }
      ],
      pick: { en: "MVP pick: B. Video evidence for incidents without NVR-sized storage.", id: "Pilihan MVP: B. Bukti video insiden tanpa storage sebesar NVR." }
    },
    tl: [
      { d: { en: "22 Oct", id: "22 Okt" }, t: { en: "Real camera IPs reconciled on site", id: "IP kamera asli dicocokkan di lokasi" } },
      { d: { en: "26 Oct", id: "26 Okt" }, t: { en: "Event wrapped, system stood down", id: "Event selesai, sistem dimatikan" } },
      { d: { en: "28 Oct", id: "28 Okt" }, t: { en: "PRD v0.1 → v0.3: 9 modules, 7 roles", id: "PRD v0.1 → v0.3: 9 modul, 7 role" } },
      { d: { en: "Dec", id: "Des" }, t: { en: "4 separate tools merged into one app", id: "4 tool terpisah disatukan jadi satu app" } }
    ],
    stack: ["React", "TypeScript", "Python", "go2rtc", "ONNX Runtime", "Hermes Agent", "SQLite"]
  };

  /* ------------------------------------------------------------------ */
  var lang = doc.lang === "id" ? "id" : "en";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); };
  var L = function (o) { return typeof o === "string" ? o : o[lang]; };
  var ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';
  var tag = function (g, stack) { return '<span class="tag' + (stack ? " stack" : "") + '">' + esc(g) + '</span>'; };

  function vizHTML(v) {
    var t = T[lang];
    if (v.type === "cmp") {
      var max = Math.max(v.a, v.b), pre = v.pre || "", u = L(v.unit);
      var row = function (cls, label, val) {
        return '<div class="brow ' + cls + '"><span class="bl">' + label + '</span><span class="track"><span class="fill" style="--w:' + (val / max * 100).toFixed(1) + '%"></span></span><span class="bv">' + esc(pre) + '<span data-count="' + val + '">' + val + '</span></span></div>';
      };
      return '<div class="bars">' + row("before", t.before, v.a) + row("after", t.after, v.b) + '</div><span class="big-l" style="margin:.5rem 0 0">' + esc(u) + '</span>';
    }
    var cells = "", total = v.type === "share" ? 100 : 24;
    for (var i = 0; i < total; i++) cells += '<i' + (i < v.n ? ' class="on" style="--d:' + i + '"' : "") + '></i>';
    return '<div class="grid' + (v.type === "count" ? " stores" : "") + '">' + cells + '</div>';
  }

  function renderCases() {
    var t = T[lang];
    $("#cases").innerHTML = CASES.map(function (c) {
      return '<li class="case">' +
        '<div>' +
          '<h3>' + esc(L(c.t)) + '</h3><p class="where">' + esc(c.w) + '</p>' +
          '<dl class="pf"><dt>' + t.kP + '</dt><dd>' + esc(L(c.p)) + '</dd><dt>' + t.kF + '</dt><dd>' + esc(L(c.f)) + '</dd></dl>' +
          '<div class="tags">' + c.tags.map(function (g) { return tag(g); }).join("") + '</div>' +
        '</div>' +
        '<div class="viz"><span class="big">' + esc(c.big) + '</span><span class="big-l">' + esc(L(c.bigL)) + '</span>' + vizHTML(c.viz) + '</div>' +
      '</li>';
    }).join("");
  }

  function renderPipe() {
    $("#pipe").innerHTML = PIPE.map(function (p, k) { return '<li style="--k:' + k + '"><h3>' + esc(L(p.h)) + '</h3><p>' + esc(L(p.d)) + '</p></li>'; }).join("");
  }

  function renderBuilds() {
    $("#builds").innerHTML = BUILDS.map(function (b) {
      var name = b.url ? '<a href="' + b.url + '" target="_blank" rel="noopener">' + esc(L(b.n)) + ARROW + '</a>' : esc(L(b.n));
      return '<li class="build"><h3>' + name + '</h3><span class="for">' + esc(L(b.f)) + '</span>' +
        '<p>' + esc(L(b.d)) + '</p><div class="tags">' + b.s.map(function (g) { return tag(g, true); }).join("") + '</div></li>';
    }).join("");
  }

  function renderGantt() {
    var span = Y1 - Y0, axis = "";
    for (var y = Y0; y < Y1; y++) axis += '<span>' + ("'" + String(y).slice(2)) + '</span>';
    $("#gantt").innerHTML = '<div class="axis" aria-hidden="true">' + axis + '</div>' + PATH.map(function (p, i) {
      var yrs = Math.floor(p.a) === Math.floor(p.b) || p.b - p.a < 1 ? String(Math.floor(p.a)) : Math.floor(p.a) + "–" + Math.floor(p.b);
      return '<div class="grow"><span class="gl">' + esc(p.r) + '<small>' + esc(p.c) + ' · <span class="num">' + yrs + '</span></small></span>' +
        '<span class="lane"><span class="span' + (p.now ? " now" : "") + '" style="--s:' + ((p.a - Y0) / span * 100).toFixed(2) + '%;--w:' + (Math.max(p.b - p.a, .35) / span * 100).toFixed(2) + '%;--i:' + (PATH.length - i) + '"></span></span></div>';
    }).join("");
  }

  function renderKit() {
    var t = T[lang];
    $("#kit").innerHTML = '<p class="kit-cap">' + t.kitRecent + '</p><dl class="kit-dl">' + KIT_RECENT.map(function (k) {
      return '<dt>' + esc(L(k.k)) + '</dt><dd class="tags">' + k.v.map(function (g) { return tag(g, true); }).join("") + '</dd>';
    }).join("") + '</dl><p class="kit-earlier"><span>' + t.kitEarlier + '</span> ' + esc(KIT_EARLIER) + '</p>';
  }

  function renderHL() {
    var t = T[lang], H = HL, max = Math.log10(H.decision.opts[2].gb);
    var pains = H.pains.map(function (x, i) {
      return '<li style="--i:' + i + '"><p class="bef">' + esc(L(x.p)) + '</p><span class="arr" aria-hidden="true"><svg viewBox="0 0 16 10"><path d="M1 5h13M10 1.5 14 5l-4 3.5"/></svg></span><p class="aft">' + esc(L(x.f)) + '</p></li>';
    }).join("");
    var node = function (n, cls) { return '<div class="node ' + (cls || "") + '"><b>' + esc(L(n.h)) + '</b><span>' + esc(L(n.d)) + '</span></div>'; };
    var flow = '<div class="flow">' + node(H.flow.src, "src") + '<span class="wire" aria-hidden="true"></span>' + node(H.flow.edge, "edge") +
      '<span class="wire fan" aria-hidden="true"></span><div class="outs">' + H.flow.out.map(function (o, i) { return node(o, "out").replace('class="node out"', 'class="node out" style="--i:' + i + '"'); }).join("") + '</div></div>';
    var field = H.field.map(function (f) { return '<li><span class="fn num" data-count="' + f.n + '">' + f.n + '</span><p>' + esc(L(f.t)) + '</p></li>'; }).join("");
    var dec = H.decision.opts.map(function (o, i) {
      var w = Math.max(8, Math.log10(o.gb) / max * 100);
      return '<div class="drow' + (o.pick ? " pick" : "") + '"><span class="dk num">' + o.k + '</span><span class="dl">' + esc(L(o.l)) + '</span><span class="track"><span class="fill" style="--w:' + w.toFixed(1) + '%;transition-delay:' + (i * .15) + 's"></span></span><span class="dv num">' + esc(L(o.v)) + '</span></div>';
    }).join("");
    var tl = H.tl.map(function (x, i) { return '<li style="--k:' + i + '"><span class="num">' + esc(L(x.d)) + '</span><p>' + esc(L(x.t)) + '</p></li>'; }).join("");
    $("#hl").innerHTML =
      '<h2 id="h-hl">' + t.hlH + '</h2><p class="where">' + esc(L(H.meta)) + '</p><p class="hl-claim">' + esc(L(H.claim)) + '</p>' +
      '<div class="pains"><div class="pains-head" aria-hidden="true"><span>' + t.hlBefore + '</span><span></span><span>' + t.hlAfter + '</span></div><ul>' + pains + '</ul></div>' +
      '<h3 class="hl-sub">' + t.hlFlowH + '</h3>' + flow +
      '<div class="hl-two"><div><h3 class="hl-sub">' + t.hlFieldH + '</h3><ul class="field viz">' + field + '</ul></div>' +
      '<div><h3 class="hl-sub">' + t.hlDecH + '</h3><p class="dq">' + esc(L(H.decision.h)) + '</p><div class="dec viz">' + dec + '</div><p class="dnote">' + esc(L(H.decision.note)) + '</p><p class="dpick">' + esc(L(H.decision.pick)) + '</p></div></div>' +
      '<h3 class="hl-sub">' + t.hlTlH + '</h3><ol class="tl">' + tl + '</ol>' +
      '<div class="tags">' + H.stack.map(function (g) { return tag(g, true); }).join("") + '</div>';
  }


  function renderStatic() {
    var t = T[lang];
    $$("[data-i18n]").forEach(function (el) { var v = t[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach(function (el) { var v = t[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    $$(".seg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $("#copyEmail").setAttribute("aria-label", t.copyLabel);
    syncThemeLabel();
  }

  function renderAll() { renderStatic(); renderHL(); renderCases(); renderPipe(); renderBuilds(); renderGantt(); renderKit(); observe(); }

  /* ---------- reveal + count-up ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target); reveal(e.target);
    });
  }, { threshold: .35 }) : null;

  function reveal(el) {
    el.classList.add("in");
    if (reduce.matches) return;
    $$("[data-count]", el).forEach(function (n) {
      var to = +n.dataset.count, t0 = performance.now(), dur = 1100;
      (function step(now) {
        var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        n.textContent = Math.round(to * e);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  function observe() {
    var els = $$(".viz").concat([$("#gantt"), $("#pipe"), $("#hl .flow"), $("#hl .tl"), $("#hl .pains")]);
    if (!io || reduce.matches) return els.forEach(function (el) { el.classList.add("in"); });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- language ---------- */
  function setLang(next) {
    if (next === lang) return;
    var apply = function () {
      lang = next; doc.lang = next; localStorage.setItem("lang", next);
      renderAll();
      requestAnimationFrame(function () { doc.classList.remove("swapping"); });
    };
    if (reduce.matches) return apply();
    doc.classList.add("swapping"); setTimeout(apply, 180);
  }
  $$(".seg button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });

  /* ---------- theme ---------- */
  function syncThemeLabel() {
    $("#themeBtn").setAttribute("aria-label", doc.dataset.theme === "dark" ? T[lang].themeLight : T[lang].themeDark);
  }
  $("#themeBtn").addEventListener("click", function () {
    var next = doc.dataset.theme === "dark" ? "light" : "dark";
    var go = function () { doc.dataset.theme = next; localStorage.setItem("theme", next); syncThemeLabel(); };
    if (document.startViewTransition && !reduce.matches) document.startViewTransition(go); else go();
  });

  /* ---------- email: mailto first, copy as fallback ---------- */
  var copyBtn = $("#copyEmail"), copyTimer;
  function copyEmail(msg) {
    var email = copyBtn.dataset.email;
    var done = function () {
      copyBtn.classList.add("done"); $("#liveStatus").textContent = msg || T[lang].copiedStatus;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { copyBtn.classList.remove("done"); $("#liveStatus").textContent = ""; }, 2200);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(done, function () {});
  }
  copyBtn.addEventListener("click", function () { copyEmail(); });
  // If no mail app takes the mailto (page never loses focus), copy the address instead.
  $$('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var left = false, onBlur = function () { left = true; };
      addEventListener("blur", onBlur, { once: true });
      document.addEventListener("visibilitychange", onBlur, { once: true });
      setTimeout(function () {
        removeEventListener("blur", onBlur); document.removeEventListener("visibilitychange", onBlur);
        if (!left && document.hasFocus()) copyEmail(T[lang].noMail);
      }, 900);
    });
  });

  /* ---------- clock ---------- */
  var fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta", hour12: false });
  function tick() { $("#clock").textContent = fmt.format(new Date()) + " WIB"; }
  tick(); setInterval(tick, 15000);

  /* ---------- header ---------- */
  var bar = $(".bar");
  var onScroll = function () { bar.classList.toggle("scrolled", window.scrollY > 120); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ------------------------------------------------------------------ */
  /* Hero: a scan line sweeps a field of noisy readings; the few that    */
  /* break the pattern light up and get connected into a trend.          */
  /* ------------------------------------------------------------------ */
  (function scan() {
    var cv = $("#scan"); if (!cv) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, dots = [], sig = [], t0 = 0, raf = 0, visible = true;
    var GAP = 16, SWEEP = 4200, HOLD = 1800, FADE = 700;

    function col(name) { return getComputedStyle(doc).getPropertyValue(name).trim(); }
    function rnd(a, b) { return a + Math.random() * (b - a); }

    function build() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cols = Math.floor(W / GAP), rows = Math.floor(H / GAP), ox = (W - (cols - 1) * GAP) / 2, oy = (H - (rows - 1) * GAP) / 2;
      dots = [];
      for (var c = 0; c < cols; c++) for (var r = 0; r < rows; r++) dots.push({ x: ox + c * GAP, y: oy + r * GAP, c: c, r: r, s: 0 });
      // signal: rising path, one dot every few columns
      sig = []; var n = Math.max(5, Math.floor(cols / 7)), step = (cols - 4) / (n - 1);
      for (var i = 0; i < n; i++) {
        var cc = Math.round(2 + i * step), rr = Math.max(0, Math.min(rows - 1, Math.round((rows - 2) - (i / (n - 1)) * (rows - 3) + rnd(-1, 1))));
        var d = dots[cc * rows + rr]; if (d) sig.push(d);
      }
    }

    function draw(now) {
      var el = now - t0, total = SWEEP + HOLD + FADE;
      if (el > total) { t0 = now; el = 0; build(); }
      var sx = Math.min(1, el / SWEEP) * (W + 40) - 20;
      var fade = el > SWEEP + HOLD ? 1 - (el - SWEEP - HOLD) / FADE : 1;
      var base = col("--line-2"), hi = col("--fg-3"), acc = col("--accent");
      ctx.clearRect(0, 0, W, H);

      // scan beam
      if (el < SWEEP) {
        var g = ctx.createLinearGradient(sx - 60, 0, sx, 0);
        g.addColorStop(0, "transparent"); g.addColorStop(1, acc);
        ctx.globalAlpha = .12; ctx.fillStyle = g; ctx.fillRect(sx - 60, 0, 60, H);
        ctx.globalAlpha = .55; ctx.fillStyle = acc; ctx.fillRect(sx, 0, 1, H);
        ctx.globalAlpha = 1;
      }
      // noise
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], dx = sx - d.x;
        if (dx > 0 && dx < 8) d.s = 1;
        d.s *= .94;
        ctx.fillStyle = d.s > .05 ? hi : base;
        var rad = 1.3 + d.s * 1.2;
        ctx.beginPath(); ctx.arc(d.x, d.y, rad, 0, 6.283); ctx.fill();
      }
      // signal
      var lit = sig.filter(function (d) { return sx >= d.x; });
      ctx.globalAlpha = fade;
      if (lit.length > 1) {
        ctx.strokeStyle = acc; ctx.lineWidth = 1.5; ctx.beginPath();
        lit.forEach(function (d, k) { k ? ctx.lineTo(d.x, d.y) : ctx.moveTo(d.x, d.y); });
        ctx.stroke();
      }
      lit.forEach(function (d) {
        ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(d.x, d.y, 3.2, 0, 6.283); ctx.fill();
        ctx.strokeStyle = acc; ctx.lineWidth = 1; ctx.globalAlpha = fade * .35;
        ctx.beginPath(); ctx.arc(d.x, d.y, 7, 0, 6.283); ctx.stroke(); ctx.globalAlpha = fade;
      });
      ctx.globalAlpha = 1;
      if (visible) raf = requestAnimationFrame(draw);
    }

    function still() { // reduced motion: final frame
      build(); t0 = performance.now() - SWEEP - 10; visible = false; draw(performance.now());
    }

    build();
    if (reduce.matches) return still();
    t0 = performance.now(); raf = requestAnimationFrame(draw);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) {
      var v = e[0].isIntersecting && !document.hidden;
      if (v && !visible) { visible = true; raf = requestAnimationFrame(draw); } else if (!v) { visible = false; cancelAnimationFrame(raf); }
    }).observe(cv);
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(build, 150); });
    new MutationObserver(function () { if (!visible) still(); }).observe(doc, { attributes: true, attributeFilter: ["data-theme"] });
  })();

  renderAll();
})();
