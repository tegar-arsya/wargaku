import { AuthenticateUserUseCase } from "@/core/application/use-cases/authenticateUser";
import { InMemoryAuthRepository } from "@/core/infrastructure/repositories/inMemoryAuthRepository";

class AppContainer {
  private readonly authRepository = new InMemoryAuthRepository();

  readonly authenticateUser = new AuthenticateUserUseCase(this.authRepository);
}

export const appContainer = new AppContainer();
