import { Locator, Page } from "@playwright/test";

export class CartPage {

    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly itemName: Locator;
    readonly itemDescription: Locator;
    readonly itemPrice: Locator;

    constructor(private page: Page) {
        this.cartItems = this.page.locator('.cart_item');
        this.checkoutButton = this.page.locator('[data-test="checkout"]');
        this.itemName = this.page.locator('.inventory_item_name');
        this.itemDescription = this.page.locator('.inventory_item_desc');
        this.itemPrice = this.page.locator('.inventory_item_price');
    }

    removeButton(productSlug: string) {
        return this.page.locator(`[data-test="remove-${productSlug}"]`);
    }

    async removeItem(productSlug: string) {
        await this.removeButton(productSlug).click();
    }

    async goToCheckout() {
        await this.checkoutButton.click();
    }
}
