// // const products = [];
// const fs = require('fs');
// const path = require('path');
// const p = path.join(path.dirname(require.main.filename), 'data', 'products.json');
// module.exports = class Product {
//     constructor(title, price, description, imageUrl) {
//         this.title = title;
//         this.price = price;
//         this.description = description;
//         this.imageUrl = imageUrl;
//     }
    

//     save() {
//         this.id = Math.floor(Math.random() * 1000).toString();
//         fs.readFile(p, (err, fileContent) => {
//             let products = [];
//             if (!err) {
//                 products = JSON.parse(fileContent);
//             }
//             products.push(this);
//             fs.writeFile(p, JSON.stringify(products), (err) => {
//                 if (err) {
//                     console.log(err);
//                 }
//             })
//         });
//     }

//     update(id){
//         fs.readFile(p, (err, fileContent) => {
//             let products = [];
//             if (!err && fileContent.length > 0) {
//                 products = JSON.parse(fileContent);
//             }
//             const existingProductIndex = products.findIndex(prod => prod.id == id);
//             const productObject = products[existingProductIndex];
//             // console.log(productObject);
//             let updatedProduct = {...productObject}
//             updatedProduct.id = id;
//             updatedProduct.title = this.title;
//             updatedProduct.price = this.price;
//             updatedProduct.description = this.description;
//             updatedProduct.imageUrl = this.imageUrl;
//             products[existingProductIndex] = updatedProduct;
//             fs.writeFile(p, JSON.stringify(products), (err) => {
//                 if (err) {
//                     console.log(err);
//                 }
//             });
//         });
//     }

//     static delete(id){
//         fs.readFile(p, (err, fileContent) => {
//             let products = JSON.parse(fileContent);
//             const productIndex = products.findIndex(prod => prod.id == id);
//             if (productIndex === -1) {
//                 console.log(`Product with id ${id} not found.`);
//                 return;
//             }
//             products.splice(productIndex, 1);
//             fs.writeFile(p, JSON.stringify(products), (err) => {
//                 if (err) {
//                     console.log(err);
//                 }
//             });
//         });
//     }
    

//     static fetchAll() {
//         let products = [];
//         try {
//             products = JSON.parse(fs.readFileSync(p));
//         } catch (err) {
//             console.log(err);
//         }
//         return products;
//     }

//     static findById(id) {
//         const products = this.fetchAll();
//         return products.find(prod => prod.id === id);
//     }
// }