/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  FileText, 
  CheckCircle, 
  Plus, 
  Settings, 
  History, 
  BookOpen, 
  Menu,
  Printer,
  FileDown,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  RefreshCw,
  ArrowLeft,
  AlertTriangle,
  Clock,
  ShieldAlert,
  MessageSquare,
  Figma,
  Edit3
} from "lucide-react";
import LandingPage from "./components/LandingPage";
import FormSection from "./components/FormSection";
import DocumentViewer from "./components/DocumentViewer";
import ChatCopilot from "./components/ChatCopilot";
import { demoEventBrief, demoGeneratedDocuments, demoSeminarEventBrief, demoSeminarGeneratedDocuments } from "./demoData";
import { EventBrief, GeneratedDocuments, RabItem, TransactionItem } from "./types";
import { exportToPDF, exportToWord } from "./utils/exporter";

// Helper to ensure 100% of selected outputs are fully generated and populated
function ensureAllSelectedDocsAreFilled(brief: EventBrief, docs: GeneratedDocuments): GeneratedDocuments {
  const result = { ...docs };

  // 1. Proposal
  if (brief.selectedOutputs.includes("Proposal") && !result.proposal) {
    result.proposal = {
      judul: `PROPOSAL KEGIATAN ${brief.eventName.toUpperCase()}: INOVASI DAN SYNERGY`,
      latarBelakang: `Perkembangan pesat lingkungan akademis dan tuntutan peningkatan kompetensi mahasiswa di era modern melatarbelakangi kegiatan ini.\n\nMelihat urgensi dan keselarasan dari visi ormawa kemahasiswaan kampus, kami mengusulkan "${brief.eventName}" sebagai wadah inkubasi gagasan. Harapannya, program ini mampu menstimulasi partisipasi aktif dan pengayaan intelektual bagi segenap kalangan peserta.\n\nSinergi antar panitia dan kesiapan operasional yang matang akan memastikan penyampaian materi berlangsung lancar, interaktif, dan sesuai dengan standar administrasi kemahasiswaan Indonesia yang akuntabel.`,
      namaKegiatan: brief.eventName,
      temaKegiatan: `Harmonizing Collaboration: Membangun Kompetensi untuk Masa Depan Gemilang`,
      tujuanKegiatan: [
        "Meningkatkan wawasan kognitif dan keterampilan fungsional utama peserta.",
        "Membangun jejaring kolaboratif lintas disiplin ilmu ormawa kampus.",
        "Merealisasikan program kerja kemahasiswaan yang produktif dan solutif."
      ],
      sasaranPeserta: brief.targetAudience || "Segenap mahasiswa aktif dan pelajar umum",
      bentukKegiatan: brief.eventType + " terstruktur dengan sesi pematerian interaktif, panel diskusi, serta kuis evaluasi komprehensif.",
      waktuTempat: `${brief.eventDate || "Sesuai jadwal"} | Durasi: ${brief.eventDuration || "3 jam"} | Tempat: ${brief.eventLocation || "Kampus"}`,
      susunanAcaraSingkat: [
        "08.00 - 08.45 : Registrasi Peserta & Pembagian Konsumsi",
        "08.45 - 09.00 : Opening Ceremony & Sambutan Ketua Panitia",
        "09.00 - 10.30 : Sesi Materi Utama & Sesi Diskusi Terarah",
        "10.30 - 11.30 : Sesi Hands-on & Tanya Jawab Interaktif",
        "11.30 - 12.00 : Penyerahan Cinderamata, Angket Evaluasi, dan Penutup"
      ],
      penutup: `Demikian proposal ini kami susun dengan integritas penuh. Dukungan moral dan material dari seluruh jajaran birokrat kampus sangatlah berarti bagi kelancaran program kerja ini. Atas perhatian bapak/ibu sekalian, kami sampaikan terima kasih.`,
      signatureKetua: "Andi Setiawan",
      signatureNimKetua: "230101001",
      signatureSekretaris: "Budi Utomo",
      signatureNimSekretaris: "230101002",
      signaturePembina: "Dr. Ir. H. M. Zainal Arifin, M.T.",
      signatureNipPembina: "197508122003121001"
    };
  }

  // 2. Timeline
  if (brief.selectedOutputs.includes("Timeline") && (!result.timeline || result.timeline.length === 0)) {
    result.timeline = [
      { period: "H-30 s/d H-21", task: "Konseptualisasi tema, perizinan administrasi ruangan, and draf draf surat undangan.", division: "Sekretariat / BPH", priority: "Tinggi" },
      { period: "H-20 s/d H-14", task: "Penyebaran draf proposal sponsorship ke mitra industri dan pembuat pamflet.", division: "Humas / Publikasi", priority: "Sedang" },
      { period: "H-13 s/d H-7", task: "Publikasi pembukaan pendaftaran peserta, rekrutmen peserta eksternal.", division: "Publikasi / Humas", priority: "Tinggi" },
      { period: "H-6 s/d H-1", task: "Uji coba fungsionalitas proyektor panggung, pemesanan katering konsumsi.", division: "Perlengkapan / Konsumsi", priority: "Tinggi" },
      { period: "Hari-H", task: "Koordinasi meja registrasi, pengelolaan flow pemateri, dokumentasi acara.", division: "Seluruh Divisi", priority: "Tinggi" },
      { period: "H+1 s/d H+7", task: "Kompilasi kuitansi belanja, pelaporan kas masuk-keluar, pembentukan LPJ.", division: "Bendahara / Sekretariat", priority: "Sedang" }
    ];
  }

  // 3. Jobdesk Divisi
  if (brief.selectedOutputs.includes("Jobdesk Divisi") && (!result.jobdesk || result.jobdesk.length === 0)) {
    const list = brief.selectedDivisions.length > 0 ? brief.selectedDivisions : ["Acara", "Sekretariat", "Bendahara"];
    result.jobdesk = list.map((div, i) => ({
      divisionName: div,
      responsibility: `Menjamin kelancaran pelaksanaan aspek operasional ${div} demi keberhasilan penyelenggaraan ${brief.eventName}.`,
      tasks: [
        `Melaksanakan rapat persiapan internal divisi koordinatif secara berkala.`,
        `Menyusun draf operasional ${div} sesuai dengan modul anggaran belanja.`,
        `Mengatasi kendala teknis dan berkoordinasi erat dengan divisi lainnya.`
      ],
      deliverables: [
        `Dokumen deliverables divisi ${div} (PDF/Draf)`,
        `Laporan progres mingguan persiapan`
      ],
      coordination: `Berkoordinasi aktif dengan Ketua Pelaksana dan divisi terkait untuk optimalisasi performa kerja.`,
      watchOut: `Antisipasi tenggat waktu persiapan logistik agar tidak tumpang tindih.`
    }));
  }

  // 4. RAB Sederhana
  if (brief.selectedOutputs.includes("RAB Sederhana") && !result.rab) {
    const totalEst = Number(brief.budgetEstimate.replace(/[^\d]/g, "")) || 3000000;
    const items = [
      { no: 1, item: `${brief.mainNeeds || "Konsumsi Paket Snack Peserta"}`, qty: `1 paket`, unitPrice: Math.floor(totalEst * 0.4), total: Math.floor(totalEst * 0.4), notes: "Kebutuhan prioritas utama logistik" },
      { no: 2, item: "Fee Kehormatan Pemateri & Pembuatan Plakat", qty: "1 paket", unitPrice: Math.floor(totalEst * 0.3), total: Math.floor(totalEst * 0.3), notes: "Apresiasi narasumber profesional" },
      { no: 3, item: "Sewa Tempat / Ruangan, Kebersihan & Listrik", qty: "1 paket", unitPrice: Math.floor(totalEst * 0.15), total: Math.floor(totalEst * 0.15), notes: "Fasilitas penunjang ruangan" },
      { no: 4, item: "Cetak Banner Backdrop (MMT) & ATK Panitia", qty: "1 paket", unitPrice: Math.floor(totalEst * 0.1), total: Math.floor(totalEst * 0.1), notes: "Alkes dekorasi dan cetak administrative" }
    ];
    const totalSum = items.reduce((sum, item) => sum + item.total, 0);
    const emergency = Math.floor(totalSum * 0.1);
    result.rab = {
      items,
      totalEstimate: totalSum,
      emergencyFund: emergency,
      notes: `Alokasi dana belanja ormawa disusun berdasarkan role ${brief.userRole}. Sediakan sisa Rp ${(totalEst - totalSum).toLocaleString('id-ID')} sebagai silpa surplus kas.`,
      suggestions: [
        "Negosiasi harga sewa perlengkapan panggung dengan menggunakan sediaan internal kampus.",
        "Gunakan sertifikat berbasis digital guna memotong biaya konsumsi tinta printer.",
        "Pesan konsumsi boks secara grosir dari katering mitra mahasiswa ormawa."
      ]
    };
  }

  // 5. Outline LPJ
  if (brief.selectedOutputs.includes("Outline LPJ") && !result.lpj) {
    result.lpj = {
      coverTitle: `LAPORAN PERTANGGUNGJAWABAN (LPJ) – KEGIATAN ${brief.eventName.toUpperCase()}`,
      latarBelakang: `Laporan Pertanggungjawaban ini disusun sebagai bentuk transparansi, akuntabilitas, dan dokumentasi historis dari penyelenggaraan kegiatan "${brief.eventName}". Kami berharap draf pertanggungjawaban ini memberikan pijakan yang kokoh bagi kepengurusan di masa mendatang.`,
      tujuanKegiatan: `Mewujudkan program kerja yang berorientasi hasil serta memperkuat reputasi ormawa kemahasiswaan.`,
      realisasiKegiatan: `Kegiatan terlaksana pada tanggal ${brief.eventDate || "sesuai rencana"} dengan estimasi realisasi peserta mencapai 90% dari kuota. Seluruh rangkaian interaksi kepanitian berjalan kondusif.`,
      evaluasiAcara: `Secara umum, target keberhasilan teknis acara telah terpenuhi. Namun koordinasi antar divisi masih perlu ditingkatkan agar waktu transisi antar rundown bisa dipangkas lebih presisi.`,
      kendala: [
        `Keterbatasan stopkontak arus listrik di tempat pelaksanaan yang membutuhkan roll kabel cadangan.`,
        `Keterlambatan distribusi konsumsi boks akibat cuaca hujan deras.`
      ],
      solusiRekomendasi: [
        `Pengecekan kesiapan listrik dan sediaan minimal 8 unit roll kabel gulung harus dikunci panitia H-1.`,
        `Pastikan kurir katering tiba di lokasi minimal 45 menit sebelum masa registrasi dibuka.`
      ],
      realisasiAnggaranNotes: `Total pengeluaran riil sejalan dengan plafon anggaran yang disetujui, menyisakan saldo kas yang dikembalikan ke bendahara umum ormawa.`,
      dokumentasiNotes: `Lampiran berisi draf foto bersama narasumber, berkas verifikasi presensi Google Form, serta video siaran ulang kegiatan.`,
      penutup: `Terima kasih yang sebesar-besarnya kepada penasihat organisasi, sponsor pendukung, dan segenap panitia yang mencurahkan dedikasi total.`,
      signatureKetua: "Andi Setiawan",
      signatureNimKetua: "230101001",
      signatureSekretaris: "Budi Utomo",
      signatureNimSekretaris: "230101002",
      signaturePembina: "Dr. Ir. H. M. Zainal Arifin, M.T.",
      signatureNipPembina: "197508122003121001"
    };
  }

  // 6. Event Health Score
  if (brief.selectedOutputs.includes("Event Health Score") && !result.healthScore) {
    result.healthScore = {
      scoreKonsep: 90,
      scoreTeknis: brief.electricityChecked ? 95 : 80,
      scoreTarget: 88,
      scoreDivisi: 85,
      scoreOverall: brief.electricityChecked ? 90 : 86,
      risksRating: "Rendah",
      strengths: [
        `Lokasi "${brief.eventLocation || "Kampus"}" strategis dan mudah diakses oleh segenap target audiens.`,
        `Role kepemimpinan (${brief.userRole}) memiliki kendali taktis yang jelas atas koordinasi.`,
        brief.electricityChecked ? "Checkbox Kesiapan Listrik aktif: Panitia sigap mengamankan stabilitas daya colokan." : "Kesiapan listrik masih perlu diverifikasi langsung di lapangan."
      ],
      missingInfo: [
        `Daftar rekonfirmasi ketersediaan roll kabel penunjang alat visualisasi.`,
        `Alur birokrasi perizinan stempel basah tanda tangan.`
      ],
      potentialRisks: [
        `Terjadi bottleneck sirkuit listrik jika laptop penguji dihubungkan serentak.`,
        `Kurangnya atensi panitia terhadap ketersediaan cadangan catu daya.`
      ],
      nextSteps: [
        `Segera lakukan survei stopkontak and siapkan minimal 8 gulung kabel perpanjangan sesuai instruksi checklist.`,
        `Gunakan e-sertifikat untuk meminimalisasi over budgeting belanja kertas.`
      ]
    };
  }

  // 7. Emergency Checklist
  if (brief.selectedOutputs.includes("Emergency Checklist") && !result.emergencyMode) {
    result.emergencyMode = {
      topPriorities: [
        `Amankan perizinan peminjaman tempat (${brief.eventLocation || "Aula"}) secara tertulis.`,
        `Kunci kehadiran pemateri di jam kesepakatan rundown terbaru.`,
        `Gelas roll kabel cadangan dan verifikasi kecukupan stopkontak listrik lokasi.`,
        `Sediakan tethering kuota backup di handphone operator presentasi.`,
        `Pastikan koordinasi grup obrolan panitia aktif berjalan.`
      ],
      filesFinalized: [
        `Undangan Cetak / PDF Pemateri`,
        `Rundown Detil MC`,
        `Daftar Kontak Urgent Panitia`
      ],
      urgentDivisions: [
        `Divisi Acara`,
        `Divisi Perlengkapan`,
        `Divisi Humas`
      ],
      itemsSimplified: [
        `Ganti sertifikat fisik dengan e-sertifikat PDF hemat biaya.`,
        `Dekorasi panggung dipermudah dengan backdrop slide projector saja.`,
        `Sesi sambutan yang panjang dipadatkan menjadi murni 3 sambutan utama.`
      ],
      actionPlanDays: [
        { day: "Hari Ke-1", action: "Kirim undangan ke pemateri utama dan kantongi izin dekanat." },
        { day: "Hari Ke-2", action: "Gladi kotor rundown MC dan sewa kabel roll perpanjangan stopkontak." },
        { day: "Hari Ke-3", action: "DP Konsumsi, persiapan banner panggung, koordinasi grup WhatsApp." },
        { day: "Hari Ke-4", action: "Gladi bersih sinergi sound, kelayakan stopkontak, dan run-through." },
        { day: "Hari Ke-5", action: "Hari-H - Eksekusi prima sigap koordinasi krisis!" }
      ],
      generalChecklist: [
        `WhatsApp grup khusus korlap untuk keputusan respon cepat.`,
        `Sediaan cadangan dataset presentasi tersimpan di flashdisk luring.`,
        `Satu orang penanggung jawab khusus sirkuit kabel kelistrikan.`
      ]
    };
  }

  return result;
}

export default function App() {
  // Navigation states
  const [pageState, setPageState] = useState<"landing" | "form" | "dashboard">("landing");
  const [showDemoScenario, setShowDemoScenario] = useState<boolean>(false);
  const [checkedPriorities, setCheckedPriorities] = useState<Record<string, boolean>>({});
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  
  // App states
  const [formValues, setFormValues] = useState<EventBrief>(() => {
    try {
      const saved = localStorage.getItem("sekreai_current_brief");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      eventName: "",
      eventType: "Workshop",
      eventDescription: "",
      targetAudience: "",
      participantEstimate: "",
      eventDate: "",
      eventDuration: "",
      eventLocation: "",
      selectedDivisions: ["Acara", "Sekretariat", "Bendahara", "Konsumsi", "Perlengkapan"],
      userRole: "Sekretaris",
      budgetEstimate: "3000000",
      mainNeeds: "",
      toneStyle: "Formal kampus",
      preparationCondition: "Mulai persiapan",
      selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score"]
    };
  });

  const [generatedDocs, setGeneratedDocs] = useState<GeneratedDocuments | null>(() => {
    try {
      const savedDocs = localStorage.getItem("sekreai_generated_docs");
      if (savedDocs) return JSON.parse(savedDocs);
    } catch (e) {}
    return null;
  });

  interface SavedProject {
    brief: EventBrief;
    docs: GeneratedDocuments;
  }

  const [savedProjects, setSavedProjects] = useState<Record<string, SavedProject>>(() => {
    try {
      const saved = localStorage.getItem("sekreai_saved_projects_registry");
      if (saved) {
        const parsed = JSON.parse(saved);
        const cleaned: Record<string, SavedProject> = {};
        const seenNames = new Set<string>();
        for (const key of Object.keys(parsed)) {
          const eventName = parsed[key].brief?.eventName || key;
          const normName = eventName.trim().toLowerCase();
          if (!seenNames.has(normName)) {
            seenNames.add(normName);
            cleaned[eventName] = parsed[key];
          }
        }
        return cleaned;
      }
    } catch (e) {}

    return {
      "Workshop Skill Digital untuk Mahasiswa Baru": {
        brief: demoEventBrief,
        docs: demoGeneratedDocuments
      },
      "Seminar Nasional AI & Masa Depan Pekerjaan": {
        brief: demoSeminarEventBrief,
        docs: demoSeminarGeneratedDocuments
      }
    };
  });

  const [activeProjects, setActiveProjects] = useState<Array<{ name: string; type: string; date: string }>>(() => {
    try {
      const savedRegistry = localStorage.getItem("sekreai_saved_projects_registry");
      if (savedRegistry) {
        const parsedRegistry = JSON.parse(savedRegistry);
        const projectsList = Object.keys(parsedRegistry).map(name => ({
          name: parsedRegistry[name].brief?.eventName || name,
          type: parsedRegistry[name].brief?.eventType || "Event",
          date: parsedRegistry[name].brief?.eventDate || ""
        }));
        
        // Filter out duplicate names
        const uniqueProjects: typeof projectsList = [];
        const seenNames = new Set<string>();
        for (const p of projectsList) {
          const normName = p.name.trim().toLowerCase();
          if (!seenNames.has(normName) && normName !== "") {
            seenNames.add(normName);
            uniqueProjects.push(p);
          }
        }

        if (uniqueProjects.length > 0) {
          if (!uniqueProjects.some(p => p.name.toLowerCase().includes("workshop skill digital"))) {
            uniqueProjects.push({ name: "Workshop Skill Digital untuk Mahasiswa Baru", type: "Workshop", date: "15 Juni 2026" });
          }
          if (!uniqueProjects.some(p => p.name.toLowerCase().includes("seminar nasional ai"))) {
            uniqueProjects.push({ name: "Seminar Nasional AI & Masa Depan Pekerjaan", type: "Seminar", date: "12 Juli 2026" });
          }
          return uniqueProjects;
        }
      }
    } catch (e) {}

    return [
      { name: "Workshop Skill Digital untuk Mahasiswa Baru", type: "Workshop", date: "15 Juni 2026" },
      { name: "Seminar Nasional AI & Masa Depan Pekerjaan", type: "Seminar", date: "12 Juli 2026" }
    ];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedDocTab, setSelectedDocTab] = useState<string>("ringkasan");
  const [copiedState, setCopiedState] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Validation, manual fallback, and sidebar control
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [generationError, setGenerationError] = useState<{ message: string; brief: EventBrief } | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"editor" | "preview">("editor");
  const [isExportDropdownOpen, setIsExportDropdownOpen] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formValues.eventName.trim()) {
      errors.eventName = "Nama acara wajib diisi.";
    } else if (formValues.eventName.trim().length < 4) {
      errors.eventName = "Nama acara terlalu singkat (minimal 4 karakter).";
    }
    
    if (!formValues.eventDescription || !formValues.eventDescription.trim()) {
      errors.eventDescription = "Deskripsi penjelasan singkat program kerja wajib diisi.";
    } else if (formValues.eventDescription.trim().length < 10) {
      errors.eventDescription = "Tuliskan deskripsi minimal 10 karakter agar draf dokumen lebih berbobot.";
    }
    
    if (!formValues.targetAudience || !formValues.targetAudience.trim()) {
      errors.targetAudience = "Target sasaran peserta wajib diisi.";
    }
    
    if (!formValues.participantEstimate || !formValues.participantEstimate.trim()) {
      errors.participantEstimate = "Estimasi jumlah audiens atau keterlibatan peserta wajib diisi.";
    }
    
    if (!formValues.eventDuration || !formValues.eventDuration.trim()) {
      errors.eventDuration = "Durasi durasi kegiatan wajib diisi (misal: '3 jam' atau '2 hari').";
    }
    
    if (!formValues.eventLocation || !formValues.eventLocation.trim()) {
      errors.eventLocation = "Lokasi pelaksanaan aula / ruangan wajib diisi.";
    }
    
    if (!formValues.budgetEstimate || !formValues.budgetEstimate.trim()) {
      errors.budgetEstimate = "Estimasi anggaran wajib diisi untuk draf kalkulasi bendahara.";
    }
    
    if (!formValues.mainNeeds || !formValues.mainNeeds.trim()) {
      errors.mainNeeds = "Kebutuhan prioritas ormawa wajib diisi (contoh: komsumsi kotak katering, sewa sound).";
    }
    
    if (!formValues.selectedDivisions || formValues.selectedDivisions.length === 0) {
      errors.selectedDivisions = "Mohon pilih minimal 1 divisi yang terlibat kepanitiaan.";
    }
    
    if (!formValues.selectedOutputs || formValues.selectedOutputs.length === 0) {
      errors.selectedOutputs = "Mohon pilih minimal 1 dokumen yang diterbitkan.";
    }
    
    setValidationErrors(errors);
    
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      const allTouched: Record<string, boolean> = {};
      errorKeys.forEach(k => {
        allTouched[k] = true;
      });
      setTouchedFields(prev => ({ ...prev, ...allTouched }));

      const idMap: Record<string, string> = {
        eventName: "input-event-name",
        eventDescription: "input-event-description",
        targetAudience: "input-target-audience",
        participantEstimate: "input-participant-estimate",
        eventDuration: "input-event-duration",
        eventLocation: "input-event-location",
        budgetEstimate: "input-budget-estimate",
        mainNeeds: "input-main-needs",
        selectedDivisions: "division-checkboxes",
        selectedOutputs: "output-checkboxes"
      };
      
      const targetId = idMap[errorKeys[0]];
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => {
            el.focus();
          }, 400);
        }
      }
    }
    
    return Object.keys(errors).length === 0;
  };

  const handleFillTemplateBrief = () => {
    const sampleBrief: EventBrief = {
      eventName: "Seminar Nasional Kewirausahaan Kreatif Mahasiswa",
      eventType: "Seminar",
      eventDescription: "Acara edukasi unggulan mengenai strategi merintis startup lokal pasca-sarjana, mendatangkan alumni wirausaha sukses serta incubator bisnis kampus.",
      targetAudience: "Mahasiswa aktif perguruan tinggi, anggota UKM Kewirausahaan, dan umum",
      participantEstimate: "250",
      eventDate: "2026-06-15",
      eventDuration: "4 Jam",
      eventLocation: "Gedung Auditorium Pancasila Lt. 2",
      selectedDivisions: ["Acara", "Sekretariat", "Bendahara", "Konsumsi", "Perlengkapan", "Humas"],
      userRole: "Ketua Pelaksana",
      budgetEstimate: "6500000",
      mainNeeds: "Konsumsi makan siang panitia & snack boks peserta, plakat kayu akrilik pemateri, cetak cetakan mmt banner",
      toneStyle: "Formal kampus",
      preparationCondition: "Mulai persiapan",
      selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score"],
      electricityChecked: true
    };
    
    setFormValues(sampleBrief);
    setValidationErrors({});
    setTouchedFields({});
    triggerToast("Isi Formulir Otomatis: Berhasil memuat draf brief ideal!");
    
    setTimeout(() => {
      const el = document.getElementById("input-event-name");
      if (el) el.focus();
    }, 100);
  };

  const handleLoadOfflineFallback = () => {
    const briefToUse = generationError?.brief || formValues;
    triggerToast("Mode Standalone Aktif: Menyusun draf standard kampus!");
    
    const fallbackDocs = ensureAllSelectedDocsAreFilled(briefToUse, { ...demoGeneratedDocuments });
    if (fallbackDocs.proposal) {
      fallbackDocs.proposal.judul = `PROPOSAL KEGIATAN ${briefToUse.eventName.toUpperCase()}`;
      fallbackDocs.proposal.namaKegiatan = briefToUse.eventName;
      fallbackDocs.proposal.waktuTempat = `${briefToUse.eventDate || "15 Juni 2026"} | Durasi: ${briefToUse.eventDuration || "Sesuai rincian"} | Lokasi: ${briefToUse.eventLocation || "Kampus"}`;
    }
    fallbackDocs.summary = `Dokumen draft awal untuk kegiatan "${briefToUse.eventName}" disusun otomatis berbasis peran ${briefToUse.userRole}. Sesuai masukan kebutuhan utama: ${briefToUse.mainNeeds || "peralatan teknis"}.`;
    
    setGeneratedDocs(fallbackDocs);
    saveStateToStorage(fallbackDocs, briefToUse);

    if (!activeProjects.some(p => p.name === briefToUse.eventName)) {
      setActiveProjects(prev => [
        { name: briefToUse.eventName, type: briefToUse.eventType, date: briefToUse.eventDate },
        ...prev
      ]);
    }

    const updatedRegistry = {
      ...savedProjects,
      [briefToUse.eventName]: {
        brief: briefToUse,
        docs: fallbackDocs
      }
    };
    setSavedProjects(updatedRegistry);
    localStorage.setItem("sekreai_saved_projects_registry", JSON.stringify(updatedRegistry));

    setGenerationError(null);
    setApiError(null);
    setPageState("dashboard");
  };

  const availableDivisionsList = [
    "Acara",
    "Sekretariat",
    "Bendahara",
    "Konsumsi",
    "Perlengkapan",
    "Publikasi dan Dokumentasi",
    "Humas",
    "Keamanan dan Perizinan",
    "Sponsorship",
    "IT",
    "Liaison Officer"
  ];

  const outputChoicesList = [
    { value: "Proposal", label: "Proposal Draf Kegiatan" },
    { value: "Timeline", label: "Persiapan Timeline" },
    { value: "Jobdesk Divisi", label: "Pembagian Tugas/Jobdesk" },
    { value: "RAB Sederhana", label: "RAB (Estimasi Anggaran Sederhana)" },
    { value: "Outline LPJ", label: "Outline Pertanggungjawaban (LPJ)" },
    { value: "Event Health Score", label: "Event Health Score (Analisis Kesiapan)" },
    { value: "Emergency Checklist", label: "Emergency Prep & Prioritas" }
  ];

  const loadingStepsText = [
    "SekreAI sedang menganalisis detail brief acaramu...",
    "Merumuskan struktur administrasi ormawa Indonesia...",
    "Menyusun draf Proposal & latar belakang akademis kegiatan...",
    "Mengatur rentang waktu/timeline persiapan logistik...",
    "Membagi penugasan (jobdesk) spesifik divisi yang dicentang...",
    "Mengalkulasi draf anggaran belanja operasional & dana darurat 10%...",
    "Mengevaluasi kelayakan Event Health Score & mitigasi risiko...",
    "Mempersiapkan modul krisis keselamatan Emergency Mode...",
    "Memvalidasi berkas administratif secara final..."
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < loadingStepsText.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1800);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const saveStateToStorage = (doc: GeneratedDocuments, brief: EventBrief) => {
    try {
      localStorage.setItem("sekreai_current_brief", JSON.stringify(brief));
      localStorage.setItem("sekreai_generated_docs", JSON.stringify(doc));
    } catch (e) {}
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  useEffect(() => {
    if (!formValues.eventDate) {
      setFormValues(prev => ({
        ...prev,
        eventDate: "2026-06-15"
      }));
    }
  }, []);

  const handleLoadDemo = () => {
    setFormValues(demoEventBrief);
    setGeneratedDocs(demoGeneratedDocuments);
    saveStateToStorage(demoGeneratedDocuments, demoEventBrief);
    setSelectedDocTab("ringkasan");
    setPageState("dashboard");
    setValidationErrors({});
    setTouchedFields({});

    const updatedRegistry = {
      ...savedProjects,
      "Workshop Skill Digital untuk Mahasiswa Baru": {
        brief: demoEventBrief,
        docs: demoGeneratedDocuments
      }
    };
    setSavedProjects(updatedRegistry);
    localStorage.setItem("sekreai_saved_projects_registry", JSON.stringify(updatedRegistry));

    if (!activeProjects.some(p => p.name === "Workshop Skill Digital untuk Mahasiswa Baru")) {
      setActiveProjects(prev => [
        { name: "Workshop Skill Digital untuk Mahasiswa Baru", type: "Workshop", date: "15 Juni 2026" },
        ...prev
      ]);
    }

    triggerToast("Berhasil memuat contoh acara Workshop Skill Digital!");
  };

  const handleFieldChange = (field: keyof EventBrief, value: any) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value
    }));
    setTouchedFields(prev => ({
      ...prev,
      [field]: true
    }));
  };

  const handleToggleDivision = (divName: string) => {
    const list = [...formValues.selectedDivisions];
    const newList = list.includes(divName) ? list.filter((d) => d !== divName) : [...list, divName];
    setFormValues((prev) => ({
      ...prev,
      selectedDivisions: newList
    }));
    setTouchedFields(prev => ({
      ...prev,
      selectedDivisions: true
    }));
  };

  const handleToggleOutput = (outName: string) => {
    const list = [...formValues.selectedOutputs];
    const newList = list.includes(outName) ? list.filter((d) => d !== outName) : [...list, outName];
    setFormValues((prev) => ({
      ...prev,
      selectedOutputs: newList
    }));
    setTouchedFields(prev => ({
      ...prev,
      selectedOutputs: true
    }));
  };

  const handleGenerateDocuments = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    
    setApiError(null);
    setValidationErrors({});
    setGenerationError(null);

    if (!validateForm()) {
      triggerToast("Gagal: Mohon lengkapi seluruh kolom wajib bertanda merah!");
      return;
    }

    setIsLoading(true);
    setLoadingStep(0);

    try {
      const response = await fetch("/api/generate-docs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues)
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Gagal berkomunikasi dengan engine SekreAI.");
      }

      const rawResult = await response.json();
      const finalDocs = ensureAllSelectedDocsAreFilled(formValues, rawResult);
      setGeneratedDocs(finalDocs);
      saveStateToStorage(finalDocs, formValues);
      
      if (!activeProjects.some(p => p.name === formValues.eventName)) {
        setActiveProjects(prev => [
          { name: formValues.eventName, type: formValues.eventType, date: formValues.eventDate },
          ...prev
        ]);
      }

      const updatedRegistry = {
        ...savedProjects,
        [formValues.eventName]: {
          brief: formValues,
          docs: finalDocs
        }
      };
      setSavedProjects(updatedRegistry);
      localStorage.setItem("sekreai_saved_projects_registry", JSON.stringify(updatedRegistry));

      setSelectedDocTab("ringkasan");
      setPageState("dashboard");
      triggerToast("Dokumen acara berhasil ter-otomasi lewat SekreAI!");
    } catch (err: any) {
      console.error(err);
      const msg = err.message || "Gagal melakukan generate otomatis. Layanan Google Gemini tidak merespon.";
      setApiError(msg);
      setGenerationError({
        message: msg,
        brief: formValues
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearForm = () => {
    setFormValues({
      eventName: "",
      eventType: "Workshop",
      eventDescription: "",
      targetAudience: "",
      participantEstimate: "",
      eventDate: "2026-06-15",
      eventDuration: "",
      eventLocation: "",
      selectedDivisions: ["Acara", "Sekretariat", "Bendahara", "Konsumsi", "Perlengkapan"],
      userRole: "Sekretaris",
      budgetEstimate: "3000000",
      mainNeeds: "",
      toneStyle: "Formal kampus",
      preparationCondition: "Mulai persiapan",
      selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score"],
      electricityChecked: false
    });
    triggerToast("Formulir brief acara berhasil dibersihkan.");
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem("sekreai_saved_draft", JSON.stringify(formValues));
      localStorage.setItem("sekreai_current_brief", JSON.stringify(formValues));
      triggerToast("Draft berhasil disimpan sementara!");
    } catch (e) {
      triggerToast("Gagal menyimpan draft.");
    }
  };

  const handleSelectProject = (projName: string) => {
    setIsSidebarOpen(false);
    setTouchedFields({});
    let proj: SavedProject | undefined = savedProjects[projName];
    if (!proj) {
      const match = (Object.values(savedProjects) as SavedProject[]).find(
        p => p.brief?.eventName?.toLowerCase().trim() === projName.toLowerCase().trim()
      );
      if (match) {
        proj = match;
      }
    }

    if (proj) {
      setFormValues(proj.brief);
      setGeneratedDocs(proj.docs);
      saveStateToStorage(proj.docs, proj.brief);
      setSelectedDocTab("ringkasan");
      triggerToast(`Berhasil beralih ke proyek: ${projName}`);
      return;
    }

    if (projName.toLowerCase().includes("seminar nasional ai")) {
      setFormValues(demoSeminarEventBrief);
      setGeneratedDocs(demoSeminarGeneratedDocuments);
      saveStateToStorage(demoSeminarGeneratedDocuments, demoSeminarEventBrief);
      
      const updatedRegistry = {
        ...savedProjects,
        "Seminar Nasional AI & Masa Depan Pekerjaan": {
          brief: demoSeminarEventBrief,
          docs: demoSeminarGeneratedDocuments
        }
      };
      setSavedProjects(updatedRegistry);
      localStorage.setItem("sekreai_saved_projects_registry", JSON.stringify(updatedRegistry));
      setSelectedDocTab("ringkasan");
      triggerToast("Berhasil memuat contoh acara Seminar Nasional AI!");
    } else if (projName.toLowerCase().includes("workshop data science") || projName.toLowerCase().includes("workshop skill digital")) {
      handleLoadDemo();
    } else {
      const newBrief: EventBrief = {
        eventName: projName,
        eventType: projName.toLowerCase().includes("workshop") ? "Workshop" : projName.toLowerCase().includes("seminar") ? "Seminar" : "Lainnya",
        eventDescription: "",
        targetAudience: "",
        participantEstimate: "",
        eventDate: "",
        eventDuration: "",
        eventLocation: "",
        selectedDivisions: ["Acara", "Sekretariat", "Bendahara"],
        userRole: "Ketua Pelaksana",
        budgetEstimate: "",
        mainNeeds: "",
        toneStyle: "Formal kampus",
        preparationCondition: "Mulai persiapan",
        selectedOutputs: ["Proposal", "Timeline", "Jobdesk Divisi", "RAB Sederhana", "Event Health Score", "Emergency Checklist"]
      };
      setFormValues(newBrief);
      setGeneratedDocs(null);
      localStorage.setItem("sekreai_current_brief", JSON.stringify(newBrief));
      localStorage.setItem("sekreai_generated_docs", "null");
      setSelectedDocTab("ringkasan");
      triggerToast(`Menginisialisasi rancangan proyek baru: ${projName}`);
    }
  };

  const handleUpdateRabItem = (idx: number, field: keyof RabItem, value: any) => {
    if (!generatedDocs || !generatedDocs.rab) return;
    const updatedItems = [...generatedDocs.rab.items];
    const itemToUpdate = { ...updatedItems[idx] };
    
    if (field === "unitPrice") {
      itemToUpdate.unitPrice = value;
    } else if (field === "notes") {
      itemToUpdate.notes = value;
    } else if (field === "item") {
      itemToUpdate.item = value;
    } else if (field === "qty") {
      itemToUpdate.qty = value;
    }
    
    const matchNum = String(itemToUpdate.qty).match(/^[\d\.]+/);
    const numericQty = matchNum ? parseFloat(matchNum[0]) || 1 : 1;
    itemToUpdate.total = Math.round(numericQty * itemToUpdate.unitPrice);
    
    updatedItems[idx] = itemToUpdate;
    
    const totalEstimate = updatedItems.reduce((acc, it) => acc + it.total, 0);
    const emergencyFund = Math.round(totalEstimate * 0.1);
    
    const updatedDocs: GeneratedDocuments = {
      ...generatedDocs,
      rab: {
        ...generatedDocs.rab,
        items: updatedItems,
        totalEstimate,
        emergencyFund
      }
    };
    
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleAddTransaction = (tx: TransactionItem) => {
    if (!generatedDocs || !generatedDocs.rab) return;
    const currentTransactions = generatedDocs.rab.transactions || [];
    const updatedTransactions = [...currentTransactions, tx];
    
    const updatedDocs: GeneratedDocuments = {
      ...generatedDocs,
      rab: {
        ...generatedDocs.rab,
        transactions: updatedTransactions
      }
    };
    
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleDeleteTransaction = (id: string) => {
    if (!generatedDocs || !generatedDocs.rab) return;
    const currentTransactions = generatedDocs.rab.transactions || [];
    const updatedTransactions = currentTransactions.filter(tx => tx.id !== id);
    
    const updatedDocs: GeneratedDocuments = {
      ...generatedDocs,
      rab: {
        ...generatedDocs.rab,
        transactions: updatedTransactions
      }
    };
    
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleToggleTimelineItem = (idx: number) => {
    if (!generatedDocs || !generatedDocs.timeline) return;
    const updatedTimeline = [...generatedDocs.timeline];
    updatedTimeline[idx] = {
      ...updatedTimeline[idx],
      isDone: !updatedTimeline[idx].isDone
    };
    
    const updatedDocs: GeneratedDocuments = {
      ...generatedDocs,
      timeline: updatedTimeline
    };
    
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleToggleJobdeskTask = (divIdx: number, taskIdx: number) => {
    if (!generatedDocs || !generatedDocs.jobdesk) return;
    const updatedJobdesk = [...generatedDocs.jobdesk];
    const division = { ...updatedJobdesk[divIdx] };
    const tasks = [...division.tasks];
    
    const currentTask = tasks[taskIdx];
    let updatedTask: { text: string; isCompleted: boolean };
    if (typeof currentTask === "string") {
      updatedTask = { text: currentTask, isCompleted: true };
    } else {
      updatedTask = { ...currentTask, isCompleted: !currentTask.isCompleted };
    }
    
    tasks[taskIdx] = updatedTask;
    division.tasks = tasks;
    updatedJobdesk[divIdx] = division;
    
    const updatedDocs: GeneratedDocuments = {
      ...generatedDocs,
      jobdesk: updatedJobdesk
    };
    
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleUpdateProposal = (field: string, value: any) => {
    if (!generatedDocs || !generatedDocs.proposal) return;
    const updatedProposal = { ...generatedDocs.proposal, [field]: value };
    const updatedDocs: GeneratedDocuments = { ...generatedDocs, proposal: updatedProposal };
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleUpdateLpj = (field: string, value: any) => {
    if (!generatedDocs || !generatedDocs.lpj) return;
    const updatedLpj = { ...generatedDocs.lpj, [field]: value };
    const updatedDocs: GeneratedDocuments = { ...generatedDocs, lpj: updatedLpj };
    setGeneratedDocs(updatedDocs);
    saveStateToStorage(updatedDocs, formValues);
  };

  const handleExportWord = () => {
    if (!generatedDocs) return;
    
    let tabLabel = "Ringkasan";
    let htmlContent = "";

    if (selectedDocTab === "ringkasan") {
      tabLabel = "Ringkasan Eksekutif";
      htmlContent = `
        <div class="highlight-box">
          <p class="highlight-title">ULASAN RINGKASAN KEGIATAN</p>
          <p>${generatedDocs.summary.replace(/\n/g, "<br>")}</p>
        </div>
        <h2>Detail Identitas Kegiatan</h2>
        <table>
          <tr><th>Nama Acara</th><td>${formValues.eventName}</td></tr>
          <tr><th>Jenis Acara</th><td>${formValues.eventType}</td></tr>
          <tr><th>Target Sasaran</th><td>${formValues.targetAudience}</td></tr>
          <tr><th>Estimasi Peserta</th><td>${formValues.participantEstimate || "100"} Orang</td></tr>
          <tr><th>Durasi & Lokasi</th><td>${formValues.eventDuration} | ${formValues.eventLocation}</td></tr>
          <tr><th>Divisi Terlibat</th><td>${formValues.selectedDivisions.join(", ")}</td></tr>
        </table>
      `;
    } else if (selectedDocTab === "proposal" && generatedDocs.proposal) {
      tabLabel = "Proposal Kegiatan";
      const p = generatedDocs.proposal;
      const signaturesHtml = `
        <br><br>
        <h2 style="text-align: center; border: none; margin-top: 30pt;">LEMBAR PENGESAHAN</h2>
        <table style="width: 100%; border: none; margin-top: 15pt;">
          <tr>
            <td style="width: 50%; text-align: center; border: none; padding: 10px;">
              <p style="font-weight: bold; margin-bottom: 50pt;">Ketua Pelaksana,</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${p.signatureKetua || "Andi Setiawan"}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIM. ${p.signatureNimKetua || "230101001"}</p>
            </td>
            <td style="width: 50%; text-align: center; border: none; padding: 10px;">
              <p style="font-weight: bold; margin-bottom: 50pt;">Sekretaris,</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${p.signatureSekretaris || "Budi Utomo"}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIM. ${p.signatureNimSekretaris || "230101002"}</p>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="text-align: center; border: none; padding-top: 20pt;">
              <p style="font-weight: bold; margin-bottom: 2pt;">Mengetahui/Menyetujui,</p>
              <p style="font-weight: bold; color: #555555; font-size: 9.5pt; margin-bottom: 50pt;">Pembina Organisasi</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${p.signaturePembina || "Dr. Ir. H. M. Zainal Arifin, M.T."}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIP. ${p.signatureNipPembina || "197508122003121001"}</p>
            </td>
          </tr>
        </table>
      `;

      htmlContent = `
        <h1>PROPOSAL KEGIATAN: ${p.judul}</h1>
        <h2>I. LATAR BELAKANG</h2>
        <div>${p.latarBelakang}</div>
        
        <h2>II. NAMA & TEMA KEGIATAN</h2>
        <p>Nama: ${p.namaKegiatan || formValues.eventName}</p>
        <p>Tema: ${p.temaKegiatan || "-"}</p>

        <h2>III. TUJUAN KEGIATAN</h2>
        <ul>
          ${p.tujuanKegiatan.map(t => `<li>${t}</li>`).join("")}
        </ul>

        <h2>IV. SASARAN PESERTA & BENTUK KEGIATAN</h2>
        <p>Bentuk Kegiatan: ${p.bentukKegiatan}</p>
        <p>Sasaran Peserta: ${p.sasaranPeserta}</p>

        <h2>V. WAKTU DAN TEMPAT PELAKSANAAN</h2>
        <p>Waktu pelaksanaan: ${p.waktuTempat || formValues.eventDate}</p>

        <h2>VI. SUSUNAN ACARA SINGKAT (RUNDOWN)</h2>
        <ul>
          ${p.susunanAcaraSingkat.map(r => `<li>${r}</li>`).join("")}
        </ul>

        <h2>VII. PENUTUP</h2>
        <div>${p.penutup}</div>

        ${signaturesHtml}
      `;
    } else if (selectedDocTab === "timeline" && generatedDocs.timeline) {
      tabLabel = "Timeline & Rencana Kerja";
      htmlContent = `
        <h2>Timeline & Rencana Kerja Panitia</h2>
        <table>
          <thead>
            <tr>
              <th>Periode/Tanggal</th>
              <th>Divisi Penanggung Jawab</th>
              <th>Agenda Tugas dan Pekerjaan</th>
              <th>Prioritas</th>
            </tr>
          </thead>
          <tbody>
            ${generatedDocs.timeline.map(item => `
              <tr>
                <td><b>${item.period}</b></td>
                <td>${item.division}</td>
                <td>${item.task}</td>
                <td><span class="badge">${item.priority}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else if (selectedDocTab === "jobdesk" && generatedDocs.jobdesk) {
      tabLabel = "Jobdesk Kepanitiaan";
      htmlContent = `
        <h2>Rincian Deskripsi Kerja (Jobdesk) Per Divisi</h2>
        ${generatedDocs.jobdesk.map(item => `
          <h3>DIVISI: ${item.divisionName.toUpperCase()}</h3>
          <p><b>Deskripsi Tanggung Jawab:</b> ${item.responsibility}</p>
          <p><b>Daftar Tugas Utama:</b></p>
          <ul>
            ${item.tasks.map(t => `<li>${typeof t === 'string' ? t : t.text}</li>`).join("")}
          </ul>
          <p><b>Deliverables (Keluaran Berkas):</b> ${item.deliverables?.join(", ") || "-"}</p>
          <hr style="border-top:1px dashed #cccccc; margin: 12pt 0;"/>
        `).join("")}
      `;
    } else if (selectedDocTab === "rab" && generatedDocs.rab) {
      tabLabel = "Rancangan Anggaran Belanja (RAB)";
      const r = generatedDocs.rab;
      htmlContent = `
        <h2>Rincian Rencana Anggaran Belanja (RAB)</h2>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Item Anggaran / Kebutuhan</th>
              <th>Kuantitas (Sifat)</th>
              <th>Harga Satuan</th>
              <th>Total Anggaran</th>
            </tr>
          </thead>
          <tbody>
            ${r.items.map(item => `
              <tr>
                <td>${item.no}</td>
                <td>${item.item}</td>
                <td>${item.qty}</td>
                <td>Rp ${item.unitPrice.toLocaleString('id-ID')}</td>
                <td><b>Rp ${item.total.toLocaleString('id-ID')}</b></td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <div class="highlight-box">
          <p class="highlight-title">REKAPITULASI DANA KEGIATAN</p>
          <p>• Total Pengeluaaran Bersih: <b>Rp ${r.totalEstimate.toLocaleString('id-ID')}</b></p>
          <p>• Alokasi Dana Darurat Sedia (10%): <b>Rp ${r.emergencyFund.toLocaleString('id-ID')}</b></p>
          <p>• Catatan Tambahan: ${r.notes}</p>
        </div>

        <h3>Rekomendasi Manajemen Keuangan</h3>
        <ul>
          ${r.suggestions?.map(s => `<li>${s}</li>`).join("") || "<li>Lakukan pembayaran bertahap untuk vendor utama.</li>"}
        </ul>

        ${r.transactions && r.transactions.length > 0 ? `
          <h2>Realisasi Arus Kas (Buku Kas Umum)</h2>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Keterangan Transaksi</th>
                <th>Kategori</th>
                <th>Jenis</th>
                <th>Nominal</th>
              </tr>
            </thead>
            <tbody>
              ${r.transactions.map(tx => `
                <tr>
                  <td>${tx.date}</td>
                  <td>${tx.description}</td>
                  <td>${tx.category}</td>
                  <td>${tx.type === "in" ? "Masuk" : "Keluar"}</td>
                  <td><b>Rp ${tx.amount.toLocaleString('id-ID')}</b></td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          <div class="highlight-box">
            <p class="highlight-title">REKAPITULASI REALISASI KAS</p>
            <p>• Total Kas Masuk (Pemasukan): <b>Rp ${r.transactions.filter(tx => tx.type === "in").reduce((sum, tx) => sum + tx.amount, 0).toLocaleString('id-ID')}</b></p>
            <p>• Total Kas Keluar (Pengeluaran): <b>Rp ${r.transactions.filter(tx => tx.type === "out").reduce((sum, tx) => sum + tx.amount, 0).toLocaleString('id-ID')}</b></p>
            <p>• Sisa Saldo Kas Terakhir: <b>Rp ${(r.transactions.filter(tx => tx.type === "in").reduce((sum, tx) => sum + tx.amount, 0) - r.transactions.filter(tx => tx.type === "out").reduce((sum, tx) => sum + tx.amount, 0)).toLocaleString('id-ID')}</b></p>
          </div>
        ` : ""}
      `;
    } else if (selectedDocTab === "lpj" && generatedDocs.lpj) {
      tabLabel = "Draf Evaluasi LPJ";
      const l = generatedDocs.lpj;
      const signaturesHtml = `
        <br><br>
        <h2 style="text-align: center; border: none; margin-top: 30pt;">LEMBAR PENGESAHAN</h2>
        <table style="width: 100%; border: none; margin-top: 15pt;">
          <tr>
            <td style="width: 50%; text-align: center; border: none; padding: 10px;">
              <p style="font-weight: bold; margin-bottom: 50pt;">Ketua Pelaksana,</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${l.signatureKetua || "Andi Setiawan"}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIM. ${l.signatureNimKetua || "230101001"}</p>
            </td>
            <td style="width: 50%; text-align: center; border: none; padding: 10px;">
              <p style="font-weight: bold; margin-bottom: 50pt;">Sekretaris,</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${l.signatureSekretaris || "Budi Utomo"}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIM. ${l.signatureNimSekretaris || "230101002"}</p>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="text-align: center; border: none; padding-top: 20pt;">
              <p style="font-weight: bold; margin-bottom: 2pt;">Mengetahui/Menyetujui,</p>
              <p style="font-weight: bold; color: #555555; font-size: 9.5pt; margin-bottom: 50pt;">Pembina Organisasi</p>
              <p style="font-weight: bold; text-decoration: underline; margin-bottom: 2pt;">${l.signaturePembina || "Dr. Ir. H. M. Zainal Arifin, M.T."}</p>
              <p style="font-size: 9.5pt; color: #555555; margin: 0;">NIP. ${l.signatureNipPembina || "197508122003121001"}</p>
            </td>
          </tr>
        </table>
      `;

      htmlContent = `
        <h1>${l.coverTitle}</h1>
        <h2>1. Latar Belakang Evaluasi LPJ</h2>
        <div>${l.latarBelakang}</div>
        
        <h2>2. Realisasi Pelaksanaan Acara</h2>
        <div>${l.realisasiKegiatan}</div>

        <h2>3. Evaluasi Umum Acara</h2>
        <div>${l.evaluasiAcara}</div>

        <h2>4. Kendala Lapangan</h2>
        <ul>
          ${l.kendala.map(k => `<li>${k}</li>`).join("")}
        </ul>

        <h2>5. Solusi & Rekomendasi Teruji</h2>
        <ul>
          ${l.solusiRekomendasi.map(s => `<li>${s}</li>`).join("")}
        </ul>

        <h2>6. Penutup</h2>
        <div>${l.penutup}</div>

        ${signaturesHtml}
      `;
    } else if (selectedDocTab === "healthScore" && generatedDocs.healthScore) {
      tabLabel = "Analisis Kelayakan Event";
      const h = generatedDocs.healthScore;
      htmlContent = `
        <h2>Hasil Analisis Kelayakan & Kesiapan Event (Event Health)</h2>
        <div class="highlight-box">
          <p class="highlight-title">SKOR KESELURUHAN KESIAPAN: ${h.scoreOverall}%</p>
          <p>Konsep Skenario: ${h.scoreKonsep}% | Teknis & Logistik: ${h.scoreTeknis}% | Divisi Teamwork: ${h.scoreDivisi}%</p>
          <p>Status Risiko Kepanitiaan: <b>${h.risksRating}</b></p>
        </div>

        <h3>Kelebihan Konsep Acara</h3>
        <ul>
          ${h.strengths.map(s => `<li>${s}</li>`).join("")}
        </ul>

        <h3>Potensi Ancaman & Risiko</h3>
        <ul>
          ${h.potentialRisks.map(r => `<li>${r}</li>`).join("")}
        </ul>

        <h3>Langkah Urgent Selanjutnya (Next Steps)</h3>
        <ul>
          ${h.nextSteps.map(n => `<li>${n}</li>`).join("")}
        </ul>
      `;
    } else if (selectedDocTab === "emergencyMode" && generatedDocs.emergencyMode) {
      tabLabel = "Mitigasi Darurat";
      const em = generatedDocs.emergencyMode;
      htmlContent = `
        <h2>Sistem Mitigasi Darurat (H-3 Rapid Execution)</h2>
        
        <h3>Top 5 Prioritas Utama</h3>
        <ol>
          ${em.topPriorities.map(p => `<li>${p}</li>`).join("")}
        </ol>

        <h3>Berkas yang Harus Selesai Hari Ini</h3>
        <ul>
          ${em.filesFinalized.map(f => `<li>${f}</li>`).join("")}
        </ul>

        <h3>Rencana Tindakan Harian (Day-by-Day)</h3>
        <table>
          <thead>
            <tr>
              <th>Hari / Waktu</th>
              <th>Tindakan Operasional</th>
            </tr>
          </thead>
          <tbody>
            ${em.actionPlanDays.map(p => `
              <tr>
                <td><b>${p.day}</b></td>
                <td>${p.action}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }

    const tabLabelToUse = tabLabel;
    const fileBase = `SekreAI_${selectedDocTab}_${formValues.eventName.replace(/\s+/g, "_")}`;
    exportToWord(formValues, tabLabelToUse, htmlContent, fileBase);
    triggerToast(`Sukses mengekstrak dokumen ${tabLabel} ke format Microsoft Word (.doc)`);
  };

  const handleExportPDF = () => {
    if (!generatedDocs) return;
    let tabLabel = "Ringkasan";
    if (selectedDocTab === "ringkasan") tabLabel = "Ringkasan Eksekutif";
    else if (selectedDocTab === "proposal") tabLabel = "Proposal Kegiatan";
    else if (selectedDocTab === "timeline") tabLabel = "Timeline Kerja";
    else if (selectedDocTab === "jobdesk") tabLabel = "Daftar Jobdesk Divisi";
    else if (selectedDocTab === "rab") tabLabel = "Rencana Anggaran Belanja (RAB)";
    else if (selectedDocTab === "lpj") tabLabel = "Evaluasi LPJ Acara";
    else if (selectedDocTab === "healthScore") tabLabel = "Analisis Kesiapan Event Health";
    else if (selectedDocTab === "emergencyMode") tabLabel = "Prioritas Mitigasi Darurat";

    exportToPDF(formValues, tabLabel, generatedDocs, selectedDocTab);
    triggerToast(`Sukses mencetak ${tabLabel} ke format PDF A4!`);
  };

  const handleExportHtmlForFigma = () => {
    const originalElement = document.getElementById("sleek-dashboard-wrapper");
    if (!originalElement) {
      triggerToast("Dashboard tidak ditemukan.");
      return;
    }

    // Clone the element to avoid modifying the active DOM
    const clonedElement = originalElement.cloneNode(true) as HTMLElement;

    const getGapInPx = (gapStr: string): number => {
      if (!gapStr || gapStr === "normal") return 16;
      const num = parseFloat(gapStr);
      if (isNaN(num)) return 16;
      if (gapStr.includes("rem")) return num * 16;
      if (gapStr.includes("em")) return num * 16;
      return num;
    };

    // Helper to recursively inline computed styles
    const inlineComputedStyles = (src: HTMLElement, dest: HTMLElement) => {
      const computed = window.getComputedStyle(src);
      const tagName = src.tagName.toLowerCase();
      
      // Basic layout and spacing styles to copy
      const styleProps = [
        "display", "flex-direction", "flex-wrap", "flex-grow", "flex-shrink", "flex-basis",
        "justify-content", "align-items", "align-self", "gap", "row-gap", "column-gap",
        "position", "top", "right", "bottom", "left", "z-index",
        "margin-top", "margin-right", "margin-bottom", "margin-left",
        "padding-top", "padding-right", "padding-bottom", "padding-left",
        "background-color", "color", "font-family", "font-size", "font-weight", "line-height",
        "letter-spacing", "text-align", "text-transform", "text-decoration",
        "border-top-width", "border-top-style", "border-top-color",
        "border-right-width", "border-right-style", "border-right-color",
        "border-bottom-width", "border-bottom-style", "border-bottom-color",
        "border-left-width", "border-left-style", "border-left-color",
        "border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius",
        "box-shadow", "opacity", "overflow", "text-overflow", "white-space"
      ];

      for (const prop of styleProps) {
        const value = computed.getPropertyValue(prop);
        if (value) {
          dest.style.setProperty(prop, value);
        }
      }

      // Convert display grid to display flex for Figma (Auto Layout support)
      let display = computed.getPropertyValue("display");
      let numCols = 0;
      let gapVal = computed.getPropertyValue("gap") || "16px";
      
      if (display === "grid") {
        dest.style.setProperty("display", "flex");
        dest.style.setProperty("flex-wrap", "wrap");
        dest.style.setProperty("flex-direction", "row");
        
        const colsVal = computed.getPropertyValue("grid-template-columns");
        if (colsVal && colsVal !== "none") {
          numCols = colsVal.split(/\s+/).filter(v => v !== "none" && v !== "").length;
        }
      }

      // Copy width and height for non-inline elements
      if (display !== "inline" || tagName === "svg" || tagName === "img") {
        const w = computed.getPropertyValue("width");
        const h = computed.getPropertyValue("height");
        if (w) dest.style.setProperty("width", w);
        if (h) dest.style.setProperty("height", h);
      }

      // SVG specific presentation styles
      if (tagName === "svg") {
        const svgProps = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"];
        for (const prop of svgProps) {
          const value = computed.getPropertyValue(prop);
          if (value) {
            dest.style.setProperty(prop, value);
          }
        }
      }

      // Process children recursively
      const srcChildren = Array.from(src.children) as HTMLElement[];
      const destChildren = Array.from(dest.children) as HTMLElement[];
      for (let i = 0; i < srcChildren.length; i++) {
        const childSrc = srcChildren[i];
        const childDest = destChildren[i];
        if (childDest) {
          // If parent was a grid, apply width constraints on children via flex-basis
          if (numCols > 1) {
            childDest.style.setProperty("flex-grow", "1");
            childDest.style.setProperty("flex-shrink", "1");
            const gapPx = getGapInPx(gapVal);
            const sub = ((numCols - 1) * gapPx) / numCols;
            childDest.style.setProperty("flex-basis", `calc(${100 / numCols}% - ${sub}px)`);
          }
          
          inlineComputedStyles(childSrc, childDest);
        }
      }
    };

    // Run the style inlining process
    inlineComputedStyles(originalElement, clonedElement);

    const fullHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>SekreAI Dashboard Figma Mockup</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <style>
    body {
      margin: 0;
      padding: 0;
      background: #f9fafb;
      font-family: 'Inter', 'Space Grotesk', sans-serif;
    }
  </style>
</head>
<body style="height: 100vh; overflow: hidden; font-family: 'Inter', sans-serif;">
  ${clonedElement.outerHTML}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SekreAI_Dashboard_Figma_Export.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast("Berhasil mengunduh HTML dashboard untuk Figma!");
  };

  const handleCopyCurrentTabContent = () => {
    let textToCopy = "";
    
    if (selectedDocTab === "ringkasan" && generatedDocs) {
      textToCopy = `RINGKASAN KEGIATAN\nNama Acara: ${formValues.eventName}\nTarget: ${formValues.targetAudience}\nLokasi: ${formValues.eventLocation}\n\n${generatedDocs.summary}`;
    } else if (selectedDocTab === "proposal" && generatedDocs?.proposal) {
      const prop = generatedDocs.proposal;
      textToCopy = `I. JUDUL PROPOSAL\n${prop.judul}\n\nII. LATAR BELAKANG\n${prop.latarBelakang}\n\nIII. NAMA KEGIATAN\n${prop.namaKegiatan}\n\nIV. TEMA KEGIATAN\n${prop.temaKegiatan}\n\nV. TUJUAN KEGIATAN\n${prop.tujuanKegiatan.map((t, i) => `${i+1}. ${t}`).join("\n")}\n\nVI. PELAKSANAAN\nSasaran: ${prop.sasaranPeserta}\nBentuk: ${prop.bentukKegiatan}\nWaktu & Tempat: ${prop.waktuTempat}\n\nVII. RUNNDOWN SINGKAT\n${prop.susunanAcaraSingkat.join("\n")}\n\nVIII. PENUTUP\n${prop.penutup}`;
    } else if (selectedDocTab === "timeline" && generatedDocs?.timeline) {
      textToCopy = `TIMELINE PERSIAPAN KEGIATAN\n\n` + generatedDocs.timeline.map((item) => `[${item.period}] (Prioritas: ${item.priority}) - Divisi: ${item.division}\nTugas: ${item.task}`).join("\n\n");
    } else if (selectedDocTab === "jobdesk" && generatedDocs?.jobdesk) {
      textToCopy = `JOBDESCRIPTION PANITIA DIVISI\n\n` + generatedDocs.jobdesk.map((div) => `Kordinator Divisi: ${div.divisionName}\nTanggung Jawab Utama: ${div.responsibility}\n\nTugas:\n${div.tasks.map(t => `- ${typeof t === 'string' ? t : t.text}`).join("\n")}\n\nKoordinasi: ${div.coordination}\nWaspada: ${div.watchOut}`).join("\n\n");
    } else if (selectedDocTab === "rab" && generatedDocs?.rab) {
      const r = generatedDocs.rab;
      textToCopy = `RANCANGAN ANGGARAN BIAYA (RAB) ${formValues.eventName.toUpperCase()}\n\n` + 
        r.items.map(item => `${item.no}. ${item.item} | Qty: ${item.qty} | Harga: Rp ${item.unitPrice.toLocaleString('id-ID')} | Total: Rp ${item.total.toLocaleString('id-ID')}\nCatatan: ${item.notes}`).join("\n\n") +
        `\n\nTotal Belanja Acara: Rp ${r.totalEstimate.toLocaleString('id-ID')}` +
        `\nDana Cadangan Darurat (10%): Rp ${r.emergencyFund.toLocaleString('id-ID')}` +
        `\nCatatan Khusus Bendahara: ${r.notes}`;
    } else if (selectedDocTab === "lpj" && generatedDocs?.lpj) {
      const l = generatedDocs.lpj;
      textToCopy = `${l.coverTitle}\n\nLATAR BELAKANG EVALUASI\n${l.latarBelakang}\n\nREALISASI ACARA\n${l.realisasiKegiatan}\n\nEVALUASI UMUM\n${l.evaluasiAcara}\n\nKENDALA OPERASIONAL\n${l.kendala.map(k => `- ${k}`).join("\n")}\n\nSOLUSI & REKOMENDASI PERIODE BERIKUT\n${l.solusiRekomendasi.map(s => `- ${s}`).join("\n")}\n\nKATEGORI ANGGARAN & DOKUMENTASI\n${l.realisasiAnggaranNotes}\n\n${l.dokumentasiNotes}`;
    } else if (selectedDocTab === "healthScore" && generatedDocs?.healthScore) {
      const h = generatedDocs.healthScore;
      textToCopy = `EVENT HEALTH SCORE ANALYSIS: ${h.scoreOverall}/100\nKematangan Konsep: ${h.scoreKonsep}\nKesiapan Teknis: ${h.scoreTeknis}\nTingkat Risiko: ${h.risksRating}\n\nKEUNGGULAN KONSEP\n${h.strengths.map(s => `- ${s}`).join("\n")}\n\nINFORMASI YANG MASIH KURANG\n${h.missingInfo.map(m => `- ${m}`).join("\n")}\n\nRISIKO POTENSIAL\n${h.potentialRisks.map(p => `- ${p}`).join("\n")}\n\nLANGKAH LANJUTAN\n${h.nextSteps.map(n => `- ${n}`).join("\n")}`;
    } else if (selectedDocTab === "emergencyMode" && generatedDocs?.emergencyMode) {
      const em = generatedDocs.emergencyMode;
      textToCopy = `EMERGENCY PREPARATION MODE & CHECKLIST\n\nTOP 5 PRIORITAS UTAMA\n${em.topPriorities.map((p, i) => `${i+1}. ${p}`).join("\n")}\n\nBERKAS HARUS SELESAI BESOK PAGI\n${em.filesFinalized.map(f => `- ${f}`).join("\n")}\n\nRENCANA AKSI HARIAN (DAY-BY-DAY)\n${em.actionPlanDays.map(d => `${d.day}: ${d.action}`).join("\n")}`;
    }

    navigator.clipboard.writeText(textToCopy);
    setCopiedState(true);
    triggerToast("Berhasil disalin ke clipboard!");
    setTimeout(() => {
      setCopiedState(false);
    }, 2000);
  };

  const handleDownloadTxt = () => {
    if (!generatedDocs) return;
    
    let docTitle = `SekreAI_Dokumen_${formValues.eventName.replace(/\s+/g, "_")}.txt`;
    let fileContent = `====================================================\n`;
    fileContent += `                 SEKREAI EXPORT                      \n`;
    fileContent += `====================================================\n`;
    fileContent += `Nama Acara  : ${formValues.eventName}\n`;
    fileContent += `Jenis Acara : ${formValues.eventType}\n`;
    fileContent += `Tanggal     : ${formValues.eventDate}\n`;
    fileContent += `Generated   : ${generatedDocs.generatedAt}\n`;
    fileContent += `User Role   : ${formValues.userRole}\n`;
    fileContent += `====================================================\n\n`;

    fileContent += `1. RINGKASAN ACARA\n${generatedDocs.summary}\n\n`;

    if (generatedDocs.proposal) {
      const p = generatedDocs.proposal;
      fileContent += `2. PROPOSAL KEGIATAN\n- Judul: ${p.judul}\n- Latar Belakang: ${p.latarBelakang}\n- Target: ${p.sasaranPeserta}\n- Rundown Singkat:\n${p.susunanAcaraSingkat.map(r => `  * ${r}`).join("\n")}\n\n`;
    }

    if (generatedDocs.timeline) {
      fileContent += `3. TIMELINE KERJA\n`;
      generatedDocs.timeline.forEach(t => {
        fileContent += `- [${t.period}] (${t.priority}) Divisi: ${t.division} -> Tugas: ${t.task}\n`;
      });
      fileContent += `\n`;
    }

    if (generatedDocs.jobdesk) {
      fileContent += `4. JOBDESK DIVISI PANITIA\n`;
      generatedDocs.jobdesk.forEach(j => {
        fileContent += `* Divisi: ${j.divisionName}\n  Tanggung Jawab: ${j.responsibility}\n  Tugas:\n${j.tasks.map(t => `  - ${typeof t === 'string' ? t : t.text}`).join("\n")}\n`;
      });
      fileContent += `\n`;
    }

    if (generatedDocs.rab) {
      const r = generatedDocs.rab;
      fileContent += `5. RANCANGAN ANGGARAN BELANJA (RAB)\n`;
      r.items.forEach(item => {
        fileContent += `  No.${item.no} ${item.item} | Qty: ${item.qty} | Harga Satuan: ${item.unitPrice} | Total: ${item.total}\n`;
      });
      fileContent += `\nTotal Belanja Bersih: Rp ${r.totalEstimate.toLocaleString('id-ID')}\nAlokasi Dana Darurat (10%): Rp ${r.emergencyFund.toLocaleString('id-ID')}\nCatatan: ${r.notes}\n\n`;
    }

    if (generatedDocs.healthScore) {
      const h = generatedDocs.healthScore;
      fileContent += `6. ANALISIS KELAYAKAN ACARA (EVENT HEALTH)\n- Score: ${h.scoreOverall}/100\n- Status Risiko: ${h.risksRating}\n- Keunggulan:\n${h.strengths.map(s => `  * ${s}`).join("\n")}\n- Langkah Urgent Berikutnya:\n${h.nextSteps.map(n => `  * ${n}`).join("\n")}\n\n`;
    }

    const element = document.createElement("a");
    const file = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = docTitle;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerToast("Unduh dokumen format .txt berhasil dikerjakan!");
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen text-slate-800 font-sans flex flex-col" id="app-wrapper">
      
      {/* Toast Message Display */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white rounded-xl px-5 py-3 shadow-xl flex items-center space-x-3 text-sm font-medium"
            id="toast"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GUIDED DEMO SCENARIO OVERLAY */}
      <AnimatePresence>
        {showDemoScenario && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center space-x-3 text-indigo-600">
                <div className="p-2 bg-indigo-50 rounded-xl">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-slate-955">Skenario Demo</h3>
              </div>

              <div className="space-y-3 leading-relaxed text-sm text-slate-600">
                <p>
                  Kamu adalah <strong className="text-slate-900">sekretaris panitia acara workshop kampus</strong>. Acara akan berlangsung dalam <span className="underline decoration-indigo-500 font-extrabold text-slate-905">10 hari</span>, tetapi proposal, timeline, jobdesk, dan RAB belum rapi.
                </p>
                <p>
                  Lihat bagaimana <strong className="text-slate-900">SekreAI</strong> membantu mengubah brief sederhana menjadi workspace acara yang lengkap, terstruktur, dan siap pakai secara instan!
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 text-xs text-slate-500 space-y-1">
                <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-wider font-mono">TARGET ACARA:</span>
                <p className="font-bold text-indigo-700">Workshop Skill Digital untuk Mahasiswa Baru</p>
                <p className="text-slate-600 font-medium">Materi: Google Suite, Productivity Prompt AI, Dokumen Kolaboratif, dsb.</p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDemoScenario(false)}
                  className="flex-1 py-2.5 px-4 text-xs font-bold text-slate-505 hover:bg-slate-100 rounded-xl transition-all border border-slate-200 cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDemoScenario(false);
                    handleLoadDemo();
                  }}
                  className="flex-1 py-2.5 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Mulai Demo</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Routing Views */}
      {pageState === "landing" && (
        <LandingPage 
          onStart={() => setPageState("form")}
          onLoadDemo={() => setShowDemoScenario(true)}
        />
      )}

      {/* Event Brief Form Page */}
      {pageState === "form" && (
        <FormSection
          formValues={formValues}
          validationErrors={validationErrors}
          touchedFields={touchedFields}
          apiError={apiError}
          availableDivisionsList={availableDivisionsList}
          outputChoicesList={outputChoicesList}
          handleFieldChange={handleFieldChange}
          handleToggleDivision={handleToggleDivision}
          handleToggleOutput={handleToggleOutput}
          handleClearForm={handleClearForm}
          handleSaveDraft={handleSaveDraft}
          handleLoadDemo={handleLoadDemo}
          handleFillTemplateBrief={handleFillTemplateBrief}
          handleGenerateDocuments={handleGenerateDocuments}
          setPageState={setPageState}
        />
      )}

      {/* Generating/Loading View overlay styled like campus portal */}
      {isLoading && (
        <div className="fixed inset-0 z-[110] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4" id="loading-overlay">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl text-center border border-slate-100 space-y-6"
          >
            <div className="relative w-20 h-20 mx-auto">
              <div className="relative w-20 h-20 rounded-full border-t-4 border-indigo-600 border-r-4 border-transparent animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-955">Menyusun Berkas Ormawa...</h3>
              <p className="text-xs text-slate-500">Mohon bersabar, AI Sekretaris sedang mengevaluasi data anggaran dan logoritmik kegiatan Anda.</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 relative overflow-hidden" id="loading-step-box">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block text-left mb-1">PROGRES PENYUSUNAN</span>
              <p className="text-xs text-slate-700 text-left font-medium line-clamp-1 h-5">{loadingStepsText[loadingStep]}</p>
              
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: `${((loadingStep + 1) / loadingStepsText.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-indigo-600 h-full rounded-full"
                />
              </div>
            </div>

            <p className="text-[10px] text-slate-400 font-mono italic">Membaca detail: "{formValues.eventName || "Acara Kampus"}" [{formValues.toneStyle}]</p>
          </motion.div>
        </div>
      )}

      {/* SLEEK INTERFACE DASHBOARD WORKSPACE */}
      {pageState === "dashboard" && generatedDocs && (
        <div className="flex h-screen bg-[#F9FAFB] text-slate-800 font-sans overflow-hidden" id="sleek-dashboard-wrapper">
          
          {/* Mobile sidebar overlay Backdrop */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 z-40 bg-slate-955/40 backdrop-blur-xs md:hidden" 
              onClick={() => setIsSidebarOpen(false)}
              id="sidebar-overlay"
            />
          )}

          {/* Main Aside Navigation Menu */}
          <aside 
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 shrink-0 md:static md:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`} 
            id="sleek-sidebar"
          >
            <div className="p-6 border-b border-slate-150">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPageState("landing")}>
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md shadow-indigo-100">
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  </div>
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">Sekre<span className="text-indigo-600">AI</span></span>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto" id="sleek-sidebar-nav">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">PROYEK AKTIF KAMPUS</div>
              
              {activeProjects.map((proj, i) => {
                const isCurrent = formValues.eventName.trim().toLowerCase() === proj.name.trim().toLowerCase();
                return (
                  <button 
                    key={i} 
                    onClick={() => handleSelectProject(proj.name)}
                    className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium tracking-tight transition-colors ${
                      isCurrent 
                        ? "bg-indigo-50 text-indigo-700 font-bold border-l-4 border-indigo-600" 
                        : "text-slate-650 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="p-1 rounded bg-slate-100 shrink-0">
                      <BookOpen className="w-3.5 h-3.5 text-slate-505" />
                    </div>
                    <span className="truncate">{proj.name}</span>
                  </button>
                );
              })}

              <div className="pt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2 font-mono">PANEL INTEGRASI</div>
              <button 
                id="btn-sidebar-new-doc"
                onClick={() => {
                  setPageState("form");
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-slate-650 hover:bg-indigo-50 hover:text-indigo-707 rounded-lg transition-colors text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5 text-indigo-500" />
                <span>Buat Baru / Ubah Brief</span>
              </button>
              <button 
                id="btn-sidebar-history"
                onClick={() => {
                  triggerToast("Riwayat lokal tersimpan otomatis pada browser lokal.");
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors text-xs"
              >
                <History className="w-3.5 h-3.5" />
                <span>Riwayat Generate</span>
              </button>
              <button 
                id="btn-sidebar-settings"
                onClick={() => {
                  triggerToast("Akun default mahasiswa aktif. Config disetting global.");
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors text-xs"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Pengaturan</span>
              </button>
            </nav>

            <div className="p-4 border-t border-slate-150" id="sleek-user-panel">
              <div className="bg-slate-55 rounded-xl p-3 flex items-center gap-3 border border-slate-200/50">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-707 font-bold text-xs uppercase shadow-inner shrink-0">
                  {formValues.userRole.substring(0, 2)}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">Andi Setiawan</p>
                  <p className="text-[10px] text-slate-500 truncate font-medium">{formValues.userRole}</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main workspace layout content stream */}
          <main className="flex-1 flex flex-col h-full overflow-hidden" id="sleek-main-viewport">
            
            {/* Header with quick export controls */}
            <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shrink-0" id="sleek-header">
              <div className="flex items-center gap-2 md:gap-4 min-w-0">
                <button
                  type="button"
                  id="btn-header-sidebar-toggle"
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 -ml-1 text-slate-505 hover:text-slate-800 hover:bg-slate-100 rounded-lg md:hidden shrink-0 cursor-pointer"
                  title="Buka Menu Proyek"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <h1 className="text-sm md:text-lg font-extrabold text-slate-900 truncate tracking-tight max-w-[120px] sm:max-w-xs">{formValues.eventName}</h1>
                
                {generatedDocs?.generationMode === "gemini" && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-707 border border-indigo-200 uppercase shrink-0 shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-600 shrink-0 animate-pulse" />
                    <span className="hidden sm:inline">Gemini Mode</span>
                    <span className="sm:hidden">Gemini</span>
                  </span>
                )}
                {generatedDocs?.generationMode === "offline" && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-50 text-amber-707 border border-amber-200 uppercase shrink-0 shadow-sm flex items-center gap-1">
                    <span>⚠️</span>
                    <span className="hidden sm:inline">Mode Offline</span>
                    <span className="sm:hidden">Offline</span>
                  </span>
                )}
                {generatedDocs?.generationMode === "demo" && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-teal-50 text-teal-707 border border-teal-200 uppercase shrink-0 shadow-sm flex items-center gap-1">
                    <span>📊</span>
                    <span className="hidden sm:inline">Mode Demo</span>
                    <span className="sm:hidden">Demo</span>
                  </span>
                )}
                {!generatedDocs?.generationMode && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-707 border border-indigo-200 uppercase shrink-0 shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-600 shrink-0" />
                    <span className="hidden sm:inline">Gemini Mode</span>
                    <span className="sm:hidden">Gemini</span>
                  </span>
                )}

                <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-indigo-50 text-indigo-707 border border-indigo-200 capitalize shrink-0">
                  {formValues.toneStyle}
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button 
                  id="btn-header-edit-brief"
                  className="px-2 sm:px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg border border-slate-202 transition-colors cursor-pointer flex items-center gap-1"
                  onClick={() => setPageState("form")}
                  title="Edit Brief"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Edit Brief</span>
                  <span className="sm:hidden">Brief</span>
                </button>

                <button 
                  id="btn-header-chat-toggle"
                  className={`px-2 sm:px-3 py-1.5 text-xs font-bold rounded-lg border transition-all flex items-center gap-1 cursor-pointer ${
                    isChatOpen 
                      ? "bg-indigo-50 text-indigo-700 border-indigo-200" 
                      : "bg-white text-slate-655 border-slate-202 hover:bg-slate-100"
                  }`}
                  onClick={() => setIsChatOpen(prev => !prev)}
                  title="Tanya AI Asisten"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Asisten AI</span>
                  <span className="sm:hidden">Asisten</span>
                </button>
                
                {/* Desktop Export Buttons */}
                <div className="hidden md:flex items-center gap-1.5 sm:gap-2">
                  <button 
                    id="btn-header-export-word-desktop"
                    className="px-2 sm:px-3 py-1.5 text-xs font-bold bg-white text-slate-707 border border-slate-200 hover:bg-slate-50 rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer"
                    onClick={handleExportWord}
                    title="Ekspor dokumen aktif ke format MS Word (.doc)"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>Word</span>
                  </button>

                  <button 
                    id="btn-header-export-figma-desktop"
                    className="px-2 sm:px-3 py-1.5 text-xs font-bold bg-slate-900 hover:bg-black text-white rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer"
                    onClick={handleExportHtmlForFigma}
                    title="Ekspor HTML untuk di-import ke Figma (HTML to Design)"
                  >
                    <Figma className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                    <span>Figma HTML</span>
                  </button>

                  <button 
                    id="btn-header-export-pdf-desktop"
                    className="px-2 sm:px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm shadow-indigo-100 transition-all flex items-center gap-1 cursor-pointer"
                    onClick={handleExportPDF}
                    title="Ekspor dokumen aktif ke format PDF via jsPDF"
                  >
                    <FileDown className="w-3.5 h-3.5 shrink-0" />
                    <span>Cetak PDF</span>
                  </button>

                  <button 
                    id="btn-header-print-desktop"
                    className="px-2 sm:px-3 py-1.5 text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-55 rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer"
                    onClick={() => window.print()}
                    title="Cetak Halaman (Print) menggunakan media query cetak"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Print</span>
                  </button>
                </div>

                {/* Mobile Dropdown Menu for Exports */}
                <div className="relative md:hidden shrink-0">
                  <button 
                    onClick={() => setIsExportDropdownOpen(prev => !prev)}
                    className="px-2 sm:px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm flex items-center gap-1 cursor-pointer"
                    title="Opsi Ekspor"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Ekspor</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" style={{ transform: isExportDropdownOpen ? 'rotate(180deg)' : 'none' }} />
                  </button>
                  
                  {isExportDropdownOpen && (
                    <>
                      {/* Backdrop overlay to close when clicking outside */}
                      <div className="fixed inset-0 z-10 bg-transparent" onClick={() => setIsExportDropdownOpen(false)} />
                      <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                        <button 
                          onClick={() => {
                            setIsExportDropdownOpen(false);
                            handleExportWord();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold cursor-pointer border-0 bg-transparent"
                        >
                          <FileText className="w-3.5 h-3.5 text-indigo-605" />
                          <span>Ekspor ke Word</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            setIsExportDropdownOpen(false);
                            handleExportHtmlForFigma();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold cursor-pointer border-0 bg-transparent"
                        >
                          <Figma className="w-3.5 h-3.5 text-orange-500" />
                          <span>Ekspor Figma HTML</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            setIsExportDropdownOpen(false);
                            handleExportPDF();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold cursor-pointer border-0 bg-transparent"
                        >
                          <FileDown className="w-3.5 h-3.5 text-indigo-650" />
                          <span>Cetak PDF A4</span>
                        </button>
                        
                        <div className="h-px bg-slate-100 my-1" />
                        
                        <button 
                          onClick={() => {
                            setIsExportDropdownOpen(false);
                            window.print();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold cursor-pointer border-0 bg-transparent"
                        >
                          <Printer className="w-3.5 h-3.5 text-slate-500" />
                          <span>Print Halaman</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>

              </div>
              </div>
            </header>

            {/* Dynamic Inner Panel holding document index & viewer */}
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row bg-white m-3 md:m-6 rounded-2xl border border-slate-202 shadow-sm" id="sleek-workspace-body">
              
              {/* Internal index document rail */}
              <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-150 bg-slate-55/50 p-3 md:p-4 flex flex-col justify-between shrink-0" id="sleek-doc-nav-rail">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-4 font-mono hidden md:block">Daftar Dokumen</div>
                  
                  <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible pb-1.5 md:pb-0 gap-1.5 scrollbar-none" id="sleek-document-tabs">
                    {/* Ringkasan */}
                    <button 
                      id="tab-ringkasan"
                      onClick={() => setSelectedDocTab("ringkasan")}
                      className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                        selectedDocTab === "ringkasan" 
                          ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                          : "text-slate-500 hover:bg-white/80"
                      }`}
                    >
                      <span>Ringkasan Acara</span>
                      <ChevronRight className={`hidden md:block w-3.5 h-3.5 transition-transform ${selectedDocTab === "ringkasan" ? "rotate-90 text-indigo-600" : "text-slate-300"}`} />
                    </button>

                    {/* Proposal */}
                    {formValues.selectedOutputs.includes("Proposal") && (
                      <button 
                        id="tab-proposal"
                        onClick={() => setSelectedDocTab("proposal")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "proposal" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-500 hover:bg-white/80"
                        }`}
                      >
                        <span>Proposal Utama</span>
                        <span className="text-[9px] bg-emerald-50 text-emerald-707 px-1.5 py-0.5 rounded font-bold hidden md:inline">Draft Lengkap</span>
                      </button>
                    )}

                    {/* Timeline */}
                    {formValues.selectedOutputs.includes("Timeline") && (
                      <button 
                        id="tab-timeline"
                        onClick={() => setSelectedDocTab("timeline")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "timeline" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-505 hover:bg-white/80"
                        }`}
                      >
                        <span>Timeline Acara</span>
                        <span className="text-[9px] bg-amber-50 text-amber-707 px-1.5 py-0.5 rounded font-bold hidden md:inline">Perlu Review Tanggal</span>
                      </button>
                    )}

                    {/* Jobdesk */}
                    {formValues.selectedOutputs.includes("Jobdesk Divisi") && (
                      <button 
                        id="tab-jobdesk"
                        onClick={() => setSelectedDocTab("jobdesk")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "jobdesk" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-505 hover:bg-white/80"
                        }`}
                      >
                        <span>Jobdesk Divisi</span>
                        <span className="text-[9px] bg-blue-50 text-blue-707 px-1.5 py-0.5 rounded font-bold hidden md:inline">Siap Dibagikan</span>
                      </button>
                    )}

                    {/* RAB */}
                    {formValues.selectedOutputs.includes("RAB Sederhana") && (
                      <button 
                        id="tab-rab"
                        onClick={() => setSelectedDocTab("rab")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "rab" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-505 hover:bg-white/80"
                        }`}
                      >
                        <span>Estimasi RAB</span>
                        <span className="text-[9px] bg-indigo-50 text-indigo-707 px-1.5 py-0.5 rounded font-bold hidden md:inline">Estimasi Awal</span>
                      </button>
                    )}

                    {/* LPJ */}
                    {formValues.selectedOutputs.includes("Outline LPJ") && (
                      <button 
                        id="tab-lpj"
                        onClick={() => setSelectedDocTab("lpj")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "lpj" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-505 hover:bg-white/80"
                        }`}
                      >
                        <span>Outline LPJ</span>
                        <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold hidden md:inline">Template Siap Isi</span>
                      </button>
                    )}

                    {/* Event Health Score */}
                    {formValues.selectedOutputs.includes("Event Health Score") && (
                      <button 
                        id="tab-healthScore"
                        onClick={() => setSelectedDocTab("healthScore")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "healthScore" 
                            ? "bg-indigo-600 text-white md:bg-white md:border md:border-slate-200 md:text-indigo-600 shadow-sm"
                            : "text-slate-505 hover:bg-white/80"
                        }`}
                      >
                        <span>Event Health Score</span>
                        {generatedDocs.healthScore && (
                          <span className="text-[9px] bg-indigo-100 text-indigo-808 font-bold px-1.5 py-0.5 rounded hidden md:inline">
                            {generatedDocs.healthScore.scoreOverall}%
                          </span>
                        )}
                      </button>
                    )}

                    {/* Emergency Mode */}
                    {(formValues.preparationCondition === "Acara kurang dari 14 hari" || formValues.preparationCondition === "Acara kurang dari 7 hari" || formValues.selectedOutputs.includes("Emergency Checklist") || formValues.selectedOutputs.includes("Mode Prioritas Darurat")) && (
                      <button 
                        id="tab-emergencyMode"
                        onClick={() => setSelectedDocTab("emergencyMode")}
                        className={`flex-none md:w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-bold tracking-tight transition-all duration-150 whitespace-nowrap ${
                          selectedDocTab === "emergencyMode" 
                            ? "bg-rose-600 text-white md:bg-[#FFEBEB] md:border md:border-red-200 md:text-rose-700"
                            : "text-rose-600 hover:bg-rose-50/50"
                        }`}
                      >
                        <span>Prioritas Darurat 🔥</span>
                        <span className="text-[9px] bg-red-100 text-red-707 px-1.5 py-0.5 rounded font-bold hidden md:inline">Prioritas Aktif</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Left Sidebar Footer Widget */}
                {generatedDocs.healthScore && (
                  <div className="hidden md:block bg-indigo-600 rounded-xl p-4 text-white shadow-md relative overflow-hidden" id="health-widget-card">
                    <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10 pointer-events-none">
                      <TrendingUp className="w-16 h-16" />
                    </div>
                    <p className="text-[9px] font-bold opacity-80 uppercase tracking-widest font-mono">Event Health Score</p>
                    <div className="text-2xl font-black mt-1 flex items-baseline space-x-1">
                      <span>{generatedDocs.healthScore.scoreOverall}%</span>
                      <span className="text-[10px] font-normal opacity-85">Kesiapan</span>
                    </div>
                    
                    <div className="w-full bg-indigo-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
                      <div className="bg-white h-full" style={{ width: `${generatedDocs.healthScore.scoreOverall}%` }} />
                    </div>
                    
                    <p className="text-[10px] mt-2.5 leading-normal opacity-90 line-clamp-2">
                      {generatedDocs.healthScore.nextSteps?.[0] || "Pastikan kelengkapan legalitas."}
                    </p>
                  </div>
                )}
              </div>

              {/* Central Viewport Display */}
              <div className="flex-1 flex flex-col overflow-hidden" id="sleek-content-viewer">
                
                {/* Editor control headers */}
                <div className="border-b border-slate-100 flex p-1.5 px-3 md:px-6 gap-2 bg-slate-55/30 items-center justify-between">
                  <div className="flex space-x-1.5 sm:space-x-2">
                    <button 
                      onClick={() => setViewMode("editor")}
                      className={`px-2.5 sm:px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        viewMode === "editor"
                          ? "text-indigo-600 bg-white border border-slate-200/60 shadow-sm"
                          : "text-slate-400 hover:text-slate-655"
                      }`}
                    >
                      Editor View
                    </button>
                    <button 
                      onClick={() => setViewMode("preview")}
                      className={`px-2.5 sm:px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        viewMode === "preview"
                          ? "text-indigo-600 bg-white border border-slate-200/60 shadow-sm"
                          : "text-slate-400 hover:text-slate-655"
                      }`}
                    >
                      Clean Preview
                    </button>
                  </div>

                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    <button 
                      id="btn-header-copy"
                      onClick={handleCopyCurrentTabContent}
                      className="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-white text-slate-655 border border-slate-200 hover:bg-slate-50 hover:text-slate-800 rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer font-sans"
                      title="Salin isi dokumen tab aktif ke Clipboard"
                    >
                      <CheckCircle className={`w-3.5 h-3.5 ${copiedState ? "text-emerald-500 animate-bounce" : "text-slate-400"}`} />
                      <span className="hidden sm:inline">{copiedState ? "Disalin!" : "Copy Teks"}</span>
                      <span className="sm:hidden">{copiedState ? "Disalin" : "Copy"}</span>
                    </button>
                    <button 
                      id="btn-header-download-txt"
                      onClick={handleDownloadTxt}
                      className="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-white text-slate-655 border border-slate-200 hover:bg-slate-55 rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer font-sans"
                      title="Unduh seluruh draf dokumen ormawa ini ke satu file .txt"
                    >
                      <FileDown className="w-3.5 h-3.5 text-slate-400" />
                      <span className="hidden sm:inline">Download .TXT</span>
                      <span className="sm:hidden">.TXT</span>
                    </button>
                  </div>
                </div>

                {/* Main scrollable document canvas */}
                <div className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-55/60" id="sleek-content-scrollable">
                  
                  {generatedDocs?.generationMode === "offline" && (
                    <div className="max-w-2xl mx-auto mb-6 p-4 bg-amber-50 border border-amber-202 rounded-xl flex items-start space-x-3 text-sm text-amber-900 shadow-xs animate-fade-in" id="offline-mode-warning-badge">
                      <span className="text-lg shrink-0 mt-0.5">⚠️</span>
                      <div>
                        <p className="font-extrabold text-amber-955">Draf Dibuat dalam Mode Offline</p>
                        <p className="text-xs mt-0.5 text-amber-800 leading-relaxed font-semibold">
                          Dokumen ini dibuat menggunakan draf standar baku luring karena kendala koneksi server Gemini. Silakan lengkapi, edit, dan sesuaikan seluruh detail secara manual di panel editor di bawah.
                        </p>
                      </div>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedDocTab}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className={`mx-auto space-y-6 transition-all duration-200 ${viewMode === "preview" ? "max-w-2xl bg-white shadow-xl border border-slate-200/60 p-5 sm:p-10 md:p-14 rounded-md font-sans text-slate-800 leading-relaxed min-h-[842px] relative" : "max-w-2xl"}`}
                    >
                      <DocumentViewer
                        selectedDocTab={selectedDocTab}
                        generatedDocs={generatedDocs}
                        formValues={formValues}
                        viewMode={viewMode}
                        checkedPriorities={checkedPriorities}
                        setCheckedPriorities={setCheckedPriorities}
                        handleUpdateRabItem={handleUpdateRabItem}
                        handleToggleTimelineItem={handleToggleTimelineItem}
                        handleToggleJobdeskTask={handleToggleJobdeskTask}
                        onUpdateProposal={handleUpdateProposal}
                        onUpdateLpj={handleUpdateLpj}
                        onAddTransaction={handleAddTransaction}
                        onDeleteTransaction={handleDeleteTransaction}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Dashboard layout footer metadata controls */}
                <div className="p-4 border-t border-slate-150 flex items-center justify-between bg-slate-55/30 shrink-0 text-[10px] md:text-xs" id="sleek-dashboard-footer">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-500 leading-none">Draft berhasil ter-compile otomatis & aman dari tumpang tindih.</span>
                  </div>

                  <button 
                    id="btn-footer-regenerate"
                    onClick={() => handleGenerateDocuments()}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-707 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Generate Ulang</span>
                  </button>
                </div>

              </div>

            </div>

          </main>

          <ChatCopilot
            isOpen={isChatOpen}
            onClose={() => setIsChatOpen(false)}
            brief={formValues}
            generatedDocs={generatedDocs}
            triggerToast={triggerToast}
          />
        </div>
      )}

      {generationError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-955/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-rose-50 border-b border-rose-100 p-6 flex items-start space-x-4">
              <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-extrabold text-slate-900">Pembuat Dokumen AI Offline</h3>
                <p className="text-xs text-rose-750 font-semibold mt-1">Sistem tidak dapat terhubung ke server kecerdasan buatan Gemini.</p>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 text-xs font-mono text-slate-600 max-h-32 overflow-y-auto">
                <span className="font-bold text-slate-800 block mb-1">Penyebab / Pesan Galat:</span>
                {generationError.message}
              </div>
              
              <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                <p>
                  <strong>Mengapa hal ini terjadi?</strong> Kunci API belum dikonfigurasi di pengaturan aplikasi Anda atau kuota harian telah habis.
                </p>
                <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-lg text-slate-850">
                  <p className="font-bold text-indigo-950">
                    💡 Solusi Cepat Tanpa API:
                  </p>
                  <p className="text-[11px] mt-1 text-slate-600 leading-relaxed">
                    Anda tetap bisa membuat draf lengkap instan dengan beralih ke <strong>Mode Offline</strong> menggunakan basis struktur template baku teruji dari pustaka internal kami.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setGenerationError(null)}
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 text-center cursor-pointer"
              >
                Kembali ke Formulir
              </button>
              
              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    handleLoadOfflineFallback();
                    setGenerationError(null);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 bg-white border border-slate-202 hover:bg-slate-100 text-xs font-bold text-slate-800 rounded-xl transition-all text-center flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Gunakan Draf Offline</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGenerationError(null);
                    handleGenerateDocuments();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white rounded-xl transition-all text-center flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Coba Ulang Kirim AI</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
