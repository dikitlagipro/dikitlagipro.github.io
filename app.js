(function () {
  "use strict";
  const doc = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let lang = window.portfolioLanguage || "en";
  const L = value => typeof value === "string" ? value : value[lang];
  const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const tag = name => '<span class="tag">' + esc(name) + '</span>';
  const en = {
    copy: "Copy email address", copied: "Email address copied", manual: "Copy manually",
    dark: "Switch to dark theme", light: "Switch to light theme", language: "Language",
    flow: "System architecture and delivery timeline", field: "Camera checks on site", timeline: "From the venue to the app",
    store: "What should the MVP record?", beforeEvent: "At the event", afterEvent: "In the new app",
    kitRecent: "Used from 20 Nov to 20 Dec 2026", kitEarlier: "Earlier experience",
    chosen: "MVP choice", play: "Replay the animated A monogram",
    group: "Choose a camera finding", unit: "1 dot per camera · Categories can overlap",
    switchTitle: "What changed",
    description: $('meta[name="description"]').content
  };
  // Keep the English fallback and the language switch in sync.
  $$("[data-i18n]").forEach(el => { en[el.dataset.i18n] = el.textContent; });
  const id = {
    skip: "Langsung ke konten", impactNav: "Hasil", caseNav: "Studi kasus", buildNav: "Proyek", careerNav: "Karier",
    lede: "Saya mengelola lima produk di Populix dan membangun MVP untuk klien.",
    impact: "Hasil di Populix",
    resProblem: "Platform responden · 600.000+ pengguna terdaftar",
    resAction: "Saya memimpin pengembangan dan mengintegrasikan empat mitra survei.",
    revenue: "pendapatan bulanan", from: "Rp127 jt", to: "Rp238 jt",
    popProblem: "Survei mandiri · Rilis dalam 12 bulan",
    popAction: "Saya memimpin peluncuran, termasuk penetapan harga dan integrasi pembayaran.",
    paid: "peluncuran berbayar per bulan",
    angProblem: "Langganan vendor → platform internal",
    angAction: "Saya mengusulkan AngketJS. Tim merilisnya pada kuartal III 2026.",
    savings: "dihemat per tahun", usage: "Proyek per bulan", before: "Sebelum", after: "Sesudah",
    more: "Lainnya di Populix · AI, analitik, dan prototipe",
    meta: "Produksi acara · Stadion di Jakarta · Okt–Des 2026",
    claim: "Empat alat, satu aplikasi untuk 121 kamera stadion.",
    rebuild: "Saya menulis PRD dari kendala yang muncul saat acara.",
    methodH: "Cara saya bekerja", buildsH: "Proyek yang saya bangun", pathH: "Karier",
    careerIntro: "13+ tahun di teknologi · Hampir lima tahun sebagai PM",
    edu: "S1 Sistem Informasi, Universitas Bina Nusantara", kitH: "Perangkat kerja",
    closeH: "Mari bicara soal produkmu",
    closeP: "Senior PM, product lead, atau proyek MVP lepas.",
    mail: "Kirim email", top: "Kembali ke atas",
    copy: "Salin alamat email", copied: "Alamat email disalin", manual: "Salin secara manual",
    dark: "Ganti ke tema gelap", light: "Ganti ke tema terang", language: "Bahasa",
    flow: "Arsitektur sistem dan linimasa", field: "Pemeriksaan kamera di lokasi", timeline: "Dari lapangan ke aplikasi",
    store: "Apa yang perlu direkam untuk MVP?", beforeEvent: "Saat acara", afterEvent: "Di aplikasi baru",
    kitRecent: "Digunakan pada 20 Nov hingga 20 Des 2026", kitEarlier: "Pengalaman sebelumnya",
    play: "Putar ulang animasi monogram A", group: "Pilih temuan kamera",
    unit: "1 titik per kamera · Kategori bisa tumpang tindih", switchTitle: "Perubahan operasional",
    octValue: "Rp580 jt", octLabel: "pendapatan · Okt 2026",
    chosen: "Pilihan MVP", code: "Kode di", and: "dan", projectNote: "Sebagian besar repositori bersifat privat.",
    description: "Archie Prima Putra, Senior Product Manager di Jakarta. Hasil bisnis produk survei Populix, studi kasus operasional stadion, dan pengembangan MVP untuk klien."
  };
  const T = {en, id};
  const CASES = [
    {h:{en:"AI questionnaire conversion",id:"Konversi kuesioner dengan AI"},
      d:{en:"Survey setup fell from three days to one.",id:"Persiapan survei dari tiga hari menjadi satu hari."},
      value:"−67%", label:{en:"time to launch",id:"waktu persiapan"}},
    {h:"Enterprise & SIR", d:{en:"100+ research projects. Analytics sold separately.",id:"100+ proyek riset. Analitik ditawarkan terpisah."},
      value:"≈40%", label:{en:"of projects won included analytics",id:"proyek yang dimenangkan menyertakan analitik"}},
    {h:{en:"Prototypes before PRDs",id:"Prototipe sebelum PRD"},
      d:{en:"Five products, 20+ stakeholders, AI-assisted PRDs.",id:"Lima produk, 20+ pemangku kepentingan, PRD berbantuan AI."},
      value:"≈50%",label:{en:"less documentation effort",id:"pengurangan beban dokumentasi"}}
  ];
  // Illustrate time saved as two of three days, then shares of 40% and 50%.
  function ratioIcon(index) {
    const geometry = [
      '<rect y="10" width="32" height="14"/><g class="portion"><rect x="36" y="10" width="32" height="14"/><rect x="72" y="10" width="32" height="14"/></g>',
      Array.from({length:10},(_,i)=>'<rect x="'+i*10.5+'" y="7" width="7" height="20" rx="1"'+(i<4?' class="portion"':'')+'/>').join(""),
      '<rect y="10" width="104" height="14" rx="2"/><rect y="10" width="52" height="14" rx="2" class="portion"/>'
    ];
    return '<svg aria-hidden="true" viewBox="0 0 104 34">'+geometry[index]+'</svg>';
  }
  const PIPE = [
    [{en:"Observe",id:"Amati"},{en:"Watch a team work and check the data.",id:"Amati tim saat bekerja dan periksa datanya."}],
    [{en:"Define",id:"Rumuskan"},{en:"Identify the bottleneck and pick a metric.",id:"Cari hambatan dan tentukan ukuran hasilnya."}],
    [{en:"Prototype",id:"Buat prototipe"},{en:"Test a working screen with the team.",id:"Uji alur yang bisa dicoba langsung oleh tim."}],
    [{en:"Measure",id:"Ukur"},{en:"Compare results with the starting point.",id:"Bandingkan hasil dengan kondisi awal."}]
  ];
  const BUILDS = [
    { n: { en: "Mine survey platform", id: "Platform survei tambang" }, f: { en: "state-owned mining company", id: "BUMN pertambangan" },
      d: { en: "Geospatial catalog, resumable 3 GiB uploads and field sign-off.", id: "Peta, unggahan 3 GiB yang bisa dilanjutkan, dan validasi evaluator." },
      s: ["TypeScript", "PostgreSQL", "GIS"] },
    { n: { en: "Brand-tracker dashboards", id: "Dashboard brand tracker" }, f: { en: "market research clients", id: "klien riset pasar" },
      d: { en: "Excel imports, wave comparisons and shareable reports.", id: "Impor Excel, perbandingan antarperiode, dan tautan laporan." },
      s: ["Next.js", "TypeScript", "Vitest"] },
    { n: "Project Cost Ledger", f: { en: "research pricing tool", id: "alat pricing riset" },
      d: { en: "Price comparison, margin checks and PDF export.", id: "Perbandingan harga, cek margin, dan ekspor PDF." },
      s: ["HTML", "JavaScript"] },
    { n: { en: "Earned-wage-access MVP", id: "MVP Earned Wage Access" }, f: { en: "fintech, freelance PM", id: "fintech, freelance PM" },
      d: { en: "Business requirements, proposal and interactive prototype.", id: "Kebutuhan bisnis, proposal, dan prototipe interaktif." },
      s: ["BRD", "PRD"] },
    { n: "Rogue Survey Builder", f: { en: "own product", id: "produk sendiri" },
      d: { en: "Hypothesis mapping, test data and quality checks.", id: "Pemetaan hipotesis, data uji, dan kontrol kualitas." },
      s: ["Cloudflare Workers", "Firebase"] },
    { n: "GOAT Arena", f: { en: "own product", id: "produk sendiri" }, url: "https://goat-arena-delta.vercel.app",
      d: { en: "Padel club operations, live scores and leaderboards.", id: "Operasional klub padel, skor langsung, dan peringkat." },
      s: ["Next.js", "Supabase"] },
    { n: "FPL Decision Room", f: { en: "own product", id: "produk sendiri" },
      d: { en: "Three agents forecast 3 or 5 gameweeks and track accuracy.", id: "Prediksi 3 atau 5 pekan oleh tiga agen, lengkap dengan uji akurasi." },
      s: ["Python", "FastAPI"] },
    { n: "Buku Kas Keluarga", f: { en: "own product", id: "produk sendiri" },
      d: { en: "Shared spending pockets and allocations.", id: "Pos pengeluaran dan alokasi dana keluarga." },
      s: ["React", "Prisma"] },
    { n: "Arra Residence", f: { en: "boarding-house operator", id: "pengelola kos" },
      d: { en: "Tenant contracts and automated monthly billing.", id: "Kontrak penyewa dan tagihan bulanan otomatis." },
      s: ["TypeScript"] }
  ];

  const Y0 = 2013, Y1 = 2027;
  const PATH = [
    { r: "Product Manager", c: "Populix", a: 2022, b: 2026.99 },
    { r: "Product Associate, CX", c: "Modalku", a: 2019, b: 2022 },
    { r: "System Engineer", c: "Gill Capital / Hindo", a: 2016.4, b: 2019 },
    { r: "IT Infra Engineer", c: "Karir.com", a: 2016, b: 2016.4 },
    { r: "IT Business Analyst", c: "ISMAYA Group", a: 2014, b: 2016 },
    { r: "IT Business Analyst", c: "Mitra Adiperkasa", a: 2013, b: 2013.99 }
  ];

  /* Tools seen in repos pushed and Claude Code sessions, 20 Nov – 20 Dec 2026 */
  const KIT_RECENT = [
    { k: { en: "AI & agents", id: "AI & agen" }, v: ["Claude Code", "Hermes Agent", "Cursor", "ChatGPT", "Gemini API", "YOLO (ONNX Runtime, OpenVINO)"] },
    { k: { en: "Build", id: "Build" }, v: ["React", "Vite", "TypeScript", "Python", "FastAPI", "Express", "Zod", "Zustand", "Tailwind", "shadcn/ui"] },
    { k: { en: "Data & infra", id: "Data & infra" }, v: ["SQLite", "PostgreSQL", "PGlite", "Firebase", "Cloudflare Workers", "go2rtc", "Docker"] },
    { k: { en: "Quality", id: "Kualitas" }, v: ["Playwright", "axe-core", "Vitest", "pytest", "Sentry", "PostHog"] },
    { k: { en: "Docs & delivery", id: "Dokumen & delivery" }, v: ["Jira", "Confluence", "Notion", "Remotion", "ExcelJS", "PDFKit"] }
  ];
  const KIT_EARLIER = "SQL, BigQuery, Metabase, CleverTap, Looker Studio, Power BI, Figma, Linear, n8n, Make, Supabase, Vercel, MongoDB, SQL Server, SAP Basis, Windows Server, Cisco, POS";

  /* Highlight: Event Command Centre. Facts from the PRD (28 Oct 2026), the field checklist and the repo. */
  const HL = {
    pains: [
      {p:{en:"Spreadsheets, chat, paper",id:"Spreadsheet, obrolan, kertas"}, f:{en:"One workspace per event",id:"Satu ruang kerja per acara"}},
      {p:{en:"Blank screen as the first warning",id:"Layar kosong saat kamera mati"}, f:{en:"Live camera status on the plan",id:"Status kamera langsung di denah"}},
      {p:{en:"Handwritten patrol log",id:"Log patroli manual"}, f:{en:"AI snapshots scheduled every 5 min",id:"Foto patroli AI terjadwal tiap 5 menit"}},
      {p:{en:"Missing equipment at teardown",id:"Perangkat hilang saat bongkar"}, f:{en:"Inventory check at teardown",id:"Pencocokan inventaris saat bongkar"}}
    ],
    flow: {
      src: { h: { en: "Cameras", id: "Kamera" }, d: "121 · RTSP" },
      edge: { h: { en: "Edge node", id: "Edge node" }, d: { en: "go2rtc on venue LAN, works offline", id: "go2rtc di LAN venue, jalan tanpa internet" } },
      out: [
        { h: { en: "Floor plan · PTZ", id: "Denah · PTZ" }, d: { en: "Multi-camera view. Eight smart TVs show behind-the-scenes video.", id: "Tampilan multikamera. Delapan smart TV menayangkan video di balik layar." } },
        { h: { en: "AI patrol", id: "Patroli AI" }, d: { en: "Logbook entries scheduled every five minutes", id: "Jadwal pencatatan setiap lima menit" } },
        { h: { en: "YOLO analytics", id: "Analitik YOLO" }, d: { en: "people & vehicle counts, heatmap, door in/out", id: "hitung orang & kendaraan, heatmap, keluar-masuk pintu" } },
        { h: { en: "Reports", id: "Laporan" }, d: "PDF · Excel" }
      ]
    },
    field: [
      {n:103, t:{en:"Verified IPs", id:"IP terverifikasi"}, action:{en:"I matched camera IPs against the venue inventory.",id:"Saya petakan ulang kamera sesuai inventaris lokasi."}},
      {n:8, t:{en:"Incorrect feeds", id:"Tayangan keliru"}, action:{en:"I cleared stale IPs to prevent the wrong feed from appearing.",id:"Saya hapus pemetaan IP lama agar operator tidak melihat kamera yang salah."}},
      {n:14, t:{en:"Missing IPs", id:"Tanpa alamat IP"}, action:{en:"I flagged these cameras for the network team.",id:"Saya laporkan kamera tanpa IP ke tim jaringan."}},
      {n:14, t:{en:"Missing from plan", id:"Di luar denah"}, action:{en:"I left these cameras off the map until their positions could be verified.",id:"Saya kosongkan titik lokasi sampai posisi kamera bisa dipastikan."}}
    ],
    decision: {
      note: { en: "Daily estimates for 100 cameras running 12 hours.", id: "Estimasi per hari untuk 100 kamera yang aktif selama 12 jam." },
      opts: [
        { l: { en: "Snapshots", id: "Foto berkala" }, v: "≈5 GB" },
        { l: { en: "Add incident clips", id: "Tambah klip insiden" }, v: { en: "≈5 GB + 90 MB/clip", id: "≈5 GB + 90 MB/klip" }, pick: true },
        { l: { en: "Continuous recording", id: "Rekaman nonstop" }, v: { en: "≈2.2 TB", id: "≈2,2 TB" } }
      ],
      pick: { en: "Incident clips preserve video evidence without all-day recording.", id: "Klip insiden menyimpan bukti video tanpa merekam seharian." }
    },
    tl: [
      { d: { en: "22 Oct", id: "22 Okt" }, t: { en: "Real camera IPs reconciled on site", id: "IP kamera asli dicocokkan di lokasi" } },
      { d: { en: "26 Oct", id: "26 Okt" }, t: { en: "Event wrapped, system stood down", id: "Acara selesai, sistem dimatikan" } },
      { d: { en: "28 Oct", id: "28 Okt" }, t: { en: "PRD covering 9 modules and 7 roles", id: "PRD untuk 9 modul dan 7 peran" } },
      { d: { en: "Dec", id: "Des" }, t: { en: "4 separate tools merged into one app", id: "4 alat digabung menjadi satu aplikasi" } }
    ],
    stack: ["React", "TypeScript", "Python", "go2rtc", "ONNX Runtime", "Hermes Agent", "SQLite"]
  };

  let selectedFinding = 0;
  function chooseFinding(index) {
    selectedFinding = index;
    const finding = HL.field[index];
    $$(".findings button").forEach((btn,i) => btn.setAttribute("aria-pressed", String(i === index)));
    $$(".matrix i").forEach((dot,i) => {
      dot.style.setProperty("--delay", Math.abs(finding.n - i) * 3 + "ms");
      dot.classList.toggle("lit",i < finding.n);
    });
    $("#finding-action").textContent = L(finding.action);
  }

  function renderEvent(t) {
    const open = $("#event details")?.open;
    const node = n => '<div class="node"><b>'+L(n.h)+'</b><span>'+L(n.d)+'</span></div>';
    const decision = HL.decision;
    $("#event").innerHTML = `
      <div class="camera-study">
        <figure>
          <div class="matrix" aria-hidden="true">${Array.from({length:121},(_,i)=>'<i style="--i:'+i+'"></i>').join("")}</div>
          <figcaption>${t.unit}</figcaption>
        </figure>
        <div>
          <h3>${t.field}</h3>
          <div class="findings" role="group" aria-label="${t.group}">
            ${HL.field.map(f=>'<button type="button"><span class="num">'+f.n+'</span>'+L(f.t)+'</button>').join("")}
          </div>
          <p id="finding-action" role="status"></p>
        </div>
      </div>
      <div class="hl-two">
        <div><h3>${t.switchTitle}</h3>
          <table><thead><tr><th scope="col">${t.beforeEvent}</th><th scope="col">${t.afterEvent}</th></tr></thead>
          <tbody>${HL.pains.map(x => '<tr><td>'+L(x.p)+'</td><td>'+L(x.f)+'</td></tr>').join("")}</tbody></table>
        </div>
        <div><h3>${t.store}</h3><p class="estimate">${L(decision.note)}</p>
          <dl class="decision">${decision.opts.map(o =>
            '<div><dt>'+L(o.l)+(o.pick?' <b>('+t.chosen+')</b>':'')+'</dt><dd class="num">'+L(o.v)+'</dd></div>').join("")}</dl>
          <p>${L(decision.pick)}</p>
        </div>
      </div>
      <details ${open ? 'open' : ''}><summary>${t.flow}</summary>
        <div class="flow">${node(HL.flow.src)}<span class="wire"></span>${node(HL.flow.edge)}<span class="wire"></span>
          <div class="outs">${HL.flow.out.map(node).join("")}</div></div>
        <h3>${t.timeline}</h3>
        <ol class="tl">${HL.tl.map(x => '<li><span class="num">'+L(x.d)+'</span><p>'+L(x.t)+'</p></li>').join("")}</ol>
        <div class="tags">${HL.stack.map(tag).join("")}</div>
      </details>`;
    $$(".findings button").forEach((button,i) => button.addEventListener("click",()=>{
      $(".matrix").classList.add("changed");
      chooseFinding(i);
    }));
    chooseFinding(selectedFinding);
  }
  const arrow = $(".links a[rel] svg").outerHTML;
  function renderBuilds() {
    $("#builds").innerHTML = BUILDS.map(b => {
      const name = b.url ? '<a href="'+b.url+'" target="_blank" rel="noopener">'+L(b.n)+arrow+'</a>' : L(b.n);
      return `<li class="build"><div><h3>${name}</h3><span class="for">${L(b.f)}</span></div>
        <div class="build-info"><p>${L(b.d)}</p><div class="tags">${b.s.map(tag).join("")}</div></div></li>`;
    }).join("");
  }
  function renderGantt() {
    var span = Y1 - Y0, axis = "";
    for (var y = Y0; y < Y1; y++) axis += '<span>' + ("'" + String(y).slice(2)) + '</span>';
    $("#gantt").innerHTML = '<div class="axis" aria-hidden="true">' + axis + '</div>' + PATH.map(function (p, i) {
      var yrs = Math.floor(p.a) === Math.floor(p.b) || p.b - p.a < 1 ? String(Math.floor(p.a)) : Math.floor(p.a) + "–" + Math.floor(p.b);
      return '<div class="grow"><span class="gl">' + esc(p.r) + '<small>' + esc(p.c) + ' · <span class="num">' + yrs + '</span></small></span>' +
        '<span class="lane"><span class="span" style="--s:' + ((p.a - Y0) / span * 100).toFixed(2) + '%;--w:' + (Math.max(p.b - p.a, .35) / span * 100).toFixed(2) + '%;--i:' + (PATH.length - i) + '"></span></span></div>';
    }).join("");
  }

  function renderKit() {
    var t = T[lang];
    $("#kit").innerHTML = '<p class="kit-cap">' + t.kitRecent + '</p><dl class="kit-dl">' + KIT_RECENT.map(function (k) {
      return '<dt>' + esc(L(k.k)) + '</dt><dd class="tags">' + k.v.map(function (g) { return tag(g); }).join("") + '</dd>';
    }).join("") + '</dl><p class="kit-earlier"><span>' + t.kitEarlier + '</span> ' + esc(KIT_EARLIER) + '</p>';
  }

  function save(key,value) {
    try { localStorage.setItem(key,value); } catch { /* Site stays usable in private mode. */ }
  }
  function syncTheme() {
    $("#themeBtn").setAttribute("aria-label", doc.dataset.theme === "dark" ? T[lang].light : T[lang].dark);
  }
  function render() {
    doc.lang = lang;
    const t = T[lang];
    $$("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n]; });
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed",String(b.dataset.lang === lang)));
    $(".seg").setAttribute("aria-label",t.language);
    $("#copyEmail").setAttribute("aria-label",t.copy);
    $("#copyEmail").title = t.copy;
    $('meta[name="description"]').content = t.description;
    $("#liveStatus").textContent = "";
    syncTheme();
    $(".monogram").setAttribute("aria-label",t.play);
    $("#cases").innerHTML = CASES.map((c,i) =>
      `<li class="case"><div><h3>${L(c.h)}</h3><p>${L(c.d)}</p></div>
       <div><div class="ratio"><strong class="big">${c.value}</strong>${ratioIcon(i)}</div>${L(c.label)}</div></li>`).join("");
    $("#pipe").innerHTML = PIPE.map(([h,d],i) =>
      '<li style="--k:'+i+'"><h3>'+L(h)+'</h3><p>'+L(d)+'</p></li>').join("");
    renderEvent(t);
    renderBuilds();
    renderGantt();
    $("#retail").innerHTML = '<span class="num">23</span> ' + (lang === "id" ?
      "pembukaan toko · Infrastruktur TI dan kasir, Gill Capital" :
      "store openings · IT infrastructure and POS, Gill Capital");
    renderKit();
    $$(".dynamic, .more, .controls, #copyEmail").forEach(el => el.hidden = false);
  }
  $$("[data-lang]").forEach(button => button.addEventListener("click", () => {
    if (lang === button.dataset.lang) return;
    const anchor = $$("main > section, .story, .build, details").filter(el => el.getBoundingClientRect().top <= $(".bar").offsetHeight + 12).pop();
    const top = anchor?.getBoundingClientRect().top;
    lang = button.dataset.lang;
    save("lang",lang);
    const buildIndex = $$(".build").indexOf(anchor);
    const eventDetails = anchor === $("#event details");
    render();
    const target = eventDetails ? $("#event details") : buildIndex >= 0 ? $$(".build")[buildIndex] : anchor;
    if (target?.isConnected) window.scrollBy({top:target.getBoundingClientRect().top-top,behavior:"instant"});
  }));
  $("#themeBtn").addEventListener("click", () => {
    doc.dataset.theme = doc.dataset.theme === "light" ? "dark" : "light";
    save("theme", doc.dataset.theme);
    syncTheme();
  });
  const copy = $("#copyEmail");
  let timer;
  copy.addEventListener("click",async () => {
    clearTimeout(timer);
    const status = $("#liveStatus");
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      status.textContent = T[lang].copied;
      copy.classList.add("done");
      timer = setTimeout(() => { copy.classList.remove("done"); status.textContent = ""; },2200);
    } catch {
      status.textContent = T[lang].manual + " · " + copy.dataset.email;
    }
  });
  const fmt = new Intl.DateTimeFormat("en-GB", { hour:"2-digit", minute:"2-digit", timeZone:"Asia/Jakarta" });
  function tick() { $("#clock").textContent = fmt.format(new Date()) + " WIB"; }
  tick();
  setInterval(tick, 30000);
  render();
  // A dot matrix echoes the monogram in the site icon. Animate only on demand.
  function initMonogram() {
    const button = $(".monogram");
    const canvas = button.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    button.hidden = false;
    const dots = [];
    for (let row=0; row<21; row++) {
      for (let col=0; col<33; col++) {
        const dx = Math.abs(col-14);
        const leg = 0.8 + (row-3)*0.48;
        const letter = row>=3 && row<=17 &&
          (Math.abs(dx-leg)<1.6 || (row>=12 && row<=13 && dx<=leg));
        const period = Math.hypot(col-26,row-16)<1.55;
        dots.push({x:10+10*col,y:10+10*row,ink:letter||period,dx:0,dy:0});
      }
    }
    ctx.scale(canvas.width / 340, canvas.height / 220);
    let frame, start, cursor, palette;
    function colors() {
      const css=getComputedStyle(button);
      palette=[css.getPropertyValue("--line-2"),css.getPropertyValue("--fg")];
    }
    function paint(time) {
      frame=0;
      const elapsed=time-start;
      let moving=false;
      ctx.clearRect(0,0,340,220);
      for (const d of dots) {
        const t=Math.max(0,Math.min(1,(elapsed-d.x*2.6-d.y*.55)/590));
        const ease=1-(1-t)**3;
        const x=d.x-(cursor?.x??-100), y=d.y-(cursor?.y??-100);
        const push=Math.max(0,1-Math.hypot(x,y)/55)**2;
        const vx=x*push*1.65-d.dx, vy=y*push*1.65-d.dy;
        d.dx+=vx*.22;
        d.dy+=vy*.22;
        if (Math.abs(vx)+Math.abs(vy)>.04 || t<1) moving=true;
        const lift=Math.sin(Math.PI*t);
        const radius=1.18 + (d.ink?2.83*ease:0) + lift*1.32 + push*1.4;
        ctx.fillStyle=palette[Number(d.ink || lift>.7)];
        ctx.globalAlpha=d.ink ? .2+.8*ease : .85;
        ctx.beginPath();
        ctx.arc(d.x+d.dx, d.y+d.dy+lift*4, radius, 0, Math.PI*2);
        ctx.fill();
      }
      if (moving) request();
    }
    function request() { if (!frame) frame=requestAnimationFrame(paint); }
    function replay() {
      cursor=null;
      start=reduce.matches ? -Infinity : performance.now();
      if (reduce.matches) dots.forEach(d=>{d.dx=0;d.dy=0;});
      button.disabled=reduce.matches;
      colors();
      request();
    }
    button.addEventListener("pointermove",e=>{
      if (reduce.matches || e.pointerType==="touch") return;
      const b=canvas.getBoundingClientRect();
      cursor={x:(e.clientX-b.left)*340/b.width, y:(e.clientY-b.top)*220/b.height};
      request();
    });
    button.addEventListener("pointerleave",()=>{cursor=null;request();});
    button.addEventListener("click",replay);
    reduce.addEventListener("change",replay);
    new MutationObserver(()=>{colors();request();}).observe(doc,{attributes:true,attributeFilter:["data-theme"]});
    replay();
  }
  initMonogram();

  if ("IntersectionObserver" in window && !reduce.matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, {threshold:0.12});
    $$(".viz, .pipe, .gantt, #event").forEach(el => io.observe(el));
  }
})();
