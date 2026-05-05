"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Home,
  KeyRound,
  LogIn,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { APP_CONFIG } from "@/core/config/app";
import { ROUTES } from "@/core/config/routes";
import { useLoginController } from "@/core/presentation/controllers/useLoginController";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const inputClass =
  "h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function LoginPage() {
  const {
    captchaQuestion,
    error,
    fillDemoCredential,
    form,
    handleSubmit,
    role,
    selectRole,
  } = useLoginController();
  const {
    formState: { errors },
    register,
  } = form;

  return (
    <main className="min-h-screen bg-[#f5f7f8] p-4 text-zinc-950 sm:p-6 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl grid-cols-1 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm lg:grid-cols-[1fr_0.9fr]">
        <section className="relative hidden min-h-[640px] overflow-hidden bg-zinc-950 text-white lg:block">
          <Image
            alt="Ilustrasi layanan digital WargaKu Surabaya"
            className="object-cover opacity-70"
            fill
            priority
            sizes="50vw"
            src="/wargaku-city-services.png"
          />
          <div className="absolute inset-0 bg-zinc-950/45" />
          <div className="relative z-10 flex h-full flex-col justify-between p-10">
            <Link
              className="inline-flex w-fit items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
              href={ROUTES.home}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Kembali
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-red-600">
                  <Home aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-amber-200">
                    Pemerintah Kota Surabaya
                  </p>
                  <h1 className="text-4xl font-bold">
                    {APP_CONFIG.name} {APP_CONFIG.city}
                  </h1>
                </div>
              </div>
              <p className="mt-5 max-w-md text-base leading-7 text-zinc-100">
                Satu akun untuk pengaduan, e-Health, Klampid, SSW, data kota,
                ekonomi warga, dan survey layanan.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center p-6 sm:p-8 lg:p-10">
          <form className="w-full" onSubmit={handleSubmit}>
            <Link
              className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-zinc-950 lg:hidden"
              href={ROUTES.home}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Kembali ke beranda
            </Link>

            <Badge className="mb-6 gap-2 px-3 py-2 text-sm" variant="outline">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              SSO semua layanan
            </Badge>
            <Card className="border-0 p-0 shadow-none ring-0">
              <CardHeader className="px-0">
                <CardTitle className="text-2xl font-bold text-zinc-950">
                  Masuk WargaKu
                </CardTitle>
                <CardDescription className="text-sm leading-6">
                  Gunakan Email atau NIK untuk melanjutkan ke dashboard layanan.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-1">
              {[
                { id: "warga" as const, label: "Warga", icon: UserCheck },
                { id: "admin" as const, label: "Admin", icon: Building2 },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = role === item.id;
                return (
                  <Button
                    className={`min-h-11 gap-2 px-3 text-sm font-bold ${
                      isActive
                        ? "bg-zinc-950 text-white hover:bg-zinc-800"
                        : "bg-transparent text-zinc-700 hover:bg-white"
                    }`}
                    key={item.id}
                    onClick={() => selectRole(item.id)}
                    type="button"
                    variant="ghost"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    {item.label}
                  </Button>
                );
              })}
            </div>

            <div className="mt-7 space-y-4">
              <div>
                <Label className="mb-2" htmlFor="identifier">
                  Email atau NIK
                </Label>
                <Input
                  className={`${inputClass} h-11`}
                  id="identifier"
                  placeholder="warga@email.com / 3578..."
                  {...register("identifier")}
                />
                {errors.identifier ? (
                  <p className="mt-2 text-xs font-semibold text-red-600">
                    {errors.identifier.message}
                  </p>
                ) : null}
              </div>
              <div>
                <Label className="mb-2" htmlFor="password">
                  Password
                </Label>
                <Input
                  className={`${inputClass} h-11`}
                  id="password"
                  placeholder="Password"
                  type="password"
                  {...register("password")}
                />
                {errors.password ? (
                  <p className="mt-2 text-xs font-semibold text-red-600">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>
              <div>
                <Label className="mb-2" htmlFor="captcha">
                  CAPTCHA: {captchaQuestion}
                </Label>
                <Input
                  className={`${inputClass} h-11`}
                  id="captcha"
                  inputMode="numeric"
                  placeholder="Jawaban"
                  {...register("captcha")}
                />
                {errors.captcha ? (
                  <p className="mt-2 text-xs font-semibold text-red-600">
                    {errors.captcha.message}
                  </p>
                ) : null}
              </div>
              <input type="hidden" {...register("role")} />
            </div>

            {error ? (
              <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                {error}
              </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                className="min-h-11 gap-2 px-4 text-sm font-semibold"
                type="submit"
              >
                <LogIn aria-hidden="true" className="h-4 w-4" />
                Masuk {role === "admin" ? "Admin" : "Warga"}
              </Button>
              <Button
                className="min-h-11 gap-2 px-4 text-sm font-semibold"
                onClick={fillDemoCredential}
                type="button"
                variant="outline"
              >
                <UserCheck aria-hidden="true" className="h-4 w-4" />
                Isi Demo
              </Button>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-100 bg-amber-50 p-4 text-amber-900">
              <KeyRound aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm leading-6">
                Demo ini memakai validasi lokal. Setelah valid, halaman akan
                masuk ke dashboard {role === "admin" ? "admin" : "warga"}.
              </p>
            </div>
              </CardContent>
            </Card>
          </form>
        </section>
      </div>
    </main>
  );
}
