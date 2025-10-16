import { z } from 'zod';

export const loginBodySchema = z.object({
  email: z.string().email('Введите корректный e-mail'),
  password: z.string().min(6, 'Минимум 6 символов'),
  remember: z.boolean().optional(),
});

export type LoginBody = z.infer<typeof loginBodySchema>;

const errorSchema = z.object({
  status: z.number(),
  code: z.string(),
  message: z.string(),
  fieldErrors: z.record(z.string(), z.string()).optional(),
});

export type ApiError = z.infer<typeof errorSchema>;

export async function login(body: LoginBody) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const parsed = errorSchema.safeParse(data);
    if (parsed.success) {
      throw parsed.data as ApiError;
    }
    throw { status: response.status, code: 'UNKNOWN', message: 'Неизвестная ошибка' } satisfies ApiError;
  }

  return (await response.json()) as { user: { id: string; email: string; name: string }; token: string };
}
