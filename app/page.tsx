import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  HeartPulse,
  Home as HomeIcon,
  IdCard,
  LineChart,
  MapPin,
  Megaphone,
  ShieldCheck,
  ShoppingBag,
  Siren,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type LandingService = {
  title: string;
  text: string;
  icon: LucideIcon;
  className: string;
};

const landingServices: LandingService[] = [
  {
    title: "Pengaduan Masyarakat",
    text: "Apresiasi, keluhan, kritik, permohonan informasi, dan saran.",
    icon: Megaphone,
    className: "border-red-100 bg-red-50 text-red-700",
  },
  {
    title: "e-Health",
    text: "Antrian pasien dan daftar rumah sakit Kota Surabaya.",
    icon: HeartPulse,
    className: "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "Klampid",
    text: "KTP, KK, akta, biodata, pindah datang, dan legalisir.",
    icon: IdCard,
    className: "border-cyan-100 bg-cyan-50 text-cyan-800",
  },
  {
    title: "Perizinan SSW",
    text: "Pengajuan izin online dan kanal laporan saat proses bermasalah.",
    icon: FileCheck2,
    className: "border-amber-100 bg-amber-50 text-amber-800",
  },
  {
    title: "Cek MBR",
    text: "Pemeriksaan status masyarakat berpenghasilan rendah.",
    icon: UsersRound,
    className: "border-teal-100 bg-teal-50 text-teal-800",
  },
  {
    title: "Ekonomi Warga",
    text: "UMKM, toko kelontong, dan sentra wisata kuliner.",
    icon: ShoppingBag,
    className: "border-lime-100 bg-lime-50 text-lime-800",
  },
  {
    title: "Agenda Kota",
    text: "Berita Pemkot dan agenda terfilter kategori, bulan, dan tahun.",
    icon: CalendarDays,
    className: "border-orange-100 bg-orange-50 text-orange-800",
  },
  {
    title: "Data Kota",
    text: "PUS, keluarga miskin, stunting, dan pra-stunting.",
    icon: LineChart,
    className: "border-violet-100 bg-violet-50 text-violet-800",
  },
  {
    title: "Survey Kepuasan",
    text: "Penilaian layanan yang menyatu dengan aplikasi.",
    icon: ClipboardCheck,
    className: "border-rose-100 bg-rose-50 text-rose-700",
  },
];

const complaintFlow = [
  "Upload foto & lokasi",
  "Tracking real-time",
  "Chat dengan OPD",
  "Eskalasi 1x24 jam",
];

export default function Home() {
  return (
    <main className="bg-[#f5f7f8] text-zinc-950">
      <section className="relative h-[82svh] min-h-[500px] max-h-[760px] overflow-hidden bg-zinc-950 text-white">
        <Image
          alt="Ilustrasi layanan kota WargaKu Surabaya"
          className="object-cover opacity-72"
          fill
          priority
          sizes="100vw"
          src="/wargaku-city-services.png"
        />
        <div className="absolute inset-0 bg-zinc-950/55" />

        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-red-600">
              <HomeIcon aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-amber-200">
                Pemkot Surabaya
              </span>
              <span className="block font-bold">WargaKu</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-zinc-100 md:flex">
            <a className="transition hover:text-amber-200" href="#layanan">
              Layanan
            </a>
            <a className="transition hover:text-amber-200" href="#pengaduan">
              Pengaduan
            </a>
            <a className="transition hover:text-amber-200" href="#data">
              Data
            </a>
          </nav>

          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-bold text-zinc-950 transition hover:bg-amber-100"
            href="/login"
          >
            Masuk
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </header>

        <div className="relative z-10 mx-auto flex h-[calc(100%-72px)] w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-sm font-semibold text-amber-100">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              Satu akun untuk semua layanan
            </p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              WargaKu Surabaya
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-100 sm:text-lg">
              Portal layanan warga untuk pengaduan, kesehatan, kependudukan,
              perizinan, bantuan sosial, ekonomi, agenda, data kota, dan survey
              kepuasan.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-red-600 px-5 text-sm font-bold text-white transition hover:bg-red-700"
                href="/login"
              >
                Masuk ke WargaKu
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/15"
                href="#layanan"
              >
                Lihat Layanan
              </a>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-3xl font-bold">10</p>
                <p className="mt-1 text-zinc-200">rumpun layanan</p>
              </div>
              <div>
                <p className="text-3xl font-bold">1x24</p>
                <p className="mt-1 text-zinc-200">SLA pengaduan</p>
              </div>
              <div>
                <p className="text-3xl font-bold">SSO</p>
                <p className="mt-1 text-zinc-200">akses terpadu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-b border-zinc-200 bg-white px-4 py-10 sm:px-6 lg:px-8"
        id="layanan"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-red-600">
                Layanan Utama
              </p>
              <h2 className="mt-2 text-3xl font-bold text-zinc-950">
                Semua kebutuhan warga dalam satu portal
              </h2>
            </div>
            <Link
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md border border-zinc-200 bg-white px-4 text-sm font-bold text-zinc-800 transition hover:bg-zinc-50"
              href="/login"
            >
              Masuk layanan
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {landingServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  className="rounded-lg border border-zinc-200 bg-white p-5"
                  key={service.title}
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-md border ${service.className}`}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {service.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8" id="pengaduan">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="inline-flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm font-bold text-red-700">
              <Megaphone aria-hidden="true" className="h-4 w-4" />
              Media Center
            </p>
            <h2 className="mt-5 text-3xl font-bold text-zinc-950">
              Pengaduan warga dibuat jelas sejak awal
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Pelapor dapat memilih kategori, melampirkan bukti, memantau
              status, dan berkomunikasi dengan OPD terkait.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4 text-red-800">
              <Siren aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm font-semibold leading-6">
                Jika laporan belum ditanggapi dalam 1x24 jam, sistem
                menyiapkan eskalasi otomatis ke Wali Kota.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {complaintFlow.map((item, index) => (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-5"
                key={item}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-zinc-950 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-bold">{item}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {index === 0
                    ? "Bukti visual dan titik lokasi membuat laporan mudah diverifikasi."
                    : index === 1
                      ? "Warga melihat perpindahan status laporan secara berkala."
                      : index === 2
                        ? "Percakapan tersimpan di tiket agar tindak lanjut tidak tercecer."
                        : "SLA menjadi pengingat tegas untuk respons lintas perangkat daerah."}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-y border-zinc-200 bg-white px-4 py-12 sm:px-6 lg:px-8"
        id="data"
      >
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md bg-violet-50 px-3 py-2 text-sm font-bold text-violet-800">
              <LineChart aria-hidden="true" className="h-4 w-4" />
              Dashboard Data Kota
            </p>
            <h2 className="mt-5 text-3xl font-bold">
              Data layanan tampil ringkas untuk keputusan cepat
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Informasi pasangan usia subur, keluarga miskin, balita stunting,
              dan pra-stunting disiapkan dalam satu tampilan.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Pasangan Usia Subur", "312.450", "bg-teal-600"],
              ["Keluarga Miskin", "92.720", "bg-amber-500"],
              ["Balita Stunting", "4.832", "bg-red-500"],
              ["Pra-Stunting", "7.456", "bg-emerald-600"],
            ].map(([label, value, color]) => (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-5"
                key={label}
              >
                <p className="text-sm font-semibold text-zinc-500">{label}</p>
                <p className="mt-3 text-3xl font-bold text-zinc-950">
                  {value}
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-md bg-zinc-100">
                  <div className={`h-full w-2/3 rounded-md ${color}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            {
              title: "Identitas aman",
              text: "Login Email/NIK, password, CAPTCHA, dan SSO menjadi dasar akses.",
              icon: ShieldCheck,
            },
            {
              title: "Update aktif",
              text: "Notifikasi membantu warga melihat perubahan status layanan.",
              icon: Bell,
            },
            {
              title: "Lokasi akurat",
              text: "Bukti lokasi membantu pengaduan dan verifikasi lapangan.",
              icon: MapPin,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-6"
                key={item.title}
              >
                <Icon aria-hidden="true" className="h-6 w-6 text-teal-700" />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#101820] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-bold text-amber-200">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
              WargaKu Surabaya
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Masuk untuk mulai memakai layanan kota.
            </h2>
          </div>
          <Link
            className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-bold text-zinc-950 transition hover:bg-amber-100"
            href="/login"
          >
            Masuk Sekarang
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
