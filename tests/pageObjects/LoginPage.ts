import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {

    private readonly usernameTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly loginButton: Locator;
    private readonly shoppingCartIcon: Locator;

    constructor(private page: Page) {
        this.usernameTextbox = this.page.getByRole('textbox', { name: 'Username' });
        this.passwordTextbox = this.page.getByRole('textbox', { name: 'Password' });
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
        this.shoppingCartIcon = this.page.locator('#shopping_cart_container');
    }

    async fillUsername(username: string) {
        await this.usernameTextbox.fill(username);
    }
    async fillPassword(password: string) {
        await this.passwordTextbox.fill(password);
    }
    async clickLoginButton() {
        await this.loginButton.click();
    }


  async loginWithCredentials(username: string, password: string) {
    await this.usernameTextbox.fill(username);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();
  }

  async checkSuccessfulLogin() {
    await expect(this.shoppingCartIcon).toBeVisible();
  }
}