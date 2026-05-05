"use client";

import Image from "next/image";
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileText,
  HeartPulse,
  Home,
  Hospital,
  IdCard,
  Link as LinkIcon,
  MapPin,
  Megaphone,
  MessageSquareText,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Siren,
  Sparkles,
  Star,
  Upload,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { ROUTES } from "@/core/config/routes";
import {
  agendaItems,
  chatSeed,
  cityData,
  complaintCategories,
  complaintStatus,
  economyActors,
  healthServices,
  hospitals,
  klampidServices,
  newsItems,
  permitTypes,
  wargaModules,
  wargaServices,
  type ComplaintCategory,
  type WargaModuleId,
} from "@/features/warga/model/wargaDashboardModel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DashboardShell from "./shared/DashboardShell";

const inputClass =
  "h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

const selectClass =
  "h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

const textAreaClass =
  "min-h-24 w-full resize-none rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function IconButton({
  children,
  icon: Icon,
  className,
  disabled,
  onClick,
  type = "button",
  title,
}: {
  children: React.ReactNode;
  icon: LucideIcon;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  title?: string;
}) {
  return (
    <Button
      className={classNames(
        "min-h-11 gap-2 px-4 text-sm font-semibold",
        className,
      )}
      disabled={disabled}
      onClick={onClick}
      title={title}
      type={type}
    >
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span>{children}</span>
    </Button>
  );
}

function StatTile({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase text-zinc-500">{label}</p>
        <span className={classNames("rounded-md p-2", tone)}>
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-zinc-950">{value}</p>
    </Card>
  );
}

export default function WargaKuApp() {
  const [activeModule, setActiveModule] = useState<WargaModuleId>("beranda");
  const [notifications, setNotifications] = useState([
    "Pengaduan WK-2026-0512 diteruskan ke Dinas Perhubungan.",
    "Draft SSW IMB-2026-88 menunggu verifikasi berkas.",
    "Survey layanan Klampid belum diisi.",
  ]);

  const [complaintCategory, setComplaintCategory] =
    useState<ComplaintCategory>("Keluhan");
  const [complaintTitle, setComplaintTitle] = useState(
    "Lampu jalan padam di Ngagel Jaya",
  );
  const [photoName, setPhotoName] = useState("");
  const [locationAttached, setLocationAttached] = useState(false);
  const [complaintSubmitted, setComplaintSubmitted] = useState(true);
  const [chatMessages, setChatMessages] = useState(chatSeed);
  const [chatText, setChatText] = useState("");

  const [selectedHospital, setSelectedHospital] = useState(hospitals[2]);
  const [selectedHealthService, setSelectedHealthService] = useState(
    healthServices[1],
  );
  const [queueCreated, setQueueCreated] = useState(false);

  const [selectedKlampid, setSelectedKlampid] = useState("KTP");
  const [selectedPermit, setSelectedPermit] = useState(permitTypes[0]);
  const [mbrNik, setMbrNik] = useState("");
  const [mbrResult, setMbrResult] = useState("");
  const [economyType, setEconomyType] = useState("Semua");
  const [economySearch, setEconomySearch] = useState("");
  const [agendaCategory, setAgendaCategory] = useState("Semua");
  const [agendaMonth, setAgendaMonth] = useState("Mei");
  const [agendaYear, setAgendaYear] = useState("2026");
  const [surveyRating, setSurveyRating] = useState(4);
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  const filteredActors = useMemo(() => {
    return economyActors.filter((actor) => {
      const typeMatch = economyType === "Semua" || actor.type === economyType;
      const searchMatch =
        actor.name.toLowerCase().includes(economySearch.toLowerCase()) ||
        actor.area.toLowerCase().includes(economySearch.toLowerCase());
      return typeMatch && searchMatch;
    });
  }, [economySearch, economyType]);

  const filteredAgenda = useMemo(() => {
    return agendaItems.filter((item) => {
      const categoryMatch =
        agendaCategory === "Semua" || item.category === agendaCategory;
      return (
        categoryMatch && item.month === agendaMonth && item.year === agendaYear
      );
    });
  }, [agendaCategory, agendaMonth, agendaYear]);

  function handleComplaintSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setComplaintSubmitted(true);
    setNotifications((items) => [
      `${complaintCategory} baru dibuat: ${complaintTitle || "Tanpa judul"}.`,
      ...items,
    ]);
  }

  function handleChatSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chatText.trim()) {
      return;
    }
    setChatMessages((messages) => [
      ...messages,
      { from: "Warga", text: chatText.trim(), time: "Sekarang" },
    ]);
    setChatText("");
  }

  function handleQueueSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQueueCreated(true);
    setNotifications((items) => [
      `Antrian A-034 dibuat untuk ${selectedHealthService} di ${selectedHospital}.`,
      ...items,
    ]);
  }

  function handleMbrCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanNik = mbrNik.replace(/\D/g, "");
    setMbrResult(
      cleanNik.length >= 12
        ? "Terdata sebagai kandidat MBR, perlu verifikasi kelurahan."
        : "NIK belum lengkap untuk pengecekan.",
    );
  }

  function handleSurveySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSurveySubmitted(true);
    setNotifications((items) => [
      `Survey kepuasan terkirim dengan nilai ${surveyRating}/5.`,
      ...items,
    ]);
  }

  return (
    <DashboardShell
      activeId={activeModule}
      brand={{
        eyebrow: "WargaKu",
        icon: Home,
        iconClass: "bg-red-600 text-white",
        title: "Surabaya",
      }}
      headerEyebrow="Portal Layanan Warga"
      infoBox={{
        className: "border-teal-100 bg-teal-50 text-teal-900",
        icon: ShieldCheck,
        text: "Akun warga tersambung ke seluruh layanan kota.",
        title: "SSO aktif",
      }}
      navItems={wargaModules}
      notificationCount={notifications.length}
      onNavigate={setActiveModule}
    >
      {renderModule()}
    </DashboardShell>
  );

  function renderModule() {
    switch (activeModule) {
      case "pengaduan":
        return renderComplaint();
      case "kesehatan":
        return renderHealth();
      case "klampid":
        return renderKlampid();
      case "ssw":
        return renderSsw();
      case "sosial":
        return renderSocial();
      case "ekonomi":
        return renderEconomy();
      case "agenda":
        return renderAgenda();
      case "data":
        return renderData();
      case "survey":
        return renderSurvey();
      case "beranda":
      default:
        return renderHome();
    }
  }

  function renderHome() {
    return (
      <div className="grid gap-4">
        <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-zinc-200 bg-white p-5">
            <div className="flex flex-col gap-5 lg:flex-row">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-red-600">
                  Kota Surabaya
                </p>
                <h2 className="mt-2 text-3xl font-bold text-zinc-950">
                  Layanan warga terpadu dalam satu akun
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <StatTile
                    icon={Megaphone}
                    label="Pengaduan aktif"
                    tone="bg-red-50 text-red-700"
                    value="24"
                  />
                  <StatTile
                    icon={Hospital}
                    label="Antrian hari ini"
                    tone="bg-emerald-50 text-emerald-700"
                    value="1.284"
                  />
                  <StatTile
                    icon={IdCard}
                    label="Berkas Klampid"
                    tone="bg-cyan-50 text-cyan-800"
                    value="317"
                  />
                  <StatTile
                    icon={ClipboardCheck}
                    label="Survey masuk"
                    tone="bg-rose-50 text-rose-700"
                    value="89%"
                  />
                </div>
              </div>
              <div className="relative min-h-64 overflow-hidden rounded-lg border border-zinc-200 lg:w-80">
                <Image
                  alt="Ilustrasi layanan kota Surabaya"
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 320px, 100vw"
                  src="/wargaku-city-services.png"
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Notifikasi</h2>
              <span className="rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-amber-800">
                Real-time
              </span>
            </div>
            <div className="mt-4 divide-y divide-zinc-100">
              {notifications.slice(0, 5).map((item, index) => (
                <div className="flex gap-3 py-3" key={`${item}-${index}`}>
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-md bg-red-500" />
                  <p className="text-sm leading-6 text-zinc-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {wargaServices.map((service) => {
            const Icon = service.icon;
            return (
              <button
                className={classNames(
                  "rounded-lg border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-sm",
                  service.className,
                )}
                key={service.title}
                onClick={() => setActiveModule(service.module)}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </div>
                <p className="mt-4 text-base font-bold">{service.title}</p>
                <p className="mt-1 text-sm">{service.detail}</p>
                <p className="mt-3 text-xl font-bold">{service.metric}</p>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  function renderComplaint() {
    return (
      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <form
          className="rounded-lg border border-zinc-200 bg-white p-5"
          onSubmit={handleComplaintSubmit}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Buat Pengaduan</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Media Center dengan bukti foto, lokasi, chat, dan eskalasi.
              </p>
            </div>
            <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-red-700">
              1x24 jam
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {complaintCategories.map((category) => (
              <button
                className={classNames(
                  "min-h-10 rounded-md border px-2 text-xs font-bold transition",
                  complaintCategory === category
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                )}
                key={category}
                onClick={() => setComplaintCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Judul
            </span>
            <input
              className={inputClass}
              onChange={(event) => setComplaintTitle(event.target.value)}
              value={complaintTitle}
            />
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Kronologi
            </span>
            <textarea
              className={textAreaClass}
              defaultValue="Lampu PJU padam sejak tadi malam dan jalan menjadi gelap."
            />
          </label>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4 text-center text-sm font-semibold text-zinc-700">
              <Upload aria-hidden="true" className="mb-2 h-5 w-5" />
              {photoName || "Upload foto bukti"}
              <input
                accept="image/*"
                className="sr-only"
                onChange={(event) =>
                  setPhotoName(event.target.files?.[0]?.name ?? "")
                }
                type="file"
              />
            </label>
            <button
              className={classNames(
                "flex min-h-24 flex-col items-center justify-center rounded-lg border p-4 text-sm font-semibold transition",
                locationAttached
                  ? "border-teal-200 bg-teal-50 text-teal-800"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
              )}
              onClick={() => setLocationAttached(true)}
              type="button"
            >
              <MapPin aria-hidden="true" className="mb-2 h-5 w-5" />
              {locationAttached
                ? "Lokasi: Ngagel Jaya"
                : "Tambahkan lokasi"}
            </button>
          </div>

          <IconButton
            className="mt-5 w-full bg-red-600 text-white hover:bg-red-700 focus:ring-red-200"
            icon={Send}
            type="submit"
          >
            Kirim Pengaduan
          </IconButton>
        </form>

        <div className="grid gap-4">
          <section className="rounded-lg border border-zinc-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Tracking Status</h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {complaintSubmitted
                    ? "WK-2026-0512 sedang ditangani"
                    : "Belum ada tiket baru"}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-sm font-bold text-amber-800">
                <Clock3 aria-hidden="true" className="h-4 w-4" />
                Sisa SLA 08:15
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {complaintStatus.map((status) => (
                <div
                  className="rounded-lg border border-zinc-200 bg-white p-3"
                  key={status.label}
                >
                  <div
                    className={classNames(
                      "mb-3 flex h-8 w-8 items-center justify-center rounded-md",
                      status.done
                        ? "bg-teal-600 text-white"
                        : "bg-zinc-100 text-zinc-500",
                    )}
                  >
                    {status.done ? (
                      <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <Clock3 aria-hidden="true" className="h-4 w-4" />
                    )}
                  </div>
                  <p className="font-bold">{status.label}</p>
                  <p className="mt-1 text-xs text-zinc-500">{status.time}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-lg border border-red-100 bg-red-50 p-3 text-red-800">
              <Siren aria-hidden="true" className="h-5 w-5 shrink-0" />
              <p className="text-sm font-semibold">
                Eskalasi otomatis ke Wali Kota bila OPD tidak merespons dalam
                1x24 jam.
              </p>
            </div>
          </section>

          <section className="rounded-lg border border-zinc-200 bg-white p-5">
            <h2 className="text-lg font-bold">Chat OPD</h2>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {chatMessages.map((message, index) => (
                <div
                  className={classNames(
                    "rounded-lg border p-3",
                    message.from === "Warga"
                      ? "border-teal-100 bg-teal-50"
                      : "border-zinc-200 bg-white",
                  )}
                  key={`${message.from}-${message.time}-${index}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold">{message.from}</p>
                    <span className="text-xs text-zinc-500">
                      {message.time}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                    {message.text}
                  </p>
                </div>
              ))}
            </div>
            <form className="mt-4 flex gap-2" onSubmit={handleChatSend}>
              <input
                className={inputClass}
                onChange={(event) => setChatText(event.target.value)}
                placeholder="Balas pesan OPD"
                value={chatText}
              />
              <IconButton
                className="bg-zinc-950 text-white hover:bg-zinc-800 focus:ring-zinc-300"
                icon={MessageSquareText}
                type="submit"
              >
                Kirim
              </IconButton>
            </form>
          </section>
        </div>
      </div>
    );
  }

  function renderHealth() {
    return (
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <form
          className="rounded-lg border border-zinc-200 bg-white p-5"
          onSubmit={handleQueueSubmit}
        >
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-emerald-50 p-2 text-emerald-700">
              <HeartPulse aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Pendaftaran Antrian Pasien</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Rujukan layanan ke e-Health Surabaya.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4">
            <label>
              <span className="mb-2 block text-sm font-semibold text-zinc-700">
                Rumah sakit / faskes
              </span>
              <select
                className={selectClass}
                onChange={(event) => setSelectedHospital(event.target.value)}
                value={selectedHospital}
              >
                {hospitals.map((hospital) => (
                  <option key={hospital}>{hospital}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold text-zinc-700">
                Layanan
              </span>
              <select
                className={selectClass}
                onChange={(event) =>
                  setSelectedHealthService(event.target.value)
                }
                value={selectedHealthService}
              >
                {healthServices.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold text-zinc-700">
                Tanggal kunjungan
              </span>
              <input className={inputClass} type="date" />
            </label>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <IconButton
              className="bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-200"
              icon={ClipboardCheck}
              type="submit"
            >
              Ambil Antrian
            </IconButton>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-200 focus:ring-offset-2"
              href={ROUTES.eHealth}
              rel="noreferrer"
              target="_blank"
            >
              <LinkIcon aria-hidden="true" className="h-4 w-4" />
              Buka e-Health
            </a>
          </div>
        </form>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Kartu Antrian</h2>
          <div className="mt-4 rounded-lg border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-800">
                  {queueCreated ? "Antrian berhasil dibuat" : "Simulasi antrian"}
                </p>
                <p className="mt-2 text-5xl font-bold text-emerald-900">
                  A-034
                </p>
              </div>
              <div className="space-y-2 text-sm text-emerald-900">
                <p className="font-bold">{selectedHospital}</p>
                <p>{selectedHealthService}</p>
                <p>Estimasi panggil 10.35 WIB</p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {["Daftar pasien", "Daftar rumah sakit", "Riwayat kunjungan"].map(
              (item) => (
                <div
                  className="rounded-lg border border-zinc-200 bg-white p-4"
                  key={item}
                >
                  <Hospital
                    aria-hidden="true"
                    className="h-5 w-5 text-emerald-700"
                  />
                  <p className="mt-3 text-sm font-bold">{item}</p>
                </div>
              ),
            )}
          </div>
        </section>
      </div>
    );
  }

  function renderKlampid() {
    return (
      <div className="grid gap-4 xl:grid-cols-[1fr_0.85fr]">
        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Layanan Administrasi Kependudukan</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {klampidServices.map((service) => (
              <button
                className={classNames(
                  "min-h-16 rounded-md border px-3 text-left text-sm font-semibold transition",
                  selectedKlampid === service
                    ? "border-cyan-700 bg-cyan-700 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                )}
                key={service}
                onClick={() => setSelectedKlampid(service)}
                type="button"
              >
                {service}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-cyan-50 p-2 text-cyan-800">
              <IdCard aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold">{selectedKlampid}</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Pengajuan online Klampid.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {["Data pemohon", "Dokumen pendukung", "Verifikasi kelurahan"].map(
              (step, index) => (
                <div
                  className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3"
                  key={step}
                >
                  <span
                    className={classNames(
                      "flex h-8 w-8 items-center justify-center rounded-md text-sm font-bold",
                      index === 0
                        ? "bg-cyan-700 text-white"
                        : "bg-zinc-100 text-zinc-600",
                    )}
                  >
                    {index + 1}
                  </span>
                  <p className="font-semibold">{step}</p>
                </div>
              ),
            )}
          </div>

          <IconButton
            className="mt-5 w-full bg-cyan-700 text-white hover:bg-cyan-800 focus:ring-cyan-200"
            icon={FileText}
          >
            Buat Pengajuan
          </IconButton>
        </section>
      </div>
    );
  }

  function renderSsw() {
    return (
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-amber-50 p-2 text-amber-800">
              <FileCheck2 aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Pengajuan Perizinan</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Terhubung ke Surabaya Single Window.
              </p>
            </div>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Jenis izin
            </span>
            <select
              className={selectClass}
              onChange={(event) => setSelectedPermit(event.target.value)}
              value={selectedPermit}
            >
              {permitTypes.map((permit) => (
                <option key={permit}>{permit}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Nomor referensi usaha
            </span>
            <input className={inputClass} placeholder="SSW-2026-..." />
          </label>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-600 px-4 text-sm font-semibold text-white transition hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:ring-offset-2"
              href={ROUTES.ssw}
              rel="noreferrer"
              target="_blank"
            >
              <LinkIcon aria-hidden="true" className="h-4 w-4" />
              Buka SSW
            </a>
            <IconButton
              className="border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 focus:ring-red-200"
              icon={Megaphone}
              onClick={() => {
                setComplaintCategory("Keluhan");
                setComplaintTitle(`Kendala proses ${selectedPermit}`);
                setActiveModule("pengaduan");
              }}
            >
              Laporkan Kendala
            </IconButton>
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Status Perizinan</h2>
          <div className="mt-4 divide-y divide-zinc-100">
            {[
              ["Draft permohonan", "Lengkapi dokumen", "45%"],
              ["Verifikasi teknis", "Menunggu OPD", "70%"],
              ["Cetak izin mandiri", "Belum tersedia", "0%"],
            ].map(([title, subtitle, progress]) => (
              <div className="py-4" key={title}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="mt-1 text-sm text-zinc-600">{subtitle}</p>
                  </div>
                  <span className="text-sm font-bold text-amber-800">
                    {progress}
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-md bg-zinc-100">
                  <div
                    className="h-full rounded-md bg-amber-500"
                    style={{ width: progress }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  function renderSocial() {
    return (
      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <form
          className="rounded-lg border border-zinc-200 bg-white p-5"
          onSubmit={handleMbrCheck}
        >
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-teal-50 p-2 text-teal-800">
              <UsersRound aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Cek Status MBR</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Pemeriksaan awal warga berpenghasilan rendah.
              </p>
            </div>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              NIK warga
            </span>
            <input
              className={inputClass}
              inputMode="numeric"
              onChange={(event) => setMbrNik(event.target.value)}
              placeholder="3578..."
              value={mbrNik}
            />
          </label>

          <IconButton
            className="mt-5 w-full bg-teal-700 text-white hover:bg-teal-800 focus:ring-teal-200"
            icon={Search}
            type="submit"
          >
            Cek MBR
          </IconButton>

          {mbrResult ? (
            <div className="mt-5 rounded-lg border border-teal-100 bg-teal-50 p-4 text-teal-900">
              <p className="font-bold">Hasil pengecekan</p>
              <p className="mt-2 text-sm leading-6">{mbrResult}</p>
            </div>
          ) : null}
        </form>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Ringkasan Sosial</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <StatTile
              icon={UsersRound}
              label="Kandidat MBR"
              tone="bg-teal-50 text-teal-800"
              value="92.720"
            />
            <StatTile
              icon={CheckCircle2}
              label="Terverifikasi"
              tone="bg-emerald-50 text-emerald-700"
              value="81%"
            />
            <StatTile
              icon={CircleDollarSign}
              label="Bantuan aktif"
              tone="bg-amber-50 text-amber-800"
              value="12"
            />
          </div>
          <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-4">
            <p className="font-bold">Alur validasi</p>
            <div className="mt-3 grid gap-3 md:grid-cols-4">
              {["NIK", "Domisili", "Kelurahan", "Dinas Sosial"].map((step) => (
                <div className="rounded-md bg-zinc-50 p-3 text-sm" key={step}>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  function renderEconomy() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold">Daftar Pelaku Usaha</h2>
            <p className="mt-1 text-sm text-zinc-600">
              UMKM, toko kelontong, dan sentra wisata kuliner.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              className={selectClass}
              onChange={(event) => setEconomyType(event.target.value)}
              value={economyType}
            >
              {[
                "Semua",
                "UMKM",
                "Toko Kelontong",
                "Sentra Wisata Kuliner",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <input
              className={inputClass}
              onChange={(event) => setEconomySearch(event.target.value)}
              placeholder="Cari nama / wilayah"
              value={economySearch}
            />
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {filteredActors.map((actor) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-4"
              key={actor.name}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-md bg-lime-50 p-2 text-lime-800">
                  <ShoppingBag aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-amber-800">
                  <Star aria-hidden="true" className="h-3 w-3" />
                  {actor.score}
                </span>
              </div>
              <h3 className="mt-4 font-bold">{actor.name}</h3>
              <p className="mt-1 text-sm text-zinc-600">
                {actor.type} - {actor.area}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {actor.tags.map((tag) => (
                  <span
                    className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-700"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function renderAgenda() {
    return (
      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Berita Pemkot</h2>
          <div className="mt-4 divide-y divide-zinc-100">
            {newsItems.map((item) => (
              <article className="py-4" key={item.title}>
                <div className="flex items-center gap-2 text-xs font-bold text-orange-700">
                  <span className="rounded-md bg-orange-50 px-2 py-1">
                    {item.category}
                  </span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-3 font-bold">{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-lg font-bold">Agenda Kota</h2>
            <div className="grid gap-2 sm:grid-cols-3">
              <select
                className={selectClass}
                onChange={(event) => setAgendaCategory(event.target.value)}
                value={agendaCategory}
              >
                {["Semua", "Kesehatan", "Ekonomi", "Layanan"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                className={selectClass}
                onChange={(event) => setAgendaMonth(event.target.value)}
                value={agendaMonth}
              >
                {["Mei", "Juni", "Juli"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                className={selectClass}
                onChange={(event) => setAgendaYear(event.target.value)}
                value={agendaYear}
              >
                {["2026", "2027"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {filteredAgenda.length ? (
              filteredAgenda.map((item) => (
                <article
                  className="rounded-lg border border-zinc-200 bg-white p-4"
                  key={item.title}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-bold text-orange-700">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-zinc-500">
                      {item.month} {item.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-bold">{item.title}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-zinc-600">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                    {item.venue}
                  </p>
                </article>
              ))
            ) : (
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-5 text-sm font-semibold text-zinc-600">
                Agenda tidak ditemukan.
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  function renderData() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Dashboard Informasi Data Kota</h2>
            <p className="mt-1 text-sm text-zinc-600">
              PUS, keluarga miskin, stunting, dan pra-stunting.
            </p>
          </div>
          <span className="rounded-md bg-violet-50 px-2 py-1 text-xs font-bold text-violet-800">
            2026
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {cityData.map((item) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-4"
              key={item.label}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold">{item.label}</h3>
                <span className="text-xl font-bold">{item.display}</span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-md bg-zinc-100">
                <div
                  className={classNames("h-full rounded-md", item.color)}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              <div className="mt-4 grid grid-cols-12 items-end gap-1">
                {Array.from({ length: 12 }).map((_, index) => {
                  const height = 28 + ((index * 11 + item.progress) % 58);
                  return (
                    <span
                      className={classNames("rounded-sm", item.color)}
                      key={`${item.label}-${index}`}
                      style={{ height }}
                    />
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function renderSurvey() {
    return (
      <form
        className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]"
        onSubmit={handleSurveySubmit}
      >
        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-rose-50 p-2 text-rose-700">
              <ClipboardCheck aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Survey Kepuasan</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Penilaian layanan terpasang di dalam aplikasi.
              </p>
            </div>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Layanan
            </span>
            <select className={selectClass}>
              {wargaModules
                .filter((item) => item.id !== "beranda")
                .map((item) => (
                  <option key={item.id}>{item.label}</option>
                ))}
            </select>
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Nilai kepuasan: {surveyRating}/5
            </span>
            <input
              className="w-full accent-rose-600"
              max="5"
              min="1"
              onChange={(event) => setSurveyRating(Number(event.target.value))}
              type="range"
              value={surveyRating}
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-zinc-700">
              Catatan
            </span>
            <textarea
              className={textAreaClass}
              placeholder="Tulis masukan layanan"
            />
          </label>

          <IconButton
            className="mt-5 w-full bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-200"
            icon={Send}
            type="submit"
          >
            Kirim Survey
          </IconButton>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Indeks Kepuasan</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <StatTile
              icon={Star}
              label="Rata-rata"
              tone="bg-amber-50 text-amber-800"
              value="4.6"
            />
            <StatTile
              icon={Sparkles}
              label="Respon cepat"
              tone="bg-teal-50 text-teal-800"
              value="91%"
            />
            <StatTile
              icon={Activity}
              label="Survey bulan ini"
              tone="bg-rose-50 text-rose-700"
              value="2.184"
            />
          </div>
          <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-4">
            <p className="font-bold">Distribusi nilai</p>
            <div className="mt-4 space-y-3">
              {[5, 4, 3, 2, 1].map((score) => (
                <div
                  className="grid grid-cols-[2rem_1fr_3rem] items-center gap-3 text-sm"
                  key={score}
                >
                  <span className="font-bold">{score}</span>
                  <div className="h-2 overflow-hidden rounded-md bg-zinc-100">
                    <div
                      className="h-full rounded-md bg-rose-500"
                      style={{ width: `${score * 16}%` }}
                    />
                  </div>
                  <span className="text-right font-semibold text-zinc-600">
                    {score * 16}%
                  </span>
                </div>
              ))}
            </div>
          </div>
          {surveySubmitted ? (
            <div className="mt-5 rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              Survey tersimpan. Terima kasih atas masukannya.
            </div>
          ) : null}
        </section>
      </form>
    );
  }
}
