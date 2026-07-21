import { test, expect } from '../fixtures';

test.describe('Inventario - ordenamiento', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();
  });

  test('Name (A to Z)', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.sortBy('az');

    const names = await inventoryPage.getItemNames();
    const expected = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(expected);
    await attachScreenshot('sort-name-az');
  });

  test('Name (Z to A)', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getItemNames();
    const expected = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expected);
    await attachScreenshot('sort-name-za');
  });

  test('Price (low to high)', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getItemPrices();
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
    await attachScreenshot('sort-price-lohi');
  });

  test('Price (high to low)', async ({ inventoryPage, attachScreenshot }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.getItemPrices();
    const expected = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expected);
    await attachScreenshot('sort-price-hilo');
  });

});
