/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { FormEvent } from "react";
import { ArrowLeft, FileText, Sparkles, AlertTriangle } from "lucide-react";
import { EventBrief } from "../types";

interface FormSectionProps {
  formValues: EventBrief;
  validationErrors: Record<string, string>;
  touchedFields: Record<string, boolean>;
  apiError: string | null;
  availableDivisionsList: string[];
  outputChoicesList: { value: string; label: string }[];
  handleFieldChange: (field: keyof EventBrief, value: any) => void;
  handleToggleDivision: (divName: string) => void;
  handleToggleOutput: (outName: string) => void;
  handleClearForm: () => void;
  handleSaveDraft: () => void;
  handleLoadDemo: () => void;
  handleFillTemplateBrief: () => void;
  handleGenerateDocuments: (e: FormEvent) => void;
  setPageState: (pageState: "landing" | "form" | "dashboard") => void;
}

export default function FormSection({
  formValues,
  validationErrors,
  touchedFields,
  apiError,
  availableDivisionsList,
  outputChoicesList,
  handleFieldChange,
  handleToggleDivision,
  handleToggleOutput,
  handleClearForm,
  handleSaveDraft,
  handleLoadDemo,
  handleFillTemplateBrief,
  handleGenerateDocuments,
  setPageState
}: FormSectionProps) {
  
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12" id="form-container">
      {/* Header Back Button */}
      <button 
        id="btn-back-landing"
        onClick={() => setPageState("landing")}
        className="mb-8 overflow-hidden inline-flex items-center space-x-2 text-slate-500 hover:text-slate-900 text-sm font-semibold transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200/60 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Beranda</span>
      </button>

      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xl overflow-hidden" id="brief-form-card">
        {/* Banner Top Title */}
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 p-8 text-white relative">
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
            <FileText className="w-32 h-32" />
          </div>
          <span className="text-xs font-semibold tracking-wider text-indigo-300 uppercase block mb-1">SekreAI Automator</span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Formulir Brief Acara</h1>
          <p className="text-indigo-200/90 text-xs md:text-sm mt-2 max-w-2xl leading-relaxed">
            Isi detail rancangan kegiatan kamu sepraktis mungkin. SekreAI memanfaatkan AI Gemini untuk merapikan gagasan kotor menjadi siap digunakan.
          </p>
        </div>

        {/* Quick Fill Helper Ribbon */}
        <div className="bg-indigo-50/70 border-b border-indigo-100/80 px-6 sm:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-indigo-950 font-semibold flex items-center gap-1.5 text-center sm:text-left">
            <Sparkles className="w-4 h-4 text-indigo-500 animate-bounce" />
            Malas mencantumkan isi manual dari awal? Coba muat draft panitia ideal dalam 1-klik:
          </span>
          <button
            type="button"
            onClick={handleFillTemplateBrief}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 hover:translate-y-[-1px] text-white text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
          >
            <span>⚡ Isi Formulir Otomatis</span>
          </button>
        </div>

        <form onSubmit={handleGenerateDocuments} className="p-6 md:p-8 space-y-8" id="brief-form">
          {Object.keys(validationErrors).length > 0 && (
            <div className="p-4 bg-rose-50 text-rose-800 border border-rose-200/80 rounded-xl flex items-start space-x-3 text-sm" id="validation-error-banner">
              <AlertTriangle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
              <div className="w-full">
                <h5 className="font-extrabold text-rose-900">Formulir Perlu Diperbaiki</h5>
                <p className="text-xs mt-1 text-rose-700 leading-relaxed font-semibold">
                  Terdapat {Object.keys(validationErrors).length} kolom wajib/penting yang kosong atau tidak memenuhi syarat. Klik pada nama kolom di bawah untuk langsung menuju kolom tersebut:
                </p>
                
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 bg-white/60 p-2.5 rounded-lg border border-rose-100">
                  {Object.entries(validationErrors).map(([key, value]) => {
                    const idMap: Record<string, { label: string; id: string }> = {
                      eventName: { label: "Nama Acara", id: "input-event-name" },
                      eventDescription: { label: "Deskripsi Singkat Acara", id: "input-event-description" },
                      targetAudience: { label: "Target Peserta", id: "input-target-audience" },
                      participantEstimate: { label: "Estimasi Jumlah Peserta", id: "input-participant-estimate" },
                      eventDuration: { label: "Durasi Acara", id: "input-event-duration" },
                      eventLocation: { label: "Lokasi Acara", id: "input-event-location" },
                      selectedDivisions: { label: "Divisi yang Terlibat", id: "division-checkboxes" },
                      budgetEstimate: { label: "Estimasi Total Anggaran", id: "input-budget-estimate" },
                      mainNeeds: { label: "Kebutuhan Utama Acara", id: "input-main-needs" },
                      selectedOutputs: { label: "Pilihan Berkas Dokumen", id: "output-checkboxes" }
                    };
                    const fieldInfo = idMap[key];
                    if (!fieldInfo) return null;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          const el = document.getElementById(fieldInfo.id);
                          if (el) {
                            el.scrollIntoView({ behavior: "smooth", block: "center" });
                            setTimeout(() => {
                              el.focus();
                            }, 300);
                          }
                        }}
                        className="text-left text-xs font-bold text-rose-700 hover:text-rose-950 hover:underline flex items-center space-x-1 cursor-pointer transition-all duration-150"
                      >
                        <span>🔴</span>
                        <span className="underline decoration-rose-300 shrink-0">{fieldInfo.label}:</span>
                        <span className="font-medium text-rose-600 truncate">{value}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {apiError && (
            <div className="p-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl flex items-start space-x-3 text-sm animate-pulse" id="form-error-banner">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold">Gagal Membuat Dokumen</h5>
                <p className="text-xs mt-1 text-rose-600/90">{apiError}</p>
              </div>
            </div>
          )}

          {/* SECTION A: INFORMASI UMUM */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs flex items-center justify-center font-bold">A</span>
              <h3 className="font-bold text-slate-900 text-sm">Informasi Dasar Acara</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Nama Acara <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  id="input-event-name"
                  placeholder="Contoh: Seminar Nasional Teknologi dan Inovasi"
                  value={formValues.eventName}
                  onChange={(e) => handleFieldChange("eventName", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm placeholder:text-slate-400 bg-slate-50/50 focus:bg-white transition-all font-medium text-slate-900 ${
                    validationErrors.eventName && touchedFields.eventName ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.eventName && touchedFields.eventName && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.eventName}
                  </p>
                )}
                <p className="text-[11px] text-slate-400">Gunakan nama resmi yang akan dipasang pada header draf proposal.</p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Jenis Acara</label>
                <select 
                  id="input-event-type"
                  value={formValues.eventType}
                  onChange={(e) => handleFieldChange("eventType", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50/50 text-slate-800"
                >
                  {["Seminar", "Workshop", "Lomba", "Webinar", "Pelatihan", "Gathering", "Open Recruitment", "Charity Event", "Festival", "Lainnya"].map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Estimasi Jumlah Peserta <span className="text-rose-500">*</span></label>
                <input 
                  type="text"
                  id="input-participant-estimate"
                  placeholder="Contoh: 150"
                  value={formValues.participantEstimate}
                  onChange={(e) => handleFieldChange("participantEstimate", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 ${
                    validationErrors.participantEstimate && touchedFields.participantEstimate ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.participantEstimate && touchedFields.participantEstimate && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.participantEstimate}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Deskripsi Singkat Acara <span className="text-rose-500">*</span></label>
                <textarea 
                  id="input-event-description"
                  rows={3}
                  placeholder="Jelaskan tujuan kegiatan, narasumber yang dibayangkan, serta apa keuntungan peserta mengikuti kegiatan ini..."
                  value={formValues.eventDescription}
                  onChange={(e) => handleFieldChange("eventDescription", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm placeholder:text-slate-400 bg-slate-50/50 focus:bg-white transition-all text-slate-805 ${
                    validationErrors.eventDescription && touchedFields.eventDescription ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.eventDescription && touchedFields.eventDescription && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.eventDescription}
                  </p>
                )}
                <div className="flex justify-between items-center text-[11px] text-slate-400">
                  <span>*Tidak perlu sempurna. Tulis saja gambaran awal acaramu.</span>
                </div>
              </div>

              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-slate-705 uppercase tracking-wide">Target Peserta <span className="text-rose-505">*</span></label>
                <input 
                  type="text"
                  id="input-target-audience"
                  placeholder="Contoh: Mahasiswa internal kampus, siswa SMA, masyarakat umum"
                  value={formValues.targetAudience}
                  onChange={(e) => handleFieldChange("targetAudience", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 ${
                    validationErrors.targetAudience && touchedFields.targetAudience ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.targetAudience && touchedFields.targetAudience && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.targetAudience}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION B: TIME AND PLACE */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs flex items-center justify-center font-bold">B</span>
              <h3 className="font-bold text-slate-900 text-sm">Waktu dan Lokasi</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Tanggal Acara</label>
                <input 
                  type="date"
                  id="input-event-date"
                  value={formValues.eventDate}
                  onChange={(e) => handleFieldChange("eventDate", e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50/50 text-slate-800 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Durasi Acara <span className="text-rose-500">*</span></label>
                <input 
                  type="text"
                  id="input-event-duration"
                  placeholder="Contoh: 1 hari, 3 jam"
                  value={formValues.eventDuration}
                  onChange={(e) => handleFieldChange("eventDuration", e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 ${
                    validationErrors.eventDuration && touchedFields.eventDuration ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.eventDuration && touchedFields.eventDuration && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.eventDuration}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Lokasi Acara <span className="text-rose-505">*</span></label>
                <input 
                  type="text"
                  id="input-event-location"
                  placeholder="Contoh: Auditorium kampus, Zoom Meeting, Ruang kelas"
                  value={formValues.eventLocation}
                  onChange={(e) => handleFieldChange("eventLocation", e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 ${
                    validationErrors.eventLocation && touchedFields.eventLocation ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.eventLocation && touchedFields.eventLocation && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.eventLocation}
                  </p>
                )}
              </div>
            </div>

            {/* Checkbox Pengecekan Kesiapan Tempat (Venue Checklist) */}
            <div className="p-4 bg-amber-50/40 rounded-xl border border-amber-100 mt-3 animate-fade-in" id="venue-readiness-checklist-container">
              <div className="flex items-center space-x-2 pb-2 mb-3 border-b border-amber-100">
                <span className="text-sm">🏢</span>
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">Cek Kesiapan Listrik & Sarana Venue (8 Poin Utama)</h4>
              </div>
              <p className="text-[11px] text-amber-700 font-medium mb-3">
                Beri centang pada fasilitas venue yang sudah siap untuk memastikan draf kebutuhan logistik proposal akurat:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {[
                  { key: "stopkontak", label: "Stop Kontak (Colokan)" },
                  { key: "kabel_roll", label: "Kabel Roll Tambahan" },
                  { key: "proyektor", label: "Proyektor & Layar" },
                  { key: "sound_system", label: "Sound System Utama" },
                  { key: "microphone", label: "Microphone Nirkabel" },
                  { key: "internet", label: "Koneksi Wifi/Internet" },
                  { key: "backup_power", label: "Genset/Backup Power" },
                  { key: "operator_teknis", label: "Operator Teknis Standby" }
                ].map(item => {
                  const isChecked = formValues.venueChecklist?.includes(item.key) || false;
                  return (
                    <label 
                      key={item.key} 
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        isChecked 
                          ? "bg-amber-100/60 border-amber-300 text-amber-900" 
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          const currentList = formValues.venueChecklist || [];
                          const newList = e.target.checked 
                            ? [...currentList, item.key] 
                            : currentList.filter(k => k !== item.key);
                          handleFieldChange("venueChecklist", newList);
                        }}
                        className="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5 border-slate-300 cursor-pointer"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION C: COMMITTEE DETAILS */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs flex items-center justify-center font-bold">C</span>
              <h3 className="font-bold text-slate-900 text-sm">Organisasi & Kepanitiaan</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Role Pengguna (Anda Sebagai)</label>
                <select 
                  id="input-user-role"
                  value={formValues.userRole}
                  onChange={(e) => handleFieldChange("userRole", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50/50 text-slate-800"
                >
                  {["Ketua Pelaksana", "Sekretaris", "Bendahara", "Koordinator Divisi", "Staff Panitia", "BPH Organisasi"].map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-400">SekreAI menyesuaikan kepekaan dokumen & rekomendasi dengan tanggung jawab pekerjaan Anda.</p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-705 uppercase tracking-wide">Divisi yang Terlibat <span className="text-rose-505">*</span></label>
                <div className={`grid grid-cols-2 gap-2 bg-slate-50 p-4 rounded-xl border max-h-48 overflow-y-auto ${
                  validationErrors.selectedDivisions && touchedFields.selectedDivisions ? "border-rose-400 bg-rose-50/10" : "border-slate-150"
                }`} id="division-checkboxes">
                  {availableDivisionsList.map((div) => {
                    const isChecked = formValues.selectedDivisions.includes(div);
                    return (
                      <label key={div} className="flex items-center space-x-2 text-xs font-medium text-slate-700 cursor-pointer p-1 rounded hover:bg-slate-100/60">
                        <input 
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleDivision(div)}
                          className="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 border-slate-300"
                        />
                        <span>{div}</span>
                      </label>
                    );
                  })}
                </div>
                {validationErrors.selectedDivisions && touchedFields.selectedDivisions && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.selectedDivisions}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION D: BUDGET AND NEEDS */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs flex items-center justify-center font-bold">D</span>
              <h3 className="font-bold text-slate-900 text-sm">Anggaraan & Kebutuhan Fisik</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Estimasi Total Anggaran (IDR) <span className="text-rose-505">*</span></label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-405 font-bold text-xs">Rp</span>
                  <input 
                    type="text"
                    id="input-budget-estimate"
                    placeholder="Contoh: 5.050.000"
                    value={formValues.budgetEstimate}
                    onChange={(e) => handleFieldChange("budgetEstimate", e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 text-slate-900 font-bold ${
                      validationErrors.budgetEstimate && touchedFields.budgetEstimate ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                    }`}
                  />
                </div>
                {validationErrors.budgetEstimate && touchedFields.budgetEstimate && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.budgetEstimate}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Kebutuhan Utama Acara <span className="text-rose-505">*</span></label>
                <input 
                  type="text"
                  id="input-main-needs"
                  placeholder="Contoh: snack kotak, sertifikat kertas tebal, honor pemateri"
                  value={formValues.mainNeeds}
                  onChange={(e) => handleFieldChange("mainNeeds", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm bg-slate-50/50 ${
                    validationErrors.mainNeeds && touchedFields.mainNeeds ? "border-rose-400 focus:ring-rose-500 bg-rose-50/20" : "border-slate-200 focus:ring-indigo-500"
                  }`}
                />
                {validationErrors.mainNeeds && touchedFields.mainNeeds && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.mainNeeds}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION E: OUTPUT SETTINGS */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 text-xs flex items-center justify-center font-bold">E</span>
              <h3 className="font-bold text-slate-900 text-sm">Gaya Penulisan & Pilihan Dokumen</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Gaya Bahasa Dokumen</label>
                  <select 
                    id="input-tone-style"
                    value={formValues.toneStyle}
                    onChange={(e) => handleFieldChange("toneStyle", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50/50 text-slate-800"
                  >
                    {["Formal kampus", "Semi-formal", "Sponsor-friendly", "Singkat dan padat", "Detail dan lengkap"].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Kondisi Persiapan Saat Ini</label>
                  <select 
                    id="input-preparation-condition"
                    value={formValues.preparationCondition}
                    onChange={(e) => handleFieldChange("preparationCondition", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50/50 text-slate-800"
                  >
                    {["Masih tahap ide", "Mulai persiapan", "Sudah berjalan", "Acara kurang dari 7 hari"].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <p className="text-[11px] text-amber-600 font-medium font-sans">Jika mepet, draf checklist mitigasi darurat diperpanjang otomatis.</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide text-indigo-950">Pilih Berkas yang Ingin Anda Buat <span className="text-rose-505">*</span></label>
                <div className={`space-y-1.5 p-4 rounded-xl border max-h-48 overflow-y-auto ${
                  validationErrors.selectedOutputs && touchedFields.selectedOutputs ? "border-rose-400 bg-rose-50/10" : "bg-indigo-50/45 border-indigo-100"
                }`} id="output-checkboxes">
                  {outputChoicesList.map((ch) => {
                    const isChecked = formValues.selectedOutputs.includes(ch.value);
                    return (
                      <label key={ch.value} className="flex items-center space-x-2 text-xs font-semibold text-slate-805 cursor-pointer p-1 rounded hover:bg-white transition-colors">
                        <input 
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleOutput(ch.value)}
                          className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 border-slate-300"
                        />
                        <span>{ch.label}</span>
                      </label>
                    );
                  })}
                </div>
                {validationErrors.selectedOutputs && touchedFields.selectedOutputs && (
                  <p className="text-rose-600 text-xs font-semibold mt-1 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.selectedOutputs}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ACTION PANEL */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4" id="form-actions">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button 
                type="button"
                id="btn-clear-form"
                onClick={handleClearForm}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50/50 text-xs font-bold text-slate-600 transition-all text-center cursor-pointer"
              >
                Bersihkan Form
              </button>

              <button 
                type="button"
                id="btn-save-draft"
                onClick={handleSaveDraft}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-indigo-200 bg-indigo-50/55 hover:bg-indigo-50 text-xs font-bold text-indigo-705 transition-all text-center cursor-pointer font-sans"
              >
                Simpan Draft Sementara
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button 
                type="button"
                id="btn-demo-form"
                onClick={handleLoadDemo}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-all text-center cursor-pointer font-sans"
              >
                Muat Data Contoh
              </button>

              <button 
                type="submit"
                id="btn-submit-form"
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all text-center shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 cursor-pointer font-sans"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Dokumen Acara</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
