import { test, expect } from '@playwright/test';

import { LoginPage } from '../pageObjects/LoginPage';
test('Swag Labs1', async ({ page}, testInfo) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);

  const login = new LoginPage(page);
  await login.loginWithCredentials('standard_user', 'secret_sauce');
  await login.checkSuccessfulLogin();

  await page.screenshot({ path: 'screenshots/login.png', fullPage: true });
  
  await testInfo.attach('login-screenshot', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
  
  const itemsContainer = await page.locator('#inventory_container .inventory_item').all();

  const randomIndex = Math.floor(Math.random() * itemsContainer.length);

  const randomItem = itemsContainer[randomIndex];

  const expectedItemName = await randomItem.locator('.inventory_item_name').innerText();
  const expectedItemDescription = await randomItem.locator('.inventory_item_desc').innerText();
  const expectedItemPrice = await randomItem.locator('.inventory_item_price').innerText();

  console.log(`Price: ${expectedItemPrice} Name: ${expectedItemName} Description: ${expectedItemDescription}`);
  await randomItem.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('#shopping_cart_container').click();


  const buttonCheckout = await page.getByRole('button', { name: 'Checkout' });
  await expect(buttonCheckout).toBeVisible();
  

  const actualItemName = await page.locator('.inventory_item_name').innerText();
  const actualItemDescription = await page.locator('.inventory_item_desc').innerText();
  const actualItemPrice = await page.locator('.inventory_item_price').innerText();

  expect(actualItemName).toEqual(expectedItemName);
  expect(actualItemDescription).toEqual(expectedItemDescription);
  expect(actualItemPrice).toEqual(expectedItemPrice);

  await buttonCheckout.click();

  await page.getByRole('textbox', { name: 'First Name' }).fill('John');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');

  const continueButton = await page.getByRole('button', { name: 'Continue' });
  await expect(continueButton).toBeVisible();
  await continueButton.click();
  await page.getByRole('button', { name: 'Finish' }).click();

  expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await page.pause();
})

test('navigate', async ({ page }) => {
  await page.goto(process.env.URL!);
  await page.pause();
}
)
