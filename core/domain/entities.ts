export type UserRole = "warga" | "admin";

export class UserAccount {
  constructor(
    public readonly identifier: string,
    public readonly role: UserRole,
  ) {}

  canAccess(role: UserRole) {
    return this.role === role;
  }
}

export class ComplaintTicket {
  constructor(
    public readonly id: string,
    public readonly category: string,
    public readonly title: string,
    public readonly district: string,
    public readonly opd: string,
    public readonly status: string,
    public readonly sla: string,
    public readonly priority: string,
  ) {}

  belongsToOpd(opd: string) {
    return opd === "Semua OPD" || this.opd === opd;
  }

  matchesQuery(query: string) {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return true;
    }

    return [this.id, this.title, this.district, this.opd].some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    );
  }

  isEscalationCandidate() {
    return this.priority === "Kritis" || this.sla.startsWith("03:");
  }
}

export class Metric {
  constructor(
    public readonly label: string,
    public readonly value: string,
    public readonly tone: string,
  ) {}
}
