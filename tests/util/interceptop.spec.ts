import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';

test('Swag Labs2', async ({ page }, testInfo) => {

    await page.on("request", (req) => {
        console.log(req.url());
        //console.log(`Request: ${request.method()} ${request.url()}`);
    })

    await page.route(
        "https://www.saucedemo.com/assets/bike-light-1200x1500-DxcZRFOA.jpg",
        //"**/*.{jpg}",
        (route) => route.abort
    )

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

    await page.pause()

})


test('Interceptor test', async ({ page }, testInfo) => {

    await page.goto('https://demoqa.com/books/');

    await page.route(
        "https://demoqa.com/BookStore/v1/Books",
        //"**/*.{jpg}",
        (route) => route.fulfill({
            status: 304,
            headers: {
                'Content-Type': 'application/json'
            },
            body: `

                {
                    "books": [
                        {
                            "isbn": "9781449325862",
                            "title": "Git Pocket Guide",
                            "subTitle": "Libro de Jonathan",
                            "author": "Richard E. Silverman",
                            "publish_date": "2020-06-04T08:48:39.000Z",
                            "publisher": "O'Reilly Media",
                            "pages": 234,
                            "description": "This pocket guide is the perfect on-the-job companion to Git, the distributed version control system. It provides a compact, readable introduction to Git for new users, as well as a reference to common commands and procedures for those of you with Git exp",
                            "website": "http://chimera.labs.oreilly.com/books/1230000000561/index.html"
                        },

                    ]
                }
                    `
        })
    )


    await page.screenshot({ path: 'screenshots/login.png', fullPage: true });

    await testInfo.attach('login-screenshot', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
    });

    await page.pause()
})
