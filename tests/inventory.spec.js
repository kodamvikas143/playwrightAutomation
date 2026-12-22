//@ts-check
const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const users = require('../data/users');
const constants = require('../data/constants');
const products = require('../data/products');

/**@type {LoginPage} */
let loginPage;
/**@type {InventoryPage} */
let inventoryPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await page.waitForTimeout(2000);
    await loginPage.openLoginPage();
    await loginPage.login(users.StandardUser.username, users.StandardUser.password);
});

// test('cart badge updates when a product is added to the cart', async ({ page }) => {
//     await inventoryPage.addProductToCart(products['Sauce Labs Backpack'].name);
//     const cartBadge = page.locator('.shopping_cart_badge');
//     await expect(cartBadge).toHaveText('1');
// });

test('print all product names', async ({ page }) => {
    await inventoryPage.printProductNames();
});

test('add multiple products to the cart and verify the cart badge count', async ({ page }) => {
    const productNames = Object.keys(products);
    for (const productName of productNames) {
        await inventoryPage.addProductToCart(productName);
    }
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText(productNames.length.toString());
});

test('add one item in to cart and verify the cart badge count', async ({ page }) => {
    await inventoryPage.addProductToCart(products['Sauce Labs Backpack'].name);
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
});

test('remove one item from the cart and verify the cart badge count', async ({ page }) => {
    await inventoryPage.addProductToCart(products['Sauce Labs Backpack'].name);
    await inventoryPage.removeProductFromCart(products['Sauce Labs Backpack'].name);
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveCount(0); // Expect no badge to be present
});

test('remove multiple items from the cart and verify the cart badge count', async ({ page }) => {
    const productNames = Object.keys(products);
    for (const productName of productNames) {
        await inventoryPage.addProductToCart(productName);
    }
    for (const productName of productNames) {
        await inventoryPage.removeProductFromCart(productName);
    }
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveCount(0); // Expect no badge to be present
});