export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  wargaDashboard: "/dashboard/warga",
  adminDashboard: "/dashboard/admin",
  eHealth: "https://ehealth.surabaya.go.id/pendaftaranv2/",
  ssw: "https://ssw.surabaya.go.id/",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
