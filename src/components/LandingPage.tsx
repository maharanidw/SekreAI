/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  FileText, 
  Calendar, 
  Users, 
  DollarSign, 
  ShieldAlert, 
  Activity, 
  ArrowRight, 
  Sparkles, 
  CheckCircle,
  XCircle,
  AlertTriangle
} from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
  onLoadDemo: () => void;
}

export default function LandingPage({ onStart, onLoadDemo }: LandingPageProps) {
  // 3 Exact Pain Cards requested
  const painCards = [
    {
      title: "Proposal belum mulai",
      desc: "Ide acara sudah ada, tapi belum berubah menjadi dokumen yang bisa direview."
    },
    {
      title: "Timeline masih berantakan",
      desc: "Persiapan acara tersebar di chat dan belum punya prioritas yang jelas."
    },
    {
      title: "Jobdesk belum rapi",
      desc: "Tanggung jawab divisi sering tumpang tindih menjelang hari-H."
    }
  ];

  // Core features for students showcase
  const features = [
    {
      icon: <FileText className="w-5 h-5 text-indigo-600" />,
      title: "Proposal Formulator",
      desc: "Draf proposal formal, runtut, dan siap diajukan ke dewan pembina UKM atau birokrasi fakultas."
    },
    {
      icon: <Calendar className="w-5 h-5 text-indigo-600" />,
      title: "Interactive Timeline",
      desc: "Pantau mundur tenggat waktu dari H-30 secara beruntun lengkap dengan pembagian divisi & prioritas."
    },
    {
      icon: <Users className="w-5 h-5 text-indigo-600" />,
      title: "Divisional Jobdesk",
      desc: "Tanggung jawab per divisi diurai mendetail demi menengahi tumpang tindih kerja staf."
    },
    {
      icon: <DollarSign className="w-5 h-5 text-indigo-600" />,
      title: "RAB Calculator",
      desc: "Kalkulasi otomatis anggaran lengkap dengan dana darurat tak terduga 10% untuk bendahara."
    },
    {
      icon: <Activity className="w-5 h-5 text-indigo-600" />,
      title: "Event Health Score",
      desc: "Ukuran otomatis 0-100 menilai seberapa matang persiapan program kerja panitia."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-indigo-600" />,
      title: "Emergency Plan (H-3)",
      desc: "Potong bagian rumit tak sempat selesai dan amankan prioritas mutlak yang melajukan acara."
    }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen text-slate-800 font-sans flex flex-col items-stretch" id="landing-page-root">
      {/* Visual background ambient shapes */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-indigo-50/50 via-sky-50/10 to-transparent pointer-events-none -z-10" />

      {/* Modern, elegant navbar */}
      <header className="border-b border-slate-200/55 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-4 py-3.5" id="sleek-navbar">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">Sekre<span className="text-indigo-600">AI</span></span>
              <span className="ml-2 px-2 py-0.5 text-[9px] font-bold bg-indigo-50 text-indigo-700 rounded-full border border-indigo-150 uppercase tracking-widest hidden sm:inline-block">DRAFTING PANITIA KAMPUS</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              id="btn-nav-demo"
              onClick={onLoadDemo} 
              className="text-slate-600 hover:text-indigo-600 text-xs font-bold px-3 py-2 transition-colors bg-slate-100/80 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Lihat Demo SekreAI
            </button>
            <button 
              id="btn-nav-start"
              onClick={onStart} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm shadow-indigo-100 transition-all cursor-pointer"
            >
              Buat Workspace
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden text-center" id="hero-section">
        <div className="max-w-4xl mx-auto">
          {/* Landing tag line positioner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 text-indigo-800 rounded-full px-4 py-1.5 mb-6 text-xs font-medium"
            id="hero-position-chip"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span>SekreAI membantu panitia kampus mengubah ide proker menjadi dokumen kerja yang rapi, cepat, dan siap diedit.</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-5 max-w-3xl mx-auto"
            id="hero-headline"
          >
            Dari Ide Proker Jadi Workspace Acara yang Siap Dikerjakan
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
            id="hero-subheadline"
          >
            Susun proposal, timeline, jobdesk, RAB, dan prioritas persiapan acara dari satu brief sederhana.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto"
            id="hero-ctas"
          >
            <button
              id="hero-primary-cta"
              onClick={onStart}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center space-x-2 group cursor-pointer"
            >
              <span>Buat Workspace Acara</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              id="hero-secondary-cta"
              onClick={onLoadDemo}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-7 py-3.5 rounded-xl border border-slate-200 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Lihat Demo SekreAI</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Problem Section exactly matching instructions */}
      <section className="py-16 px-4 bg-white border-y border-slate-200/50" id="problem-cards-section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase font-mono bg-indigo-50 px-2.5 py-1 rounded">PANITIA OVERVIEW</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3" id="problem-hero-heading">
              Panitia tidak kekurangan ide. Yang sering kurang adalah waktu, struktur, dan dokumen yang rapi.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {painCards.map((card, idx) => (
              <div 
                key={idx}
                className="p-6 bg-[#FAFCFF] rounded-xl border border-slate-100 shadow-xs flex flex-col justify-between"
                id={`pain-card-${idx}`}
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <span className="font-extrabold text-sm font-mono">{idx + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Section (Strict requested items in grid layout) */}
      <section className="py-16 md:py-20 px-4 bg-slate-50" id="before-after-section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-red-500 tracking-wider uppercase font-mono bg-red-50 px-2.5 py-1 rounded">STUDY KASUS PANITIA</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3">Sebelum vs Sesudah SekreAI</h2>
            <p className="text-xs text-slate-500 mt-2">Bandingkan bagaimana alur administrasi dan koordinasi program kerja berubah.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Column BEFORE */}
            <div className="bg-white rounded-2xl border border-red-150 p-6 md:p-8 shadow-sm">
              <div className="flex items-center space-x-2.5 border-b border-rose-50 pb-3 mb-5">
                <div className="bg-rose-50 text-rose-600 p-1 rounded-md">
                  <XCircle className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-rose-950 font-sans uppercase">Sebelum SekreAI</h3>
              </div>
              <ul className="space-y-3.5 text-xs text-slate-600">
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>Brief acara tersebar di chat</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>Proposal belum punya struktur</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>Timeline belum jelas</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>Jobdesk divisi tumpang tindih</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>RAB masih perkiraan kasar</span>
                </li>
              </ul>
            </div>

            {/* Column AFTER */}
            <div className="bg-indigo-900 rounded-2xl border border-indigo-950 p-6 md:p-8 text-white shadow-md">
              <div className="flex items-center space-x-2.5 border-b border-indigo-800/65 pb-3 mb-5">
                <div className="bg-emerald-500/20 text-emerald-400 p-1 rounded-md">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-indigo-100 font-sans uppercase">Setelah SekreAI</h3>
              </div>
              <ul className="space-y-3.5 text-xs text-indigo-100/90">
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Dokumen awal langsung tersusun</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Timeline lebih mudah direview</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Jobdesk dibagi per divisi</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>RAB menjadi estimasi yang bisa diedit</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Panitia tahu prioritas berikutnya</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature list showcase */}
      <section className="py-16 md:py-20 px-4 bg-white" id="features-showcase-section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase font-mono bg-indigo-50 px-2.5 py-1 rounded">SISTEM INTEGRASI</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3">Alur Kerja Panitia Terstruktur</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-slate-150 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">{feat.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Action Bannering */}
      <section className="py-14 px-4 bg-slate-50 text-center" id="final-cta-section">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-indigo-950 to-slate-900 rounded-2xl p-8 md:p-12 text-white shadow-lg shadow-indigo-950/20">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Siap Mengurus Berkas Kampus?</h2>
          <p className="text-xs md:text-sm text-indigo-200/80 max-w-md mx-auto mb-8 leading-relaxed">
            Tidak perlu pusing dengan format tumpang tindih. Buat proposal, rundown, dan hitung budget mitigasi 10% rapi sekarang.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <button 
              id="cta-bottom-start"
              onClick={onStart}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-md cursor-pointer"
            >
              Buat Workspace Acara
            </button>
            <button 
              id="cta-bottom-demo"
              onClick={onLoadDemo}
              className="w-full bg-indigo-800/40 hover:bg-indigo-800 text-white font-bold text-sm px-6 py-3 rounded-lg border border-indigo-700/60 cursor-pointer"
            >
              Lihat Demo SekreAI
            </button>
          </div>
        </div>
      </section>

      {/* Elegant student-aligned footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white py-10 px-4 text-center text-slate-400 text-xs">
        <p className="mb-1.5 font-semibold text-slate-500">SekreAI — AI-powered event drafting assistant khusus organisasi & mahasiswa.</p>
        <p>© 2026 SekreAI. Dibuat dengan format teruji secara struktural dan taktis.</p>
        <span className="mt-3.5 inline-block px-3 py-1 bg-slate-100 rounded text-[9px] font-mono font-bold text-slate-400/95 uppercase">Built in Sandboxed Google Cloudera Preview Environment</span>
      </footer>
    </div>
  );
}
