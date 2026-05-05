import {
  Building2,
  CalendarDays,
  ClipboardCheck,
  Database,
  FileCheck2,
  LayoutDashboard,
  MessageSquareText,
} from "lucide-react";
import { ComplaintTicket } from "@/core/domain/entities";
import type { DashboardNavItem } from "@/app/components/shared/DashboardShell";

export type AdminModule =
  | "ringkasan"
  | "pengaduan"
  | "opd"
  | "layanan"
  | "data"
  | "konten"
  | "survey";

export const adminNav: DashboardNavItem<AdminModule>[] = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    icon: LayoutDashboard,
    activeClass: "bg-zinc-950 text-white",
    chipClass: "bg-zinc-100 text-zinc-800",
  },
  {
    id: "pengaduan",
    label: "Manajemen Pengaduan",
    icon: MessageSquareText,
    activeClass: "bg-red-600 text-white",
    chipClass: "bg-red-50 text-red-700",
  },
  {
    id: "opd",
    label: "Kinerja OPD",
    icon: Building2,
    activeClass: "bg-cyan-700 text-white",
    chipClass: "bg-cyan-50 text-cyan-800",
  },
  {
    id: "layanan",
    label: "Layanan Terintegrasi",
    icon: FileCheck2,
    activeClass: "bg-amber-600 text-white",
    chipClass: "bg-amber-50 text-amber-800",
  },
  {
    id: "data",
    label: "Data Kota",
    icon: Database,
    activeClass: "bg-violet-700 text-white",
    chipClass: "bg-violet-50 text-violet-800",
  },
  {
    id: "konten",
    label: "Konten & Agenda",
    icon: CalendarDays,
    activeClass: "bg-orange-600 text-white",
    chipClass: "bg-orange-50 text-orange-800",
  },
  {
    id: "survey",
    label: "Survey Kepuasan",
    icon: ClipboardCheck,
    activeClass: "bg-rose-600 text-white",
    chipClass: "bg-rose-50 text-rose-700",
  },
];

export const complaints = [
  new ComplaintTicket(
    "WK-2026-0512",
    "Keluhan",
    "Lampu PJU padam di Ngagel Jaya",
    "Wonokromo",
    "Dinas Perhubungan",
    "Tindak lanjut",
    "08:15",
    "Tinggi",
  ),
  new ComplaintTicket(
    "WK-2026-0513",
    "Permohonan Informasi",
    "Jadwal layanan Klampid malam",
    "Genteng",
    "Dispendukcapil",
    "Verifikasi",
    "19:40",
    "Normal",
  ),
  new ComplaintTicket(
    "WK-2026-0514",
    "Kritik",
    "Antrian e-Health tidak sinkron",
    "Rungkut",
    "Dinas Kesehatan",
    "Menunggu OPD",
    "03:22",
    "Kritis",
  ),
  new ComplaintTicket(
    "WK-2026-0515",
    "Apresiasi",
    "Pelayanan puskesmas cepat",
    "Sawahan",
    "Dinas Kesehatan",
    "Selesai",
    "-",
    "Rendah",
  ),
];

export const opdPerformance = [
  {
    name: "Dinas Kesehatan",
    tickets: 128,
    response: "93%",
    sla: 82,
    color: "bg-emerald-600",
  },
  {
    name: "Dispendukcapil",
    tickets: 96,
    response: "89%",
    sla: 74,
    color: "bg-cyan-700",
  },
  {
    name: "Dinas Perhubungan",
    tickets: 82,
    response: "78%",
    sla: 61,
    color: "bg-red-500",
  },
  {
    name: "DPMPTSP",
    tickets: 44,
    response: "91%",
    sla: 80,
    color: "bg-amber-500",
  },
];

export const serviceLoad = [
  ["Pengaduan", "312 tiket", "bg-red-500", 86],
  ["e-Health", "1.284 antrian", "bg-emerald-600", 74],
  ["Klampid", "317 berkas", "bg-cyan-700", 68],
  ["SSW", "144 perizinan", "bg-amber-500", 52],
  ["MBR", "928 pengecekan", "bg-teal-700", 63],
] as const;

export const cityDataRows = [
  ["Pasangan Usia Subur", "312.450", "Sinkron PKK", "Stabil"],
  ["Keluarga Miskin", "92.720", "Dinsos", "Validasi"],
  ["Balita Stunting", "4.832", "Dinkes", "Prioritas"],
  ["Pra-Stunting", "7.456", "Dinkes", "Monitoring"],
] as const;

export const contentItems = [
  ["Berita", "Klinik layanan administrasi malam", "Siap terbit"],
  ["Agenda", "Bazar UMKM Pahlawan Ekonomi", "Terjadwal"],
  ["Agenda", "Forum Warga Cerdas Digital", "Draft"],
] as const;

export const adminOpdOptions = [
  "Semua OPD",
  "Dinas Perhubungan",
  "Dispendukcapil",
  "Dinas Kesehatan",
  "DPMPTSP",
];
