/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EventBrief {
  eventName: string;
  eventType: string;
  eventDescription: string;
  targetAudience: string;
  participantEstimate: string;
  eventDate: string;
  eventDuration: string;
  eventLocation: string;
  selectedDivisions: string[];
  userRole: string;
  budgetEstimate: string;
  mainNeeds: string;
  toneStyle: string;
  preparationCondition: string;
  selectedOutputs: string[];
  electricityChecked?: boolean;
  venueChecklist?: string[];
}

export interface ProposalOutput {
  judul: string;
  latarBelakang: string;
  namaKegiatan: string;
  temaKegiatan: string;
  tujuanKegiatan: string[];
  sasaranPeserta: string;
  bentukKegiatan: string;
  waktuTempat: string;
  susunanAcaraSingkat: string[];
  penutup: string;
  signatureKetua?: string;
  signatureNimKetua?: string;
  signatureSekretaris?: string;
  signatureNimSekretaris?: string;
  signaturePembina?: string;
  signatureNipPembina?: string;
}

export interface TimelineItem {
  period: string; // e.g. "H-30 s/d H-21"
  task: string;
  division: string;
  priority: "Tinggi" | "Sedang" | "Rendah" | string;
  isDone?: boolean;
}

export interface JobdeskTask {
  text: string;
  isCompleted?: boolean;
}

export interface JobdeskItem {
  divisionName: string;
  responsibility: string;
  tasks: (string | JobdeskTask)[];
  deliverables: string[];
  coordination: string;
  watchOut: string;
}

export interface RabItem {
  no: number;
  item: string;
  qty: string;
  unitPrice: number;
  total: number;
  notes: string;
}

export interface TransactionItem {
  id: string;
  date: string;
  description: string;
  category: string;
  type: "in" | "out";
  amount: number;
}

export interface RabOutput {
  items: RabItem[];
  totalEstimate: number;
  emergencyFund: number;
  notes: string;
  suggestions: string[];
  transactions?: TransactionItem[];
}

export interface LpjOutput {
  coverTitle: string;
  latarBelakang: string;
  tujuanKegiatan: string;
  realisasiKegiatan: string;
  evaluasiAcara: string;
  kendala: string[];
  solusiRekomendasi: string[];
  realisasiAnggaranNotes: string;
  dokumentasiNotes: string;
  penutup: string;
  signatureKetua?: string;
  signatureNimKetua?: string;
  signatureSekretaris?: string;
  signatureNimSekretaris?: string;
  signaturePembina?: string;
  signatureNipPembina?: string;
}

export interface HealthScoreOutput {
  scoreKonsep: number;
  scoreTeknis: number;
  scoreTarget: number;
  scoreDivisi: number;
  scoreOverall: number;
  risksRating: "Rendah" | "Sedang" | "Tinggi" | string;
  strengths: string[];
  missingInfo: string[];
  potentialRisks: string[];
  nextSteps: string[];
}

export interface DayAction {
  day: string;
  action: string;
}

export interface EmergencyOutput {
  topPriorities: string[];
  filesFinalized: string[];
  urgentDivisions: string[];
  itemsSimplified: string[];
  actionPlanDays: DayAction[];
  generalChecklist: string[];
}

export interface GeneratedDocuments {
  summary: string;
  proposal?: ProposalOutput;
  timeline?: TimelineItem[];
  jobdesk?: JobdeskItem[];
  rab?: RabOutput;
  lpj?: LpjOutput;
  healthScore?: HealthScoreOutput;
  emergencyMode?: EmergencyOutput;
  generatedAt: string;
  generationMode?: "gemini" | "offline" | "demo";
}
