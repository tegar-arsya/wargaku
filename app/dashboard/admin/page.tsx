import AdminDashboard from "../../components/AdminDashboard";

export default async function AdminDashboardPage({
  searchParams,
}: PageProps<"/dashboard/admin">) {
  const params = await searchParams;

  const filterKey = `${params.q ?? ""}-${params.opd ?? ""}`;

  return (
    <AdminDashboard
      key={filterKey}
      initialFilters={{
        opd: typeof params.opd === "string" ? params.opd : undefined,
        query: typeof params.q === "string" ? params.q : undefined,
      }}
    />
  );
}
