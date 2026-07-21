import { test, expect } from '../fixtures';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login - casos negativos', () => {

  test('usuario bloqueado', async ({ page, loginPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('locked_out_user', 'secret_sauce');

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await attachScreenshot('usuario-bloqueado');
  });

  test('credenciales incorrectas', async ({ page, loginPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('usuario_invalido', 'clave_invalida');

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Username and password do not match any user in this service');
    await attachScreenshot('credenciales-incorrectas');
  });

  test('username vacío', async ({ page, loginPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('', 'secret_sauce');

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Username is required');
    await attachScreenshot('username-vacio');
  });

  test('password vacío', async ({ page, loginPage, attachScreenshot }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.loginWithCredentials('standard_user', '');

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Password is required');
    await attachScreenshot('password-vacio');
  });

});
