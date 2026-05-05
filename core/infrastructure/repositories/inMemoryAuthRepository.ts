import { APP_CONFIG } from "@/core/config/app";
import type { AuthRepository, LoginPayload } from "@/core/domain/repositories";

export class InMemoryAuthRepository implements AuthRepository {
  async authenticate(payload: LoginPayload) {
    const credential = APP_CONFIG.demoCredentials[payload.role];
    const hasValidIdentifier =
      payload.identifier.includes("@") || payload.identifier.length >= 8;

    return (
      hasValidIdentifier &&
      payload.password === credential.password &&
      payload.captcha === APP_CONFIG.captcha.answer
    );
  }
}
