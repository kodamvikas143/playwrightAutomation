const{test, expect} = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const users = require('../data/users');
const constants = require('../data/constants');

let loginPage;

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.openLoginPage();
}); 

//testcase-1 
test('Login with valid credentials @smoke', async({page})=>{
await loginPage.login(users.StandardUser.username, users.StandardUser.password);

await expect(page).toHaveURL(constants.urls.inventoryURL);
await expect(page).toHaveTitle(constants.texts.loginPageTitle);
});

test('Login with Locked User', async({page})=>{
    await loginPage.loginwithLockedUser(users.LockedUser.username, users.LockedUser.password);
    const errorMessage = await loginPage.VerifyLoginErrorMessage();
    await expect(errorMessage).toContain(constants.texts.lockedUserErrorMessage);
})