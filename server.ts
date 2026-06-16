import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "50mb" }));

// Lazy initializer for Gemini client
let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is tidak terdefinisi di environment variables. Silakan tambahkan GEMINI_API_KEY di dashboard Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. HEALTH ENDPOINT
app.get("/api/health", (req, res) => {
  const isApiKeyConfigured = !!process.env.GEMINI_API_KEY;
  res.json({ 
    status: "ok", 
    message: "SekreAI service is healthy",
    geminiApiKeyStatus: isApiKeyConfigured ? "Configured" : "Missing",
    geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash",
    timestamp: new Date().toISOString()
  });
});

// 2. DOCUMENT GENERATOR ENDPOINT
app.post("/api/generate-docs", async (req, res) => {
  try {
    const details = req.body;
    
    if (!details.eventName) {
      return res.status(400).json({ error: "Nama acara wajib diisi." });
    }

    const ai = getAI();

    const systemInstruction = `You are SekreAI, an expert AI assistant dedicated to Indonesian student organization committees (BEM, Himpunan, Unit Kegiatan Mahasiswa - UKM).

Your job is to help student committees create practical, highly structured, specific, and editable event documents based on the user's event brief.

Always write in Bahasa Indonesia.
Use a formal but student-friendly tone (Gaya bahasa / tone: ${details.toneStyle || "Formal kampus"}).
Do not sound robotic. Do not use overly complicated bureaucratic language.

SPECIFICITY AND REALISM DIRECTIVES:
1. SPECIFIC PRICING (RAB): Do not guess random numbers. Ensure prices reflect real monetary values in Indonesia:
   - Student Snack Box: Rp 12.000 - Rp 15.000 (Roti, kue tradisional, air mineral gelas)
   - VIP Lunch / Speaker Box: Rp 30.000 - Rp 45.000 (Nasi kotak lengkap)
   - Speaker honorarium (Basic topics/Student AI): Rp 1.000.000 - Rp 2.000.000 (Default standard: Rp 1.500.000)
   - Print backdrop/banner: Rp 120.000 - Rp 250.000 depending on size
   All total allocations must sum exactly to or be slightly within the total budget constraint of Rp ${details.budgetEstimate || "3.000.000"}.

2. DIVISION MATCHING: Ensure the jobdesk items ONLY reflect the divisions selected by the user: [${details.selectedDivisions?.join(", ")}].
   - If 'IT' division is selected, give specific, technical duties like internet bandwidth matching, SSO portal guidance, offline Google Drive backup prep, and router power matching.
   - If 'Konsumsi' is selected, include dietary counting, VIP matching, and trash-bin cleanup coordination.
   - Never duplicate general duties. Keep divisions unique and structured.

3. CONTEXT-AWARE HAZARD & HEALTH SCORE: Connect the healthScore risks directly with the brief:
   - If estimated participants is large (>100 people) and includes laptop practical sessions ('workshop' or 'IT' related), always list power circuit overload (sekring jeglek) and Wi-Fi server congestion as high risks.
   - If location is outdoor ("luar ruangan") and date corresponds to standard wet seasons, suggest weather proofing, rain contingency locations, and tents.
   - Active recommendations should be practical (e.g., "Hubungi teknisi kelistrikan gedung H-2", "Uji fungsional kabel roll perpanjangan H-1", "Distribusikan berkas mentah luring flashdisk sebelum acara").

4. ACTIONABLE ADVICE: Place highly practical, low-cost recommendations in recommended actions.

IMPORTANT RULES FOR DOCUMENTS:
- For RAB Sederhana: Semua angka anggaran di RAB bersifat draf estimasi logis. Harap buat keterangan/klausa disclaimer di bagian catatan bendahara bahwa seluruh anggaran bersifat estimatif.
- For Outline LPJ: Draf LPJ dirancang sebagai template evaluasi akuntabel untuk masa depan. Kebutuhan realisasi, kendala, dan rekomendasi harus logis di lingkungan kemahasiswaan. Jangan mengarang data realisasi palsu — buat disclaimer tertulis di LPJ bahwa dokumen ini adalah template acuan yang masih memerlukan input data riil pasca-acara.
- If any information is missing, do not use placeholder text or mock marks. Simply infer it based on standard Indonesian campus events or ask the committee to fill it later in the 'missingInfo' of the health analysis.

Target User Role: ${details.userRole || "Staf Panitia"}
- Jika sekretaris, berikan penekanan lebih detail pada administrative documents, surat, and LPJ.
- Jika bendahara, buat RAB dan catatan audit bendahara yang sangat logis dan detail.
- Jika ketua pelaksana, tekankan timeline, koordinasi krusial, mitigasi risiko, dan emergency checklist.
- Jika koordinator/staf, berikan draf jobdesk divisi yang jernih dan tak tumpang tindih.

Kondisi persiapan saat ini: ${details.preparationCondition || "Mulai persiapan"}.
- Jika persiapan mepet ("Acara kurang dari 7 hari" atau "Acara kurang dari 14 hari"), buat timeline dan Emergency Checklist sangat padat dan fokus pada hal-hal absolut saja (legalitas, venue, rundown, pemateri).

Acara ini adalah jenis: ${details.eventType || "Lainnya"}. Estimasi budget total adalah IDR ${details.budgetEstimate || "0"}. Kebutuhan utama acara meliputi: ${details.mainNeeds || "tidak spesifik"}.

Review seluruh input secara seksama dan sesuaikan jawaban anda dengan konteks tersebut.`;

    const userPrompt = `Dapatkan dokumen acara mahasiswa yang terstruktur lengkap berdasarkan detail berikut:

- Nama Acara: ${details.eventName}
- Jenis Acara: ${details.eventType}
- Deskripsi Acara: ${details.eventDescription}
- Target Peserta: ${details.targetAudience}
- Estimasi Peserta: ${details.participantEstimate} orang
- Tanggal Acara: ${details.eventDate}
- Durasi Acara: ${details.eventDuration}
- Lokasi Acara: ${details.eventLocation}
- Divisi yang Tersedia: ${details.selectedDivisions?.join(", ")}
- User Role: ${details.userRole}
- Estimasi Anggaran: IDR ${details.budgetEstimate}
- Kebutuhan Utama: ${details.mainNeeds}
- Gaya Bahasa Dokumen: ${details.toneStyle}
- Kondisi Persiapan: ${details.preparationCondition}
- Output yang Diminta: ${details.selectedOutputs?.join(", ")}

Harap generate seluruh output tersebut secara holistik di Bahasa Indonesia berdasarkan responseSchema yang disediakan.`;

    // Construct the schema dynamically based on what was selected
    const selectedOutputs: string[] = details.selectedOutputs || [];
    const schemaProperties: any = {
      summary: {
        type: Type.STRING,
        description: "Ringkasan eksekutif acara yang ramah mahasiswa, berisi ulasan singkat ide acara ini dan nilai fungsionalnya."
      }
    };

    if (selectedOutputs.includes("Proposal")) {
      schemaProperties.proposal = {
        type: Type.OBJECT,
        description: "Draf proposal formal tapi mudah diedit, berisi details yang disesuaikan.",
        properties: {
          judul: { type: Type.STRING, description: "Judul proposal kegiatan yang elegan dan representatif" },
          latarBelakang: { type: Type.STRING, description: "Latar belakang dilaksanakannya kegiatan ini (3-4 paragraf logis)" },
          namaKegiatan: { type: Type.STRING, description: "Nama resmi kegiatan" },
          temaKegiatan: { type: Type.STRING, description: "Tema kreatif kegiatan" },
          tujuanKegiatan: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Daftar tujuan dilaksanakannya kegiatan ini"
          },
          sasaranPeserta: { type: Type.STRING, description: "Deskripsi sasaran peserta secara spesifik" },
          bentukKegiatan: { type: Type.STRING, description: "Penjelasan bentuk kegiatan (misal ceramah interaktif, praktek coding, q&a)" },
          waktuTempat: { type: Type.STRING, description: "Hari, tanggal, waktu, dan lokasi kegiatan" },
          susunanAcaraSingkat: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Daftar poin rundown acara penting (misal: 08.00-08.30 Registrasi, dll)"
          },
          penutup: { type: Type.STRING, description: "Kata penutup proposal yang meyakinkan" }
        },
        required: ["judul", "latarBelakang", "namaKegiatan", "tujuanKegiatan", "waktuTempat", "penutup"]
      };
    }

    if (selectedOutputs.includes("Timeline")) {
      schemaProperties.timeline = {
        type: Type.ARRAY,
        description: "Persiapan acara dari H-30 sampai hari-H dan pasca acara",
        items: {
          type: Type.OBJECT,
          properties: {
            period: { type: Type.STRING, description: "Contoh: H-30 s/d H-21, H-20 s/d H-14, H-13 s/d H-7, H-6 s/d H-1, Hari-H, atau H+1 s/d H+7" },
            task: { type: Type.STRING, description: "Deskripsi tugas persiapan secara konkret" },
            division: { type: Type.STRING, description: "Divisi yang bertanggung jawab (misal Acara, Sekretariat, Perlengkapan, dsb)" },
            priority: { type: Type.STRING, description: "Tingkat prioritas: Tinggi, Sedang, atau Rendah" }
          },
          required: ["period", "task", "division", "priority"]
        }
      };
    }

    if (selectedOutputs.includes("Jobdesk Divisi")) {
      schemaProperties.jobdesk = {
        type: Type.ARRAY,
        description: "Daftar deskripsi tugas atau jobdesk per divisi yang dicentang saja",
        items: {
          type: Type.OBJECT,
          properties: {
            divisionName: { type: Type.STRING, description: "Nama divisi panitia (misal Acara, Konsumsi, Humas, dll)" },
            responsibility: { type: Type.STRING, description: "Tanggung jawab utama divisi" },
            tasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Daftar detail tugas konkret divisi"
            },
            deliverables: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Output hasil kerja yang harus dicapai"
            },
            coordination: { type: Type.STRING, description: "Kebutuhan koordinasi dengan divisi lain (misal: bekerjasama dengan Perlengkapan untuk panggung)" },
            watchOut: { type: Type.STRING, description: "Hal kritis yang perlu diantipasi/waspadai oleh divisi ini" }
          },
          required: ["divisionName", "responsibility", "tasks", "deliverables", "coordination", "watchOut"]
        }
      };
    }

    if (selectedOutputs.includes("RAB Sederhana")) {
      schemaProperties.rab = {
        type: Type.OBJECT,
        description: "Rancangan Anggaran Biaya (RAB) sederhana acara",
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                no: { type: Type.INTEGER },
                item: { type: Type.STRING, description: "Nama barang/kebutuhan (misal: Snack Pembicara, Cetak Banner)" },
                qty: { type: Type.STRING, description: "Jumlah & satuan (misal: 3 orang, 2 buah)" },
                unitPrice: { type: Type.NUMBER, description: "Harga satuan dalam Rupiah (tanpa Rp, angka saja)" },
                total: { type: Type.NUMBER, description: "Total harga satuan x jumlah" },
                notes: { type: Type.STRING, description: "Catatan atau alokasi kebutuhan" }
              },
              required: ["no", "item", "qty", "unitPrice", "total", "notes"]
            }
          },
          totalEstimate: { type: Type.NUMBER, description: "Total akumulasi seluruh item RAB dalam Rupiah" },
          emergencyFund: { type: Type.NUMBER, description: "Dana darurat yang disarankan (biasanya 10% dari total)" },
          notes: { type: Type.STRING, description: "Catatan khusus penting untuk bendahara" },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Daftar tips penghematan anggaran (cost efficiency)"
          }
        },
        required: ["items", "totalEstimate", "emergencyFund", "notes", "suggestions"]
      };
    }

    if (selectedOutputs.includes("Outline LPJ")) {
      schemaProperties.lpj = {
        type: Type.OBJECT,
        description: "Outline Laporan Pertanggungjawaban (LPJ) pasca acara",
        properties: {
          coverTitle: { type: Type.STRING, description: "Rekomendasi judul LPJ resmi" },
          latarBelakang: { type: Type.STRING, description: "Draf latar belakang evaluasi LPJ" },
          tujuanKegiatan: { type: Type.STRING, description: "Pengingat tujuan kegiatan" },
          realisasiKegiatan: { type: Type.STRING, description: "Deskripsi draf realisasi pelaksanaan (jumlah yang hadir asli dsb)" },
          evaluasiAcara: { type: Type.STRING, description: "Evaluasi jalannya acara secara umum" },
          kendala: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Kendala umum yang biasa ditemui dalam jenis kegiatan ini"
          },
          solusiRekomendasi: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Solusi kreatif dan rekomendasi untuk panitia periode berikutnya"
          },
          realisasiAnggaranNotes: { type: Type.STRING, description: "Catatan pelaporan pengeluaran riil untuk bendahara" },
          dokumentasiNotes: { type: Type.STRING, description: "Saran struktur lampiran dokumentasi foto/video" },
          penutup: { type: Type.STRING, description: "Penutup LPJ yang bernilai apresiatif" }
        },
        required: ["coverTitle", "latarBelakang", "tujuanKegiatan", "realisasiKegiatan", "evaluasiAcara", "kendala", "solusiRekomendasi", "realisasiAnggaranNotes", "dokumentasiNotes", "penutup"]
      };
    }

    if (selectedOutputs.includes("Event Health Score")) {
      schemaProperties.healthScore = {
        type: Type.OBJECT,
        description: "Analisis kesehatan persiapan acara",
        properties: {
          scoreKonsep: { type: Type.NUMBER, description: "Skor kelengkapan gagasan, kematangan konsep (0-100)" },
          scoreTeknis: { type: Type.NUMBER, description: "Skor kesiapan lokasi, koordinasi, perlengkapan (0-100)" },
          scoreTarget: { type: Type.NUMBER, description: "Skor kejelasan target audiens & strategi pemasaran (0-100)" },
          scoreDivisi: { type: Type.NUMBER, description: "Skor kesiapan & spesifikasi divisi (0-100)" },
          scoreOverall: { type: Type.NUMBER, description: "Skor rata-rata/overall kelayakan persiapan acara saat ini (0-100)" },
          risksRating: { type: Type.STRING, description: "Tingkat Risiko Persiapan: 'Rendah', 'Sedang', atau 'Tinggi'" },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Poin-poin keunggulan dari brief acara ini" },
          missingInfo: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Informasi yang dirasa masih kurang atau perlu dilengkapi panitia segera" },
          potentialRisks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Risiko operasional/keuangan/teknis yang mengancam acara" },
          nextSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Rekomendasi langkah selanjutnya yang wajib dilakukan panitia segera" }
        },
        required: ["scoreKonsep", "scoreTeknis", "scoreTarget", "scoreDivisi", "scoreOverall", "risksRating", "strengths", "missingInfo", "potentialRisks", "nextSteps"]
      };
    }

    if (selectedOutputs.includes("Emergency Checklist")) {
      schemaProperties.emergencyMode = {
        type: Type.OBJECT,
        description: "Draf checklist darurat jika waktu mepet / kesiapan rendah",
        properties: {
          topPriorities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 5 prioritas mendesak yang tidak boleh ditawar" },
          filesFinalized: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Dokumen mutlak yang harus tuntas besok pagi" },
          urgentDivisions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Divisi yang wajib berkoordinasi langsung hari ini" },
          itemsSimplified: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Hal-hal sekunder yang sebaiknya dipotong/disederhanakan demi keselamatan acara" },
          actionPlanDays: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING, description: "Misal Hari Ke-1, Hari Ke-2, dst" },
                action: { type: Type.STRING, description: "Aksi konkret panitia yang wajib dituntaskan di hari tersebut" }
              },
              required: ["day", "action"]
            },
            description: "Day-by-day action plan darurat sampai hari-H"
          },
          generalChecklist: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Checklist general mitigasi krisis panitia" }
        },
        required: ["topPriorities", "filesFinalized", "urgentDivisions", "itemsSimplified", "actionPlanDays", "generalChecklist"]
      };
    }

    const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: schemaProperties,
          required: ["summary"]
        }
      }
    });

    const outputText = response.text;
    
    if (!outputText) {
      throw new Error("Gemini API tidak mengembalikan konten teks yang valid.");
    }

    try {
      const parsedJson = JSON.parse(outputText);
      parsedJson.generatedAt = new Date().toISOString();
      res.json(parsedJson);
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", outputText);
      res.status(500).json({ error: "Format respons AI tidak valid. Silakan coba kembali." });
    }

  } catch (err: any) {
    console.error("Error generating event documents:", err);
    res.status(500).json({ 
      error: err.message || "Gagal menghubungi SekreAI Server. Pastikan GEMINI_API_KEY Anda sudah terkonfigurasi dengan benar di panel Secrets."
    });
  }
});

// 2.5. CHAT DOKUMEN ASSISTANT ENDPOINT
app.post("/api/chat-docs", async (req, res) => {
  try {
    const { history, message, brief, currentDocs } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Pesan tidak boleh kosong." });
    }

    const ai = getAI();
    const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";

    const systemInstruction = `You are SekreAI Chat Assistant, an expert administrative and document helper for Indonesian student organization committees (BEM, Himpunan, Unit Kegiatan Mahasiswa - UKM).
    
Your role is to help the user iterate, revise, and discuss their event documents in real-time.
Always reply in Bahasa Indonesia.
Use a helpful, student-friendly, and professional tone.
Be concise but practical.

Here is the current Event Brief context configured by the user:
${JSON.stringify(brief || {})}

Here are the currently generated document drafts in the workspace:
${JSON.stringify(currentDocs || {})}

When the user asks to revise, rewrite, or add something (such as a proposal section, an RAB item, rundown step, or job description task), explain the suggestion clearly and write out the revised text so the user can easily copy it.
If the user asks questions unrelated to event organization, politely guide them back to event planning.`;

    const formattedContents = [
      ...(history || []).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      })),
      {
        role: "user",
        parts: [{ text: message }]
      }
    ];

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedContents,
      config: {
        systemInstruction,
      }
    });

    const reply = response.text;
    if (!reply) {
      throw new Error("Gemini API did not return text content.");
    }

    res.json({ reply });

  } catch (err: any) {
    console.error("Error in chat-docs assistant:", err);
    res.status(500).json({
      error: err.message || "Gagal menghubungi SekreAI Server. Pastikan GEMINI_API_KEY Anda terkonfigurasi dengan benar di panel Secrets."
    });
  }
});



// 3. VITE INTEGRATION OR STATIC FILE SERVING
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode with Vite Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    app.use(vite.middlewares);
    console.log("Vite development server linked to Express");
  } else {
    // Production Mode with built files
    const distPath = path.join(process.cwd(), "dist");
    
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static files from dist/ folder");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SekreAI Full-Stack Server is running on: http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start SekreAI full-stack server:", err);
});
