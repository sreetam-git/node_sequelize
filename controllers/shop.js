const Product = require('../models/product');
const Cart = require('../models/cart');
const { where } = require('sequelize');

exports.getIndex = (req, res, next) => {
    Product.findAll()
    .then(products => {
        res.render('shop/index', { prods: products, docTitle: 'Shop', path: '/' });
    })
    .catch(err => {
        console.log(err);
    });
    
}

exports.getProducts = (req, res, next) => {
    // console.log('Products in shop:', products);
    // res.sendFile(path.join(__dirname, '../', 'views', 'shop.html'));
    Product.findAll()
    .then(products => {
        res.render('shop/product-list', { prods: products, docTitle: 'Shop', path: '/home' });
    })
    .catch(err => {
        console.log(err);
    });
    
};

exports.getProductDetails = (req, res, next) => {
    const productId = req.params.productId;
    Product.findAll({where: {id: productId}}).then(product => {
        res.render('shop/product-details', { product: product[0], docTitle: 'Product Details', path: '/products' });
    }).catch(err => console.log(err));
    // Product.findByPk(productId)
    // .then(product => {
    //     console.log(product);
    //     res.render('shop/product-details', { product: product, docTitle: 'Product Details', path: '/products' });
    // })
    // .catch(err => {console.log(err)});
    
}

exports.postAddToCart = (req, res, next) => {
    const productId = req.body.productId;
    let fetchedCart;
    req.user.getCart()
    .then(cart => {
        if(!cart){
            return req.user.createCart(); 
        }
        return cart;
        
    })
    .then(cart => {
        fetchedCart = cart;
        return cart.getProducts({where: {id: productId}});
    })
    .then(products => {
        let singleProduct;
        if(products.length > 0){
            singleProduct = products[0];
        }
        let newQuantity = 1;
        if(singleProduct){
            const oldQuantity = singleProduct.cartItem.quantity;
            newQuantity = oldQuantity + 1;
        }
        return Product.findByPk(productId)
        .then(product => {
            return fetchedCart.addProduct(product, { through: { quantity: newQuantity}});
        })
        .catch(err => console.log(err));
    })
    .then(() => {
        res.redirect('/cart');
    })
    .catch(err => console.log(err))
    // const product = Product.findById(productId);
    // if (!product) {
    //     return res.status(404).render('404', { docTitle: 'Product Not Found', path: '/404' });
    // }
    // Cart.addProduct(productId, product.price);
    // res.redirect('/cart');
}


exports.getCart = (req, res, next) => {
    console.log(req.user.cart);
    req.user.getCart()
    .then(cart => {
        if (cart) {
            return cart.getProducts();
        }else{
            return [];
        }
    })
    .then(products => {
        console.log(products);
        res.render('shop/cart', { docTitle: 'Cart', path: '/cart', products: products });
    })
    .catch(err => console.log(err));
    // Cart.getProducts(cart_items => {
    //     console.log(cart_items); 
    //     const all_products = Product.fetchAll();
    //     const cartProducts = [];
    //     for(product of all_products){
    //         const existingProduct = cart_items.products.find(prod => prod.id == product.id);
    //         if(existingProduct){
    //             cartProducts.push({productData: product, qty: existingProduct.qty});
    //         }
    //     }
    //     res.render('shop/cart', { docTitle: 'Cart', path: '/cart', products: cartProducts });
    // });
    
}

exports.postDeleteCartProduct = (req, res, next) => {
    const productId = req.body.productId;
    let product;
    req.user.getCart()
    .then(cart => {
        return cart.getProducts({where: {id: productId}});
    })
    .then(products => {
        product = products[0];
        return product.cartItem.destroy();
    })
    .then(result => {
        res.redirect('/cart');
    })
    .catch(err => console.log(err));
    // const product = Product.findById(productId);
    // Cart.deleteCartItem(productId, product.price);
    // res.redirect('/cart');
}

exports.postOrder = (req, res, next) => {
    let fetchedCart;
    req.user.getCart()
    .then(cart => {
        fetchedCart = cart;
        return cart.getProducts();
    })
    .then(products => {
        return req.user.createOrder()
        .then(order => {
            return order.addProducts(
                products.map(product => {
                  product.orderItem = { quantity: product.cartItem.quantity }; 
                  return product; 
                })
            );
        })
        .catch(err => console.log(err));
    })
    .then(result => {
        return fetchedCart.setProducts(null);
    })
    .then(result => {
        res.redirect('/orders');
    })
    .catch(err => console.log(err));
}

exports.getOrders = (req, res, next) => {
    req.user.getOrders({include: ['products']})
    .then(orders => {
        res.render('shop/orders', { docTitle: 'Orders', path: '/orders', orders: orders });
    })
    .catch(err => console.log(err));
    
}