"use client";

import {
  Bell,
  LogOut,
  Menu,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { ROUTES } from "@/core/config/routes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

export type DashboardNavItem<Id extends string> = {
  id: Id;
  label: string;
  icon: LucideIcon;
  activeClass: string;
  chipClass: string;
};

type DashboardShellProps<Id extends string> = {
  activeId: Id;
  brand: {
    eyebrow: string;
    title: string;
    icon: LucideIcon;
    iconClass: string;
  };
  children: React.ReactNode;
  headerEyebrow: string;
  infoBox: {
    icon?: LucideIcon;
    title: string;
    text: string;
    className: string;
  };
  navItems: DashboardNavItem<Id>[];
  notificationCount: number;
  onNavigate: (id: Id) => void;
};

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function DashboardShell<Id extends string>({
  activeId,
  brand,
  children,
  headerEyebrow,
  infoBox,
  navItems,
  notificationCount,
  onNavigate,
}: DashboardShellProps<Id>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const activeItem = navItems.find((item) => item.id === activeId) ?? navItems[0];
  const ActiveIcon = activeItem.icon;

  function navigate(id: Id) {
    onNavigate(id);
    setIsSidebarOpen(false);
  }

  function renderSidebar(showCloseButton = false) {
    const BrandIcon = brand.icon;
    const InfoIcon = infoBox.icon ?? ShieldCheck;

    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-2 py-2">
          <div className="flex items-center gap-3">
            <span
              className={classNames(
                "flex h-10 w-10 items-center justify-center rounded-md",
                brand.iconClass,
              )}
            >
              <BrandIcon aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-500">
                {brand.eyebrow}
              </p>
              <p className="font-bold">{brand.title}</p>
            </div>
          </div>

          {showCloseButton ? <span className="h-10 w-10" /> : null}
        </div>

        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <Button
                className={classNames(
                  "h-11 w-full justify-start gap-3 px-3 text-left text-sm font-semibold",
                  isActive
                    ? item.activeClass
                    : "bg-transparent text-zinc-700 hover:bg-zinc-100",
                )}
                key={item.id}
                onClick={() => navigate(item.id)}
                variant="ghost"
                type="button"
              >
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Button>
            );
          })}
        </nav>

        <div className={classNames("mt-4 rounded-lg border p-3", infoBox.className)}>
          <div className="flex items-center gap-2 text-sm font-bold">
            <InfoIcon aria-hidden="true" className="h-4 w-4" />
            {infoBox.title}
          </div>
          <p className="mt-2 text-xs leading-5">{infoBox.text}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f7f8] text-zinc-950">
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent className="w-80 max-w-[86vw] p-3 lg:hidden" side="left">
          <SheetTitle className="sr-only">{brand.title}</SheetTitle>
          <SheetDescription className="sr-only">
            Navigasi dashboard
          </SheetDescription>
          {renderSidebar(true)}
        </SheetContent>
      </Sheet>

      <div className="mx-auto flex w-full max-w-[1440px] gap-4 p-4 sm:p-5 lg:p-6">
        <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-72 shrink-0 rounded-lg border border-zinc-200 bg-white p-3 lg:block">
          {renderSidebar()}
        </aside>

        <section className="min-w-0 flex-1">
          <header className="rounded-lg border border-zinc-200 bg-white p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <Button
                  aria-label="Buka sidebar"
                  className="h-11 w-11 shrink-0 lg:hidden"
                  onClick={() => setIsSidebarOpen(true)}
                  size="icon-lg"
                  type="button"
                  variant="outline"
                >
                  <Menu aria-hidden="true" className="h-5 w-5" />
                </Button>
                <span
                  className={classNames(
                    "hidden h-11 w-11 shrink-0 items-center justify-center rounded-md sm:flex",
                    activeItem.chipClass,
                  )}
                >
                  <ActiveIcon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-500">
                    {headerEyebrow}
                  </p>
                  <h1 className="truncate text-2xl font-bold text-zinc-950">
                    {activeItem.label}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  className="min-h-10 gap-2 px-3 text-sm font-semibold"
                  variant="outline"
                >
                  <Bell aria-hidden="true" className="h-4 w-4" />
                  {notificationCount} notifikasi
                </Badge>
                <Button
                  className="min-h-10 gap-2 px-4 text-sm font-semibold"
                  nativeButton={false}
                  render={<a href={ROUTES.login} />}
                  variant="outline"
                >
                  <LogOut aria-hidden="true" className="h-4 w-4" />
                  Keluar
                </Button>
              </div>
            </div>
          </header>

          <div className="mt-4">{children}</div>
        </section>
      </div>
    </main>
  );
}
