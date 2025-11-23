export class AddCartPage {

    constructor(page){
        this.page = page;
        this.noOfProducts = "//div[@id='tbodyid']/div/div/div/h4/a";
    }
    async verifyProductInCart(productName){
        const products = await this.page.locator(this.noOfProducts).elementHandles();
        for(const product of products ){
            console.log(await product.textContent());
             if(productName === await product.textContent()){
                await product.click();
                await page.waitForLoadState('networkidle'); //wait for page to load
                break;
         }
        }
         
    }
}