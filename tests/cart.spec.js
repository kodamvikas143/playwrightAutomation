const {test, expect} = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const users = require('../data/users');
const constants = require('../data/constants');
const products = require('../data/products');

/**@type {LoginPage} */
let loginPage;
/**@type {InventoryPage} */
let inventoryPage;
/**@type {CartPage} */
let cartPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await page.waitForTimeout(2000);
    await loginPage.openLoginPage();
    await loginPage.login(users.StandardUser.username, users.StandardUser.password);
});

test('verify checkout flow end to end', async ({ page }) => {
    // Add a product to the cart
    await inventoryPage.addProductToCart(products['Sauce Labs Backpack'].name);

    // Navigate to the cart page
    await inventoryPage.goToCart();
    console.log('Navigated to cart page');

    await cartPage.checkout();
    console.log('Checkout button clicked');

    await cartPage.checkoutwithDetails('John', 'Doe', '12345');
    console.log('Checkout details entered');

    await expect.soft(page.locator('.summary_subtotal_label')).toContainText(products['Sauce Labs Backpack'].price.toString());
    console.log('item price=' + await page.locator('.summary_subtotal_label').textContent());

    await expect.soft(page.locator('.summary_tax_label')).toContainText(products['Sauce Labs Backpack'].tax.toString());
    console.log('tax=' + await page.locator('.summary_tax_label').textContent());
    
    await expect.soft(page.locator('.summary_total_label')).toContainText(products['Sauce Labs Backpack'].total.toString());
    console.log('total=' + await page.locator('.summary_total_label').textContent());

    await page.click('#finish');
    console.log('Finish button clicked');
    
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    console.log('Order completed successfully');
});

test('Verify generate pdf invoice', async ({ page }) => {
    // Add a product to the cart
    await inventoryPage.addProductToCart(products['Sauce Labs Backpack'].name);

    // Navigate to the cart page
    await inventoryPage.goToCart();
    console.log('Navigated to cart page');

    await cartPage.checkout();
    console.log('Checkout button clicked');

    await cartPage.checkoutwithDetails('John', 'Doe', '12345');
    console.log('Checkout details entered');

    await expect.soft(page.locator('.summary_subtotal_label')).toContainText(products['Sauce Labs Backpack'].price.toString());
    console.log('item price=' + await page.locator('.summary_subtotal_label').textContent());

    await expect.soft(page.locator('.summary_tax_label')).toContainText(products['Sauce Labs Backpack'].tax.toString());
    console.log('tax=' + await page.locator('.summary_tax_label').textContent());
    
    await expect.soft(page.locator('.summary_total_label')).toContainText(products['Sauce Labs Backpack'].total.toString());
    console.log('total=' + await page.locator('.summary_total_label').textContent());

    await page.click('#finish');
    console.log('Finish button clicked');
    
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    console.log('Order completed successfully');

    // Generate PDF invoice
    await page.locator('button:has-text("Generate PDF order")').click();
    console.log('Generate PDF Invoice button clicked');
    
    // Wait for the download to complete
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button:has-text("Generate PDF order")').click()
    ]);
    
    // Save the downloaded file to a specific path
    const downloadPath = await download.path();
    console.log(`Downloaded file path: ${downloadPath}`);
    
    // Optionally, you can save the file to a specific location
    await download.saveAs(`./downloads/${download.suggestedFilename()}`);
    console.log(`File saved as: ./downloads/${download.suggestedFilename()}`);

}); 