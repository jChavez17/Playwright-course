import { test, expect } from '../fixtures';

test.describe('Checkout - validación de formulario', () => {

  test.beforeEach(async ({ page, loginPage, inventoryPage, cartPage }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();

    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();
  });

  test('falta First Name', async ({ checkoutPage, attachScreenshot }) => {
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
    await attachScreenshot('error-falta-first-name');
  });

  test('falta Last Name', async ({ checkoutPage, attachScreenshot }) => {
    await checkoutPage.firstNameInput.fill('John');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
    await attachScreenshot('error-falta-last-name');
  });

  test('falta Postal Code', async ({ checkoutPage, attachScreenshot }) => {
    await checkoutPage.firstNameInput.fill('John');
    await checkoutPage.lastNameInput.fill('Doe');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
    await attachScreenshot('error-falta-postal-code');
  });

  test('el resumen calcula el total correctamente', async ({ checkoutPage, attachScreenshot }) => {
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.continueToOverview();

    const { subtotal, tax, total } = await checkoutPage.getTotals();

    expect(total).toBeCloseTo(subtotal + tax, 2);
    await attachScreenshot('resumen-checkout');
  });

});
