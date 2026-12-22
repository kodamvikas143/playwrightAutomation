class CartPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator('#checkout');
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async checkoutwithDetails(firstName, lastName, postalCode) {
        await this.page.fill('#first-name', firstName);
        await this.page.fill('#last-name', lastName);
        await this.page.fill('#postal-code', postalCode);
        await this.page.click('#continue');
    }

}

module.exports = { CartPage };