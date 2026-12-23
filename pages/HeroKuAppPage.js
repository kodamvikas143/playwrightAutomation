class HeroKuAppPage {
    constructor(page) {
        this.page = page;
        this.pageUrl='https://the-internet.herokuapp.com/';
        this.iframeLink = page.locator('//a[@href="/iframes_advanced"]');
        this.alertLink = page.locator('//a[@href="/javascript_alerts"]');
        this.fileUploadLink = page.locator('//a[@href="/upload"]');
    }

    async openHeroKuAppPage() {
        await this.page.goto(this.pageUrl);
    }
    async clickOnIframeLink() {
        await this.iframeLink.click();
    }
    async sendTextToIframe(text) {
        await this.page.frameLocator('#srcdoc-frame').locator('#srcdoc-input').fill(text);
    }  
    
    async navigateToAlertPage() {
        await this.alertLink.click();
    }

    async alertPageFunctionality() {
        await this.page.on('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept('Hello, World!');
        });
        await this.page.locator('//button[@onclick="jsPrompt()"]').click();
        
        const resultText = await this.page.locator('#result').textContent();
        console.log(`Result text: ${resultText}`);  
    }

    async navigateToFileUploadPage(){
        await this.fileUploadLink.click();

    }
    async uploadFile(filePath) {
        await this.page.locator('#file-upload').setInputFiles(filePath);
        await this.page.locator('#file-submit').click();
    }
          

}

module.exports = { HeroKuAppPage };