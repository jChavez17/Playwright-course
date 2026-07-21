import { test, expect } from '../fixtures';

test.describe('Carrito de compras', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();
  });

  test('agregar varios productos actualiza el contador del carrito', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.addToCart('sauce-labs-bolt-t-shirt');

    await expect(inventoryPage.cartBadge).toHaveText('3');
    await attachScreenshot('carrito-3-productos');
  });

  test('quitar un producto reduce el contador del carrito', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.removeFromCart('sauce-labs-backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await attachScreenshot('carrito-despues-de-quitar-uno');
  });

  test('el carrito queda vacío al quitar todos los productos', async ({ page, inventoryPage, cartPage, attachScreenshot }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.goToCart();

    await cartPage.removeItem('sauce-labs-backpack');

    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(cartPage.cartItems).toHaveCount(0);
    await attachScreenshot('carrito-vacio');
  });

});
