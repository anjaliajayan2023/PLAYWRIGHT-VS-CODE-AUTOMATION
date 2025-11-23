import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { AddCartPage } from '../pages/AddCartPage.js';
import { loginassertions } from '../Assertions/loginassertions.js';


test('test', async ({ page }) => {


    //Login npx playwright show-report

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('Rahul Rajasekharan', 'Test@123');
    await page.waitForTimeout(3000);

    //Home

    const home = new HomePage(page);
    await home.addProductToCart("Nexus 6");
    await page.waitForTimeout(3000);
    await home.gotoCart();

    //Cart

    const cart = new AddCartPage(page);
    await page.waitForTimeout(3000);
    const status = await cart.verifyProductInCart("Nokia Lumia 1520");
    expect(await status).toBe(true);






});
