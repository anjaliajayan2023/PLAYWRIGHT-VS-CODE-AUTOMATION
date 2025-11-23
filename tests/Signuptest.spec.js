import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SignUpPage } from '../pages/SignUpPage';
import { signupassertions } from '../Assertions/signupassertions';


test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
});

test('Verify SignUp', async ({ page }) => {
    // test.slow();
    const signUp = new SignUpPage(page);
    await signUp.clickSignUpButton();
    const dialogPromise = page.waitForEvent('dialog');
    await signUp.signupform('Anil852', 'Test@20251');

    const dialog = await dialogPromise;
    // Verify the alert text
    expect(dialog.message()).toContain(signupassertions.signUp.signupalertsuccessmsg);
    await dialog.accept();
});

test('Verify closebtn', async ({ page }) => {
    // test.slow();
    const signUp = new SignUpPage(page);
    await signUp.clickSignUpButton();
    const dialogPromise = page.waitForEvent('dialog');
    
});
