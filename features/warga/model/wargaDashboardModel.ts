import {
  CalendarDays,
  ClipboardCheck,
  FileCheck2,
  HeartPulse,
  Hospital,
  IdCard,
  LayoutDashboard,
  LineChart,
  Megaphone,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import type { DashboardNavItem } from "@/app/components/shared/DashboardShell";

export type WargaModuleId =
  | "beranda"
  | "pengaduan"
  | "kesehatan"
  | "klampid"
  | "ssw"
  | "sosial"
  | "ekonomi"
  | "agenda"
  | "data"
  | "survey";

export const wargaModules: DashboardNavItem<WargaModuleId>[] = [
  {
    id: "beranda",
    label: "Beranda",
    icon: LayoutDashboard,
    activeClass: "bg-zinc-950 text-white",
    chipClass: "bg-zinc-100 text-zinc-800",
  },
  {
    id: "pengaduan",
    label: "Pengaduan",
    icon: Megaphone,
    activeClass: "bg-red-600 text-white",
    chipClass: "bg-red-50 text-red-700",
  },
  {
    id: "kesehatan",
    label: "Kesehatan",
    icon: HeartPulse,
    activeClass: "bg-emerald-600 text-white",
    chipClass: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "klampid",
    label: "Kependudukan",
    icon: IdCard,
    activeClass: "bg-cyan-700 text-white",
    chipClass: "bg-cyan-50 text-cyan-800",
  },
  {
    id: "ssw",
    label: "Perizinan",
    icon: FileCheck2,
    activeClass: "bg-amber-600 text-white",
    chipClass: "bg-amber-50 text-amber-800",
  },
  {
    id: "sosial",
    label: "Sosial Masyarakat",
    icon: UsersRound,
    activeClass: "bg-teal-700 text-white",
    chipClass: "bg-teal-50 text-teal-800",
  },
  {
    id: "ekonomi",
    label: "Pemberdayaan Ekonomi",
    icon: ShoppingBag,
    activeClass: "bg-lime-700 text-white",
    chipClass: "bg-lime-50 text-lime-800",
  },
  {
    id: "agenda",
    label: "Informasi & Agenda",
    icon: CalendarDays,
    activeClass: "bg-orange-600 text-white",
    chipClass: "bg-orange-50 text-orange-800",
  },
  {
    id: "data",
    label: "Dashboard Data",
    icon: LineChart,
    activeClass: "bg-violet-700 text-white",
    chipClass: "bg-violet-50 text-violet-800",
  },
  {
    id: "survey",
    label: "Survey Kepuasan",
    icon: ClipboardCheck,
    activeClass: "bg-rose-600 text-white",
    chipClass: "bg-rose-50 text-rose-800",
  },
];

export const complaintCategories = [
  "Apresiasi",
  "Keluhan",
  "Kritik",
  "Permohonan Informasi",
  "Saran",
] as const;

export type ComplaintCategory = (typeof complaintCategories)[number];

export const wargaServices = [
  {
    title: "Media Center",
    detail: "Tiket WK-2026-0512 berjalan",
    metric: "18 menit",
    icon: Megaphone,
    module: "pengaduan" as WargaModuleId,
    className: "border-red-100 bg-red-50 text-red-700",
  },
  {
    title: "Antrian Pasien",
    detail: "RSUD Soewandhie, Poli Anak",
    metric: "A-034",
    icon: Hospital,
    module: "kesehatan" as WargaModuleId,
    className: "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "Klampid",
    detail: "KTP, KK, Akta, Surat Pindah",
    metric: "9 layanan",
    icon: IdCard,
    module: "klampid" as WargaModuleId,
    className: "border-cyan-100 bg-cyan-50 text-cyan-800",
  },
  {
    title: "SSW",
    detail: "Perizinan online terintegrasi",
    metric: "3 draft",
    icon: FileCheck2,
    module: "ssw" as WargaModuleId,
    className: "border-amber-100 bg-amber-50 text-amber-800",
  },
];

export const complaintStatus = [
  { label: "Masuk", time: "09.10", done: true },
  { label: "Verifikasi", time: "09.16", done: true },
  { label: "Diteruskan OPD", time: "09.22", done: true },
  { label: "Tindak lanjut", time: "SLA 1x24 jam", done: false },
];

export const chatSeed = [
  {
    from: "Warga",
    text: "Lampu PJU padam di sekitar Jalan Ngagel Jaya.",
    time: "09.12",
  },
  {
    from: "OPD",
    text: "Laporan diterima. Tim lapangan dijadwalkan siang ini.",
    time: "09.24",
  },
];

export const hospitals = [
  "RSUD Dr. Soetomo",
  "RSUD Bhakti Dharma Husada",
  "RSUD dr. Mohamad Soewandhie",
  "Puskesmas Sawahan",
];

export const healthServices = [
  "Poli Umum",
  "Poli Anak",
  "Poli Kandungan",
  "Poli Gigi",
  "Pemeriksaan Laboratorium",
];

export const klampidServices = [
  "KTP",
  "Kartu Keluarga",
  "Akta Kelahiran",
  "Akta Kematian",
  "Akta Perkawinan",
  "Akta Perceraian",
  "Pemutakhiran Biodata",
  "Surat Pindah Keluar Masuk",
  "Legalisir",
];

export const permitTypes = [
  "Izin Usaha Mikro",
  "Rekomendasi Bangunan",
  "Izin Reklame",
  "Izin Lingkungan",
];

export const economyActors = [
  {
    name: "Batik Tulis Wonokromo",
    type: "UMKM",
    area: "Wonokromo",
    score: "4.8",
    tags: ["fashion", "ekspor"],
  },
  {
    name: "Toko Sembako Rungkut Makmur",
    type: "Toko Kelontong",
    area: "Rungkut",
    score: "4.6",
    tags: ["sembako", "digital"],
  },
  {
    name: "SWK Taman Bungkul",
    type: "Sentra Wisata Kuliner",
    area: "Darmo",
    score: "4.7",
    tags: ["kuliner", "malam"],
  },
  {
    name: "Kopi Kampung Ampel",
    type: "UMKM",
    area: "Semampir",
    score: "4.5",
    tags: ["minuman", "komunitas"],
  },
];

export const newsItems = [
  {
    title: "Pemkot buka klinik layanan administrasi malam",
    category: "Layanan",
    date: "05 Mei 2026",
  },
  {
    title: "Agenda bersih kampung serentak akhir pekan",
    category: "Lingkungan",
    date: "09 Mei 2026",
  },
  {
    title: "Pelatihan pemasaran digital untuk UMKM",
    category: "Ekonomi",
    date: "14 Mei 2026",
  },
];

export const agendaItems = [
  {
    title: "Surabaya Health Day",
    category: "Kesehatan",
    month: "Mei",
    year: "2026",
    venue: "Balai Kota",
  },
  {
    title: "Bazar UMKM Pahlawan Ekonomi",
    category: "Ekonomi",
    month: "Juni",
    year: "2026",
    venue: "Taman Surya",
  },
  {
    title: "Forum Warga Cerdas Digital",
    category: "Layanan",
    month: "Mei",
    year: "2026",
    venue: "Siola",
  },
];

export const cityData = [
  {
    label: "Pasangan Usia Subur",
    value: 312450,
    display: "312.450",
    progress: 78,
    color: "bg-teal-600",
  },
  {
    label: "Keluarga Miskin",
    value: 92720,
    display: "92.720",
    progress: 42,
    color: "bg-amber-500",
  },
  {
    label: "Balita Stunting",
    value: 4832,
    display: "4.832",
    progress: 21,
    color: "bg-red-500",
  },
  {
    label: "Pra-Stunting",
    value: 7456,
    display: "7.456",
    progress: 29,
    color: "bg-emerald-600",
  },
];
