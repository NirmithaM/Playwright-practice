import type { Page } from '@playwright/test';
import { login } from '../utils/login';

export async function loginBeforeEach(
    { page }: { page: Page }
): Promise<void> {
    await login(page);
}