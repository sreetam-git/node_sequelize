const fs = require('fs');
const path = require('path');

const p = path.join(path.dirname(require.main.filename), 'data', 'cart.json');

module.exports = class Cart {
    static addProduct(id, price){
        fs.readFile(p, (err, fileContent) => {
            let cart = {products: [], totalPrice: 0};
            if(!err && fileContent.length > 0){
                // Parse existing cart data
                try {
                    cart = JSON.parse(fileContent);
                } catch (parseErr) {
                    console.error('Invalid cart JSON, resetting:', parseErr);
                }
            }
            //check if product already exists in cart
            const existingProductIndex = cart.products.findIndex(prod => prod.id == id);
            const existingProduct = cart.products[existingProductIndex];
            let updatedProduct = {};
            if(existingProduct){
                updatedProduct = {...existingProduct};
                updatedProduct.qty = updatedProduct.qty + 1;
                cart.products[existingProductIndex] = updatedProduct;
            }else{
                updatedProduct = {id: id, qty: 1};
                cart.products = [...cart.products, updatedProduct];
            }
            //now update the total price
            cart.totalPrice += +price;
            fs.writeFile(p, JSON.stringify(cart), (err)=>{
                console.log(err);
            });
        });
    }

    static delete(id, price){
        fs.readFile(p, (err, fileContent) => {
            let cart = JSON.parse(fileContent);
            const productIndex = cart.products.findIndex(prod => prod.id == id);
            if (productIndex === -1) {
                console.log(`Product with id ${id} not found.`);
                return;
            }
            let totalPrice = cart.totalPrice;
            const qty = cart.products[productIndex].qty;
            totalPrice = totalPrice - (price * qty);
            cart.products.splice(productIndex, 1);
            cart.totalPrice = totalPrice;
            fs.writeFile(p, JSON.stringify(cart), (err) => {
                if (err) {
                    console.log(err);
                }
            });
        });
    }

    static getProducts(cb){
        console.log('coming here..');
        fs.readFile(p, (err, fileContent)=>{
            if(!err && fileContent.length > 0){
                console.log('reading the file');
                cb(JSON.parse(fileContent));
                
            }else{
                console.log('failed to read file');
                console.log(err);
            }
        });
    }

    static deleteCartItem(productId, price){
        fs.readFile(p, (err, fileContent)=>{
            if(!err && fileContent.length > 0){
                let cart = JSON.parse(fileContent);
                const productIndex = cart.products.findIndex(prod => prod.id == productId);
                const existingProduct = cart.products[productIndex];
                const productPrice = existingProduct.qty * price;
                cart.totalPrice = cart.totalPrice - productPrice;
                cart.products.splice(productIndex, 1);
                fs.writeFile(p, JSON.stringify(cart), (err) => {
                    if (err) {
                        console.log(err);
                    }
                });
            }else{
                console.log(err);
            }
        });
    }
}