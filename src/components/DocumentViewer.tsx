/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, CheckCircle, Check, ShieldAlert, Trash2, Plus, TrendingUp, DollarSign } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { GeneratedDocuments, EventBrief, RabItem, ProposalOutput, LpjOutput, TransactionItem } from "../types";
import TipTapEditor from "./TipTapEditor";

// Helper to categorize RAB item (moved to be local to DocumentViewer)
const getCategoryForItem = (itemName: string = ""): string => {
  const lower = itemName.toLowerCase();
  if (lower.includes("makan") || lower.includes("minum") || lower.includes("konsumsi") || lower.includes("snack") || lower.includes("roti") || lower.includes("kue") || lower.includes("box") || lower.includes("nasi") || lower.includes("tumpeng")) {
    return "Konsumsi";
  }
  if (lower.includes("honor") || lower.includes("pemisah") || lower.includes("narasumber") || lower.includes("speaker") || lower.includes("pemateri") || lower.includes("plakat") || lower.includes("hadiah") || lower.includes("kado") || lower.includes("souvenir") || lower.includes("pemusik") || lower.includes("mc")) {
    return "Acara & Pemateri";
  }
  if (lower.includes("cetak") || lower.includes("print") || lower.includes("banner") || lower.includes("backdrop") || lower.includes("proposal") || lower.includes("sertifikat") || lower.includes("surat") || lower.includes("kertas") || lower.includes("map") || lower.includes("atk") || lower.includes("pulpen")) {
    return "Kesekretariatan & Humas";
  }
  if (lower.includes("sewa") || lower.includes("alat") || lower.includes("sound") || lower.includes("mic") || lower.includes("panggung") || lower.includes("tenda") || lower.includes("genset") || lower.includes("proyektor") || lower.includes("kabel") || lower.includes("aula") || lower.includes("gedung") || lower.includes("kursi") || lower.includes("perlengkapan") || lower.includes("t-shirt") || lower.includes("kaos") || lower.includes("panitia") || lower.includes("co-card") || lower.includes("id card")) {
    return "Logistik & Perlengkapan";
  }
  if (lower.includes("wifi") || lower.includes("internet") || lower.includes("zoom") || lower.includes("domain") || lower.includes("hosting") || lower.includes("it") || lower.includes("server") || lower.includes("aplikasi")) {
    return "IT & Dokumentasi";
  }
  return "Lainnya / Kontingensi";
};

interface DocumentViewerProps {
  selectedDocTab: string;
  generatedDocs: GeneratedDocuments;
  formValues: EventBrief;
  viewMode: "editor" | "preview";
  checkedPriorities: Record<string, boolean>;
  setCheckedPriorities: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  handleUpdateRabItem: (idx: number, field: keyof RabItem, value: any) => void;
  handleToggleTimelineItem: (idx: number) => void;
  handleToggleJobdeskTask: (divIdx: number, taskIdx: number) => void;
  onUpdateProposal?: (field: keyof ProposalOutput, value: any) => void;
  onUpdateLpj?: (field: keyof LpjOutput, value: any) => void;
  onAddTransaction?: (tx: TransactionItem) => void;
  onDeleteTransaction?: (id: string) => void;
}

export default function DocumentViewer({
  selectedDocTab,
  generatedDocs,
  formValues,
  viewMode,
  checkedPriorities,
  setCheckedPriorities,
  handleUpdateRabItem,
  handleToggleTimelineItem,
  handleToggleJobdeskTask,
  onUpdateProposal,
  onUpdateLpj,
  onAddTransaction,
  onDeleteTransaction
}: DocumentViewerProps) {
  
  const CATEGORY_COLORS: Record<string, string> = {
    "Konsumsi": "#eb5b55", // Coral
    "Acara & Pemateri": "#c455eb", // Brand Purple
    "Kesekretariatan & Humas": "#2173be", // Brand Blue
    "Logistik & Perlengkapan": "#f09236", // Brand Orange
    "IT & Dokumentasi": "#529a6a", // Brand Green
    "Lainnya / Kontingensi": "#727272" // Neutral Gray
  };

  const [txDesc, setTxDesc] = React.useState("");
  const [txAmount, setTxAmount] = React.useState<number | "">("");
  const [txDate, setTxDate] = React.useState(new Date().toISOString().split("T")[0]);
  const [txType, setTxType] = React.useState<"in" | "out">("out");
  const [txCategory, setTxCategory] = React.useState("Konsumsi");

  const handleAddTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txDesc.trim() || !txAmount || Number(txAmount) <= 0) return;
    
    const newTx: TransactionItem = {
      id: Math.random().toString(36).substr(2, 9),
      date: txDate,
      description: txDesc,
      category: txCategory,
      type: txType,
      amount: Number(txAmount)
    };
    
    if (onAddTransaction) {
      onAddTransaction(newTx);
    }
    
    setTxDesc("");
    setTxAmount("");
  };

  return (
    <div id="document-rendered-content" className="w-full">
      {/* RINGKASAN EXECUTIVE */}
      {selectedDocTab === "ringkasan" && (
        <div className="space-y-6" id="view-ringkasan">
          {viewMode === "editor" ? (
            <>
              <div className="border-b pb-4 mb-4">
                <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono block mb-1">DOKUMEN UTAMA</div>
                <h2 className="text-xl font-bold text-slate-900 mt-1">Ringkasan Eksekutif Kegiatan</h2>
                <p className="text-xs text-slate-400 mt-1">Draf ini adalah acuan cepat yang merangkum keseluruhan konsep acara.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="text-slate-400 font-bold uppercase tracking-wide text-[9px]">Penyelenggara / Role Anda</div>
                  <div className="text-slate-900 font-bold mt-1">{formValues.userRole}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="text-slate-400 font-bold uppercase tracking-wide text-[9px]">Gaya Bahasa & Tone</div>
                  <div className="text-slate-900 font-bold mt-1">{formValues.toneStyle}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="text-slate-400 font-bold uppercase tracking-wide text-[9px]">Kondisi Persiapan</div>
                  <div className="text-slate-900 font-bold mt-1 text-indigo-700">{formValues.preparationCondition}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="text-slate-400 font-bold uppercase tracking-wide text-[9px]">Kebutuhan Utama</div>
                  <div className="text-slate-900 font-bold mt-1 truncate">{formValues.mainNeeds || "Konsumsi, perlengkapan"}</div>
                </div>
              </div>

              <div className="p-5 bg-indigo-50/40 border border-indigo-100 rounded-2xl">
                <h4 className="text-xs font-bold text-indigo-900 flex items-center space-x-1.5 mb-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <span>Ulasan Strategis AI:</span>
                </h4>
                <p className="text-sm leading-relaxed text-indigo-950 font-medium whitespace-pre-wrap">
                  {generatedDocs.summary}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center pb-8 border-b border-double border-slate-300">
              <h1 className="text-xs font-bold tracking-widest text-slate-500 uppercase font-mono">SEKRETARIAT PANITIA PELAKSANA ELEKTRONIK</h1>
              <h2 className="text-2xl font-bold text-slate-900 mt-2 uppercase tracking-tight">{formValues.eventName}</h2>
              <p className="text-xs text-slate-500 mt-1 font-mono">{formValues.eventDate || "15 Juni 2026"} | {formValues.eventLocation || "Kampus"}</p>
            </div>
          )}

          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wider font-mono">Identitas Acara:</h4>
            <table className="w-full text-xs text-slate-600 border-collapse">
              <tbody>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400 w-1/3">Nama Acara</td><td className="py-2.5 text-slate-900 font-semibold">{formValues.eventName}</td></tr>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400">Jenis Acara</td><td className="py-2.5 text-slate-900 capitalize">{formValues.eventType}</td></tr>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400">Target Sasaran</td><td className="py-2.5 text-slate-900">{formValues.targetAudience}</td></tr>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400">Estimasi Peserta</td><td className="py-2.5 text-slate-900">{formValues.participantEstimate || "100"} Orang</td></tr>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400">Durasi & Lokasi</td><td className="py-2.5 text-slate-900">{formValues.eventDuration} | {formValues.eventLocation}</td></tr>
                <tr className="border-b border-slate-100"><td className="py-2.5 font-bold text-slate-400">Divisi Terlibat</td><td className="py-2.5 text-slate-900">{formValues.selectedDivisions.join(", ")}</td></tr>
              </tbody>
            </table>
          </div>

          {viewMode === "preview" && (
            <div className="pt-6 text-xs text-slate-700 leading-relaxed space-y-4">
              <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider font-mono">ULASAN RINGKASAN KEGIATAN:</h4>
              <p className="whitespace-pre-wrap">{generatedDocs.summary}</p>
              <div className="pt-8 text-slate-400 font-mono text-[10px] border-t border-slate-100 text-center">
                Dokumen ini diterbitkan otomatis melalui portal SekreAI Universitas.
              </div>
            </div>
          )}
        </div>
      )}

      {/* PROPOSAL VIEW */}
      {selectedDocTab === "proposal" && generatedDocs.proposal && (
        <div className="space-y-6" id="view-proposal">
          {viewMode === "editor" ? (
            <div className="space-y-6">
              <div className="border-b pb-4 mb-4">
                <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono block mb-1">EDITOR PROPOSAL</div>
                <h2 className="text-xl font-bold text-slate-900 mt-1 font-sans">Edit Proposal Kegiatan</h2>
                <p className="text-xs text-slate-450 mt-1 font-semibold">Ubah draf proposal secara interaktif. Setiap teks format (Tebal, Miring, List) akan tersimpan langsung.</p>
              </div>

              <div className="space-y-5">
                {/* Judul */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Judul Proposal</label>
                  <input 
                    type="text"
                    value={generatedDocs.proposal.judul}
                    onChange={(e) => onUpdateProposal?.("judul", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs md:text-sm bg-white text-slate-800 font-semibold shadow-3xs"
                  />
                </div>

                {/* Latar Belakang */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">I. Latar Belakang</label>
                  <TipTapEditor 
                    content={generatedDocs.proposal.latarBelakang} 
                    onChange={(val) => onUpdateProposal?.("latarBelakang", val)} 
                  />
                </div>

                {/* Nama & Tema Kegiatan */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Nama Kegiatan</label>
                    <input 
                      type="text"
                      value={generatedDocs.proposal.namaKegiatan}
                      onChange={(e) => onUpdateProposal?.("namaKegiatan", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs md:text-sm bg-white text-slate-800 font-semibold shadow-3xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Tema Utama</label>
                    <input 
                      type="text"
                      value={generatedDocs.proposal.temaKegiatan || ""}
                      onChange={(e) => onUpdateProposal?.("temaKegiatan", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs md:text-sm bg-white text-slate-800 font-semibold shadow-3xs"
                    />
                  </div>
                </div>

                {/* Tujuan Kegiatan (List Builder) */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">II. Tujuan Kegiatan</label>
                  <div className="space-y-2">
                    {generatedDocs.proposal.tujuanKegiatan.map((t, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input 
                          type="text"
                          value={t}
                          onChange={(e) => {
                            const updated = [...generatedDocs.proposal!.tujuanKegiatan];
                            updated[idx] = e.target.value;
                            onUpdateProposal?.("tujuanKegiatan", updated);
                          }}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-850 font-semibold shadow-3xs"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const updated = generatedDocs.proposal!.tujuanKegiatan.filter((_, i) => i !== idx);
                            onUpdateProposal?.("tujuanKegiatan", updated);
                          }}
                          className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-100 transition-colors cursor-pointer shrink-0"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => {
                        const updated = [...generatedDocs.proposal!.tujuanKegiatan, "Poin tujuan baru"];
                        onUpdateProposal?.("tujuanKegiatan", updated);
                      }}
                      className="text-xs font-bold text-indigo-650 hover:text-indigo-800 flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Tujuan</span>
                    </button>
                  </div>
                </div>

                {/* Spesifikasi Pelaksanaan */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">III. Spesifikasi Pelaksanaan</label>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Sasaran Peserta</label>
                      <input 
                        type="text"
                        value={generatedDocs.proposal.sasaranPeserta}
                        onChange={(e) => onUpdateProposal?.("sasaranPeserta", e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Karakteristik & Bentuk Kegiatan</label>
                      <input 
                        type="text"
                        value={generatedDocs.proposal.bentukKegiatan}
                        onChange={(e) => onUpdateProposal?.("bentukKegiatan", e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Waktu & Tempat</label>
                      <input 
                        type="text"
                        value={generatedDocs.proposal.waktuTempat}
                        onChange={(e) => onUpdateProposal?.("waktuTempat", e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Rundown */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">IV. Rundown Jalannya Acara</label>
                  <div className="space-y-2">
                    {generatedDocs.proposal.susunanAcaraSingkat.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input 
                          type="text"
                          value={step}
                          onChange={(e) => {
                            const updated = [...generatedDocs.proposal!.susunanAcaraSingkat];
                            updated[idx] = e.target.value;
                            onUpdateProposal?.("susunanAcaraSingkat", updated);
                          }}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-mono text-slate-850 shadow-3xs bg-white"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const updated = generatedDocs.proposal!.susunanAcaraSingkat.filter((_, i) => i !== idx);
                            onUpdateProposal?.("susunanAcaraSingkat", updated);
                          }}
                          className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-100 transition-colors cursor-pointer shrink-0"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => {
                        const updated = [...generatedDocs.proposal!.susunanAcaraSingkat, "08.00 - 09.00 : Registrasi & Kopi Pagi"];
                        onUpdateProposal?.("susunanAcaraSingkat", updated);
                      }}
                      className="text-xs font-bold text-indigo-655 hover:text-indigo-800 flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Rundown</span>
                    </button>
                  </div>
                </div>

                {/* Penutup */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">V. Penutup Secara Formal</label>
                  <TipTapEditor 
                    content={generatedDocs.proposal.penutup} 
                    onChange={(val) => onUpdateProposal?.("penutup", val)} 
                  />
                </div>

                {/* Lembar Pengesahan Editor */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">VI. Lembar Pengesahan (Tanda Tangan)</label>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Ketua Pelaksana</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signatureKetua || ""}
                          onChange={(e) => onUpdateProposal?.("signatureKetua", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIM Ketua Pelaksana</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signatureNimKetua || ""}
                          onChange={(e) => onUpdateProposal?.("signatureNimKetua", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Sekretaris</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signatureSekretaris || ""}
                          onChange={(e) => onUpdateProposal?.("signatureSekretaris", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIM Sekretaris</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signatureNimSekretaris || ""}
                          onChange={(e) => onUpdateProposal?.("signatureNimSekretaris", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Pembina / Dekan</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signaturePembina || ""}
                          onChange={(e) => onUpdateProposal?.("signaturePembina", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIP / NIDN Pembina</label>
                        <input 
                          type="text"
                          value={generatedDocs.proposal.signatureNipPembina || ""}
                          onChange={(e) => onUpdateProposal?.("signatureNipPembina", e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 text-slate-900 font-sans text-xs md:text-sm leading-relaxed">
              {/* Center-aligned formal letterhead */}
              <div className="text-center pb-5 border-b-2 border-slate-900 mb-6 space-y-1 select-none">
                <p className="text-[11px] font-bold tracking-wider text-slate-700 uppercase">PANITIA PELAKSANA KEGIATAN KAMPUS</p>
                <h2 className="text-sm font-extrabold uppercase tracking-wide leading-normal">{formValues.eventName.toUpperCase()}</h2>
                <p className="text-[9px] text-slate-500 font-medium">Sekretariat: Gedung Student Center Kampus, Jalan Pendidikan No. 1</p>
                <div className="h-px bg-slate-900 w-full mt-1.5" />
                <div className="h-0.5 bg-slate-900 w-full mt-0.5" />
              </div>

              {/* Proposal Title */}
              <div className="text-center py-4 space-y-2">
                <h3 className="font-extrabold text-base uppercase tracking-wide leading-normal underline decoration-1">{generatedDocs.proposal.judul}</h3>
              </div>

              <div className="space-y-6 text-slate-800">
                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">I. LATAR BELAKANG</h4>
                  <div 
                    className="pl-1 text-slate-700 whitespace-pre-wrap leading-relaxed prose prose-sm max-w-none text-xs md:text-sm"
                    dangerouslySetInnerHTML={{ __html: generatedDocs.proposal.latarBelakang }}
                  />
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">II. TEMA & NAMA KEGIATAN</h4>
                  <div className="pl-1 text-slate-750 font-semibold">
                    <p>• <b>Nama Kegiatan:</b> {generatedDocs.proposal.namaKegiatan}</p>
                    <p>• <b>Tema Utama:</b> {generatedDocs.proposal.temaKegiatan || "-"}</p>
                  </div>
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">III. TUJUAN KEGIATAN</h4>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700 font-semibold">
                    {generatedDocs.proposal.tujuanKegiatan.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">IV. SPESIFIKASI PELAKSANAAN</h4>
                  <div className="pl-1 space-y-1.5 text-slate-750 font-semibold">
                    <p>• <b>Sasaran Peserta:</b> {generatedDocs.proposal.sasaranPeserta}</p>
                    <p>• <b>Karakteristik & Bentuk Kegiatan:</b> {generatedDocs.proposal.bentukKegiatan}</p>
                    <p>• <b>Waktu & Tempat Pelaksanaan:</b> {generatedDocs.proposal.waktuTempat}</p>
                  </div>
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">V. RUNDOWN JALANNYA ACARA</h4>
                  <div className="pl-1 space-y-1 font-mono text-[11px] text-slate-650 font-bold">
                    {generatedDocs.proposal.susunanAcaraSingkat.map((step, idx) => (
                      <div key={idx} className="border-b border-slate-100/50 pb-1 last:border-0">
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">VI. PENUTUP SECARA FORMAL</h4>
                  <div 
                    className="pl-1 text-slate-700 whitespace-pre-wrap leading-relaxed prose prose-sm max-w-none text-xs md:text-sm"
                    dangerouslySetInnerHTML={{ __html: generatedDocs.proposal.penutup }}
                  />
                </section>

                {/* Lembar Pengesahan */}
                <section className="pt-8 space-y-6 text-slate-900 border-t border-slate-200 mt-8 select-none">
                  <h4 className="text-center font-extrabold tracking-wide uppercase">LEMBAR PENGESAHAN</h4>
                  
                  <div className="grid grid-cols-2 gap-x-8 pt-4">
                    <div className="text-center space-y-16">
                      <div>
                        <p className="font-bold">Ketua Pelaksana,</p>
                      </div>
                      <div>
                        <p className="font-extrabold underline">{generatedDocs.proposal.signatureKetua || "Andi Setiawan"}</p>
                        <p className="text-slate-500 font-medium text-[10px]">NIM. {generatedDocs.proposal.signatureNimKetua || "230101001"}</p>
                      </div>
                    </div>
                    
                    <div className="text-center space-y-16">
                      <div>
                        <p className="font-bold">Sekretaris,</p>
                      </div>
                      <div>
                        <p className="font-extrabold underline">{generatedDocs.proposal.signatureSekretaris || "Budi Utomo"}</p>
                        <p className="text-slate-500 font-medium text-[10px]">NIM. {generatedDocs.proposal.signatureNimSekretaris || "230101002"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-16 pt-8 max-w-xs mx-auto">
                    <div>
                      <p className="font-bold">Mengetahui/Menyetujui,</p>
                      <p className="font-bold text-slate-600 text-[11px]">Pembina Organisasi / Dekan Fakultas</p>
                    </div>
                    <div>
                      <p className="font-extrabold underline">{generatedDocs.proposal.signaturePembina || "Dr. Ir. H. M. Zainal Arifin, M.T."}</p>
                      <p className="text-slate-500 font-medium text-[10px]">NIP. {generatedDocs.proposal.signatureNipPembina || "197508122003121001"}</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TIMELINE VIEW */}
      {selectedDocTab === "timeline" && generatedDocs.timeline && (() => {
        const total = generatedDocs.timeline.length;
        const completed = generatedDocs.timeline.filter(t => t.isDone).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        return (
          <div className="space-y-6" id="view-timeline">
            <div className="border-b pb-4 mb-4">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">TIMELINE MONITOR</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Persiapan & Alur Waktu Mundur (Countdown)</h2>
              <p className="text-xs text-slate-400 mt-1">Penyusunan kerja panitia terstruktur dari rentang koordinasi H-30 hingga H+7 pasca event.</p>
            </div>

            {/* Progress Tracker Card */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3" id="timeline-progress-tracker">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest font-mono">TIMELINE CHECKLIST</span>
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Progres Persiapan Berkas / Kegiatan</h3>
                </div>
                <span className="text-xs font-bold text-slate-705 py-1 px-2.5 bg-white border border-slate-100 rounded-lg inline-block">
                  {completed} dari {total} Langkah Tercapai ({percentage}%)
                </span>
              </div>
              
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden p-0.5 border border-slate-300/30">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-emerald-600 h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-sm"
                />
              </div>
            </div>

            {/* Interactive Vertical Timeline Node Representation */}
            <div className="relative border-l-2 border-slate-150 ml-3.5 pl-6 space-y-6" id="timeline-flow">
              {generatedDocs.timeline.map((item, idx) => {
                const isCompleted = !!item.isDone;
                return (
                  <div key={idx} className="relative">
                    {/* Node pin */}
                    <div className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-white ring-4 transition-all duration-300 ${
                      isCompleted 
                        ? "bg-emerald-500 ring-emerald-50" 
                        : "bg-indigo-600 ring-indigo-50"
                    }`} />
                    
                    <div className={`p-4 rounded-xl border transition-all duration-300 shadow-xs flex flex-col justify-between gap-3 ${
                      isCompleted 
                        ? "bg-emerald-50/10 border-emerald-150" 
                        : "bg-slate-50/80 border-slate-200/60 hover:bg-slate-50"
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                        <div className="space-y-1">
                          <span className="text-xs font-bold text-slate-905 bg-white border border-slate-150 px-2.5 py-0.5 rounded-md shadow-2xs inline-block">
                            {item.period}
                          </span>
                          <p className={`text-xs font-semibold leading-relaxed mt-1 transition-all ${
                            isCompleted ? "text-slate-400 line-through" : "text-slate-800"
                          }`}>{item.task}</p>
                        </div>
                        
                        <div className="flex flex-row sm:flex-col items-end gap-1.5 shrink-0">
                          <div className="flex gap-1">
                            <span className="text-[9px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.5 rounded">
                              {item.division}
                            </span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              item.priority === "Tinggi" ? "bg-rose-50 text-rose-700 border border-rose-100" :
                              item.priority === "Sedang" ? "bg-amber-50 text-amber-700 border border-amber-100" :
                              "bg-slate-100 text-slate-500"
                            }`}>
                              Prio: {item.priority}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end border-t border-slate-100 pt-2">
                        <button
                          type="button"
                          onClick={() => handleToggleTimelineItem(idx)}
                          className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer border ${
                            isCompleted 
                              ? "bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600" 
                              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-2xs"
                          }`}
                        >
                          <CheckCircle className={`w-3.5 h-3.5 ${isCompleted ? "text-white" : "text-slate-400"}`} />
                          <span>{isCompleted ? "Selesai" : "Tandai Selesai"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* JOBDESK VIEW */}
      {selectedDocTab === "jobdesk" && generatedDocs.jobdesk && (() => {
        let totalTasks = 0;
        let completedTasks = 0;
        generatedDocs.jobdesk.forEach(div => {
          div.tasks?.forEach(task => {
            totalTasks++;
            if (typeof task !== "string" && task.isCompleted) {
              completedTasks++;
            }
          });
        });
        const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        return (
          <div className="space-y-6" id="view-jobdesk">
            <div className="border-b pb-4 mb-4">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">JOBDESK GENERATOR</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Pembagian Tugas Setiap Divisi</h2>
              <p className="text-xs text-slate-400 mt-1">Draf ini memilah tanggung jawab agar tidak tumpang tindih terutama bagi anggota staff baru.</p>
            </div>

            {/* Progress Bar Header Card */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3" id="jobdesk-progress-tracker">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest font-mono">PROGRESS TRACKER</span>
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Kesiapan Kerja / Kepanitiaan (Jobdesk)</h3>
                </div>
                <span className="text-xs font-bold text-slate-705 py-1.5 px-3 bg-white border border-slate-150 rounded-lg inline-block">
                  {completedTasks} dari {totalTasks} Tugas Selesai ({percentage}%)
                </span>
              </div>
              
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden p-0.5 border border-slate-350/30">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full rounded-full shadow-xs"
                />
              </div>
              <p className="text-[10px] text-slate-450 font-medium leading-relaxed">
                Klik langsung pada draf tugas konkret staf di bawah untuk mengubah status realisasinya dan memantau kemajuan tim!
              </p>
            </div>

            <div className="space-y-8" id="jobdesk-list">
              {generatedDocs.jobdesk.map((div, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5 pointer-events-none text-7xl font-sans font-black">
                    {idx + 1}
                  </div>

                  <div className="flex items-center space-x-2.5 mb-3 border-b border-slate-100 pb-2">
                    <span className="p-1 px-2.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-black uppercase font-mono">
                      DIVISI 0{idx + 1}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm">{div.divisionName}</h3>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wide">Tanggung Jawab Utama</div>
                      <p className="text-slate-805 font-medium mt-0.5 leading-relaxed">{div.responsibility}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wide mb-1">Draf Tugas Konkret Staf (Klik untuk Menyelesaikan)</div>
                      <div className="grid grid-cols-1 gap-2">
                        {div.tasks.map((task, tid) => {
                          const isCompleted = typeof task !== "string" && !!task.isCompleted;
                          const text = typeof task === "string" ? task : task.text;
                          return (
                            <div 
                              key={tid}
                              onClick={() => handleToggleJobdeskTask(idx, tid)}
                              className={`flex items-start gap-2.5 p-2.5 rounded-lg border transition-all cursor-pointer ${
                                isCompleted 
                                  ? "bg-emerald-50/20 border-emerald-100 text-slate-400 line-through" 
                                  : "bg-slate-50/40 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700"
                              }`}
                            >
                              <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-all shrink-0 ${
                                isCompleted 
                                  ? "bg-emerald-500 border-emerald-600 text-white" 
                                  : "bg-white border-slate-300 text-transparent"
                              }`}>
                                <Check className="w-3 h-3 stroke-[3px]" />
                              </div>
                              <span className="font-semibold text-xs leading-normal flex-1">{text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100/60 text-[11px]">
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="text-[9px] text-slate-400 font-bold uppercase">Output / Deliverables</div>
                        <ul className="list-none space-y-1 text-slate-700 font-semibold mt-1">
                          {div.deliverables.map((del, d_idx) => (
                            <li key={d_idx} className="flex items-center space-x-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                              <span className="truncate">{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-amber-50/40 p-3 rounded-lg border border-amber-100 text-amber-900">
                        <div className="text-[9px] text-amber-700 font-bold uppercase">Hal Krusial Wajib Diwaspadai</div>
                        <p className="mt-1 font-medium leading-relaxed text-amber-905">{div.watchOut}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* RAB VIEW */}
      {selectedDocTab === "rab" && generatedDocs.rab && (() => {
        const rabPieData = (() => {
          const categoriesMap: Record<string, number> = {};
          generatedDocs.rab.items.forEach(item => {
            const cat = getCategoryForItem(item.item);
            categoriesMap[cat] = (categoriesMap[cat] || 0) + item.total;
          });
          return Object.entries(categoriesMap).map(([name, value]) => ({
            name,
            value
          })).filter(it => it.value > 0);
        })();

        const totalEstimate = generatedDocs.rab.totalEstimate;
        const emergencyFund = generatedDocs.rab.emergencyFund;
        const totalPlafon = totalEstimate + emergencyFund;

        const transactions = generatedDocs.rab.transactions || [];
        const totalInflows = transactions.filter(tx => tx.type === "in").reduce((sum, tx) => sum + tx.amount, 0);
        const totalOutflows = transactions.filter(tx => tx.type === "out").reduce((sum, tx) => sum + tx.amount, 0);
        const balance = totalInflows - totalOutflows;

        const comparisonData = [
          "Konsumsi",
          "Acara & Pemateri",
          "Kesekretariatan & Humas",
          "Logistik & Perlengkapan",
          "IT & Dokumentasi",
          "Lainnya / Kontingensi"
        ].map(cat => {
          const planned = generatedDocs.rab.items
            .filter(item => getCategoryForItem(item.item) === cat)
            .reduce((sum, item) => sum + item.total, 0);
          const actual = transactions
            .filter(tx => tx.category === cat && tx.type === "out")
            .reduce((sum, tx) => sum + tx.amount, 0);
          return {
            name: cat,
            Planned: planned,
            Actual: actual
          };
        });

        if (viewMode === "editor") {
          return (
            <div className="space-y-6" id="view-rab">
              <div className="border-b pb-4 mb-4">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">RAB REGISTER</span>
                <h2 className="text-xl font-bold text-slate-900 mt-1">Rancangan Anggaran Belanja (RAB) Sederhana</h2>
                <p className="text-xs text-slate-400 mt-1">Perhitungan draf belanja dibekali dana cadangan darurat 10% untuk bendahara pelaksana.</p>
              </div>

              {/* Financial Card Summary Indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="rab-grid-cards">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="text-[9px] text-slate-400 font-bold uppercase">Total Belanja Pokok</div>
                  <div className="text-base font-extrabold text-slate-900 mt-1">
                    Rp {totalEstimate.toLocaleString('id-ID')}
                  </div>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-amber-900">
                  <div className="text-[9px] text-amber-700 font-bold uppercase flex items-center gap-1">
                    <span>Dana Darurat (10%)</span>
                  </div>
                  <div className="text-base font-extrabold text-amber-800 mt-1">
                    Rp {emergencyFund.toLocaleString('id-ID')}
                  </div>
                </div>
                <div className="bg-indigo-900 text-white p-4 rounded-xl">
                  <div className="text-[9px] text-indigo-200 font-bold uppercase">Anggaran Disarankan</div>
                  <div className="text-base font-extrabold mt-1">
                    Rp {totalPlafon.toLocaleString('id-ID')}
                  </div>
                </div>
              </div>

              {/* Recharts Pie Chart & Category Table Panel */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                {/* Pie chart side */}
                <div className="md:col-span-5 flex flex-col items-center justify-center bg-white p-4 rounded-xl border border-slate-100 min-h-[220px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 self-start pl-1">DIAGRAM ALOKASI BIAYA</span>
                  <div className="w-full h-[180px]">
                    {rabPieData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={rabPieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={70}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {rabPieData.map((entry, index) => {
                              const color = CATEGORY_COLORS[entry.name] || "#727272";
                              return <Cell key={`cell-${index}`} fill={color} />;
                            })}
                          </Pie>
                          <Tooltip 
                            formatter={(value: any) => `Rp ${value.toLocaleString('id-ID')}`}
                            contentStyle={{ borderRadius: "8px", fontSize: "11px", fontFamily: "Inter", border: "1px solid #e2e8f0" }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-xs text-slate-400 font-medium">Tidak ada rincian belanja</div>
                    )}
                  </div>
                </div>
                
                {/* Category breakdown side */}
                <div className="md:col-span-7 flex flex-col justify-center space-y-3.5">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest font-mono">BREAKDOWN KATEGORI</span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-tight">Distribusi Anggaran Real-time</h3>
                  </div>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {rabPieData.map((item, idx) => {
                      const color = CATEGORY_COLORS[item.name] || "#727272";
                      const totalBudget = totalEstimate || 1;
                      const percentage = Math.round((item.value / totalBudget) * 100);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs bg-white p-2.5 rounded-lg border border-slate-100 shadow-3xs hover:border-slate-200 transition-all">
                          <div className="flex items-center space-x-2">
                            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                            <span className="font-semibold text-slate-700 truncate max-w-[150px] sm:max-w-none">{item.name}</span>
                          </div>
                          <div className="flex items-center space-x-3 shrink-0">
                            <span className="text-[10px] text-indigo-600 bg-indigo-50 font-bold px-1.5 py-0.5 rounded">
                              {percentage}%
                            </span>
                            <span className="font-extrabold text-slate-900">
                              Rp {item.value.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    {rabPieData.length === 0 && (
                      <p className="text-slate-400 italic text-xs">Kosongkan draf RAB untuk menyembunyikan rincian kategorisasi.</p>
                    )}
                  </div>
                </div>
              </div>
              {/* Interactive Table Representation */}
              <div className="overflow-x-auto border border-slate-150 rounded-xl bg-white shadow-3xs" id="rab-table-container">
                <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200">
                      <th className="p-2 sm:p-3 w-8 sm:w-10">No</th>
                      <th className="p-2 sm:p-3">Nama Kebutuhan (Klik untuk Edit)</th>
                      <th className="p-2 sm:p-3 w-16 sm:w-28 text-center">Volume</th>
                      <th className="p-2 sm:p-3 w-24 sm:w-36 text-right">Harga Unit</th>
                      <th className="p-2 sm:p-3 w-24 sm:w-36 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generatedDocs.rab.items.map((item, idx) => {
                      const catName = getCategoryForItem(item.item);
                      const dotColor = CATEGORY_COLORS[catName] || "#727272";
                      return (
                        <tr key={idx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-all">
                          <td className="p-2 sm:p-3 font-medium text-slate-400">{item.no || idx + 1}</td>
                          <td className="p-2 sm:p-3">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: dotColor }} title={catName} />
                              <input
                                type="text"
                                value={item.item}
                                onChange={(e) => handleUpdateRabItem(idx, "item", e.target.value)}
                                className="bg-transparent border-0 font-bold text-slate-800 focus:bg-white focus:ring-1 focus:ring-indigo-300 rounded px-1 -mx-1 w-full focus:outline-none"
                                title="Klik untuk mengubah nama barang"
                              />
                            </div>
                            <input
                              type="text"
                              value={item.notes}
                              onChange={(e) => handleUpdateRabItem(idx, "notes", e.target.value)}
                              className="bg-transparent border-0 text-[10px] text-slate-450 font-medium focus:bg-white focus:ring-1 focus:ring-indigo-300 rounded px-1 -mx-1 w-full focus:outline-none block"
                              title="Klik untuk mengubah catatan tambahan"
                              placeholder="Tambahkan catatan singkat..."
                            />
                          </td>
                          <td className="p-2 sm:p-3 text-center">
                            <input
                              type="text"
                              value={item.qty}
                              onChange={(e) => handleUpdateRabItem(idx, "qty", e.target.value)}
                              className="bg-transparent border-0 text-slate-600 font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-300 rounded px-1 -mx-1 w-full text-center focus:outline-none"
                              title="Klik untuk mengubah kuantitas"
                            />
                          </td>
                          <td className="p-2 sm:p-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <span className="text-slate-450">Rp</span>
                              <input
                                type="number"
                                value={item.unitPrice}
                                onChange={(e) => handleUpdateRabItem(idx, "unitPrice", parseInt(e.target.value) || 0)}
                                className="bg-transparent border-0 text-right font-medium text-slate-500 focus:bg-white focus:ring-1 focus:ring-indigo-300 rounded px-1 -mx-1 w-16 sm:w-24 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                title="Klik untuk mengubah nominal harga item"
                              />
                            </div>
                          </td>
                          <td className="p-2 sm:p-3 text-right font-bold text-slate-900 border-l border-slate-100 bg-slate-50/20">
                            Rp {item.total.toLocaleString('id-ID')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Suggestions and strategic notes */}
              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/80">
                <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-2">Tips Efisiensi Dana dari SekreAI:</h4>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-indigo-905">
                  {generatedDocs.rab.suggestions.map((s, idx) => (
                    <li key={idx} className="leading-relaxed font-semibold">{s}</li>
                  ))}
                </ul>
              </div>

              {/* ============================== EXPENSE TRACKER ============================== */}
              <div className="border-t border-slate-200 pt-6 mt-8 space-y-6">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">Manajemen Anggaran Aktif</span>
                    <h2 className="text-lg font-bold text-slate-900">Expense Tracker (Bendahara Workspace)</h2>
                  </div>
                </div>

                {/* Actual Realization Summaries */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="text-[9px] text-slate-400 font-bold uppercase">Plafon Anggaran (RAB)</div>
                    <div className="text-sm font-extrabold text-slate-800 mt-1">
                      Rp {totalPlafon.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-100 text-emerald-900">
                    <div className="text-[9px] text-emerald-700 font-bold uppercase">Kas Masuk (Actual)</div>
                    <div className="text-sm font-extrabold text-emerald-800 mt-1">
                      Rp {totalInflows.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div className="bg-rose-50/60 p-4 rounded-xl border border-rose-100 text-rose-900">
                    <div className="text-[9px] text-rose-707 font-bold uppercase">Kas Keluar (Actual)</div>
                    <div className="text-sm font-extrabold text-rose-800 mt-1">
                      Rp {totalOutflows.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div className={`p-4 rounded-xl border ${balance >= 0 ? "bg-indigo-900 text-white border-indigo-900" : "bg-red-700 text-white border-red-700"}`}>
                    <div className="text-[9px] opacity-80 font-bold uppercase">Sisa Saldo Kas</div>
                    <div className="text-sm font-extrabold mt-1">
                      Rp {balance.toLocaleString('id-ID')}
                    </div>
                  </div>
                </div>

                {/* Log Form and Comparison Chart Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Transaction Inflow/Outflow log form */}
                  <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-3xs">
                    <div>
                      <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest font-mono">INPUT TRANSAKSI</span>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-tight mt-0.5">Catat Arus Kas Baru</h3>
                    </div>

                    <form onSubmit={handleAddTxSubmit} className="space-y-3 text-xs">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Keterangan / Detail</label>
                        <input
                          type="text"
                          required
                          value={txDesc}
                          onChange={(e) => setTxDesc(e.target.value)}
                          placeholder="Sewa printer, beli konsumsi, dll."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Nominal (Rp)</label>
                          <input
                            type="number"
                            required
                            min="1"
                            value={txAmount}
                            onChange={(e) => setTxAmount(e.target.value ? Number(e.target.value) : "")}
                            placeholder="Nominal"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Tanggal</label>
                          <input
                            type="date"
                            required
                            value={txDate}
                            onChange={(e) => setTxDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Tipe</label>
                          <select
                            value={txType}
                            onChange={(e) => setTxType(e.target.value as "in" | "out")}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-850 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="out">Kas Keluar (Belanja)</option>
                            <option value="in">Kas Masuk (Pemasukan)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Kategori</label>
                          <select
                            value={txCategory}
                            onChange={(e) => setTxCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-850 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="Konsumsi">Konsumsi</option>
                            <option value="Acara & Pemateri">Acara & Pemateri</option>
                            <option value="Kesekretariatan & Humas">Kesekretariatan & Humas</option>
                            <option value="Logistik & Perlengkapan">Logistik & Perlengkapan</option>
                            <option value="IT & Dokumentasi">IT & Dokumentasi</option>
                            <option value="Lainnya / Kontingensi">Lainnya / Kontingensi</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 px-4 bg-indigo-650 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-xs mt-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Catat Transaksi</span>
                      </button>
                    </form>
                  </div>

                  {/* Recharts Double Bar Chart comparison */}
                  <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest font-mono">GRAFIK PERBANDINGAN</span>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-tight mt-0.5">Estimasi RAB vs. Realisasi Pengeluaran Kas</h3>
                    </div>

                    <div className="w-full h-[200px] mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={comparisonData}
                          margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            tick={{ fill: '#64748b', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) => value.split(" ")[0]}
                          />
                          <YAxis 
                            tick={{ fill: '#64748b', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) => value >= 1000000 ? `${(value/1000000).toFixed(1)}M` : value >= 1000 ? `${(value/1000).toFixed(0)}k` : value}
                          />
                          <Tooltip 
                            formatter={(value: any) => `Rp ${value.toLocaleString('id-ID')}`}
                            contentStyle={{ borderRadius: "8px", fontSize: "11px", fontFamily: "Inter", border: "1px solid #e2e8f0" }}
                          />
                          <Legend 
                            wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }} 
                            verticalAlign="bottom" 
                            height={32}
                          />
                          <Bar dataKey="Planned" name="Estimasi RAB" fill="#818cf8" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="Actual" name="Realisasi Pengeluaran" fill="#fb7185" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Ledger BKU Logs Table */}
                <div className="space-y-2">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">BUKU KAS UMUM</span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-tight">Jurnal Riwayat Arus Kas Panitia</h3>
                  </div>

                  <div className="overflow-x-auto border border-slate-150 rounded-xl bg-white shadow-3xs">
                    <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200">
                          <th className="p-2 sm:p-3 w-20 sm:w-24">Tanggal</th>
                          <th className="p-2 sm:p-3">Keterangan</th>
                          <th className="p-2 sm:p-3 w-24 sm:w-32">Kategori</th>
                          <th className="p-2 sm:p-3 w-16 sm:w-20 text-center">Jenis</th>
                          <th className="p-2 sm:p-3 w-24 sm:w-32 text-right">Nominal</th>
                          <th className="p-2 sm:p-3 w-10 sm:w-12 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((tx) => (
                          <tr key={tx.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-all font-medium">
                            <td className="p-2 sm:p-3 text-slate-500 whitespace-nowrap">{tx.date}</td>
                            <td className="p-2 sm:p-3 text-slate-800 font-bold">{tx.description}</td>
                            <td className="p-2 sm:p-3">
                              <span className="inline-flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: CATEGORY_COLORS[tx.category] || "#727272" }} />
                                <span className="text-slate-605 text-[10px] sm:text-[11px] truncate max-w-[80px] sm:max-w-none">{tx.category}</span>
                              </span>
                            </td>
                            <td className="p-2 sm:p-3 text-center">
                              <span className={`px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-extrabold uppercase ${
                                tx.type === "in" 
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                                  : "bg-rose-50 text-rose-700 border border-rose-200"
                              }`}>
                                {tx.type === "in" ? "Masuk" : "Keluar"}
                              </span>
                            </td>
                            <td className="p-2 sm:p-3 text-right font-extrabold text-slate-900 whitespace-nowrap">
                              Rp {tx.amount.toLocaleString('id-ID')}
                            </td>
                            <td className="p-2 sm:p-3 text-center">
                              <button
                                type="button"
                                onClick={() => onDeleteTransaction && onDeleteTransaction(tx.id)}
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg border border-rose-100 transition-colors cursor-pointer"
                                title="Hapus transaksi"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {transactions.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-6 text-center text-slate-400 italic font-semibold">
                              Belum ada riwayat transaksi kas masuk / kas keluar.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          );
        } else {
          // viewMode === "preview" (clean, non-editable, printable report)
          return (
            <div className="space-y-8 font-sans text-slate-800 animate-fade-in" id="view-rab-preview">
              <div className="text-center border-b border-slate-200 pb-5">
                <h3 className="font-sans font-extrabold text-slate-900 text-base uppercase tracking-wide leading-relaxed">LAPORAN RENCANA ANGGARAN BELANJA & REALISASI KAS</h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono uppercase">PERTANGGUNGJAWABAN BENDAHARA – {formValues.eventName.toUpperCase()}</p>
              </div>

              {/* Section 1: RAB Sederhana */}
              <section className="space-y-3">
                <h4 className="font-extrabold text-slate-900 text-xs border-l-4 border-indigo-650 pl-2 uppercase tracking-wide">I. RENCANA ANGGARAN BELANJA (ESTIMASI RAB)</h4>
                
                <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
                  <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                        <th className="p-2.5 w-10">No</th>
                        <th className="p-2.5">Kebutuhan / Item Belanja</th>
                        <th className="p-2.5 w-24 text-center">Volume</th>
                        <th className="p-2.5 w-28 text-right">Harga Unit</th>
                        <th className="p-2.5 w-28 text-right">Total Estimasi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {generatedDocs.rab.items.map((item, idx) => (
                        <tr key={idx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/30">
                          <td className="p-2.5 text-slate-400 font-medium">{item.no || idx + 1}</td>
                          <td className="p-2.5 font-bold text-slate-805">
                            <div>{item.item}</div>
                            {item.notes && <div className="text-[9px] text-slate-400 font-normal">{item.notes}</div>}
                          </td>
                          <td className="p-2.5 text-center text-slate-605 font-semibold">{item.qty}</td>
                          <td className="p-2.5 text-right text-slate-605 font-medium">Rp {item.unitPrice.toLocaleString('id-ID')}</td>
                          <td className="p-2.5 text-right font-bold text-slate-900">Rp {item.total.toLocaleString('id-ID')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] space-y-1.5 font-semibold">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Estimasi Pengeluaran Pokok:</span>
                    <span className="font-bold text-slate-900">Rp {totalEstimate.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Alokasi Dana Cadangan / Emergency (10%):</span>
                    <span className="font-bold text-slate-900">Rp {emergencyFund.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="h-px bg-slate-200 my-1" />
                  <div className="flex justify-between text-xs">
                    <span className="font-extrabold text-indigo-950">Total Plafon Anggaran:</span>
                    <span className="font-extrabold text-indigo-650">Rp {totalPlafon.toLocaleString('id-ID')}</span>
                  </div>
                  {generatedDocs.rab.notes && (
                    <div className="pt-2 text-[10px] text-slate-500 italic leading-relaxed border-t border-slate-200">
                      <strong>Catatan Anggaran:</strong> {generatedDocs.rab.notes}
                    </div>
                  )}
                </div>
              </section>

              {/* Section 2: Realisasi Kas / Ledger */}
              <section className="space-y-3 pt-2">
                <h4 className="font-extrabold text-slate-900 text-xs border-l-4 border-indigo-600 pl-2 uppercase tracking-wide">II. REALISASI KAS KEUANGAN (BUKU KAS UMUM)</h4>
                
                <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
                  <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                        <th className="p-2.5 w-24">Tanggal</th>
                        <th className="p-2.5">Keterangan Transaksi</th>
                        <th className="p-2.5 w-28">Kategori</th>
                        <th className="p-2.5 w-20 text-center">Tipe</th>
                        <th className="p-2.5 w-28 text-right">Nominal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="border-b border-slate-100 last:border-0">
                          <td className="p-2.5 text-slate-500">{tx.date}</td>
                          <td className="p-2.5 font-bold text-slate-800">{tx.description}</td>
                          <td className="p-2.5 text-slate-600 font-medium">{tx.category}</td>
                          <td className="p-2.5 text-center">
                            <span className={`text-[9px] font-extrabold uppercase ${
                              tx.type === "in" ? "text-emerald-700" : "text-rose-700"
                            }`}>
                              {tx.type === "in" ? "Masuk" : "Keluar"}
                            </span>
                          </td>
                          <td className="p-2.5 text-right font-bold text-slate-900">
                            Rp {tx.amount.toLocaleString('id-ID')}
                          </td>
                        </tr>
                      ))}
                      {transactions.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-slate-400 italic">
                            Belum ada catatan realisasi transaksi kas (buku kas kosong).
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] space-y-1.5 font-semibold">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Kas Masuk (Pemasukan):</span>
                    <span className="font-bold text-emerald-700">Rp {totalInflows.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Kas Keluar (Pengeluaran):</span>
                    <span className="font-bold text-rose-700">Rp {totalOutflows.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="h-px bg-slate-200 my-1" />
                  <div className="flex justify-between text-xs">
                    <span className="font-extrabold text-slate-900">Sisa Saldo Kas Terakhir:</span>
                    <span className={`font-extrabold ${balance >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
                      Rp {balance.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </section>

              {/* Section 3: Strategic Tips */}
              <section className="bg-indigo-50/30 p-4 rounded-xl border border-indigo-100/50 text-[11px] space-y-2 font-semibold">
                <span className="font-bold text-indigo-950 uppercase tracking-widest text-[9px] block">Rekomendasi Manajemen Keuangan</span>
                <ul className="list-disc pl-4 space-y-1 text-slate-750 font-medium">
                  {generatedDocs.rab.suggestions.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </section>
            </div>
          );
        }
      })()}

      {/* LPJ VIEW */}
      {selectedDocTab === "lpj" && generatedDocs.lpj && (
        <div className="space-y-6" id="view-lpj">
          {viewMode === "editor" ? (
            <div className="space-y-6">
              <div className="border-b pb-4 mb-4">
                <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono block mb-1">EDITOR LPJ</div>
                <h2 className="text-xl font-bold text-slate-900 mt-1 font-sans">Edit Outline LPJ</h2>
                <p className="text-xs text-slate-455 mt-1 font-semibold">Sesuaikan template Laporan Pertanggungjawaban (LPJ) secara langsung menggunakan editor.</p>
              </div>

              <div className="space-y-5">
                {/* Cover Title */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Judul LPJ / Cover</label>
                  <input 
                    type="text"
                    value={generatedDocs.lpj.coverTitle}
                    onChange={(e) => onUpdateLpj?.("coverTitle", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs md:text-sm bg-white text-slate-800 font-semibold shadow-3xs"
                  />
                </div>

                {/* Latar Belakang */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">1. Pendahuluan & Latar Belakang</label>
                  <TipTapEditor 
                    content={generatedDocs.lpj.latarBelakang} 
                    onChange={(val) => onUpdateLpj?.("latarBelakang", val)} 
                  />
                </div>

                {/* Realisasi Kegiatan */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">2. Tujuan & Realisasi Jalannya Acara</label>
                  <TipTapEditor 
                    content={generatedDocs.lpj.realisasiKegiatan} 
                    onChange={(val) => onUpdateLpj?.("realisasiKegiatan", val)} 
                  />
                </div>

                {/* Evaluasi Acara */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">3. Evaluasi Umum Acara</label>
                  <TipTapEditor 
                    content={generatedDocs.lpj.evaluasiAcara || ""} 
                    onChange={(val) => onUpdateLpj?.("evaluasiAcara", val)} 
                  />
                </div>

                {/* Kendala (List Builder) */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">4. Kumpulan Kendala Lapangan</label>
                  <div className="space-y-2">
                    {generatedDocs.lpj.kendala.map((k, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input 
                          type="text"
                          value={k}
                          onChange={(e) => {
                            const updated = [...generatedDocs.lpj!.kendala];
                            updated[idx] = e.target.value;
                            onUpdateLpj?.("kendala", updated);
                          }}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-850 font-semibold shadow-3xs"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const updated = generatedDocs.lpj!.kendala.filter((_, i) => i !== idx);
                            onUpdateLpj?.("kendala", updated);
                          }}
                          className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-100 transition-colors cursor-pointer shrink-0"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => {
                        const updated = [...generatedDocs.lpj!.kendala, "Kendala lapangan baru"];
                        onUpdateLpj?.("kendala", updated);
                      }}
                      className="text-xs font-bold text-indigo-655 hover:text-indigo-800 flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Kendala</span>
                    </button>
                  </div>
                </div>

                {/* Solusi & Rekomendasi (List Builder) */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">5. Solusi & Rekomendasi</label>
                  <div className="space-y-2">
                    {generatedDocs.lpj.solusiRekomendasi.map((s, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input 
                          type="text"
                          value={s}
                          onChange={(e) => {
                            const updated = [...generatedDocs.lpj!.solusiRekomendasi];
                            updated[idx] = e.target.value;
                            onUpdateLpj?.("solusiRekomendasi", updated);
                          }}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-855 font-semibold shadow-3xs"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const updated = generatedDocs.lpj!.solusiRekomendasi.filter((_, i) => i !== idx);
                            onUpdateLpj?.("solusiRekomendasi", updated);
                          }}
                          className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-100 transition-colors cursor-pointer shrink-0"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => {
                        const updated = [...generatedDocs.lpj!.solusiRekomendasi, "Rekomendasi panitia baru"];
                        onUpdateLpj?.("solusiRekomendasi", updated);
                      }}
                      className="text-xs font-bold text-indigo-655 hover:text-indigo-800 flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Rekomendasi</span>
                    </button>
                  </div>
                </div>

                {/* Catatan Anggaran & Dokumentasi */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Realisasi Anggaran Notes</label>
                    <textarea 
                      value={generatedDocs.lpj.realisasiAnggaranNotes}
                      onChange={(e) => onUpdateLpj?.("realisasiAnggaranNotes", e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-850 font-semibold shadow-3xs resize-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Dokumentasi Notes</label>
                    <textarea 
                      value={generatedDocs.lpj.dokumentasiNotes}
                      onChange={(e) => onUpdateLpj?.("dokumentasiNotes", e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-850 font-semibold shadow-3xs resize-none"
                    />
                  </div>
                </div>

                {/* Penutup */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">6. Penutup</label>
                  <TipTapEditor 
                    content={generatedDocs.lpj.penutup} 
                    onChange={(val) => onUpdateLpj?.("penutup", val)} 
                  />
                </div>

                {/* Lembar Pengesahan Editor */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Lembar Pengesahan (Tanda Tangan)</label>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Ketua Pelaksana</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signatureKetua || ""}
                          onChange={(e) => onUpdateLpj?.("signatureKetua", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIM Ketua Pelaksana</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signatureNimKetua || ""}
                          onChange={(e) => onUpdateLpj?.("signatureNimKetua", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Sekretaris</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signatureSekretaris || ""}
                          onChange={(e) => onUpdateLpj?.("signatureSekretaris", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIM Sekretaris</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signatureNimSekretaris || ""}
                          onChange={(e) => onUpdateLpj?.("signatureNimSekretaris", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Nama Pembina / Dekan</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signaturePembina || ""}
                          onChange={(e) => onUpdateLpj?.("signaturePembina", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">NIP / NIDN Pembina</label>
                        <input 
                          type="text"
                          value={generatedDocs.lpj.signatureNipPembina || ""}
                          onChange={(e) => onUpdateLpj?.("signatureNipPembina", e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-slate-202 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white text-slate-800 font-semibold shadow-3xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 text-slate-900 font-sans text-xs md:text-sm leading-relaxed">
              {/* Center-aligned formal letterhead */}
              <div className="text-center pb-5 border-b-2 border-slate-900 mb-6 space-y-1 select-none">
                <p className="text-[11px] font-bold tracking-wider text-slate-707 uppercase">PANITIA PELAKSANA KEGIATAN KAMPUS</p>
                <h2 className="text-sm font-extrabold uppercase tracking-wide leading-normal">{formValues.eventName.toUpperCase()}</h2>
                <p className="text-[9px] text-slate-500 font-medium">Sekretariat: Gedung Student Center Kampus, Jalan Pendidikan No. 1</p>
                <div className="h-px bg-slate-900 w-full mt-1.5" />
                <div className="h-0.5 bg-slate-900 w-full mt-0.5" />
              </div>

              {/* LPJ Title */}
              <div className="text-center py-4 space-y-2">
                <h3 className="font-extrabold text-base uppercase tracking-wide leading-normal underline decoration-1">{generatedDocs.lpj.coverTitle}</h3>
                <p className="text-[10px] text-slate-400 font-mono uppercase">LAPORAN AKUNTABILITAS BENDAHARA & SEKRETARIS</p>
              </div>

              <div className="space-y-6 text-slate-850">
                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">1. PENDAHULUAN & LATAR BELAKANG</h4>
                  <div 
                    className="pl-1 text-slate-700 leading-relaxed text-xs prose prose-sm max-w-none md:text-sm"
                    dangerouslySetInnerHTML={{ __html: generatedDocs.lpj.latarBelakang }}
                  />
                </section>

                <section>
                  <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">2. TUJUAN & REALISASI JALANNYA ACARA</h4>
                  <div 
                    className="pl-1 text-slate-705 leading-relaxed text-xs prose prose-sm max-w-none md:text-sm"
                    dangerouslySetInnerHTML={{ __html: generatedDocs.lpj.realisasiKegiatan }}
                  />
                </section>

                {generatedDocs.lpj.evaluasiAcara && (
                  <section>
                    <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">3. EVALUASI UMUM ACARA</h4>
                    <div 
                      className="pl-1 text-slate-700 leading-relaxed text-xs prose prose-sm max-w-none md:text-sm"
                      dangerouslySetInnerHTML={{ __html: generatedDocs.lpj.evaluasiAcara }}
                    />
                  </section>
                )}

                <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[9px] text-rose-500 font-bold uppercase tracking-wider block">Kumpulan Kendala Riil Panitia</span>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 mt-2 font-semibold">
                      {generatedDocs.lpj.kendala.map((k, idx) => (
                        <li key={idx}>{k}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">Solusi & Rekomendasi Teruji</span>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 mt-2 font-semibold">
                      {generatedDocs.lpj.solusiRekomendasi.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section className="text-xs space-y-2 font-semibold pl-1">
                  <div>
                    <h4 className="font-extrabold text-slate-900 uppercase text-[10px] mb-1 block">Catatan Pertanggungjawaban Keuangan & Dokumen</h4>
                    <p className="text-slate-700 leading-normal">{generatedDocs.lpj.realisasiAnggaranNotes}</p>
                  </div>
                  {generatedDocs.lpj.dokumentasiNotes && (
                    <div>
                      <p className="text-slate-500 leading-normal font-mono text-[10px]">{generatedDocs.lpj.dokumentasiNotes}</p>
                    </div>
                  )}
                </section>

                {generatedDocs.lpj.penutup && (
                  <section>
                    <h4 className="font-extrabold border-b border-slate-200 pb-1 mb-2 tracking-wide text-slate-900">6. PENUTUP REKAP</h4>
                    <div 
                      className="pl-1 text-slate-700 leading-relaxed text-xs prose prose-sm max-w-none md:text-sm"
                      dangerouslySetInnerHTML={{ __html: generatedDocs.lpj.penutup }}
                    />
                  </section>
                )}

                {/* Lembar Pengesahan */}
                <section className="pt-8 space-y-6 text-slate-900 border-t border-slate-200 mt-8 select-none">
                  <h4 className="text-center font-extrabold tracking-wide uppercase">LEMBAR PENGESAHAN</h4>
                  
                  <div className="grid grid-cols-2 gap-x-8 pt-4">
                    <div className="text-center space-y-16">
                      <div>
                        <p className="font-bold">Ketua Pelaksana,</p>
                      </div>
                      <div>
                        <p className="font-extrabold underline">{generatedDocs.lpj.signatureKetua || "Andi Setiawan"}</p>
                        <p className="text-slate-500 font-medium text-[10px]">NIM. {generatedDocs.lpj.signatureNimKetua || "230101001"}</p>
                      </div>
                    </div>
                    
                    <div className="text-center space-y-16">
                      <div>
                        <p className="font-bold">Sekretaris,</p>
                      </div>
                      <div>
                        <p className="font-extrabold underline">{generatedDocs.lpj.signatureSekretaris || "Budi Utomo"}</p>
                        <p className="text-slate-500 font-medium text-[10px]">NIM. {generatedDocs.lpj.signatureNimSekretaris || "230101002"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-16 pt-8 max-w-xs mx-auto">
                    <div>
                      <p className="font-bold">Mengetahui/Menyetujui,</p>
                      <p className="font-bold text-slate-600 text-[11px]">Pembina Organisasi / Dekan Fakultas</p>
                    </div>
                    <div>
                      <p className="font-extrabold underline">{generatedDocs.lpj.signaturePembina || "Dr. Ir. H. M. Zainal Arifin, M.T."}</p>
                      <p className="text-slate-500 font-medium text-[10px]">NIP. {generatedDocs.lpj.signatureNipPembina || "197508122003121001"}</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      )}

      {/* EVENT HEALTH SCORE VIEW */}
      {selectedDocTab === "healthScore" && generatedDocs.healthScore && (() => {
        const score = generatedDocs.healthScore.scoreOverall;
        let statusText = "Siap dengan Catatan";
        let statusColor = "bg-amber-100 text-amber-800 border-amber-205";
        let bgGradient = "from-amber-50/40 to-amber-50/10 border-amber-200";
        if (score >= 85) {
          statusText = "Sangat Siap";
          statusColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
          bgGradient = "from-emerald-50/40 to-emerald-50/10 border-emerald-200";
        } else if (score >= 70) {
          statusText = "Siap dengan Catatan";
          statusColor = "bg-amber-100 text-amber-800 border-amber-250";
          bgGradient = "from-amber-50/40 to-amber-50/10 border-amber-200";
        } else if (score >= 50) {
          statusText = "Perlu Banyak Perbaikan";
          statusColor = "bg-orange-100 text-orange-800 border-orange-200";
          bgGradient = "from-orange-50/40 to-orange-50/10 border-orange-200";
        } else {
          statusText = "Perlu Disiapkan Ulang";
          statusColor = "bg-red-100 text-red-800 border-red-200";
          bgGradient = "from-red-50/40 to-red-50/10 border-red-200";
        }

        return (
          <div className="space-y-6" id="view-healthScore">
            <div className="border-b pb-4 mb-4">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">HEALTH ANALYSIS DIAGNOSTIC</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Uji Kesiapan & Faktor Risiko Acara</h2>
              <p className="text-xs text-slate-400 mt-1">Sistem analisis kuantitatif fungsional ormawa menguji draf brief sebelum hari eksekusi.</p>
            </div>

            {/* OVERALL PREMIUM METRIC DISPLAY CARD */}
            <div className={`p-6 rounded-2xl border bg-gradient-to-br ${bgGradient} flex flex-col sm:flex-row items-center justify-between gap-5`}>
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">OVERALL READINESS STATUS</span>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <span className="text-4xl font-black text-slate-950">{score}%</span>
                  <span className={`px-3 py-1 text-xs font-extrabold border rounded-lg ${statusColor}`}>
                    {statusText}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">Menganalisis draf parameter kelengkapan proposal, fungsional divisi panitia, korelasi timeline persiapan, dan anggaran realistis.</p>
              </div>
              <div className="w-24 h-24 shrink-0 flex items-center justify-center relative">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                  <circle cx="48" cy="48" r="40" stroke={score >= 85 ? "#10b981" : score >= 70 ? "#eab308" : score >= 50 ? "#f97316" : "#ef4444"} strokeWidth="8" fill="transparent"
                          strokeDasharray={2 * Math.PI * 40}
                          strokeDashoffset={2 * Math.PI * 40 * (1 - score / 100)} />
                </svg>
                <span className="absolute text-sm font-black text-slate-800">{score}%</span>
              </div>
            </div>

            {/* Multi-Dimensional Breakdowns */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">RINCIAN DIMENSI KESIAPAN</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3" id="health-score-metrics">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase leading-snug">Konsep Acara</span>
                  <span className="text-base font-black text-slate-900 mt-1 block">{generatedDocs.healthScore.scoreKonsep}%</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase leading-snug">Kesiapan Teknis</span>
                  <span className="text-base font-black text-slate-900 mt-1 block">{generatedDocs.healthScore.scoreTeknis}%</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase leading-snug">Fokus Target</span>
                  <span className="text-base font-black text-slate-900 mt-1 block">{generatedDocs.healthScore.scoreTarget}%</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase leading-snug">Tim Divisi</span>
                  <span className="text-base font-black text-slate-900 mt-1 block">{generatedDocs.healthScore.scoreDivisi}%</span>
                </div>
                <div className="bg-[#101e4c] p-4 rounded-xl text-center text-white col-span-2 sm:col-span-1">
                  <span className="text-[9px] text-slate-300 font-bold block uppercase leading-snug">Tingkat Risiko</span>
                  <span className="text-xs font-extrabold mt-1.5 block tracking-wide">{generatedDocs.healthScore.risksRating}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 space-y-2">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Analisis Keunggulan</span>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-650 leading-relaxed font-semibold">
                  {generatedDocs.healthScore.strengths.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-55 rounded-xl border border-slate-150 space-y-2">
                <span className="text-[10px] text-rose-500 font-bold block uppercase tracking-wider">Potensi Ancaman / Risiko</span>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-rose-650 leading-relaxed font-semibold">
                  {generatedDocs.healthScore.potentialRisks.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Next steps strategic widget */}
            <div className="bg-[#FAFAFF] border border-indigo-100 rounded-xl p-5">
              <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-widest mb-3 font-mono">Rekomendasi Tindakan Korektif (Next Steps)</h4>
              <ul className="list-decimal pl-4 space-y-2 text-xs text-indigo-900">
                {generatedDocs.healthScore.nextSteps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">{step}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })()}

      {/* EMERGENCY MODE VIEW */}
      {selectedDocTab === "emergencyMode" && generatedDocs.emergencyMode && (
        <div className="space-y-6 animate-fade-in" id="view-emergencyMode">
          <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-2xl p-6 relative overflow-hidden shadow-md">
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none">
              <ShieldAlert className="w-24 h-24" />
            </div>
            <span className="px-2 py-0.5 text-[8px] font-extrabold bg-white text-rose-700 rounded-full font-mono uppercase tracking-widest">EMERGENCY MITIGATION</span>
            <h2 className="text-xl font-extrabold mt-1 tracking-tight">Checklist Pengamanan Krisis Panitia</h2>
            <p className="text-xs text-rose-100 mt-1.5 leading-relaxed max-w-lg">
              Ketika persiapan waktu sangat mepet atau darurat, potong fungsionalitas sekunder secara radikal dan fokuskan ormawa pada 5 pilar utama di bawah.
            </p>
          </div>

          {/* Interactive Task Checker */}
          <div className="bg-white rounded-xl border border-rose-100 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-rose-55 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-rose-100 text-rose-700 text-xs font-black flex items-center justify-center font-mono">!</span>
                <h4 className="font-extrabold text-slate-900 text-xs tracking-wide">TOP 5 PRIORITAS ABSOLUT</h4>
              </div>
              <span className="text-[10px] text-rose-600 font-mono font-bold uppercase">KLIK UNTUK MENYELESAIKAN</span>
            </div>

            <ul className="list-none space-y-2.5 text-xs text-slate-700">
              {generatedDocs.emergencyMode.topPriorities.map((item, idx) => {
                const taskId = `priority_${idx}`;
                const isChecked = !!checkedPriorities[taskId];
                return (
                  <li 
                    key={idx} 
                    onClick={() => setCheckedPriorities(prev => ({ ...prev, [taskId]: !prev[taskId] }))}
                    className={`flex items-start space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                      isChecked 
                        ? "bg-emerald-50/20 border-emerald-105 text-slate-450 line-through" 
                        : "bg-slate-50/40 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                      isChecked 
                        ? "bg-emerald-500 border-emerald-600 text-white" 
                        : "bg-white border-slate-300 text-transparent"
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <span className="font-bold flex-1 leading-normal">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200/80">
              <span className="text-[10px] text-rose-600 font-bold block uppercase font-mono">Berkas Harus TUNTAS Besok Pagi:</span>
              <ul className="list-disc pl-4 space-y-2 text-xs text-slate-705 mt-2 font-medium leading-relaxed">
                {generatedDocs.emergencyMode.filesFinalized.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200/80">
              <span className="text-[10px] text-indigo-600 font-bold block uppercase font-mono">Sederhanakan / Potong Bagian Ini:</span>
              <ul className="list-disc pl-4 space-y-2 text-xs text-slate-705 mt-2 font-medium leading-relaxed">
                {generatedDocs.emergencyMode.itemsSimplified.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#FFFBFB] rounded-xl border border-red-100/60 p-5">
            <h4 className="text-xs font-bold text-red-950 uppercase tracking-widest mb-3 font-mono">Rencana Operasional Harian (Day-by-Day Countdown)</h4>
            <div className="space-y-3 text-xs" id="emergency-days">
              {generatedDocs.emergencyMode.actionPlanDays.map((day, idx) => {
                const taskId = `day_${idx}`;
                const isChecked = !!checkedPriorities[taskId];
                return (
                  <div 
                    key={idx} 
                    onClick={() => setCheckedPriorities(prev => ({ ...prev, [taskId]: !prev[taskId] }))}
                    className={`flex items-start space-x-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                      isChecked 
                        ? "bg-slate-50 border-slate-200 text-slate-450 line-through" 
                        : "bg-white border-slate-100 hover:border-red-100 hover:bg-red-50/10 text-slate-800"
                    }`}
                  >
                    <span className={`p-1 px-2.5 rounded text-[10px] font-black tracking-tight font-mono shrink-0 transition-all ${
                      isChecked 
                        ? "bg-slate-200 text-slate-400" 
                        : "bg-red-50 text-red-700"
                    }`}>
                      {day.day}
                    </span>
                    <p className="font-semibold leading-relaxed flex-1">{day.action}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
