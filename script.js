// ==========================================
// QUIZ CERDAS SMP
// ==========================================

// BANK SOAL
// Format: pertanyaan, pilihan jawaban, jawaban benar

const BANK_SOAL = {
  "Matematika": [
    ["Berapakah hasil 8 + 7?", ["13", "14", "15", "16"], "15"],
    ["Berapakah hasil 9 x 4?", ["32", "36", "40", "45"], "36"],
    ["Hasil dari 36 : 6 adalah ...", ["5", "6", "7", "8"], "6"],
    ["Berapakah 25 - 9?", ["14", "15", "16", "17"], "16"],
    ["Setengah dari 80 adalah ...", ["20", "30", "40", "50"], "40"],
    ["Berapakah 7 x 8?", ["54", "56", "58", "64"], "56"],
    ["Hasil 125 + 75 adalah ...", ["180", "190", "200", "210"], "200"],
    ["Berapakah 100 : 4?", ["20", "25", "30", "40"], "25"],
    ["Berapakah 12 x 5?", ["50", "55", "60", "65"], "60"],
    ["Berapakah 150 - 75?", ["65", "70", "75", "80"], "75"]
  ],

  "IPA": [
    ["Organ utama untuk bernapas adalah ...", ["Jantung", "Paru-paru", "Lambung", "Ginjal"], "Paru-paru"],
    ["Sumber energi utama Bumi adalah ...", ["Bulan", "Matahari", "Angin", "Batu"], "Matahari"],
    ["Hewan pemakan tumbuhan disebut ...", ["Karnivora", "Herbivora", "Omnivora", "Insektivora"], "Herbivora"],
    ["Air membeku pada suhu ...", ["0°C", "10°C", "50°C", "100°C"], "0°C"],
    ["Bagian tumbuhan yang menyerap air adalah ...", ["Daun", "Bunga", "Akar", "Buah"], "Akar"],
    ["Planet tempat manusia tinggal adalah ...", ["Mars", "Bumi", "Venus", "Jupiter"], "Bumi"],
    ["Indra untuk mendengar adalah ...", ["Mata", "Hidung", "Telinga", "Kulit"], "Telinga"],
    ["Perubahan air menjadi uap disebut ...", ["Membeku", "Menguap", "Mengembun", "Mencair"], "Menguap"],
    ["Benda yang dapat ditarik magnet adalah ...", ["Kertas", "Kayu", "Besi", "Plastik"], "Besi"],
    ["Hewan yang berkembang biak dengan bertelur disebut ...", ["Vivipar", "Ovipar", "Vegetatif", "Membelah"], "Ovipar"]
  ],

  "IPS": [
    ["Ibu kota Indonesia adalah ...", ["Bandung", "Jakarta", "Surabaya", "Medan"], "Jakarta"],
    ["Indonesia merdeka pada tanggal ...", ["17 Agustus 1945", "10 November 1945", "1 Juni 1945", "20 Mei 1908"], "17 Agustus 1945"],
    ["Benua terbesar di dunia adalah ...", ["Afrika", "Eropa", "Asia", "Australia"], "Asia"],
    ["Kegiatan membeli barang disebut ...", ["Produksi", "Distribusi", "Konsumsi", "Ekspor"], "Konsumsi"],
    ["Matahari terbit dari arah ...", ["Barat", "Timur", "Utara", "Selatan"], "Timur"],
    ["Peta digunakan untuk menunjukkan ...", ["Rasa makanan", "Letak tempat", "Jenis suara", "Waktu tidur"], "Letak tempat"],
    ["Orang yang menghasilkan barang disebut ...", ["Konsumen", "Produsen", "Distributor", "Importir"], "Produsen"],
    ["Kegiatan menyalurkan barang disebut ...", ["Produksi", "Distribusi", "Konsumsi", "Investasi"], "Distribusi"],
    ["Lambang negara Indonesia adalah ...", ["Harimau", "Garuda Pancasila", "Merpati", "Rajawali"], "Garuda Pancasila"],
    ["ASEAN didirikan pada tahun ...", ["1945", "1955", "1967", "1975"], "1967"]
  ],

  "Bahasa Indonesia": [
    ["Sinonim kata indah adalah ...", ["Buruk", "Cantik", "Jelek", "Kotor"], "Cantik"],
    ["Antonim kata tinggi adalah ...", ["Besar", "Panjang", "Rendah", "Luas"], "Rendah"],
    ["Kalimat tanya diakhiri tanda ...", [".", ",", "!", "?"], "?"],
    ["Orang yang menulis puisi disebut ...", ["Penyair", "Pelukis", "Penyanyi", "Penari"], "Penyair"],
    ["Gagasan utama disebut juga ...", ["Ide pokok", "Kalimat penjelas", "Judul", "Kesimpulan"], "Ide pokok"],
    ["Kata baku dari apotik adalah ...", ["Apotik", "Apotek", "Apotick", "Apoteg"], "Apotek"],
    ["Cerita yang tidak benar-benar terjadi disebut ...", ["Fakta", "Fiksi", "Berita", "Laporan"], "Fiksi"],
    ["Paragraf yang gagasan utamanya di awal disebut ...", ["Deduktif", "Induktif", "Campuran", "Naratif"], "Deduktif"],
    ["Teks yang berisi langkah-langkah disebut ...", ["Deskripsi", "Prosedur", "Narasi", "Eksposisi"], "Prosedur"],
    ["Kata penghubung pertentangan adalah ...", ["Sebab", "Namun", "Agar", "Ketika"], "Namun"]
  ],

  "Pengetahuan Umum": [
    ["Jumlah hari dalam satu minggu adalah ...", ["5", "6", "7", "8"], "7"],
    ["Warna bendera Indonesia adalah ...", ["Merah putih", "Biru putih", "Merah kuning", "Hijau putih"], "Merah putih"],
    ["Hewan yang dijuluki raja hutan adalah ...", ["Harimau", "Singa", "Gajah", "Beruang"], "Singa"],
    ["Alat untuk melihat benda sangat kecil adalah ...", ["Teleskop", "Mikroskop", "Kamera", "Periskop"], "Mikroskop"],
    ["Jumlah bulan dalam satu tahun adalah ...", ["10", "11", "12", "13"], "12"],
    ["Bahasa nasional Indonesia adalah ...", ["Jawa", "Sunda", "Indonesia", "Inggris"], "Indonesia"],
    ["Olahraga menggunakan raket dan kok adalah ...", ["Sepak bola", "Bulu tangkis", "Basket", "Renang"], "Bulu tangkis"],
    ["Samudra terluas di dunia adalah ...", ["Hindia", "Atlantik", "Pasifik", "Arktik"], "Pasifik"],
    ["Alat penunjuk arah adalah ...", ["Termometer", "Kompas", "Barometer", "Stopwatch"], "Kompas"],
    ["Hari Pendidikan Nasional diperingati setiap ...", ["2 Mei", "17 Agustus", "10 November", "1 Juni"], "2 Mei"]
  ],

  "Tebak-Tebakan": [
    ["Apa yang punya gigi tetapi tidak bisa menggigit?", ["Sisir", "Kucing", "Anjing", "Burung"], "Sisir"],
    ["Apa yang semakin diisi semakin ringan?", ["Air", "Balon", "Batu", "Pasir"], "Balon"],
    ["Apa yang selalu naik tetapi tidak pernah turun?", ["Hujan", "Umur", "Tangga", "Pesawat"], "Umur"],
    ["Apa yang punya leher tetapi tidak punya kepala?", ["Botol", "Meja", "Sepatu", "Buku"], "Botol"],
    ["Apa yang memiliki banyak kunci tetapi tidak bisa membuka pintu?", ["Piano", "Gembok", "Lemari", "Pintu"], "Piano"],
    ["Apa yang basah saat mengeringkan?", ["Handuk", "Kipas", "Bantal", "Sapu"], "Handuk"],
    ["Apa yang punya tangan tetapi tidak bisa bertepuk?", ["Jam", "Boneka", "Pohon", "Kursi"], "Jam"],
    ["Apa yang berjalan tanpa kaki?", ["Air", "Kucing", "Mobil", "Orang"], "Air"],
    ["Apa yang punya mata tetapi tidak bisa melihat?", ["Jarum", "Kucing", "Burung", "Ikan"], "Jarum"],
    ["Apa yang selalu datang tetapi tidak pernah tiba?", ["Kemarin", "Besok", "Pagi tadi", "Malam lalu"], "Besok"]
  ]
};

// LEVEL PERMAINAN
const LEVELS = [
  { nama: "Pemula", emoji: "🌱", keterangan: "Soal dasar untuk memulai." },
  { nama: "Menengah", emoji: "🌿", keterangan: "Tantangan tingkat sedang." },
  { nama: "Ahli", emoji: "⭐", keterangan: "Uji pemahaman lebih dalam." },
  { nama: "Master", emoji: "🏆", keterangan: "Tantangan tertinggi." }
];

const IKON = {
  "Matematika": "🔢",
  "IPA": "🔬",
  "IPS": "🌍",
  "Bahasa Indonesia": "📖",
  "Pengetahuan Umum": "💡",
  "Tebak-Tebakan": "🧩"
};

const STORAGE_KEY = "quizCerdasDataSiswaV2";

let namaSiswa = "";
let dataSiswa = {};
let kategoriAktif = "";
let levelAktif = 0;
let soalAktif = [];
let nomorSekarang = 0;
let jumlahBenar = 0;
let jawabanSudahDipilih = false;
let hasilTerakhir = null;

// ==========================================
// PENYIMPANAN DATA
// ==========================================

function bacaPenyimpanan() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch (error) {
    return {};
  }
}

function simpanPenyimpanan() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataSiswa));
}

function kunciNama(nama) {
  return nama.trim().toLowerCase();
}

function siapkanDataSiswa(nama) {
  const key = kunciNama(nama);

  if (!dataSiswa[key]) {
    dataSiswa[key] = {
      nama: nama.trim(),
      riwayat: [],
      progres: {}
    };

    Object.keys(BANK_SOAL).forEach(kategori => {
      dataSiswa[key].progres[kategori] = 1;
    });

    simpanPenyimpanan();
  }

  return dataSiswa[key];
}

function siswaAktif() {
  return dataSiswa[kunciNama(namaSiswa)];
}

function riwayatKuis() {
  return siswaAktif()?.riwayat || [];
}

function progresKategori(kategori) {
  return siswaAktif()?.progres?.[kategori] || 1;
}

// ==========================================
// LOGIN SISWA
// ==========================================

function masukAplikasi(nama) {
  namaSiswa = nama.trim();

  if (!namaSiswa) return;

  const siswa = siapkanDataSiswa(namaSiswa);
  namaSiswa = siswa.nama;

  document.getElementById("namaAktif").textContent = namaSiswa;
  document.getElementById("namaBeranda").textContent = namaSiswa.toUpperCase();

  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  kembaliKeAwal();
}

function gantiSiswa() {
  if (!confirm("Ganti siswa? Riwayat tetap tersimpan.")) return;

  namaSiswa = "";

  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("namaSiswa").value = "";
}

// ==========================================
// NAVIGASI HALAMAN
// ==========================================

function sembunyikanSemuaHalaman() {
  const halaman = [
    "home",
    "dashboard",
    "kategori",
    "level",
    "kuis",
    "hasil",
    "riwayat",
    "pencapaian"
  ];

  halaman.forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });
}

function tampilkanHalaman(id) {
  sembunyikanSemuaHalaman();
  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function kembaliKeAwal() {
  tampilkanHalaman("home");
}

// ==========================================
// PENGACAKAN SOAL
// ==========================================

function acakArray(array) {
  const hasil = [...array];

  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }

  return hasil;
}

// ==========================================
// KATEGORI
// ==========================================

function tampilkanKategori() {
  tampilkanHalaman("kategori");

  const daftar = document.getElementById("daftarKategori");
  daftar.innerHTML = "";

  Object.keys(BANK_SOAL).forEach(kategori => {
    const tombol = document.createElement("button");
    tombol.className = "kategori-card";

    tombol.innerHTML = `
      <span class="kategori-icon">${IKON[kategori]}</span>
      <strong>${kategori}</strong>
      <small>10 soal tersedia</small>
      <small>Level terbuka: ${progresKategori(kategori)} dari 4</small>
      <span class="kategori-link">Pilih Level →</span>
    `;

    tombol.onclick = () => tampilkanLevel(kategori);
    daftar.appendChild(tombol);
  });
}

// ==========================================
// PILIH LEVEL
// ==========================================

function tampilkanLevel(kategori) {
  kategoriAktif = kategori;
  tampilkanHalaman("level");

  document.getElementById("judulLevel").textContent =
    `${IKON[kategori]} ${kategori} — Pilih Level`;

  const daftar = document.getElementById("daftarLevel");
  daftar.innerHTML = "";

  const terbuka = progresKategori(kategori);

  LEVELS.forEach((level, index) => {
    const bisa = index + 1 <= terbuka;

    const tombol = document.createElement("button");
    tombol.className = "level-card";
    tombol.disabled = !bisa;

    tombol.innerHTML = `
      <span class="level-emoji">${level.emoji}</span>
      <h3>Level ${index + 1} — ${level.nama}</h3>
      <p>${level.keterangan}</p>
      <span class="level-state">
        ${bisa ? "🔓 Terbuka" : "🔒 Terkunci"}
      </span>
    `;

    tombol.onclick = () => mulaiKuis(kategori, index);
    daftar.appendChild(tombol);
  });
}

// ==========================================
// MEMULAI KUIS
// ==========================================

function mulaiKuis(kategori, levelIndex) {
  if (levelIndex + 1 > progresKategori(kategori)) return;

  kategoriAktif = kategori;
  levelAktif = levelIndex;

  // Soal dan pilihan jawaban diacak setiap permainan.
  soalAktif = acakArray(BANK_SOAL[kategori])
    .slice(0, 10)
    .map(item => ({
      soal: item[0],
      pilihan: acakArray(item[1]),
      jawaban: item[2]
    }));

  nomorSekarang = 0;
  jumlahBenar = 0;
  jawabanSudahDipilih = false;

  document.getElementById("namaKategori").textContent = kategori;

  document.getElementById("infoLevel").textContent =
    `LEVEL ${levelIndex + 1} — ${LEVELS[levelIndex].nama.toUpperCase()}`;

  tampilkanHalaman("kuis");
  tampilkanSoal();
}

// ==========================================
// MENAMPILKAN SOAL
// ==========================================

function tampilkanSoal() {
  const soal = soalAktif[nomorSekarang];

  document.getElementById("nomorSoal").textContent =
    `Soal ${nomorSekarang + 1} dari ${soalAktif.length}`;

  document.getElementById("skor").textContent =
    `Benar: ${jumlahBenar}`;

  document.getElementById("pertanyaan").textContent = soal.soal;

  document.getElementById("pesan").textContent = "";
  document.getElementById("pesan").className = "";

  document.getElementById("progressSoal").style.width =
    `${((nomorSekarang + 1) / soalAktif.length) * 100}%`;

  const pilihan = document.getElementById("pilihanJawaban");
  pilihan.innerHTML = "";

  document.getElementById("tombolLanjut").classList.add("hidden");

  jawabanSudahDipilih = false;

  soal.pilihan.forEach((jawaban, index) => {
    const tombol = document.createElement("button");
    tombol.className = "option-button";

    tombol.innerHTML = `
      <span class="option-letter">${String.fromCharCode(65 + index)}</span>
      <span>${jawaban}</span>
    `;

    tombol.onclick = () => periksaJawaban(jawaban, tombol);

    pilihan.appendChild(tombol);
  });
}

// ==========================================
// MEMERIKSA JAWABAN
// ==========================================

function periksaJawaban(jawaban, tombolDipilih) {
  if (jawabanSudahDipilih) return;

  jawabanSudahDipilih = true;

  const soal = soalAktif[nomorSekarang];

  const semuaTombol = [
    ...document.querySelectorAll("#pilihanJawaban button")
  ];

  semuaTombol.forEach(tombol => {
    tombol.disabled = true;
  });

  const pesan = document.getElementById("pesan");

  if (jawaban === soal.jawaban) {
    jumlahBenar++;

    pesan.textContent = "🎉 Benar! Hebat sekali!";
    pesan.className = "feedback benar";

    tombolDipilih.classList.add("jawaban-benar");
  } else {
    pesan.textContent =
      `❌ Belum tepat. Jawaban benar: ${soal.jawaban}`;

    pesan.className = "feedback salah";

    tombolDipilih.classList.add("jawaban-salah");

    semuaTombol.forEach(tombol => {
      if (
        tombol.querySelector("span:last-child").textContent === soal.jawaban
      ) {
        tombol.classList.add("jawaban-benar");
      }
    });
  }

  document.getElementById("skor").textContent =
    `Benar: ${jumlahBenar}`;

  const lanjut = document.getElementById("tombolLanjut");

  lanjut.textContent =
    nomorSekarang === soalAktif.length - 1
      ? "Lihat Hasil →"
      : "Soal Berikutnya →";

  lanjut.classList.remove("hidden");
}

// ==========================================
// SOAL BERIKUTNYA
// ==========================================

function soalBerikutnya() {
  nomorSekarang++;

  if (nomorSekarang < soalAktif.length) {
    tampilkanSoal();
  } else {
    tampilkanHasil();
  }
}

// ==========================================
// HASIL KUIS
// ==========================================

function tampilkanHasil() {
  const total = soalAktif.length;
  const nilai = Math.round((jumlahBenar / total) * 100);
  const salah = total - jumlahBenar;

  const siswa = siswaAktif();
  const lulus = nilai >= 80;
  const nomorLevel = levelAktif + 1;

  const progresLama = siswa.progres[kategoriAktif] || 1;

  // Nilai minimal 80 untuk membuka level berikutnya.
  if (lulus && nomorLevel < 4) {
    siswa.progres[kategoriAktif] =
      Math.max(progresLama, nomorLevel + 1);
  }

  const catatan = {
    kategori: kategoriAktif,
    level: nomorLevel,
    namaLevel: LEVELS[levelAktif].nama,
    benar: jumlahBenar,
    salah: salah,
    total: total,
    nilai: nilai,
    tanggal: new Date().toLocaleString("id-ID")
  };

  siswa.riwayat.unshift(catatan);
  siswa.riwayat = siswa.riwayat.slice(0, 100);

  simpanPenyimpanan();

  hasilTerakhir = {
    kategori: kategoriAktif,
    level: levelAktif
  };

  document.getElementById("kategoriHasil").textContent =
    `${kategoriAktif} — Level ${nomorLevel} ${LEVELS[levelAktif].nama}`;

  document.getElementById("nilaiAkhir").textContent =
    `${nilai} / 100`;

  document.getElementById("jumlahBenarHasil").textContent = jumlahBenar;
  document.getElementById("jumlahSalahHasil").textContent = salah;

  document.getElementById("pesanHasil").textContent =
    nilai === 100
      ? "🏆 Sempurna! Semua jawaban benar!"
      : lulus
        ? "🌟 Hebat! Kamu berhasil membuka kesempatan ke level berikutnya."
        : "💪 Belum mencapai nilai 80. Coba lagi, ya!";

  let status = "";

  if (lulus && nomorLevel < 4) {
    status =
      `🔓 Level ${nomorLevel + 1} ${LEVELS[nomorLevel].nama} berhasil dibuka!`;
  } else if (lulus) {
    status = "🏆 Selamat! Kamu telah menyelesaikan level Master!";
  } else {
    status = "🔒 Dapatkan nilai minimal 80 untuk membuka level berikutnya.";
  }

  document.getElementById("statusLevel").textContent = status;

  tampilkanHalaman("hasil");
}

// ==========================================
// MENGULANGI LEVEL
// ==========================================

function ulangiLevel() {
  if (hasilTerakhir) {
    mulaiKuis(hasilTerakhir.kategori, hasilTerakhir.level);
  }
}

function konfirmasiKeluarKuis() {
  if (confirm("Keluar dari kuis ini? Jawaban belum selesai tidak disimpan.")) {
    tampilkanLevel(kategoriAktif);
  }
}

// ==========================================
// DASHBOARD
// ==========================================

function tampilkanDashboard() {
  tampilkanHalaman("dashboard");

  const riwayat = riwayatKuis();

  const totalTerbuka = Object.keys(BANK_SOAL)
    .reduce((total, kategori) => total + progresKategori(kategori), 0);

  document.getElementById("totalKategori").textContent =
    Object.keys(BANK_SOAL).length;

  document.getElementById("levelTerbuka").textContent =
    `${totalTerbuka}/24`;

  document.getElementById("skorTerakhir").textContent =
    riwayat.length ? riwayat[0].nilai : 0;

  document.getElementById("kuisSelesai").textContent =
    riwayat.length;

  const tertinggi = Math.max(
    1,
    ...Object.keys(BANK_SOAL).map(k => progresKategori(k))
  );

  document.getElementById("levelBadge").textContent =
    tertinggi === 4 ? "🏆 Master" :
    tertinggi === 3 ? "⭐ Ahli" :
    tertinggi === 2 ? "🌿 Menengah" :
    "🌱 Pemula";

  tampilkanProgressKategori();
  tampilkanPrestasi();
  tampilkanRiwayatDashboard();
}

// ==========================================
// GRAFIK NILAI
// ==========================================

function tampilkanProgressKategori() {
  const grafik = document.getElementById("grafikNilai");
  grafik.innerHTML = "";

  Object.keys(BANK_SOAL).forEach(kategori => {
    const hasil = riwayatKuis().filter(
      r => r.kategori === kategori
    );

    const rata = hasil.length
      ? Math.round(
          hasil.reduce((total, r) => total + Number(r.nilai), 0) /
          hasil.length
        )
      : 0;

    const item = document.createElement("div");

    item.innerHTML = `
      <div class="nilai-label">
        <span>${IKON[kategori]} ${kategori}</span>
        <strong>${hasil.length ? rata + "/100" : "Belum dicoba"}</strong>
      </div>
      <div class="nilai-track">
        <div class="nilai-fill" style="width:${rata}%"></div>
      </div>
    `;

    grafik.appendChild(item);
  });
}

// ==========================================
// PENCAPAIAN
// ==========================================

function daftarPrestasiData() {
  const riwayat = riwayatKuis();

  const lulus = riwayat.filter(r => r.nilai >= 80).length;

  return [
    {
      ikon: "🎮",
      nama: "Pemain Pemula",
      ket: "Selesaikan kuis pertama",
      cap: riwayat.length >= 1
    },
    {
      ikon: "🔥",
      nama: "Siswa Rajin",
      ket: "Selesaikan 3 kuis",
      cap: riwayat.length >= 3
    },
    {
      ikon: "⭐",
      nama: "Bintang Cerdas",
      ket: "Raih nilai minimal 80",
      cap: lulus >= 1
    },
    {
      ikon: "💯",
      nama: "Nilai Sempurna",
      ket: "Raih nilai 100",
      cap: riwayat.some(r => r.nilai === 100)
    },
    {
      ikon: "🚀",
      nama: "Penjelajah Level",
      ket: "Buka level 2",
      cap: Object.keys(BANK_SOAL).some(k => progresKategori(k) >= 2)
    },
    {
      ikon: "👑",
      nama: "Master Kategori",
      ket: "Buka level Master",
      cap: Object.keys(BANK_SOAL).some(k => progresKategori(k) >= 4)
    }
  ];
}

function tampilkanPrestasi() {
  const daftar = document.getElementById("daftarPrestasi");
  daftar.innerHTML = "";

  const pencapaian = daftarPrestasiData().filter(x => x.cap);

  if (!pencapaian.length) {
    daftar.innerHTML =
      '<p class="empty-state">Belum ada pencapaian. Ayo mulai bermain!</p>';
    return;
  }

  pencapaian.forEach(x => {
    const item = document.createElement("div");
    item.className = "achievement-item";

    item.innerHTML = `
      <span class="achievement-icon">${x.ikon}</span>
      <div>
        <strong>${x.nama}</strong>
        <small>${x.ket}</small>
      </div>
    `;

    daftar.appendChild(item);
  });
}

function bukaPencapaian() {
  tampilkanHalaman("pencapaian");

  const daftar = document.getElementById("halamanPrestasi");
  daftar.innerHTML = "";

  daftarPrestasiData().forEach(x => {
    const kartu = document.createElement("div");

    kartu.className = x.cap
      ? "achievement-card"
      : "achievement-card locked";

    kartu.innerHTML = `
      <div class="medal">${x.ikon}</div>
      <div>
        <h3>${x.nama}</h3>
        <p>${x.ket}</p>
        <span class="achievement-status">
          ${x.cap ? "✓ Berhasil dicapai" : "🔒 Belum tercapai"}
        </span>
      </div>
    `;

    daftar.appendChild(kartu);
  });
}

// ==========================================
// RIWAYAT DASHBOARD
// ==========================================

function tampilkanRiwayatDashboard() {
  const tabel = document.getElementById("riwayatDashboard");
  tabel.innerHTML = "";

  if (!riwayatKuis().length) {
    tabel.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          Belum ada riwayat kuis. Yuk, mulai bermain!
        </td>
      </tr>
    `;
    return;
  }

  riwayatKuis().slice(0, 5).forEach(x => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${x.kategori}</td>
      <td>${x.level} - ${x.namaLevel}</td>
      <td>${x.benar} dari ${x.total}</td>
      <td><strong>${x.nilai}</strong></td>
      <td>${x.tanggal}</td>
    `;

    tabel.appendChild(tr);
  });
}

// ==========================================
// HALAMAN RIWAYAT
// ==========================================

function bukaRiwayat() {
  tampilkanHalaman("riwayat");

  const tabel = document.getElementById("tabelRiwayat");
  tabel.innerHTML = "";

  if (!riwayatKuis().length) {
    tabel.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          Belum ada riwayat permainan.
        </td>
      </tr>
    `;
    return;
  }

  riwayatKuis().forEach((x, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${x.kategori}</td>
      <td>${x.level} - ${x.namaLevel}</td>
      <td>${x.benar}</td>
      <td>${x.salah}</td>
      <td><strong>${x.nilai}</strong></td>
      <td>${x.tanggal}</td>
    `;

    tabel.appendChild(tr);
  });
}

// ==========================================
// SAAT HALAMAN DIBUKA
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  dataSiswa = bacaPenyimpanan();

  document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();

    masukAplikasi(
      document.getElementById("namaSiswa").value
    );
  });
});