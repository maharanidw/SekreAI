/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeneratedDocuments } from "./types";

export const demoEventBrief = {
  eventName: "Workshop Skill Digital untuk Mahasiswa Baru",
  eventType: "Workshop",
  eventDescription: "Kegiatan pelatihan praktis untuk membantu mahasiswa baru memahami skill digital dasar, penggunaan AI secara produktif, manajemen dokumen, dan kolaborasi dalam organisasi kampus.",
  targetAudience: "Mahasiswa baru dan anggota organisasi kampus",
  participantEstimate: "120",
  eventDate: "2026-06-18",
  eventDuration: "1 hari, 4 jam",
  eventLocation: "Aula Serbaguna Kampus",
  selectedDivisions: ["Acara", "Sekretariat", "Bendahara", "Publikasi dan Dokumentasi", "Perlengkapan", "Konsumsi", "Humas", "IT"],
  userRole: "Sekretaris",
  budgetEstimate: "4.500.000",
  mainNeeds: "Sertifikat digital, paket snack boks, honorarium pemateri dasar AI, sewa aula & infokus, publikasi online",
  toneStyle: "Sanitasi semi-formal kampus",
  preparationCondition: "Acara kurang dari 14 hari",
  selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score", "Mode Prioritas Darurat"]
};

export const demoGeneratedDocuments: GeneratedDocuments = {
  generationMode: "demo",
  generatedAt: new Date().toISOString(),
  summary: "Workshop Skill Digital untuk Mahasiswa Baru dirancang khusus untuk memitigasi kendala adaptasi teknologi akademik tingkat awal di perguruan tinggi. Melalui bimbingan langsung dari Sekretariat dan fasilitator ahli, program taktis berdurasi 4 jam ini memadukan literasi manajemen dokumen, pemodelan asisten kecerdasan buatan (AI) tepercaya, dan kolaborasi berbasis awan (cloud). Dengan target 120 mahasiswa baru peserta aktif dan didanai anggaran efisien sebesar Rp 4.500.000, inisiatif ini membekali mahasiswa baru dengan keterampilan hardskill penunjang kesuksesan akademik dan ormawa sedari dini.",
  
  proposal: {
    judul: "PROPOSAL KEGIATAN WORKSHOP SKILL DIGITAL UNTUK MAHASISWA BARU: AKSELERASI PRODUKTIVITAS AKADEMIS & ORGANISASI SEJAK DINI",
    latarBelakang: "Perkembangan lanskap digital menuntut mahasiswa baru untuk beradaptasi cepat dengan perangkat lunak kolaboratif dan kecerdasan buatan produktif. Sering kali, mahasiswa baru mengalami kendala mendasar seperti manajemen dokumen awan (Cloud Docs), ketidaktahuan pemanfaatan AI yang akademis-etis, dan minimnya keterampilan administrasi tim ormawa.\n\nWorkshop ini diinisiasi sbg solusi kongkrit bagi transisi digital mahasiswa baru. Kami menyajikan materi terapan langsung (hands-on) mengenai pengolahan berkas, pemodelan prompt AI produktif, dan teknik kordinasi virtual. Melalui kolaborasi panitia lintas divisi, proker ini sekaligus melatih keakraban fungsional panitia di lingkungan kampus.",
    namaKegiatan: "Workshop Skill Digital untuk Mahasiswa Baru",
    temaKegiatan: "Empowering Freshmen: Menguasai AI Produktif & Kolaborasi Awan untuk Akademis Berdampak",
    tujuanKegiatan: [
      "Membekali mahasiswa baru dengan kecakapan manipulasi dokumen awan (Google Suite) dan manajemen tugas virtual.",
      "Mendemonstrasikan cara penggunaan AI secara produktif, legal, dan etis guna mendukung pencarian basis data riset.",
      "Mengajarkan standar administrasi dasar untuk persiapan berkas organisasi mahasiswa lokal."
    ],
    sasaranPeserta: "Mahasiswa baru reguler serta fungsionaris muda organisasi kemahasiswaan tingkat program studi.",
    bentukKegiatan: "Pemberian materi taktis interaktif, simulasi langsung pengerjaan dokumen kolaboratif secara real-time di laptop masing-masing, dan kuis uji ketangkasan digital.",
    waktuTempat: "Kamis, 18 Juni 2026 | Jam 08.00 - 12.00 WIB | Aula Serbaguna Kampus",
    susunanAcaraSingkat: [
      "08.00 - 08.30 : Registrasi Mandiri, Pengkondisian Laptop, dan Pembagian Snack",
      "08.30 - 08.45 : Sambutan Ketua Pelaksana dan Pembuka Resmi oleh Pembina Ormawa",
      "08.45 - 09.45 : Sesi I (Manajemen Dokumen Awan & Kolaborasi Kerja Kelompok)",
      "09.45 - 11.00 : Sesi II (Hands-on Prompting AI Secara Produktif & Analisis Etis)",
      "11.00 - 11.45 : Kuis Uji Kompetensi Digital & Tanya Jawab Interaktif",
      "11.45 - 12.00 : Sesi Foto Bersama, Pendataan Email Sertifikat, dan Foto Bersama"
    ],
    penutup: "Demikian draf proposal ini kami susun demi kelancaran administrasi pendelegasian dana dan ruang. Kami mengharapkan dukungan penuh dari pihak dekanat kemahasiswaan untuk kelancaran workshop ini. Atas perhatian bapak/ibu, kami haturkan terima kasih."
  },

  timeline: [
    {
      period: "H-14 s/d H-10",
      task: "Pengajuan surat peminjaman Aula Serbaguna Kampus kepada birokrasi, penandatanganan legalitas proposal oleh sekretaris, pembuatan pamflet rilis.",
      division: "Sekretariat / Humas",
      priority: "Tinggi"
    },
    {
      period: "H-9 s/d H-7",
      task: "Penyebaran tautan registrasi mahasiswa baru, pemesanan tervalidasi narasumber pendamping, publikasi pamflet daring.",
      division: "Publikasi dan Dokumentasi / Humas",
      priority: "Sedang"
    },
    {
      period: "H-6 s/d H-3",
      task: "Survei final kelayakan stopkontak Aula Serbaguna, rekapitulasi jumlah pendaftar Google Form (kuota 120), pembagian draf rundown detail.",
      division: "Perlengkapan / IT / Acara",
      priority: "Tinggi"
    },
    {
      period: "H-2 s/d H-1",
      task: "Pemesanan snack boks peserta (120 boks), pengiriman draf panduan instalasi akun AI & persiapan berkas praktikum mahasiswa.",
      division: "Konsumsi / IT / Bendahara",
      priority: "Tinggi"
    },
    {
      period: "Hari-H",
      task: "Registrasi berbasis kode presensi, sinkronisasi power outlet laptop, kepanduan hands-on AI dan cloud, pembagian konsumsi snack.",
      division: "Seluruh Divisi",
      priority: "Tinggi"
    },
    {
      period: "H+1 s/d H+7",
      task: "Kompilasi log kuesioner feedback, transfer fee narasumber, pengiriman e-sertifikat PDF masal, dan kualifikasi draf LPJ keuangan.",
      division: "Bendahara / Sekretariat",
      priority: "Sedang"
    }
  ],

  jobdesk: [
    {
      divisionName: "Acara",
      responsibility: "Menyusun pembagian segmen draf rundown, memandu pemateri, menyiapkan kuis uji ketangkasan digital, dan memandu acara (MC).",
      tasks: [
        "Menyusun rundown transisi per 15 menit agar materi praktis tidak over-duration.",
        "Mengelola modul ice-breaking kuis ketangkasan digital berhadiah e-wallet.",
        "Mendampingi narasumber selama penyampaian sesi prompt AI di panggung."
      ],
      deliverables: ["Rundown Detail Acara (PDF)", "Teks MC & Naskah Ice Breaking"],
      coordination: "Berkoordinasi dengan IT untuk kesiapan LCD proyektor dan Perlengkapan untuk mic narasumber.",
      watchOut: "Batasi sambutan seremonial maksimal 15 menit agar waktu praktikum laptop melimpah."
    },
    {
      divisionName: "Sekretariat",
      responsibility: "Mengelola surat menyurat kampus, perizinan Aula Serbaguna, presensi kehadiran, dan penyiapan sistem sertifikat digital instan.",
      tasks: [
        "Membuat surat peminjaman Aula Serbaguna Kampus ditandatangani Pembina Himpunan.",
        "Mengirim email blast draf panduan dasar bagi 120 mahasiswa baru terdaftar.",
        "Mengompilasi data biodata presensi pasca-acara guna generate sertifikat."
      ],
      deliverables: ["Berkas Surat Izin Disetujui", "Daftar Kehadiran Peserta"],
      coordination: "Berkoordinasi dengan Bendahara terkait biaya operasional dan Humas untuk konfirmasi sebaran pamflet registrasi.",
      watchOut: "Nama peserta untuk e-sertifikat tidak boleh salah ketik satu huruf pun."
    },
    {
      divisionName: "Bendahara",
      responsibility: "Mengontrol keuangan kas saldo Rp 4.500.000, mengarsipkan nota kuitansi bermaterai, dan menyusun draf laporan pengeluaran (LPJ).",
      tasks: [
        "Membagikan anggaran panjar operasional divisi Perlengkapan & Konsumsi.",
        "Memvalidasi nota pembelanjaan logistik ormawa agar sesuai asisten RAB.",
        "Menyisihkan dana mitigasi darurat 10% sebesar Rp 450.000."
      ],
      deliverables: ["Buku Catatan Pengeluaran Kas", "Bundel Nota Belanja Sah"],
      coordination: "Rapat koordinasi dengan divisi Konsumsi dan Perlengkapan untuk mengawal pengeluaran tak melebihi plafon limit.",
      watchOut: "Setiap pengeluaran wajib disertai nota bertanda tangan dan cap resmi toko."
    },
    {
      divisionName: "Publikasi dan Dokumentasi",
      responsibility: "Mendesain pamflet sebaran, merilis publikasi ke filter grup mahasiswa baru, dan mengambil foto dokumentasi estetik kegiatan.",
      tasks: [
        "Mendesain infografis materi pamflet feed Instagram ormawa.",
        "Mendata dokumentasi foto berkualitas tinggi selama praktikum mahasiwa baru.",
        "Membuat feed review 'Aftermovie' singkat pasca kegiatan di media sosial."
      ],
      deliverables: ["Pamflet Publikasi Digital", "Link Google Drive Galeri Foto"],
      coordination: "Berkoordinasi dengan Humas untuk urusan relasi sebaran grup obrolan mahasiswa baru.",
      watchOut: "Pastikan dokumentasi mencakup foto BPH bersama perwakilan birokrat pembina."
    },
    {
      divisionName: "Perlengkapan",
      responsibility: "Menyediakan roll kabel kuantiti banyak untuk laptop peserta, sound system memadai, bangku cadangan, dan infokus resolusi tajam.",
      tasks: [
        "Menghubungi pengelola Aula Serbaguna untuk mematangkan letak titik daya listrik.",
        "Menyediakan kabel roll panjang minimal 10 unit di sela baris meja peserta.",
        "Menyiapkan proyektor slide yang bersih dan terlihat jelas dari baris belakang."
      ],
      deliverables: ["Layout Meja & Kabel Outlet", "Inventaris Logistik Aman"],
      coordination: "Berkoordinasi rapat dengan IT perihal pengujian port LCD proyektor & bandwidth Wi-Fi.",
      watchOut: "Ujilah roll kabel sebelum hari-H untuk mencegah korsleting listrik."
    },
    {
      divisionName: "Konsumsi",
      responsibility: "Mensurvei dan membagikan paket snack boks bagi 120 peserta dan makanan boks VIP narasumber pembicara.",
      tasks: [
        "Memesan snack boks harga bersahabat Rp 12.000 untuk 120 orang.",
        "Menyiapkan konsumsi makan siang representatif bagi narasumber & jajaran dosen.",
        "Mendistribusikan snack secara tertib saat meja registrasi dibuka."
      ],
      deliverables: ["120 Paket Snack Boks", "Paket Nasi Kotak VIP Narasumber"],
      coordination: "Berkoordinasi dengan Sekretariat mengenai jumlah presensi final terverifikasi.",
      watchOut: "Pesanlah makanan dengan margin 5 boks cadangan untuk antisipasi tamu birokrat mendadak."
    },
    {
      divisionName: "Humas",
      responsibility: "Membangun komunikasi dengan pihak pembicara pemateri teknis dan mensirkulasikan info registrasi di lini grup maba.",
      tasks: [
        "Menyampaikan undangan formal pemateri dan mengonfirmasi ketepatan waktu.",
        "Menyebarkan informasi publikasi dan menjawab pertanyaan mahasiswa baru perihal syarat acara.",
        "Mengawal penjemputan pemateri di lobi gedung kampus utama saat hari-H."
      ],
      deliverables: ["Surat Kesediaan Pembicara", "Lembar Pertanyaan Sektor Humas"],
      coordination: "Berkoordinasi erat dengan Sekretariat untuk validasi tanda tangan undangan surat resmi.",
      watchOut: "Lock konfirmasi kendaraan dan kehadiran pemateri pada H-2."
    },
    {
      divisionName: "IT",
      responsibility: "Menyiapkan bandwidth jaringan internet nirkabel Aula, tautan instan berkas bahan pelengkap praktikum, dan troubleshooting laptop.",
      tasks: [
        "Berkoordinasi dengan admin server kampus untuk optimasi akses internet di Aula.",
        "Membuat tautan Google Drive cadangan berisi berkas dataset praktikum offline.",
        "Membantu troubleshoot peserta yang mengalami hambatan koneksi Wi-Fi."
      ],
      deliverables: ["Tautan Berkas Praktikum Singkat", "Optimasi Wi-Fi Terkendali"],
      coordination: "Bekerjasama dekat dengan divisi Perlengkapan guna penataan penempatan kabel ethernet router.",
      watchOut: "Siapkan kuota modem cadangan portabel di meja operator sebagai penanggulangan Wi-Fi kampus down."
    }
  ],

  rab: {
    items: [
      { no: 1, item: "Paket Snack Boks Peserta (120 orang)", qty: "120 box", unitPrice: 12000, total: 1440000, notes: "Konsumsi snack saat registrasi masuk" },
      { no: 2, item: "Nasi Kotak VIP (Narasumber & Dosen Pembina)", qty: "8 porsi", unitPrice: 35000, total: 280000, notes: "Makan siang narasumber & BPH pendamping" },
      { no: 3, item: "Fee Kehormatan Pemateri Teknis AI", qty: "1 orang", unitPrice: 1500000, total: 1500000, notes: "Sertifikat berbingkai & Honorarium pemateri" },
      { no: 4, item: "Sumbangan Sewa Aula & Listrik AC kampus", qty: "1 paket", unitPrice: 500000, total: 500000, notes: "Izin kontribusi kebersihan ruang dekanat" },
      { no: 5, item: "Cetak Banner Backdrop Panggung (3x1 meter)", qty: "1 buah", unitPrice: 130000, total: 130000, notes: "Latar utama panggung penutupan kegiatan" },
      { no: 6, item: "Kertas Sertifikat Tebal & Stopmap VIP", qty: "1 paket", unitPrice: 100000, total: 100000, notes: "Cetak mock sertifikasi fisik dosen pembimbing" },
      { no: 7, item: "Biaya Operasional Kebersihan & ATK", qty: "1 paket", unitPrice: 150000, total: 150000, notes: "Bahan kuis darurat & spidol papan tulis" }
    ],
    totalEstimate: 4100000,
    emergencyFund: 410000,
    notes: "Total estimasi pengeluaran riil adalah Rp 4.100.000 dengan alokasi porsi dana darurat sedia 10% sebesar Rp 410.000. Total budget terpakai pas Rp 4.510.000 (Over Rp 10.000 dapat disubstitusi dari kas operasional Himpunan).",
    suggestions: [
      "Alihkan sertifikat peserta sepenuhnya ke versi digital (PDF) untuk menghemat dana beli map fisik.",
      "Gunakan koneksi Wi-Fi kampus tanpa menyewa modem eksternal berbayar jika jaminan sinyal dekanat aman.",
      "Bundling pemesanan snack boks dengan katering langganan kampus untuk negosiasi diskon 5%."
    ]
  },

  lpj: {
    coverTitle: "LAPORAN PERTANGGUNGJAWABAN (LPJ) – WORKSHOP SKILL DIGITAL MAHASISWA BARU 2026",
    latarBelakang: "Kegiatan Workshop Skill Digital bagi Mahasiswa Baru telah sukses diselenggarakan di Aula Serbaguna luring. Pembukuan ini disusun sebagai salah satu instrumen transparansi pengeluaran kas ormawa universitas.",
    tujuanKegiatan: "Menumbuhkan pemahaman literasi dokumen kolaboratif awan dan penggunaan asisten AI fungsional secara etis.",
    realisasiKegiatan: "Acara berlangsung aman tertib pada 18 Juni 2026 dihadiri oleh 108 peserta aktif dari target 120 (kehadiran 90%). Sesi praktikum hands-on berjalan interaktif.",
    evaluasiAcara: "Peserta sangat antusias mencoba instan pembuatan resume digital dibantu AI. Namun, kapasitas jaringan sempat tersendat selama 10 menit sewaktu semua orang mengakses server bebarengan.",
    kendala: [
      "Jaringan Wi-Fi Aula Serbaguna mengalami kelambatan saat diakses simultan oleh 100+ laptop sekaligus.",
      "Sebagian peserta mahasiswa baru terlambat registrasi karena kesulitan mereset password email SSO kampus."
    ],
    solusiRekomendasi: [
      "Untuk periode depan, koordinasikan alokasi bandwidth khusus draf dengan tim IT admin kampus sebelum acara dimulai.",
      "Suplai berkas mentah bimbingan lewat salinan luring flashdisk sebelum agenda materi dimulai."
    ],
    realisasiAnggaranNotes: "Fisik dana terbelanjakan total Rp 4.250.000. Laporan selisih saldo kas dan sisa dana ormawa terlampir.",
    dokumentasiNotes: "Dokumentasi foto dan video disimpan di Google Drive bersama panitia, tautan rekam layar pematerian diunggah ke portal internal.",
    penutup: "Terima kasih tak terhingga kepada segenap panitia mahasiswa pelaksana, dosen yang mendampingi, serta fungsionaris ormawa atas andil sukses luar biasa workshop ini."
  },

  healthScore: {
    scoreKonsep: 90,
    scoreTeknis: 72,
    scoreTarget: 85,
    scoreDivisi: 80,
    scoreOverall: 81, // 70-84 is "Siap dengan Catatan" layout category
    risksRating: "Sedang",
    strengths: [
      "Tema sangat relevan dan mendesak bagi kehidupan transisi mahasiswa baru.",
      "Aula Serbaguna hemat budget serta kapasitas daya tampung sangat mencukupi.",
      "Divisi kepanitiaan dilibatkan secara matang termasuk seksi IT penanggung jawab kelistrikan."
    ],
    missingInfo: [
      "Validasi tertulis tentang kapasitas daya tahan sekring sirkuit listrik Aula Kampus.",
      "Rincian akun email SSO kampus mahasiswa baru yang aktif (untuk perizinan Google Suite)."
    ],
    potentialRisks: [
      "Arus kelebihan beban listrik mati mendadak karena 100+ laptop dicolok bersamaan.",
      "Koneksi broadband nirkabel kampus macet akibat lonjakan registrasi serentak."
    ],
    nextSteps: [
      "Hubungi staf teknisi kelapa dinas kelistrikan Aula H-2 untuk pengamanan stopkontak sirkuit.",
      "Kirim tautan prasyarat materi praktikum lewat email agar peserta mengunduh berkas sebelum hari-H."
    ]
  },

  emergencyMode: {
    topPriorities: [
      "Kunci izin penggunaan Aula Serbaguna lewat surat disposisi tertulis kemahasiswaan.",
      "Pastikan minimal ada 10 unit kabel rol panjang tersedia di Aula untuk mengamankan daya laptop peserta.",
      "Kirim petunjuk e-mail langkah pra-persiapan praktikum kepada mahasiswa H-2.",
      "Lock konfirmasi tertulis waktu kehadiran narasumber pemateri.",
      "Siapkan flashdisk cadangan berisi data praktikum guna antisipasi jika Wi-Fi down."
    ],
    filesFinalized: [
      "Surat Undangan Pembicara Resmi",
      "Draf Surat Peminjaman Aula Kampus Berstempel",
      "Checklist Detail Perlengkapan Kelistrikan"
    ],
    urgentDivisions: [
      "Divisi Perlengkapan (roll kabel & stopkontak)",
      "IT (troubleshoot Wi-Fi & flashdisk offline)",
      "Sekretariat (izin aula tertulis)"
    ],
    itemsSimplified: [
      "Cetak sertifikat kertas fisik ditiadakan, peserta mendapatkan versi e-sertifikat PDF.",
      "Dekorasi backdrop panggung tidak dicetak baliho, cukup diproyeksikan di slideshow LCD saja.",
      "Snack peserta dibatasi 2 macam kue lokal sederhana untuk menghemat waktu koordinasi katering."
    ],
    actionPlanDays: [
      { day: "Hari Ke-1", action: "Konfirmasi ulang ketersediaan narasumber, kantongi izin disposisi tertulis pemakaian Aula Serbaguna." },
      { day: "Hari Ke-2", action: "Kirim panduan persiapan praktikum laptop ke email pendaftar, cetak draf banner panggung visual." },
      { day: "Hari Ke-3", action: "Kumpulkan 10 roll kabel panjang milik ormawa, DP katering snack boks dikonfirmasi." },
      { day: "Hari Ke-4", action: "Gladi kotor sinkronisasi letak stopkontak, flashdisk backup bahan praktikum diuji, tes visual proyektor." },
      { day: "Hari Ke-5", action: "Hari-H - Eksekusi Workshop Skill Digital. Amankan sirkuit daya & registrasi barcode cepat." }
    ],
    generalChecklist: [
      "WhatsApp Group koordinasi pimpinan ormawa khusus mengambil keputusan darurat.",
      "Paket modem kuota internet cadangan di laptop operator IT.",
      "Termos air hangat kopi bagi narasumber VIP dan jajaran pembina."
    ]
  }
};

export const demoSeminarEventBrief = {
  eventName: "Seminar Nasional AI & Masa Depan Pekerjaan",
  eventType: "Seminar",
  eventDescription: "Seminar nasional yang membedah dampak perkembangan teknologi Generative AI terhadap bursa kerja global dan persiapan esensial mahasiswa dalam beradaptasi dengan alat bantu kecerdasan buatan.",
  targetAudience: "Mahasiswa umum, alumni baru, dan akademisi yang tertarik dengan tren AI",
  participantEstimate: "250",
  eventDate: "2026-07-12",
  eventDuration: "1 hari, 3 jam",
  eventLocation: "Aula Besar Serbaguna Kampus Pusat",
  selectedDivisions: ["Acara", "Sekretariat", "Bendahara", "Konsumsi", "Perlengkapan", "Humas"],
  userRole: "Ketua Pelaksana",
  budgetEstimate: "8.000.000",
  mainNeeds: "Fee pembicara pakar AI, paket snack kotak peserta, cetak e-sertifikat, plakat pemateri, banner backdrop",
  toneStyle: "Formal kampus",
  preparationCondition: "Masih tahap ide",
  selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score"]
};

export const demoSeminarGeneratedDocuments: GeneratedDocuments = {
  generationMode: "demo",
  generatedAt: new Date().toISOString(),
  summary: "Seminar Nasional AI & Masa Depan Pekerjaan berfokus pada menyikapi akselerasi automasi cerdas yang mendisrupsi dunia kerja mahasiswa di Indonesia. Diarahkan langsung oleh jajaran Ketua Pelaksana, seminar berdurasi 3 jam ini menghadirkan pembicara pakar guna mengonseptualisasikan strategi taktis mahasiswa dalam menyelaraskan keahlian akademis dengan alat produktivitas AI. Dengan estimasi audiens skala besar yaitu 250 orang, acara ini dirancang dengan alokasi anggaran Rp 8.000.000 yang efisien namun tetap representatif.",
  
  proposal: {
    judul: "PROPOSAL KEGIATAN SEMINAR NASIONAL AI & MASA DEPAN PEKERJAAN: MENYIAPKAN GENERASI MUDA MELEK TEKNOLOGI",
    latarBelakang: "Revolusi Industri 4.0 dan Society 5.0 telah memicu lahirnya era Artificial Intelligence yang merambah hampir seluruh sektor kerja profesional. Di satu sisi, kecerdasan buatan menawarkan efisiensi tanpa batas; di satu sisi, bayang-bayang otomatisasi menimbulkan kecemasan bagi akademisi dan lulusan baru yang akan segera bersaing di bursa pasar kerja internasional.\n\nMemahami urgensi tersebut, kami memandang perlu diadakannya Seminar Nasional yang menjembatani pandangan praktisi industri dengan persiapan riil mahasiswa di bangku perkuliahan. Melalui pemahaman yang komprehensif, teknologi AI tidak lagi dianggap sebagai ancaman pengganti peran manusia, melainkan sebagai co-pilot yang meningkatkan produktivitas serta daya saing bangsa.\n\nSebagai representasi komitmen kepengurusan ormawa kampus, kegiatan ini diharapkan menjadi pelopor kesadaran digital yang dinamis, sekaligus mempererat reputasi kampus sbg pencetak lulusan siap kerja beraliansi teknologi maju.",
    namaKegiatan: "Seminar Nasional AI & Masa Depan Pekerjaan",
    temaKegiatan: "Empowering Next-Gen Leaders: Harmonizing Professional Human Skills with Artificial Intelligence",
    tujuanKegiatan: [
      "Mengupas tuntas disrupsi bursa kerja akibat adopsi teknologi AI secara nasional.",
      "Memberikan pemetaan keterampilan non-otomatis (soft skills) yang krusial dipertahankan mahasiswa.",
      "Memperkenalkan platform & tools AI pendukung efektivitas kerja akademis dan korporat."
    ],
    sasaranPeserta: "Lulusan baru (fresh graduates), mahasiswa aktif internal pada khususnya, serta delegasi mahasiswa perguruan tinggi eksternal se-mancanegara.",
    bentukKegiatan: "Keynote presentation dari pemateri industri terkemuka, sesi panel diskusi interaktif bersama praktisi HRD, pertunjukan demo pemanfaatan AI, serta sesi tanya jawab dinamis.",
    waktuTempat: "Minggu, 12 Juli 2026 | Jam 09.00 - 12.00 WIB | Aula Besar Serbaguna Kampus Pusat",
    susunanAcaraSingkat: [
      "09.00 - 09.30 : Registrasi Peserta, Pemutaran Video Profil, dan Opening Musical",
      "09.30 - 09.45 : Sambutan Ketua Pelaksana, Ketua BEM, dan Dekanat Fakultas",
      "09.45 - 10.45 : Sesi Keynote (Dampak AI pada Pasar Kerja Global & Softskill Abadi)",
      "10.45 - 11.30 : Panel Diskusi (Praktik Terbaik Menggunakan AI di Kehidupan Kerja)",
      "11.30 - 11.50 : Tanya Jawab Interaktif & Pembagian Plakat Penghargaan",
      "11.50 - 12.00 : Pengisian Kuesioner Evaluasi, Foto Bersama, & Penutup oleh MC"
    ],
    penutup: "Demikian draf proposal ini kami ajukan dengan harapan dapat menyatukan visi kolaboratif dengan mitra sponsorship serta birokrat perguruan tinggi demi kelancaran agenda seminar nasional. Atas kebijaksanaan serta partisipasi Bapak/Ibu, kami sampaikan limpah terima kasih."
  },

  timeline: [
    {
      period: "H-30 s/d H-21",
      task: "Survei final dan booking Aula Besar Serbaguna Kampus Pusat, pembuatan dan pengajuan tanda tangan birokrasi proposal ormawa, penyusunan draf sponsorship.",
      division: "Sekretariat / Ketua",
      priority: "Tinggi"
    },
    {
      period: "H-20 s/d H-14",
      task: "Pengiriman surat undangan pemateri pakar, rilis akun media sosial promosi seminar kpd publik, membuka gelombang pendaftaran early bird.",
      division: "Humas / Publikasi",
      priority: "Tinggi"
    },
    {
      period: "H-13 s/d H-7",
      task: "Finalisasi konfirmasi kehadiran narasumber utama, penggalangan dana sponsorship dari perusahaan lokal, pencetakan banner panggung.",
      division: "Humas / BPH / Perlengkapan",
      priority: "Sedang"
    },
    {
      period: "H-6 s/d H-1",
      task: "Pemesanan 250 snack boks peserta, gladi bersih kelayakan sound system aula, cetak draf plakat pemateri.",
      division: "Konsumsi / Perlengkapan",
      priority: "Tinggi"
    },
    {
      period: "Hari-H",
      task: "Fasilitasi registrasi lewat barcode, pengkondisian sirkulasi VIP narasumber, pembagian snack boks, peliputan media sosial & dokumentasi draf acara.",
      division: "Seluruh Panitia",
      priority: "Tinggi"
    },
    {
      period: "H+1 s/d H+7",
      task: "Kompilasi kuesioner feedback digital, rekap buku kas pembukuan nota ormawa, menyusun draf Laporan Pertanggungjawaban (LPJ).",
      division: "Sekretariat / Bendahara",
      priority: "Sedang"
    }
  ],

  jobdesk: [
    {
      divisionName: "Acara",
      responsibility: "Menyusun rangkaian rundown seminar, bekerjasama dengan MC profesional, mengelola sesi tanya jawab dan pemberian penghargaan.",
      tasks: [
        "Merancang cue card MC dan panduan moderator diskusi.",
        "Mengawal ketepatan waktu transisi antar sesi pembicara.",
        "Menyiapkan cinderamata plakat di meja panitia depan."
      ],
      deliverables: ["Rundown acara menit-demi-menit", "Teks MC dan list pertanyaan Q&A"],
      coordination: "Berkoordinasi dengan Perlengkapan untuk mic narasumber dan Humas untuk pengawalan pemateri.",
      watchOut: "Sediakan waktu fleksibel 10 menit sebagai antisipasi jika sesi tanya jawab membeludak."
    },
    {
      divisionName: "Sekretariat",
      responsibility: "Mengelola perizinan tempat, pendistribusian surat undangan dosen, kompilasi absensi, dan penerbitan e-sertifikat.",
      tasks: [
        "Mengurus surat izin peminjaman Aula Besar Serbaguna Kampus Pusat.",
        "Mendata absensi digital kehadiran 250 peserta luring.",
        "Mengirim email e-sertifikat pasca seminar dalam kurun waktu cepat."
      ],
      deliverables: ["Surat legalitas peminjaman aula", "PDF e-sertifikat bertandatangan resmi"],
      coordination: "Berhubungan dengan Bendahara perihal dana cetak/desain serta Humas untuk list email perseta terdaftar resmi.",
      watchOut: "Sistem pengiriman sertifikat massal harus diuji coba agar tidak masuk ke folder spam peserta."
    },
    {
      divisionName: "Bendahara",
      responsibility: "Mengawasi alokasi dana seminar sebesar Rp8.000.000, mengelola pembayaran honor narasumber, dan menyusun kuitansi ormawa.",
      tasks: [
        "Mencata buku kas debit kredit harian persiapan.",
        "Mentransfer honorarium narasumber pasca acara selesai.",
        "Mengarsipkan nota fisik belanja logistik konsumsi & dekorasi."
      ],
      deliverables: ["Draf Laporan Keuangan Seminar", "Bundel kuitansi transaksi terverifikasi"],
      coordination: "Berkoordinasi aktif dengan divisi Konsumsi dan Perlengkapan mengenai plafon batas belanja.",
      watchOut: "Pastikan semua transaksi di atas Rp 1.000.000 dilengkapi dengan meterai fungsional sesuai aturan kampus."
    }
  ],

  rab: {
    items: [
      { no: 1, item: "Fee Kehormatan Pembicara Nasional", qty: "1 orang", unitPrice: 3000000, total: 3000000, notes: "Sudah termasuk biaya transportasi lokal" },
      { no: 2, item: "Snack Box Peserta Seminar", qty: "250 box", unitPrice: 12000, total: 3000000, notes: "Roti, kue basah tradisonal, dan air mineral gelas" },
      { no: 3, item: "Sewa Aula & Paket Sound System", qty: "1 paket", unitPrice: 1000000, total: 1000000, notes: "Kebersihan dan sewa sound 4 mic wireless" },
      { no: 4, item: "Banner Backdrop Panggung (4x2.5m)", qty: "1 buah", unitPrice: 200000, total: 200000, notes: "MMT Outdoor tebal draf visualisasi" },
      { no: 5, item: "Cinderamata Plakat Akrilik VIP", qty: "2 buah", unitPrice: 150000, total: 300000, notes: "Plakat apresiasi pembicara dan moderator" },
      { no: 6, item: "Cetak ID Card Panitia & ATK", qty: "1 paket", unitPrice: 250000, total: 250000, notes: "Tali lanyard kertas & klip panitia logistik" },
      { no: 7, item: "Konsumsi Panitia Pelaksana", qty: "30 porsi", unitPrice: 15050, total: 451500, notes: "Nasi bungkus makan siang panitia" }
    ],
    totalEstimate: 8201500,
    emergencyFund: 820150,
    notes: "Total estimasi belanja adalah Rp 8.201.500. Disarankan menggunakan sisa dana cadangan darurat 10% untuk menutup overspending perlengkapan sound.",
    suggestions: [
      "Kerjasamakan publikasi media partner mahasiswa untuk promosi gratis tanpa biaya iklan koran.",
      "Cari vendor katering terdekat aula untuk meminimalkan ongkos kirim logistik konsumsi.",
      "Gunakan aset dekorasi proyektor bawaan aula daripada menyewa standing banner tambahan."
    ]
  },

  healthScore: {
    scoreKonsep: 90,
    scoreTeknis: 80,
    scoreTarget: 95,
    scoreDivisi: 85,
    scoreOverall: 88,
    risksRating: "Rendah",
    strengths: [
      "Topik seminar sangat relevan menarik atensi tinggi bagi target alumni muda.",
      "Kapasitas Aula Besar Serbaguna sangat pas menampung 250 peserta luring.",
      "Biaya pengeluaran dominan dialokasikan untuk pemateri berkualitas draf."
    ],
    missingInfo: [
      "Curriculum Vitae terbaru pembicara pembanding.",
      "Konfirmasi legalitas izin birokrasi kampus perihal slot tanggal hari Minggu."
    ],
    potentialRisks: [
      "Penonton membeludak melebihi kursi aula yang disediakan.",
      "Keterlambatan kedatangan pemateri akibat kendala penerbangan komersial."
    ],
    nextSteps: [
      "Segera hubungi birokrasi fakultas untuk validasi slot Aula hari Minggu.",
      "Bekerjasama dengan divisi Keamanan untuk pemetaan parkir delegasi eksternal."
    ]
  },
  emergencyMode: {
    topPriorities: [
      "Amankan surat izin peminjaman Aula Besar Serbaguna secara tertulis.",
      "Kunci kepastian kehadiran narasumber utama via LO.",
      "Review sirkuit stopkontak listrik dan cadangan kabel roll aula berkala.",
      "Sediakan tethering kuota backup di handphone operator.",
      "Validasi alur mobilisasi masa dan pengaturan parkir kapasitas 250 orang."
    ],
    filesFinalized: [
      "Surat Undangan Cetak & Lembar Konfirmasi Narasumber",
      "Rundown MC Detil & Panduan Panel Diskusi",
      "Daftar Rekap Hubungan Urgent Panitia & BPH"
    ],
    itemsSimplified: [
      "Cetak ID Card panitia fisik ditiadakan, diganti scan barcode digital.",
      "Backdrop / dekorasi panggung cukup visual proyektor digital aula saja.",
      "Pemadatan sesi talkshow, batasi porsi sambutan formal berlebihan."
    ],
    actionPlanDays: [
      { day: "Hari Ke-1", action: "Konfirmasi ulang kehadiran pemateri dan kantongi tanda tangan izin dekanat FISIP." },
      { day: "Hari Ke-2", action: "Review slide presentasi dan gladi resik rundown pemandu diskusi." },
      { day: "Hari Ke-3", action: "Uang muka pesanan makanan boks dan beli sediaan map plakat penghargaan." },
      { day: "Hari Ke-4", action: "Gladi bersih sinkronisasi sound, uji visual LCD, dan penataan kursi aula." },
      { day: "Hari Ke-5", action: "Hari-H - Eksekusi Seminar AI dengan koordinasi cepat tanggap BPH." }
    ],
    generalChecklist: [
      "Grup koordinasi pimpinan ormawa untuk instruksi cepat merespon krisis.",
      "Flashdisk luring berisi dataset presentasi draf narasumber.",
      "Satu orang penanggung jawab khusus sirkuit kelistrikan AC panggung."
    ],
    urgentDivisions: ["Acara", "Perlengkapan", "Sekretariat"]
  }
};
