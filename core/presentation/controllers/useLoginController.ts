"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { APP_CONFIG } from "@/core/config/app";
import type { UserRole } from "@/core/domain/entities";
import { appContainer } from "@/core/infrastructure/container";

const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(8, "Email atau NIK minimal 8 karakter."),
  password: z.string().min(4, "Password minimal 4 karakter."),
  captcha: z.string().trim().refine((value) => value === APP_CONFIG.captcha.answer, {
    message: "Jawaban CAPTCHA belum tepat.",
  }),
  role: z.enum(["warga", "admin"]),
});

export type LoginFormValues = z.input<typeof loginSchema>;
type LoginFormData = z.output<typeof loginSchema>;

export function useLoginController() {
  const router = useRouter();
  const [error, setError] = useState("");
  const form = useForm<LoginFormValues, unknown, LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      captcha: "",
      role: "warga",
    },
  });

  const role = useWatch({ control: form.control, name: "role" }) ?? "warga";

  async function submit(values: LoginFormData) {
    const result = await appContainer.authenticateUser.execute(values);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    setError("");
    router.push(result.redirectTo);
  }

  function selectRole(roleValue: UserRole) {
    form.setValue("role", roleValue, { shouldValidate: true });
  }

  function fillDemoCredential() {
    const credential = APP_CONFIG.demoCredentials[role];
    form.setValue("identifier", credential.identifier, { shouldValidate: true });
    form.setValue("password", credential.password, { shouldValidate: true });
    form.setValue("captcha", APP_CONFIG.captcha.answer, { shouldValidate: true });
  }

  return {
    captchaQuestion: APP_CONFIG.captcha.question,
    error,
    fillDemoCredential,
    form,
    handleSubmit: form.handleSubmit(submit),
    role,
    selectRole,
  };
}
