import { test, expect } from '../fixtures';

test.describe('Usuarios con comportamiento roto a propósito', () => {

  test('problem_user: todas las imágenes de producto son iguales', async ({ page, loginPage, inventoryPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('problem_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();

    const imageSrcs = await inventoryPage.getItemImageSources();
    const uniqueSrcs = new Set(imageSrcs);

    // Bug conocido de SauceDemo: problem_user muestra la misma imagen para todos los productos
    expect(uniqueSrcs.size).toBe(1);
    await attachScreenshot('problem-user-imagenes-iguales');
  });

  test('performance_glitch_user: el login tarda notablemente más', async ({ page, loginPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');

    const start = Date.now();
    await loginPage.loginWithCredentials('performance_glitch_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();
    const duration = Date.now() - start;

    expect(duration).toBeGreaterThan(2000);
    await attachScreenshot('performance-glitch-user-login-lento');
  });

});
