import { Locator, Page } from "@playwright/test";

export class InventoryPage {

    private readonly sortDropdown: Locator;
    private readonly itemNames: Locator;
    private readonly itemPrices: Locator;
    private readonly itemImages: Locator;

    readonly items: Locator;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;

    constructor(private page: Page) {
        this.sortDropdown = this.page.locator('[data-test="product-sort-container"]');
        this.items = this.page.locator('#inventory_container .inventory_item');
        this.itemNames = this.page.locator('.inventory_item_name');
        this.itemPrices = this.page.locator('.inventory_item_price');
        this.itemImages = this.page.locator('.inventory_item_img img');
        this.cartIcon = this.page.locator('#shopping_cart_container');
        this.cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
    }

    async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
        await this.sortDropdown.selectOption(option);
    }

    async getItemNames() {
        return this.itemNames.allInnerTexts();
    }

    async getItemPrices() {
        const texts = await this.itemPrices.allInnerTexts();
        return texts.map(t => parseFloat(t.replace('$', '')));
    }

    async getItemImageSources() {
        return this.itemImages.evaluateAll(imgs => imgs.map(img => img.getAttribute('src')));
    }

    async getRandomItem() {
        const allItems = await this.items.all();
        const randomIndex = Math.floor(Math.random() * allItems.length);
        return allItems[randomIndex];
    }

    addToCartButton(productSlug: string) {
        return this.page.locator(`[data-test="add-to-cart-${productSlug}"]`);
    }

    removeButton(productSlug: string) {
        return this.page.locator(`[data-test="remove-${productSlug}"]`);
    }

    async addToCart(productSlug: string) {
        await this.addToCartButton(productSlug).click();
    }

    async removeFromCart(productSlug: string) {
        await this.removeButton(productSlug).click();
    }

    async goToCart() {
        await this.cartIcon.click();
    }
}
