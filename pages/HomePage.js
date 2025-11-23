exports.HomePage = class HomePage {

    constructor(page){
        this.page = page;
        this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
        this.addToCartBtn = "//a[contains(@class,'btn btn-success btn-lg')]";
        this.cart = "//a[text()=\"Cart\"]";
        

    }

    async addProductToCart(productName){
        const productList = await this.page.$$(this.productList);
        for(const product of productList){
            if(productName === await product.textContent()){
                await product.click();
                break;
            }
        }

        // handle dialog that appears after adding to cart
        this.page.once('dialog', async dialog => {
            if (dialog.message().includes('added')) {
                await dialog.accept();
            } else {
                await dialog.dismiss();
            }
        });

        await this.page.locator(this.addToCartBtn).click();

    }

    async goToCart(){
        await this.page.locator(this.cart).click();
    }
}