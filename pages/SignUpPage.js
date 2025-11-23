import { Commonlocators } from "../locators/Commonlocators";        
exports.SignUpPage = class SignUpPage {
    constructor(page) {
        this.page = page;
        this.signUp = Commonlocators.signUp.signUpbtn;
        // this.signUp = "#signin2";
        this.userNameField =  Commonlocators.signUp.userNameField;
        this.passwordField = Commonlocators.signUp.passwordField;
        this.signUpButton =  Commonlocators.signUp.signUpButton;
    }

    async clickSignUpButton(){
        await this.page.click(this.signUp);

    }
    async signupform(username, password){
      
        await this.page.locator(this.userNameField).fill(username);
        await this.page.locator(this.passwordField).fill(password);
        await this.page.locator(this.signUpButton).click();
        
    }
    
    

}