import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';




test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
});

test('Verify Login', async ({ page }) => {
    // test.slow();
    const login = new LoginPage(page);
    await login.login('Anilaz1pm151', 'Test@20251');
    await page.waitForTimeout(3000);
    
});
