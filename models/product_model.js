// const db = require('../util/database');
// module.exports = class Product {
//     constructor(title, price, description, imageUrl) {
//         this.title = title;
//         this.price = price;
//         this.description = description;
//         this.imageUrl = imageUrl;
//     }
    

//     save() {
//         return db.execute('INSERT INTO products(title, price, imageUrl, description) VALUES(?, ?, ?, ?)',
//             [this.title, this.price, this.description, this.imageUrl]
//         );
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
//         const prods = db.execute('SELECT * FROM products');
//         return prods;
//     }

//     static findById(id) {
//         return db.execute('SELECT * FROM products where id=?', [id]);
//     }
// }