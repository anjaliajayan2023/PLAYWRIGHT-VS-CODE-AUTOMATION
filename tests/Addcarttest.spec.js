import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AddCartPage } from '../pages/AddCartPage';





test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    // await login.login('Anil1251', 'Test@20251');
});

test('Verify added items in cart', async ({ page }) => {
    // test.slow();
    const addCart = new AddCartPage(page);
    await addCart.verifyProductInCart('Nexus 6');
    // await expect(page.locator("//a[normalize-space()='Add to cart']")).toBeVisible();



});

