// exports.LoginPage =
// class LoginPage {
import { Commonlocators } from "../locators/Commonlocators";
export class LoginPage {

    constructor(page){
        this.page = page;
        this.Login=Commonlocators.LoginPage.Login;
        this.userNameField = Commonlocators.LoginPage.userNameField;    
        this.passwordField = Commonlocators.LoginPage.passwordField;
        this.loginButton = Commonlocators.LoginPage.loginButton;    

    }
    async gotoLoginPage(){
        await this.page.goto('https://demoblaze.com/index.html');
    }

    async login(username, password){
        await this.page.locator(this.Login).click();
        await this.page.locator(this.userNameField).fill(username);
        await this.page.locator(this.passwordField).fill(password);
        await this.page.locator(this.loginButton).click();
        
    }
    
        
}