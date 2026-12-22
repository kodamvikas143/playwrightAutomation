    class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productCards = page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
    }

    async addProductToCart(productName) {
        const productCard = this.productCards.filter({ hasText: productName });
        const addToCartButton = productCard.locator('button');
        await addToCartButton.click();      
    }
    async removeProductFromCart(productName) {
        const productCard = this.productCards.filter({ hasText: productName });
        const removeFromCartButton = productCard.locator('button');
        await removeFromCartButton.click();
    }   

    async printProductNames() {
        const products = await this.page.$$('//div[@class="inventory_item_name "]');
        for(const product of products){
            const productName = await product.textContent();
            console.log(productName);
        }
    }

    async goToCart(){
        await this.cartButton.click();
    }
    
}
module.exports = { InventoryPage };