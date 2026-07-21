import { Locator, Page } from "@playwright/test";

export class CheckoutPage {

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly errorMessage: Locator;
    readonly finishButton: Locator;
    readonly confirmationHeader: Locator;

    private readonly subtotalLabel: Locator;
    private readonly taxLabel: Locator;
    private readonly totalLabel: Locator;

    constructor(private page: Page) {
        this.firstNameInput = this.page.locator('[data-test="firstName"]');
        this.lastNameInput = this.page.locator('[data-test="lastName"]');
        this.postalCodeInput = this.page.locator('[data-test="postalCode"]');
        this.continueButton = this.page.locator('[data-test="continue"]');
        this.errorMessage = this.page.locator('[data-test="error"]');
        this.finishButton = this.page.locator('[data-test="finish"]');
        this.confirmationHeader = this.page.getByRole('heading', { name: 'Thank you for your order!' });
        this.subtotalLabel = this.page.locator('.summary_subtotal_label');
        this.taxLabel = this.page.locator('.summary_tax_label');
        this.totalLabel = this.page.locator('.summary_total_label');
    }

    async fillInfo(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueToOverview() {
        await this.continueButton.click();
    }

    async getTotals() {
        const subtotalText = await this.subtotalLabel.innerText();
        const taxText = await this.taxLabel.innerText();
        const totalText = await this.totalLabel.innerText();

        return {
            subtotal: parseFloat(subtotalText.replace('Item total: $', '')),
            tax: parseFloat(taxText.replace('Tax: $', '')),
            total: parseFloat(totalText.replace('Total: $', '')),
        };
    }

    async finish() {
        await this.finishButton.click();
    }
}
