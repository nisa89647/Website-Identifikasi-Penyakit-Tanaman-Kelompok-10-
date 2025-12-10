// Database penyakit
const databasePenyakit = [{
        tanaman: ["padi"],
        gejala: ["bercak coklat"],
        penyakit: "Hawar Daun",
        penyebab: "Jamur Helminthosporium oryzae",
        solusi: "Gunakan varietas tahan, perbaiki drainase, aplikasikan fungisida propikonazol."
    },
    {
        tanaman: ["padi"],
        gejala: ["daun menguning"],
        penyakit: "Virus Tungro atau defisiensi nitrogen",
        penyebab: "Vektor wereng dan ketidakseimbangan hara",
        solusi: "Kendalikan wereng, berikan pupuk nitrogen seimbang, sanitasi lahan."
    },
    {
        tanaman: ["tomat"],
        gejala: ["layu"],
        penyakit: "Layu Fusarium",
        penyebab: "Fusarium oxysporum",
        solusi: "Gunakan bibit tahan, rotasi tanaman, aplikasi Trichoderma."
    },
    {
        tanaman: ["cabai"],
        gejala: ["tepung putih"],
        penyakit: "Embun Tepung",
        penyebab: "Jamur Oidium sp.",
        solusi: "Aplikasi fungisida sulfur, tingkatkan sirkulasi udara."
    },
    {
        tanaman: ["tomat", "cabai"],
        gejala: ["akar busuk"],
        penyakit: "Busuk Akar",
        penyebab: "Jamur Pythium dan Rhizoctonia",
        solusi: "Perbaiki drainase, gunakan agen hayati Trichoderma."
    },
    {
        tanaman: ["cabai", "tomat"],
        gejala: ["bercak hitam"],
        penyakit: "Antraknosa",
        penyebab: "Colletotrichum gloeosporioides",
        solusi: "Sanitasi lahan, gunakan mulsa plastik, aplikasikan azoksistrobin."
    }
];

function identifikasi() {
    const tanaman = document.getElementById("namaTanaman").value.toLowerCase();
    const gejalaElement = document.getElementById("gejalaSelect");
    const output = document.getElementById("output");

    // Ambil multiple gejala
    const gejalaDipilih = Array.from(gejalaElement.selectedOptions).map(opt => opt.value.toLowerCase());

    if (tanaman === "" || gejalaDipilih.length === 0) {
        output.innerHTML = "Harap pilih tanaman dan minimal satu gejala.";
        return;
    }

    let hasilTerbaik = null;
    let kecocokanTerbanyak = 0;

    databasePenyakit.forEach(entry => {
        if (entry.tanaman.includes(tanaman)) {

            // Hitung berapa gejala yang cocok
            const jumlahCocok = entry.gejala.filter(g => gejalaDipilih.includes(g)).length;

            if (jumlahCocok > kecocokanTerbanyak) {
                kecocokanTerbanyak = jumlahCocok;
                hasilTerbaik = entry;
            }
        }
    });

    if (hasilTerbaik && kecocokanTerbanyak > 0) {
        output.innerHTML = `
            <b>Penyakit:</b> ${hasilTerbaik.penyakit}<br>
            <b>Penyebab:</b> ${hasilTerbaik.penyebab}<br>
            <b>Solusi Pengendalian:</b> ${hasilTerbaik.solusi}<br>
            <b>Kecocokan Gejala:</b> ${kecocokanTerbanyak}
        `;
    } else {
        output.innerHTML = "Tidak ditemukan penyakit yang cocok dengan gejala yang dipilih.";
    }
}