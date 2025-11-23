import { AddCartPage } from "../pages/AddCartPage";
import { LoginPage } from "../pages/LoginPage";

export const Commonlocators = {
    signUp: {
        signUpbtn: "#signin2",
        userNameField: "#sign-username",
        passwordField: "#sign-password",
        signUpButton: "button[onclick='register()']"
    },
   LoginPage: {
        Login:"#login2",
        userNameField : '#loginusername',
        passwordField : '#loginpassword',
        loginButton :"button[onclick='logIn()']"
    },
    
    AddCartPage : {
        noOfProducts : "//div[@id='tbodyid']/div/div/div/h4/a",
        addToCartBtn : "//a[contains(@class,'btn btn-success btn-lg')]",
        cart : "//a[text()=\"Cart\"]"   

    }
    }

        

    