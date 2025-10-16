import { http, HttpResponse, delay } from 'msw';

function parseJson<T>(request: Request): Promise<T> {
  return request.json() as Promise<T>;
}

type LoginBody = { email: string; password: string; remember?: boolean };

type ErrorShape = {
  status: number;
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
};

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(600);
    const body = await parseJson<LoginBody>(request);

    const { email, password } = body;

    // Simulate validation error
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      const error: ErrorShape = {
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Проверьте правильность заполнения полей',
        fieldErrors: {
          email: 'Введите корректный e-mail',
        },
      };
      return HttpResponse.json(error, { status: 400 });
    }

    if (!password || password.length < 6) {
      const error: ErrorShape = {
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'Проверьте правильность заполнения полей',
        fieldErrors: {
          password: 'Минимум 6 символов',
        },
      };
      return HttpResponse.json(error, { status: 400 });
    }

    if (email === 'rate@limit.com') {
      const error: ErrorShape = {
        status: 429,
        code: 'TOO_MANY_ATTEMPTS',
        message: 'Слишком много попыток. Попробуйте позже.',
      };
      return HttpResponse.json(error, { status: 429 });
    }

    if (email === 'server@error.com') {
      const error: ErrorShape = {
        status: 500,
        code: 'SERVER_ERROR',
        message: 'Внутренняя ошибка сервера. Повторите попытку позже.',
      };
      return HttpResponse.json(error, { status: 500 });
    }

    if (email !== 'user@example.com' || password !== 'password123') {
      const error: ErrorShape = {
        status: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Неверный e-mail или пароль',
      };
      return HttpResponse.json(error, { status: 401 });
    }

    return HttpResponse.json(
      {
        user: { id: '1', email, name: 'Demo User' },
        token: 'mock-jwt-token',
      },
      { status: 200 },
    );
  }),
];
