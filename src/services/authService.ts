import type { LoginRequest, LoginResponse } from '../shared/types/auth';

const VALID_EMAIL = 'admin@admin.com';
const VALID_PASSWORD = 'admin@1234';
const FAKE_TOKEN = 'fake-jwt-token';
const FAKE_LATENCY_MS = 500;

export const authService = {
  async login({ email, password }: LoginRequest): Promise<LoginResponse> {
    await new Promise((resolve) => setTimeout(resolve, FAKE_LATENCY_MS));

    if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
      throw new Error('Invalid email or password');
    }

    return { token: FAKE_TOKEN };
  },
};
