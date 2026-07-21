import { test, expect } from '../fixtures';

test('Swag Labs2', async ({ page, loginPage, attachScreenshot }) => {

    await page.on("request", (req) => {
        console.log(req.url());
    })

    await page.route(
        "https://www.saucedemo.com/assets/bike-light-1200x1500-DxcZRFOA.jpg",
        (route) => route.abort()
    )

    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle(/Swag Labs/);

    await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
    await loginPage.checkSuccessfulLogin();
    await attachScreenshot('imagen-bloqueada');

})
