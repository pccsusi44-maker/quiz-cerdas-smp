const dataKuis = {
    "Matematika": [
        { soal: "Berapakah hasil dari 12 × 5?", pilihan: ["50", "60", "70", "80"], jawaban: "60" },
        { soal: "Berapakah hasil dari 100 ÷ 4?", pilihan: ["20", "25", "30", "40"], jawaban: "25" },
        { soal: "Berapakah hasil dari 15 + 25?", pilihan: ["30", "35", "40", "45"], jawaban: "40" }
    ],
    "IPA": [
        { soal: "Planet tempat manusia tinggal adalah?", pilihan: ["Mars", "Bumi", "Venus", "Jupiter"], jawaban: "Bumi" },
        { soal: "Organ tubuh untuk bernapas adalah?", pilihan: ["Jantung", "Paru-paru", "Lambung", "Ginjal"], jawaban: "Paru-paru" },
        { soal: "Sumber energi utama bagi bumi adalah?", pilihan: ["Bulan", "Angin", "Matahari", "Air"], jawaban: "Matahari" }
    ],
    "IPS": [
        { soal: "Apa ibu kota Indonesia?", pilihan: ["Bandung", "Jakarta", "Surabaya", "Medan"], jawaban: "Jakarta" },
        { soal: "Indonesia merdeka pada tanggal?", pilihan: ["17 Agustus 1945", "10 November 1945", "1 Juni 1945", "20 Mei 1908"], jawaban: "17 Agustus 1945" },
        { soal: "Benua terbesar di dunia adalah?", pilihan: ["Afrika", "Eropa", "Asia", "Australia"], jawaban: "Asia" }
    ],
    "Bahasa Indonesia": [
        { soal: "Sinonim kata 'indah' adalah?", pilihan: ["Jelek", "Cantik", "Buruk", "Kotor"], jawaban: "Cantik" },
        { soal: "Lawan kata 'rajin' adalah?", pilihan: ["Tekun", "Malas", "Pintar", "Aktif"], jawaban: "Malas" },
        { soal: "Kalimat tanya biasanya diakhiri tanda?", pilihan: [".", "!", "?", ","], jawaban: "?" }
    ],
    "Pengetahuan Umum": [
        { soal: "Berapa jumlah hari dalam satu minggu?", pilihan: ["5", "6", "7", "8"], jawaban: "7" },
        { soal: "Hewan yang dikenal sebagai raja hutan adalah?", pilihan: ["Harimau", "Singa", "Gajah", "Beruang"], jawaban: "Singa" },
        { soal: "Warna bendera Indonesia adalah?", pilihan: ["Merah Putih", "Biru Putih", "Merah Kuning", "Hijau Putih"], jawaban: "Merah Putih" }
    ],
    "Tebak-Tebakan": [
        { soal: "Apa yang punya gigi tetapi tidak bisa menggigit?", pilihan: ["Sisir", "Kucing", "Anjing", "Burung"], jawaban: "Sisir" },
        { soal: "Apa yang semakin diisi semakin ringan?", pilihan: ["Air", "Balon", "Batu", "Pasir"], jawaban: "Balon" },
        { soal: "Apa yang selalu naik tetapi tidak pernah turun?", pilihan: ["Hujan", "Umur", "Tangga", "Pesawat"], jawaban: "Umur" }
    ]
};

const STORAGE_KEY = "quizCerdasRiwayat";

let kategoriAktif = "";
let nomorSekarang = 0;
let skor = 0;
let jumlahBenar = 0;
let riwayatKuis = muatRiwayat();
let jawabanSudahDipilih = false;

function muatRiwayat() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function simpanRiwayat() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(riwayatKuis));
}

function sembunyikanSemuaHalaman() {
    ["home", "dashboard", "kategori", "kuis", "hasil"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
}

function kembaliKeAwal() {
    sembunyikanSemuaHalaman();
    document.getElementById("home").classList.remove("hidden");
}

function tampilkanKategori() {
    sembunyikanSemuaHalaman();
    document.getElementById("kategori").classList.remove("hidden");

    const daftar = document.getElementById("daftarKategori");
    daftar.innerHTML = "";

    const ikon = {
        "Matematika": "🔢",
        "IPA": "🔬",
        "IPS": "🌍",
        "Bahasa Indonesia": "📖",
        "Pengetahuan Umum": "💡",
        "Tebak-Tebakan": "🧩"
    };

    Object.keys(dataKuis).forEach(kategori => {
        const tombol = document.createElement("button");

        tombol.innerHTML = `
            <span>${ikon[kategori]}</span><br>
            ${kategori}
            <small>${dataKuis[kategori].length} soal</small>
        `;

        tombol.onclick = () => mulaiKuis(kategori);
        daftar.appendChild(tombol);
    });
}

function mulaiKuis(kategori) {
    kategoriAktif = kategori;
    nomorSekarang = 0;
    skor = 0;
    jumlahBenar = 0;

    sembunyikanSemuaHalaman();
    document.getElementById("kuis").classList.remove("hidden");

    tampilkanSoal();
}

function tampilkanSoal() {
    const soal = dataKuis[kategoriAktif][nomorSekarang];

    document.getElementById("nomorSoal").textContent =
        `Soal ${nomorSekarang + 1} dari ${dataKuis[kategoriAktif].length}`;

    document.getElementById("skor").textContent = `Skor: ${skor}`;
    document.getElementById("pertanyaan").textContent = soal.soal;
    document.getElementById("pesan").textContent = "";

    const pilihan = document.getElementById("pilihanJawaban");
    pilihan.innerHTML = "";

    document.getElementById("tombolLanjut").classList.add("hidden");
    jawabanSudahDipilih = false;

    soal.pilihan.forEach(jawaban => {
        const tombol = document.createElement("button");
        tombol.textContent = jawaban;
        tombol.onclick = () => periksaJawaban(jawaban, tombol);
        pilihan.appendChild(tombol);
    });
}

function periksaJawaban(jawaban, tombolDipilih) {
    if (jawabanSudahDipilih) return;

    jawabanSudahDipilih = true;

    const soal = dataKuis[kategoriAktif][nomorSekarang];
    const semuaTombol = document.querySelectorAll("#pilihanJawaban button");

    semuaTombol.forEach(tombol => tombol.disabled = true);

    if (jawaban === soal.jawaban) {
        skor += 10;
        jumlahBenar++;

        document.getElementById("pesan").textContent =
            "🎉 Benar! Hebat sekali!";

        tombolDipilih.classList.add("jawaban-benar");
    } else {
        document.getElementById("pesan").textContent =
            `❌ Belum tepat. Jawaban yang benar: ${soal.jawaban}`;

        tombolDipilih.classList.add("jawaban-salah");

        semuaTombol.forEach(tombol => {
            if (tombol.textContent === soal.jawaban) {
                tombol.classList.add("jawaban-benar");
            }
        });
    }

    document.getElementById("skor").textContent = `Skor: ${skor}`;
    document.getElementById("tombolLanjut").classList.remove("hidden");
}

function soalBerikutnya() {
    nomorSekarang++;

    if (nomorSekarang < dataKuis[kategoriAktif].length) {
        tampilkanSoal();
    } else {
        tampilkanHasil();
    }
}

function tampilkanHasil() {
    sembunyikanSemuaHalaman();
    document.getElementById("hasil").classList.remove("hidden");

    const total = dataKuis[kategoriAktif].length;
    const nilai = Math.round((jumlahBenar / total) * 100);

    riwayatKuis.unshift({
        kategori: kategoriAktif,
        benar: jumlahBenar,
        total: total,
        nilai: nilai,
        tanggal: new Date().toLocaleDateString("id-ID")
    });

    riwayatKuis = riwayatKuis.slice(0, 50);
    simpanRiwayat();

    document.getElementById("nilaiAkhir").textContent =
        `Nilai kamu: ${nilai}`;

    document.getElementById("pesanHasil").textContent =
        `Kamu menjawab ${jumlahBenar} dari ${total} soal dengan benar. ${
            nilai >= 80
                ? "Hebat! Pertahankan prestasimu!"
                : "Terus berlatih agar nilaimu semakin baik!"
        }`;
}

function tampilkanDashboard() {
    sembunyikanSemuaHalaman();
    document.getElementById("dashboard").classList.remove("hidden");

    const totalKategori = Object.keys(dataKuis).length;
    const totalSoal = Object.values(dataKuis)
        .reduce((total, soal) => total + soal.length, 0);

    const skorTerakhir = riwayatKuis.length
        ? riwayatKuis[0].nilai
        : 0;

    document.getElementById("totalKategori").textContent = totalKategori;
    document.getElementById("totalSoal").textContent = totalSoal;
    document.getElementById("skorTerakhir").textContent = skorTerakhir;
    document.getElementById("kuisSelesai").textContent = riwayatKuis.length;

    const level = document.getElementById("levelBadge");

    if (riwayatKuis.length >= 5) {
        level.textContent = "🏆 Rajin Belajar";
    } else if (riwayatKuis.length >= 1) {
        level.textContent = "🌟 Mulai Berkembang";
    } else {
        level.textContent = "🌱 Pemula";
    }

    tampilkanProgressKategori();
    tampilkanPrestasi();
    tampilkanRiwayat();
}

function tampilkanProgressKategori() {
    const grafik = document.getElementById("grafikNilai");
    grafik.innerHTML = "";

    Object.keys(dataKuis).forEach(kategori => {
        const hasil = riwayatKuis.filter(item => item.kategori === kategori);

        const rataRata = hasil.length
            ? Math.round(hasil.reduce((total, item) => total + item.nilai, 0) / hasil.length)
            : 0;

        const item = document.createElement("div");
        item.className = "nilai-item";

        item.innerHTML = `
            <div class="nilai-label">
                <span>${kategori}</span>
                <span>${hasil.length ? rataRata + "/100" : "Belum dicoba"}</span>
            </div>
            <div class="nilai-track">
                <div class="nilai-fill" style="width: ${rataRata}%"></div>
            </div>
        `;

        grafik.appendChild(item);
    });
}

function tampilkanPrestasi() {
    const daftar = document.getElementById("daftarPrestasi");
    daftar.innerHTML = "";

    const prestasi = [];

    if (riwayatKuis.length >= 1) {
        prestasi.push(["🎮", "Pemain Pemula", "Menyelesaikan kuis pertama"]);
    }

    if (riwayatKuis.length >= 3) {
        prestasi.push(["🔥", "Siswa Rajin", "Menyelesaikan 3 kuis"]);
    }

    if (riwayatKuis.some(item => item.nilai >= 80)) {
        prestasi.push(["⭐", "Bintang Cerdas", "Mendapatkan nilai minimal 80"]);
    }

    if (riwayatKuis.some(item => item.nilai === 100)) {
        prestasi.push(["🏆", "Nilai Sempurna", "Menjawab semua soal dengan benar"]);
    }

    if (prestasi.length === 0) {
        daftar.innerHTML = "<p>Belum ada pencapaian. Ayo mulai bermain!</p>";
        return;
    }

    prestasi.forEach(item => {
        const elemen = document.createElement("div");
        elemen.className = "achievement-item";

        elemen.innerHTML = `
            <span class="achievement-icon">${item[0]}</span>
            <div>
                <strong>${item[1]}</strong>
                <small>${item[2]}</small>
            </div>
        `;

        daftar.appendChild(elemen);
    });
}

function tampilkanRiwayat() {
    const tabel = document.getElementById("riwayatKuis");
    tabel.innerHTML = "";

    if (riwayatKuis.length === 0) {
        tabel.innerHTML =
            '<tr><td colspan="4">Belum ada riwayat kuis. Yuk, mulai bermain!</td></tr>';
        return;
    }

    riwayatKuis.forEach(item => {
        const baris = document.createElement("tr");

        baris.innerHTML = `
            <td>${item.kategori}</td>
            <td>${item.benar} dari ${item.total}</td>
            <td><strong>${item.nilai}</strong></td>
            <td>${item.tanggal}</td>
        `;

        tabel.appendChild(baris);
    });
}

document.addEventListener("DOMContentLoaded", kembaliKeAwal);