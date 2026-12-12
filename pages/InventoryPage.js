class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productCards = page.locator('.inventory_item');
    }

    async addProductToCart(productName) {
        const productCard = this.page.locator(`.inventory_item:has-text("${productName}")`);
        await productCard.getByRole('button', { name: 'Add to cart' }).click();
    }
}
module.exports = { InventoryPage };