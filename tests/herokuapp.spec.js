const {test, expect} = require('@playwright/test');
const {HeroKuAppPage} = require('../pages/HeroKuAppPage');

let heroKuAppPage;

test.beforeEach(async ({ page }) => {
    heroKuAppPage = new HeroKuAppPage(page);
    await heroKuAppPage.openHeroKuAppPage();
});

test('Verify HeroKu App Page Title', async ({ page }) => {
    await expect(page).toHaveTitle('The Internet');
    console.log('Page title is verified successfully');
});

test('Verify Iframe Link Navigation', async ({ page }) => {
    await heroKuAppPage.clickOnIframeLink();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/iframes_advanced');
    console.log('Iframe link navigation is verified successfully');
});

test('send text to iframe', async ({ page }) => {
    await heroKuAppPage.clickOnIframeLink();
    console.log('Iframe link navigation is verified successfully');
    await heroKuAppPage.sendTextToIframe('Hello, World!');
    console.log('Text sent to iframe successfully');
});

test('Verify alert page functionality', async ({ page }) => {
    await heroKuAppPage.navigateToAlertPage();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/javascript_alerts');
    console.log('Alert page navigation is verified successfully');
    await heroKuAppPage.alertPageFunctionality();
    console.log('Alert page functionality is verified successfully');
});