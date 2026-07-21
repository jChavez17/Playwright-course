import { expect, test as setup } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';

const authFile = "playwright/.auth/user.json";

setup("authentication", async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const login = new LoginPage(page);
    await login.loginWithCredentials('standard_user', 'secret_sauce');
    await login.checkSuccessfulLogin();

    await page.context().storageState({ path: authFile });
})

