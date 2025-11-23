const { test, expect } = require('@playwright/test');
test.skip('Home Page1', async ({ page }) => {

  await page.goto('https://demoblaze.com/');


  const pageTitle = await page.title();
  console.log('Page title is : ', pageTitle); //to verify the title of the page

  await expect(page).toHaveTitle('STORE');
  await expect(page).toHaveURL('https://demoblaze.com/');

  //await page.close();

})

test('Home Page', async ({ page }) => {

  await page.goto('https://demoblaze.com/');


  const pageTitle = await page.title();
  console.log('Page title is : ', pageTitle); //to verify the title of the page

  await expect(page).toHaveTitle('STORE');
  await expect(page).toHaveURL('https://demoblaze.com/');

  //await page.close();

})


