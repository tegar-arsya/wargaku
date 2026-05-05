import { ROUTES } from "@/core/config/routes";
import { UserAccount, type UserRole } from "@/core/domain/entities";
import type { AuthRepository, LoginPayload } from "@/core/domain/repositories";

export type AuthResult =
  | {
      ok: true;
      user: UserAccount;
      redirectTo: string;
    }
  | {
      ok: false;
      message: string;
    };

export class AuthenticateUserUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(payload: LoginPayload): Promise<AuthResult> {
    const isAuthenticated = await this.authRepository.authenticate(payload);

    if (!isAuthenticated) {
      return {
        ok: false,
        message: "Email/NIK, password, atau CAPTCHA belum valid.",
      };
    }

    return {
      ok: true,
      user: new UserAccount(payload.identifier, payload.role),
      redirectTo: this.resolveRedirect(payload.role),
    };
  }

  private resolveRedirect(role: UserRole) {
    return role === "admin" ? ROUTES.adminDashboard : ROUTES.wargaDashboard;
  }
}
