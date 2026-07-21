import { test, expect } from '../fixtures';

test('Swag Labs1', async ({ page, loginPage, inventoryPage, cartPage, checkoutPage, attachScreenshot }) => {
  await page.goto(process.env.URL!);
  await expect(page).toHaveTitle(/Swag Labs/);

  // Hacer login (las cookies se guardarán en el setup)
  await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
  await loginPage.checkSuccessfulLogin();
  await attachScreenshot('01-login-exitoso');

  const randomItem = await inventoryPage.getRandomItem();

  const expectedItemName = await randomItem.locator('.inventory_item_name').innerText();
  const expectedItemDescription = await randomItem.locator('.inventory_item_desc').innerText();
  const expectedItemPrice = await randomItem.locator('.inventory_item_price').innerText();

  console.log(`Price: ${expectedItemPrice} Name: ${expectedItemName} Description: ${expectedItemDescription}`);
  await randomItem.getByRole('button', { name: 'Add to cart' }).click();
  await inventoryPage.goToCart();

  await expect(cartPage.checkoutButton).toBeVisible();

  const actualItemName = await cartPage.itemName.innerText();
  const actualItemDescription = await cartPage.itemDescription.innerText();
  const actualItemPrice = await cartPage.itemPrice.innerText();

  expect(actualItemName).toEqual(expectedItemName);
  expect(actualItemDescription).toEqual(expectedItemDescription);
  expect(actualItemPrice).toEqual(expectedItemPrice);
  await attachScreenshot('02-producto-en-carrito');

  await cartPage.goToCheckout();

  await checkoutPage.fillInfo('John', 'Doe', '12345');
  await expect(checkoutPage.continueButton).toBeVisible();
  await checkoutPage.continueToOverview();
  await checkoutPage.finish();

  await expect(checkoutPage.confirmationHeader).toBeVisible();
  await attachScreenshot('03-orden-confirmada');
})
