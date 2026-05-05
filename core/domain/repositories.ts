import type { UserRole } from "./entities";

export type LoginPayload = {
  identifier: string;
  password: string;
  captcha: string;
  role: UserRole;
};

export interface AuthRepository {
  authenticate(payload: LoginPayload): Promise<boolean>;
}
