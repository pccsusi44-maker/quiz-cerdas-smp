
const dataKuis = {
    "Matematika": [
        {
            soal: "Berapakah hasil dari 12 × 5?",
            pilihan: ["50", "60", "70", "80"],
            jawaban: "60"
        },
        {
            soal: "Berapakah hasil dari 100 ÷ 4?",
            pilihan: ["20", "25", "30", "40"],
            jawaban: "25"
        },
        {
            soal: "Berapakah hasil dari 15 + 25?",
            pilihan: ["30", "35", "40", "45"],
            jawaban: "40"
        }
    ],

    "IPA": [
        {
            soal: "Planet tempat manusia tinggal adalah?",
            pilihan: ["Mars", "Bumi", "Venus", "Jupiter"],
            jawaban: "Bumi"
        },
        {
            soal: "Organ tubuh untuk bernapas adalah?",
            pilihan: ["Jantung", "Paru-paru", "Lambung", "Ginjal"],
            jawaban: "Paru-paru"
        },
        {
            soal: "Sumber energi utama bagi bumi adalah?",
            pilihan: ["Bulan", "Angin", "Matahari", "Air"],
            jawaban: "Matahari"
        }
    ],

    "IPS": [
        {
            soal: "Apa ibu kota Indonesia?",
            pilihan: ["Bandung", "Jakarta", "Surabaya", "Medan"],
            jawaban: "Jakarta"
        },
        {
            soal: "Indonesia merdeka pada tanggal?",
            pilihan: ["17 Agustus 1945", "10 November 1945", "1 Juni 1945", "20 Mei 1908"],
            jawaban: "17 Agustus 1945"
        },
        {
            soal: "Benua terbesar di dunia adalah?",
            pilihan: ["Afrika", "Eropa", "Asia", "Australia"],
            jawaban: "Asia"
        }
    ],

    "Bahasa Indonesia": [
        {
            soal: "Sinonim kata 'indah' adalah?",
            pilihan: ["Jelek", "Cantik", "Buruk", "Kotor"],
            jawaban: "Cantik"
        },
        {
            soal: "Lawan kata 'rajin' adalah?",
            pilihan: ["Tekun", "Malas", "Pintar", "Aktif"],
            jawaban: "Malas"
        },
        {
            soal: "Kalimat tanya biasanya diakhiri tanda?",
            pilihan: [".", "!", "?", ","],
            jawaban: "?"
        }
    ],

    "Pengetahuan Umum": [
        {
            soal: "Berapa jumlah hari dalam satu minggu?",
            pilihan: ["5", "6", "7", "8"],
            jawaban: "7"
        },
        {
            soal: "Hewan yang dikenal sebagai raja hutan adalah?",
            pilihan: ["Harimau", "Singa", "Gajah", "Beruang"],
            jawaban: "Singa"
        },
        {
            soal: "Warna bendera Indonesia adalah?",
            pilihan: ["Merah Putih", "Biru Putih", "Merah Kuning", "Hijau Putih"],
            jawaban: "Merah Putih"
        }
    ],

    "Tebak-Tebakan": [
        {
            soal: "Apa yang punya gigi tetapi tidak bisa menggigit?",
            pilihan: ["Sisir", "Kucing", "Anjing", "Burung"],
            jawaban: "Sisir"
        },
        {
            soal: "Apa yang semakin diisi semakin ringan?",
            pilihan: ["Air", "Balon", "Batu", "Pasir"],
            jawaban: "Balon"
        },
        {
            soal: "Apa yang selalu naik tetapi tidak pernah turun?",
            pilihan: ["Hujan", "Umur", "Tangga", "Pesawat"],
            jawaban: "Umur"
        }
    ]
};

let kategoriAktif = "";
let nomorSekarang = 0;
let skor = 0;
let jumlahBenar = 0;
let riwayatKuis = [];
let skorTerakhir = 0;

// Menampilkan kategori
function tampilkanKategori() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("kuis").classList.add("hidden");
    document.getElementById("hasil").classList.add("hidden");
    document.getElementById("kategori").classList.remove("hidden");

    const daftar = document.getElementById("daftarKategori");
    daftar.innerHTML = "";

    Object.keys(dataKuis).forEach(kategori => {
        const tombol = document.createElement("button");
        tombol.textContent = kategori;
        tombol.onclick = () => mulaiKuis(kategori);
        daftar.appendChild(tombol);
    });
}

// Memulai kuis
function mulaiKuis(kategori) {
    kategoriAktif = kategori;
    nomorSekarang = 0;
    skor = 0;
    jumlahBenar = 0;

    document.getElementById("kategori").classList.add("hidden");
    document.getElementById("kuis").classList.remove("hidden");

    tampilkanSoal();
}

// Menampilkan soal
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

    soal.pilihan.forEach(jawaban => {
        const tombol = document.createElement("button");
        tombol.textContent = jawaban;

        tombol.onclick = () => periksaJawaban(jawaban, tombol);
        pilihan.appendChild(tombol);
    });
}

// Memeriksa jawaban
function periksaJawaban(jawaban, tombolDipilih) {
    const soal = dataKuis[kategoriAktif][nomorSekarang];
    const semuaTombol = document.querySelectorAll("#pilihanJawaban button");

    semuaTombol.forEach(tombol => tombol.disabled = true);

    if (jawaban === soal.jawaban) {
        skor += 10;
        jumlahBenar++;
        document.getElementById("pesan").textContent = "🎉 Benar! Hebat sekali!";
        tombolDipilih.style.backgroundColor = "#4caf50";
    } else {
        document.getElementById("pesan").textContent =
            `❌ Belum tepat. Jawaban yang benar: ${soal.jawaban}`;
        tombolDipilih.style.backgroundColor = "#e74c3c";
    }

    document.getElementById("skor").textContent = `Skor: ${skor}`;
    document.getElementById("tombolLanjut").classList.remove("hidden");
}

// Soal berikutnya
function soalBerikutnya() {
    nomorSekarang++;

    if (nomorSekarang < dataKuis[kategoriAktif].length) {
        tampilkanSoal();
    } else {
        tampilkanHasil();
    }
}

// Menampilkan hasil

function tampilkanHasil() {
    document.getElementById("kuis").classList.add("hidden");
    document.getElementById("hasil").classList.remove("hidden");

    const totalSoal = dataKuis[kategoriAktif].length;
    const nilai = Math.round((jumlahBenar / totalSoal) * 100);

    skorTerakhir = nilai;

    riwayatKuis.unshift({
        kategori: kategoriAktif,
        benar: jumlahBenar,
        nilai: nilai
    });

    document.getElementById("nilaiAkhir").textContent =
        `Nilai kamu: ${nilai}`;

    document.getElementById("pesanHasil").textContent =
        `Kamu menjawab ${jumlahBenar} dari ${totalSoal} soal dengan benar.`;
}

// Menampilkan dashboard
function tampilkanDashboard() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("kategori").classList.add("hidden");
    document.getElementById("kuis").classList.add("hidden");
    document.getElementById("hasil").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    const totalKategori = Object.keys(dataKuis).length;

    const totalSoal = Object.values(dataKuis)
        .reduce((total, soal) => total + soal.length, 0);

    document.getElementById("totalKategori").textContent = totalKategori;
    document.getElementById("totalSoal").textContent = totalSoal;
    document.getElementById("skorTerakhir").textContent = skorTerakhir;
    document.getElementById("kuisSelesai").textContent = riwayatKuis.length;

    // Grafik nilai setiap kategori
    const grafik = document.getElementById("grafikNilai");
    grafik.innerHTML = "";

    const hasilKategori = {};

    riwayatKuis.forEach(item => {
        if (!hasilKategori[item.kategori]) {
            hasilKategori[item.kategori] = [];
        }

        hasilKategori[item.kategori].push(item.nilai);
    });

    Object.keys(dataKuis).forEach(kategori => {
        const daftarNilai = hasilKategori[kategori] || [];

        const rataRata = daftarNilai.length
            ? Math.round(daftarNilai.reduce((a, b) => a + b, 0) / daftarNilai.length)
            : 0;

        grafik.innerHTML += `
            <div class="nilai-item">
                <div class="nilai-label">
                    <span>${kategori}</span>
                    <span>${daftarNilai.length ? rataRata + "/100" : "Belum dicoba"}</span>
                </div>
                <div class="nilai-track">
                    <div class="nilai-fill" style="width: ${rataRata}%"></div>
                </div>
            </div>
        `;
    });

    // Pencapaian siswa
    const prestasi = document.getElementById("daftarPrestasi");
    prestasi.innerHTML = "";

    const pencapaian = [];

    if (riwayatKuis.length >= 1) {
        pencapaian.push(["🎮", "Pemain Pemula", "Berhasil menyelesaikan kuis pertama"]);
    }

    if (riwayatKuis.length >= 3) {
        pencapaian.push(["🔥", "Siswa Rajin", "Berhasil menyelesaikan 3 kuis"]);
    }

    if (riwayatKuis.some(item => item.nilai >= 80)) {
        pencapaian.push(["⭐", "Bintang Cerdas", "Mendapatkan nilai minimal 80"]);
    }

    if (riwayatKuis.some(item => item.nilai === 100)) {
        pencapaian.push(["🏆", "Nilai Sempurna", "Berhasil menjawab semua soal dengan benar"]);
    }

    if (pencapaian.length === 0) {
        prestasi.innerHTML = "<p>Belum ada pencapaian. Ayo mulai bermain!</p>";
    } else {
        pencapaian.forEach(item => {
            prestasi.innerHTML += `
                <div class="achievement-item">
                    <span class="achievement-icon">${item[0]}</span>
                    <div>
                        <strong>${item[1]}</strong>
                        <small>${item[2]}</small>
                    </div>
                </div>
            `;
        });
    }

    // Riwayat kuis
    const tabel = document.getElementById("riwayatKuis");
    tabel.innerHTML = "";

    if (riwayatKuis.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="3">Belum ada riwayat kuis.</td>
            </tr>
        `;
    } else {
        riwayatKuis.forEach(item => {
            tabel.innerHTML += `
                <tr>
                    <td>${item.kategori}</td>
                    <td>${item.benar} dari ${dataKuis[item.kategori].length}</td>
                    <td><strong>${item.nilai}</strong></td>
                </tr>
            `;
        });
    }
}

// Kembali ke beranda
function kembaliKeAwal() {
    document.getElementById("kategori").classList.add("hidden");
    document.getElementById("kuis").classList.add("hidden");
    document.getElementById("hasil").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}
