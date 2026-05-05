"use client";

import {
  Building2,
  ClipboardCheck,
  Clock3,
  MessageSquareText,
  Search,
  ShieldCheck,
  Siren,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import Form from "next/form";
import { ROUTES } from "@/core/config/routes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  adminNav,
  adminOpdOptions,
  cityDataRows,
  complaints,
  contentItems,
  opdPerformance,
  serviceLoad,
  type AdminModule,
} from "@/features/admin/model/adminDashboardModel";
import DashboardShell from "./shared/DashboardShell";

const inputClass =
  "h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function AdminStat({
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
        <p className="text-xs font-bold uppercase text-zinc-500">{label}</p>
        <span className={classNames("rounded-md p-2", tone)}>
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-zinc-950">{value}</p>
    </Card>
  );
}

export type AdminDashboardProps = {
  initialFilters?: {
    opd?: string;
    query?: string;
  };
};

export default function AdminDashboard({ initialFilters }: AdminDashboardProps) {
  const [activeModule, setActiveModule] = useState<AdminModule>("ringkasan");
  const [search, setSearch] = useState(initialFilters?.query ?? "");
  const [opdFilter, setOpdFilter] = useState(
    initialFilters?.opd ?? "Semua OPD",
  );
  const [notifications, setNotifications] = useState([
    "3 laporan mendekati batas SLA.",
    "1 laporan siap eskalasi Wali Kota.",
    "Konten agenda Juni menunggu publikasi.",
  ]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      return complaint.belongsToOpd(opdFilter) && complaint.matchesQuery(search);
    });
  }, [opdFilter, search]);

  return (
    <DashboardShell
      activeId={activeModule}
      brand={{
        eyebrow: "Admin",
        icon: ShieldCheck,
        iconClass: "bg-zinc-950 text-white",
        title: "WargaKu",
      }}
      headerEyebrow="Dashboard Admin"
      infoBox={{
        className: "border-amber-100 bg-amber-50 text-amber-900",
        icon: Clock3,
        text: "12 laporan perlu respons sebelum pukul 18.00 WIB.",
        title: "SLA hari ini",
      }}
      navItems={adminNav}
      notificationCount={notifications.length}
      onNavigate={setActiveModule}
    >
      {renderModule()}
    </DashboardShell>
  );

  function renderModule() {
    switch (activeModule) {
      case "pengaduan":
        return renderComplaints();
      case "opd":
        return renderOpd();
      case "layanan":
        return renderServices();
      case "data":
        return renderData();
      case "konten":
        return renderContent();
      case "survey":
        return renderSurvey();
      case "ringkasan":
      default:
        return renderOverview();
    }
  }

  function renderOverview() {
    return (
      <div className="grid gap-4">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <AdminStat
            icon={MessageSquareText}
            label="Pengaduan masuk"
            tone="bg-red-50 text-red-700"
            value="312"
          />
          <AdminStat
            icon={Siren}
            label="SLA kritis"
            tone="bg-amber-50 text-amber-800"
            value="12"
          />
          <AdminStat
            icon={Building2}
            label="OPD aktif"
            tone="bg-cyan-50 text-cyan-800"
            value="27"
          />
          <AdminStat
            icon={ClipboardCheck}
            label="Kepuasan"
            tone="bg-rose-50 text-rose-700"
            value="4.6"
          />
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardTitle className="text-lg font-bold">
                Laporan Prioritas
              </CardTitle>
              <Button
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => setActiveModule("pengaduan")}
                size="lg"
                type="button"
              >
                Buka antrean
              </Button>
            </CardHeader>
            <CardContent>
              <ComplaintTable rows={complaints.slice(0, 3)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold">
                Notifikasi Admin
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-zinc-100">
              {notifications.map((item, index) => (
                <div className="flex gap-3 py-3" key={`${item}-${index}`}>
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-md bg-amber-500" />
                  <p className="text-sm leading-6 text-zinc-700">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    );
  }

  function renderComplaints() {
    return (
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <CardTitle className="text-lg font-bold">
              Antrean Pengaduan
            </CardTitle>
            <p className="mt-1 text-sm text-zinc-600">
              Pantau kategori, OPD, status, prioritas, dan sisa SLA.
            </p>
          </div>
          <Form
            action={ROUTES.adminDashboard}
            className="grid gap-2 sm:grid-cols-[1fr_13rem_auto]"
            replace
            scroll={false}
          >
            <label className="relative">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-3.5 h-4 w-4 text-zinc-400"
              />
              <input
                className="sr-only"
                name="opd"
                readOnly
                value={opdFilter}
              />
              <Input
                className={`${inputClass} h-11 pl-9`}
                name="q"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari tiket, judul, wilayah"
                value={search}
              />
            </label>
            <Select
              onValueChange={(value) => {
                if (value) {
                  setOpdFilter(value);
                }
              }}
              value={opdFilter}
            >
              <SelectTrigger className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {adminOpdOptions.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button className="min-h-11 px-4 text-sm font-bold">
              Terapkan
            </Button>
          </Form>
        </CardHeader>

        <CardContent>
          <ComplaintTable rows={filteredComplaints} />

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {["Teruskan OPD", "Kirim pengingat", "Eskalasi Wali Kota"].map(
            (item, index) => (
              <Button
                className={classNames(
                  "min-h-11 rounded-md px-4 text-sm font-bold transition",
                  index === 2
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "",
                )}
                key={item}
                onClick={() =>
                  setNotifications((items) => [`${item} berhasil dicatat.`, ...items])
                }
                type="button"
                variant={index === 2 ? "default" : "outline"}
              >
                {item}
              </Button>
            ),
          )}
        </div>
        </CardContent>
      </Card>
    );
  }

  function renderOpd() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-lg font-bold">Kinerja OPD</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {opdPerformance.map((item) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-4"
              key={item.name}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="mt-1 text-sm text-zinc-600">
                    {item.tickets} tiket bulan ini
                  </p>
                </div>
                <span className="rounded-md bg-zinc-100 px-2 py-1 text-sm font-bold text-zinc-700">
                  {item.response}
                </span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-md bg-zinc-100">
                <div
                  className={classNames("h-full rounded-md", item.color)}
                  style={{ width: `${item.sla}%` }}
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-zinc-600">
                Kepatuhan SLA {item.sla}%
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function renderServices() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-lg font-bold">Beban Layanan Terintegrasi</h2>
        <div className="mt-5 space-y-4">
          {serviceLoad.map(([label, value, color, percent]) => (
            <div key={label}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold">{label}</p>
                <p className="text-sm font-semibold text-zinc-600">{value}</p>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-md bg-zinc-100">
                <div
                  className={classNames("h-full rounded-md", color as string)}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  function renderData() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-lg font-bold">Sinkronisasi Data Kota</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-zinc-500">
                <th className="border-b border-zinc-200 pb-3 font-bold">
                  Dataset
                </th>
                <th className="border-b border-zinc-200 pb-3 font-bold">
                  Nilai
                </th>
                <th className="border-b border-zinc-200 pb-3 font-bold">
                  Sumber
                </th>
                <th className="border-b border-zinc-200 pb-3 font-bold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {cityDataRows.map(([dataset, value, source, status]) => (
                <tr key={dataset}>
                  <td className="border-b border-zinc-100 py-4 font-bold">
                    {dataset}
                  </td>
                  <td className="border-b border-zinc-100 py-4">{value}</td>
                  <td className="border-b border-zinc-100 py-4">{source}</td>
                  <td className="border-b border-zinc-100 py-4">
                    <span className="rounded-md bg-violet-50 px-2 py-1 text-xs font-bold text-violet-800">
                      {status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  function renderContent() {
    return (
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Konten & Agenda Kota</h2>
          <button
            className="rounded-md bg-orange-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-orange-700"
            type="button"
          >
            Jadwalkan
          </button>
        </div>
        <div className="mt-5 grid gap-3">
          {contentItems.map(([type, title, status]) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-4"
              key={title}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-bold text-orange-700">
                    {type}
                  </span>
                  <h3 className="mt-3 font-bold">{title}</h3>
                </div>
                <span className="text-sm font-semibold text-zinc-600">
                  {status}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function renderSurvey() {
    return (
      <section className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Indeks Kepuasan</h2>
          <p className="mt-3 text-6xl font-bold text-rose-600">4.6</p>
          <p className="mt-2 text-sm font-semibold text-zinc-600">
            Rata-rata seluruh layanan bulan ini
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-bold">Distribusi Survey</h2>
          <div className="mt-5 space-y-3">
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
      </section>
    );
  }
}

function ComplaintTable({
  rows,
}: {
  rows: typeof complaints;
}) {
  return (
    <Table className="min-w-[860px]">
      <TableHeader>
        <TableRow className="text-zinc-500">
          {["Tiket", "Kategori", "Judul", "OPD", "Status", "SLA", "Prioritas"].map(
            (header) => (
              <TableHead className="font-bold" key={header}>
                {header}
              </TableHead>
            ),
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-bold">{item.id}</TableCell>
            <TableCell>{item.category}</TableCell>
            <TableCell>
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-xs text-zinc-500">{item.district}</p>
            </TableCell>
            <TableCell>{item.opd}</TableCell>
            <TableCell>
              <Badge className="bg-zinc-100 text-zinc-700" variant="secondary">
                {item.status}
              </Badge>
            </TableCell>
            <TableCell className="font-bold">{item.sla}</TableCell>
            <TableCell>
              <Badge
                className={classNames(
                  "font-bold",
                  item.priority === "Kritis"
                    ? "bg-red-50 text-red-700"
                    : item.priority === "Tinggi"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-emerald-50 text-emerald-700",
                )}
                variant="secondary"
              >
                {item.priority}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
