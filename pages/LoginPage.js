class LoginPage{
    constructor(page){
        this.page = page;
        this.baseURL=process.env.baseURL;

        // locators
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('//div[@class="error-message-container error"]');
    
    }

    async openLoginPage(){
        await this.page.goto(this.baseURL);
        await console.log('Login page opened successfully');
    }

    async login(username, password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await console.log('Login button clicked successfully');
       
    }
    async loginwithLockedUser(username, password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await console.log('Login button clicked successfully');

    }

    async VerifyLoginErrorMessage(){
        const errorMessage = await this.errorMessage.textContent();
        return errorMessage;
    }

    async verifyLoginPageTitle(){
        
    }
}

module.exports = {LoginPage}; 