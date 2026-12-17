// DATA ARTIKEL KESEHATAN
const articlesData = [
  {
    id: 1,
    category: "Nutrisi",
    title: "Panduan Isi Piringku: Komposisi Gizi Seimbang Setiap Hari",
    readTime: "4 menit baca",
    author: "Tim Gizi SehatKita",
    summary: "Pelajari cara membagi porsi karbohidrat, protein, sayur, dan buah agar energi tubuh tetap stabil sepanjang hari.",
    content: [
      "Konsep 'Isi Piringku' memudahkan kita mengatur porsi makan tanpa perlu menghitung kalori secara rumit. Setengah bagian piring sebaiknya diisi oleh sayuran dan buah-buahan yang kaya serat, vitamin, serta antioksidan.",
      "Setengah bagian lainnya dibagi menjadi dua: sepertiga untuk lauk-pauk sumber protein (seperti ikan, telur, ayam tanpa kulit, tahu, atau tempe) dan dua pertiga untuk makanan pokok sumber karbohidrat kompleks.",
      "Jangan lupa untuk membatasi konsumsi gula, garam, dan lemak berlebih, serta lengkapi setiap waktu makan dengan minum air putih yang cukup."
    ]
  },
  {
    id: 2,
    category: "Mental",
    title: "Teknik Pernapasan 4-7-8 untuk Meredakan Stres dalam 2 Menit",
    readTime: "3 menit baca",
    author: "Psikolog Edukasi",
    summary: "Metode relaksasi sederhana yang membantu menenangkan sistem saraf saat pikiran terasa penuh atau sulit tidur.",
    content: [
      "Saat cemas atau tertekan, napas kita cenderung menjadi pendek dan cepat. Teknik pernapasan 4-7-8 membantu mengaktifkan sistem saraf parasimpatis yang bertugas menenangkan tubuh.",
      "Caranya: Tarik napas perlahan melalui hidung selama 4 hitungan, tahan napas selama 7 hitungan, lalu embuskan perlahan melalui mulut selama 8 hitungan.",
      "Ulangi siklus ini sebanyak 4 kali. Lakukan secara rutin sebelum tidur atau di sela-sela aktivitas kerja yang padat."
    ]
  },
  {
    id: 3,
    category: "Olahraga",
    title: "Manfaat Jalan Cepat 30 Menit Setiap Pagi bagi Kesehatan Jantung",
    readTime: "5 menit baca",
    author: "Pelatih Kebugaran",
    summary: "Olahraga ringan tanpa alat yang terbukti meningkatkan sirkulasi darah, suasana hati, dan daya tahan tubuh.",
    content: [
      "Jalan cepat (brisk walking) adalah salah satu bentuk latihan kardio paling ramah sendi namun sangat efektif menjaga kesehatan jantung dan pembuluh darah.",
      "Berjalan di bawah sinar matahari pagi selama 20–30 menit juga membantu tubuh memproduksi vitamin D alami serta mengatur ritme sirkadian agar tidur malam lebih nyenyak.",
      "Pastikan Anda menggunakan sepatu yang nyaman dan menjaga postur tubuh tetap tegak dengan ayunan lengan alami."
    ]
  },
  {
    id: 4,
    category: "Pencegahan",
    title: "5 Kebiasaan Sederhana untuk Meningkatkan Imunitas Tubuh Alami",
    readTime: "4 menit baca",
    author: "Dokter Umum Edukasi",
    summary: "Langkah-langkah harian yang efektif melindungi tubuh dari infeksi musiman dan menjaga stamina tetap prima.",
    content: [
      "Sistem kekebalan tubuh bekerja optimal ketika didukung oleh gaya hidup yang konsisten, bukan hanya dari suplemen semata.",
      "Pertama, pastikan tidur berkualitas 7–8 jam setiap malam. Kedua, konsumsi makanan berwarna-warni yang kaya vitamin C, vitamin E, dan zinc.",
      "Ketiga, kelola stres dengan baik, rutin mencuci tangan dengan sabun, serta lakukan pemeriksaan kesehatan berkala setidaknya setahun sekali."
    ]
  },
  {
    id: 5,
    category: "Nutrisi",
    title: "Mengenal Tanda Tubuh Kekurangan Cairan (Dehidrasi Ringan)",
    readTime: "3 menit baca",
    author: "Tim Gizi SehatKita",
    summary: "Sering mengantuk dan sulit fokus di siang hari? Bisa jadi tubuh Anda hanya membutuhkan segelas air putih.",
    content: [
      "Banyak orang mengira rasa lelah atau lapar di sore hari disebabkan kurang makan, padahal sering kali itu adalah sinyal dehidrasi ringan.",
      "Tanda-tanda umum kekurangan cairan meliputi bibir kering, urine berwarna kuning pekat, sakit kepala ringan, dan menurunnya konsentrasi.",
      "Biasakan membawa botol minum ke mana pun Anda beraktivitas agar asupan cairan tetap terjaga sepanjang hari."
    ]
  },
  {
    id: 6,
    category: "Olahraga",
    title: "Peregangan 5 Menit di Meja Kerja untuk Mencegah Nyeri Punggung",
    readTime: "3 menit baca",
    author: "Fisioterapis",
    summary: "Gerakan peregangan ringan untuk Anda yang duduk bekerja di depan komputer berjam-jam.",
    content: [
      "Duduk terlalu lama membuat otot leher, bahu, dan punggung bawah menjadi kaku serta menghambat aliran darah.",
      "Setiap 1 jam sekali, berdirilah sejenak dan lakukan peregangan leher ke kiri-kanan, putar bahu ke belakang 10 kali, dan regangkan lengan ke atas.",
      "Gerakan singkat ini membantu menjaga kelenturan tulang belakang dan mencegah kelelahan otot."
    ]
  }
];

// DATA TIPS HARIAN
const dailyTips = [
  "Mulailah pagi Anda dengan segelas air putih hangat sebelum mengonsumsi kopi atau sarapan untuk mengaktifkan metabolisme tubuh.",
  "Terapkan aturan 20-20-20 saat menatap layar: setiap 20 menit, lihat objek sejauh 20 kaki (6 meter) selama 20 detik.",
  "Kurangi minuman manis kemasan hari ini dan ganti dengan air mineral atau potongan buah segar (infused water).",
  "Luangkan waktu 15 menit untuk berjalan kaki santai setelah makan siang guna membantu menstabilkan gula darah.",
  "Matikan notifikasi ponsel 45 menit sebelum tidur agar otak lebih rileks dan kualitas tidur meningkat.",
  "Tambahkan satu porsi sayuran hijau pada menu makan siang atau makan malam Anda hari ini."
];

// INISIALISASI DOM
document.addEventListener("DOMContentLoaded", () => {
  const articlesGrid = document.getElementById("articlesGrid");
  const filterStatus = document.getElementById("filterStatus");
  const pillarCards = document.querySelectorAll(".pillar-card");

  // 1. RENDER ARTIKEL
  function renderArticles(category = "Semua") {
    const filtered = category === "Semua"
      ? articlesData
      : articlesData.filter(item => item.category === category);

    filterStatus.textContent = category === "Semua"
      ? `Menampilkan semua (${filtered.length}) artikel kesehatan terbaru.`
      : `Menampilkan kategori "${category}" (${filtered.length} artikel).`;

    articlesGrid.innerHTML = filtered.map(article => `
      <article class="article-card">
        <div>
          <div class="article-top">
            <span class="article-badge">${article.category}</span>
            <span class="article-time">⏱️ ${article.readTime}</span>
          </div>
          <h3>${article.title}</h3>
          <p>${article.summary}</p>
        </div>
        <button class="read-more-btn" data-id="${article.id}">Baca Selengkapnya →</button>
      </article>
    `).join("");

    // Pasang event listener untuk tombol baca artikel
    document.querySelectorAll(".read-more-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id"));
        openArticleModal(id);
      });
    });
  }

  renderArticles();

  // FILTER PILAR KESEHATAN
  pillarCards.forEach(card => {
    card.addEventListener("click", () => {
      pillarCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      const selectedCategory = card.getAttribute("data-category");
      renderArticles(selectedCategory);
    });
  });

  // 2. MODAL BACA ARTIKEL
  const modal = document.getElementById("articleModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openArticleModal(id) {
    const article = articlesData.find(a => a.id === id);
    if (!article) return;

    document.getElementById("modalCategory").textContent = article.category;
    document.getElementById("modalTitle").textContent = article.title;
    document.getElementById("modalMeta").textContent = `${article.readTime} • Oleh ${article.author}`;
    document.getElementById("modalBody").innerHTML = article.content
      .map(paragraph => `<p>${paragraph}</p>`)
      .join("");

    modal.classList.remove("hidden");
  }

  closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // 3. KALKULATOR BMI
  const bmiForm = document.getElementById("bmiForm");
  bmiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const berat = parseFloat(document.getElementById("berat").value);
    const tinggiCm = parseFloat(document.getElementById("tinggi").value);

    if (!berat || !tinggiCm || tinggiCm <= 0) return;

    const tinggiM = tinggiCm / 100;
    const bmi = berat / (tinggiM * tinggiM);
    const bmiFixed = bmi.toFixed(1);

    // Hitung rentang berat ideal (BMI 18.5 - 24.9)
    const minIdeal = (18.5 * tinggiM * tinggiM).toFixed(1);
    const maxIdeal = (24.9 * tinggiM * tinggiM).toFixed(1);

    let kategori = "";
    let badgeBg = "";
    let badgeColor = "";
    let saran = "";
    let pointerPercent = 0;

    if (bmi < 18.5) {
      kategori = "Berat Badan Kurang";
      badgeBg = "#e0f2fe";
      badgeColor = "#0369a1";
      saran = "Tingkatkan asupan kalori bergizi seimbang, perbanyak protein, dan lakukan latihan kekuatan otot secara bertahap.";
      pointerPercent = Math.max(5, (bmi / 18.5) * 25);
    } else if (bmi < 25) {
      kategori = "Berat Badan Ideal";
      badgeBg = "#d1fae5";
      badgeColor = "#047857";
      saran = "Pertahankan pola makan seimbang, hidrasi yang cukup, serta rutin berolahraga minimal 150 menit setiap minggu!";
      pointerPercent = 25 + ((bmi - 18.5) / 6.4) * 30;
    } else if (bmi < 30) {
      kategori = "Berat Badan Berlebih";
      badgeBg = "#fef3c7";
      badgeColor = "#b45309";
      saran = "Mulai kurangi makanan tinggi gula & lemak jenuh, perbanyak serat dari sayuran, dan tingkatkan aktivitas kardio harian.";
      pointerPercent = 55 + ((bmi - 25) / 5) * 22;
    } else {
      kategori = "Obesitas";
      badgeBg = "#ffe4e6";
      badgeColor = "#be123c";
      saran = "Disarankan berkonsultasi dengan dokter atau ahli gizi untuk menyusun program penurunan berat badan yang aman dan bertahap.";
      pointerPercent = Math.min(96, 77 + ((bmi - 30) / 10) * 23);
    }

    document.getElementById("bmiPlaceholder").classList.add("hidden");
    document.getElementById("bmiOutput").classList.remove("hidden");

    document.getElementById("bmiScore").textContent = bmiFixed;
    const badgeEl = document.getElementById("bmiCategory");
    badgeEl.textContent = kategori;
    badgeEl.style.backgroundColor = badgeBg;
    badgeEl.style.color = badgeColor;

    document.getElementById("bmiPointer").style.left = `${pointerPercent}%`;
    document.getElementById("idealWeightInfo").textContent =
      `🎯 Estimasi berat badan ideal untuk tinggi ${tinggiCm} cm: ${minIdeal} kg – ${maxIdeal} kg`;
    document.getElementById("bmiAdvice").textContent = saran;
  });

  // 4. GENERATOR TIPS HARIAN
  const dailyTipText = document.getElementById("dailyTipText");
  const newTipBtn = document.getElementById("newTipBtn");
  const copyTipBtn = document.getElementById("copyTipBtn");
  let currentTipIndex = 0;

  newTipBtn.addEventListener("click", () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * dailyTips.length);
    } while (nextIndex === currentTipIndex && dailyTips.length > 1);

    currentTipIndex = nextIndex;
    dailyTipText.textContent = `"${dailyTips[currentTipIndex]}"`;
  });

  copyTipBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(dailyTipText.textContent).then(() => {
      const originalText = copyTipBtn.textContent;
      copyTipBtn.textContent = "✅ Tersalin!";
      setTimeout(() => {
        copyTipBtn.textContent = originalText;
      }, 1800);
    });
  });

  // 5. PELACAK HIDRASI (8 GELAS)
  const glassesGrid = document.getElementById("glassesGrid");
  const hydrationCount = document.getElementById("hydrationCount");
  const hydrationStatus = document.getElementById("hydrationStatus");
  const resetHydrationBtn = document.getElementById("resetHydrationBtn");
  let filledGlasses = 0;

  function renderGlasses() {
    glassesGrid.innerHTML = "";
    for (let i = 1; i <= 8; i++) {
      const btn = document.createElement("button");
      btn.className = `glass-btn ${i <= filledGlasses ? "filled" : ""}`;
      btn.textContent = "💧";
      btn.title = `Gelas ke-${i}`;
      btn.addEventListener("click", () => {
        filledGlasses = (i === filledGlasses) ? i - 1 : i;
        renderGlasses();
      });
      glassesGrid.appendChild(btn);
    }

    hydrationCount.textContent = `${filledGlasses} / 8 Gelas`;

    if (filledGlasses === 0) {
      hydrationStatus.textContent = "Ayo mulai minum gelas pertamamu hari ini!";
    } else if (filledGlasses < 4) {
      hydrationStatus.textContent = "Bagus! Terus jaga asupan cairanmu.";
    } else if (filledGlasses < 8) {
      hydrationStatus.textContent = "Hampir tercapai! Tinggal sedikit lagi.";
    } else {
      hydrationStatus.textContent = "🎉 Luar biasa! Target hidrasi harian tercapai!";
    }
  }

  renderGlasses();

  resetHydrationBtn.addEventListener("click", () => {
    filledGlasses = 0;
    renderGlasses();
  });

  // 6. FAQ ACCORDION
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".faq-icon").textContent = "+";
      });
      if (!isOpen) {
        item.classList.add("open");
        button.querySelector(".faq-icon").textContent = "−";
      }
    });
  });

  // 7. MENU MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});