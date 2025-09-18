const { render } = require('pug');
const Product = require('../models/product');
const Cart = require('../models/cart');

exports.getProducts = (req, res, next) => {
  Product.findAll({where: {userId: req.user.id}}).then(products => {
        res.render('admin/product-list', {
          prods: products,
          docTitle: 'Admin Products',
          path: '/admin/products'
        });
    })
    .catch(err => {
        console.log(err);
    });;
  
};


exports.getAddProduct = (req, res, next) => { 
  // res.sendFile(path.join(rootDir, 'views', 'add-product.html'));
  res.render('admin/add-product', {docTitle: 'Add Product', path: '/admin/add-product'});
};

exports.postAddProduct = (req, res, next) => {
    console.log('Product added:', req.body);
    // const product = new Product(req.body.name, req.body.price, req.body.description, req.body.imageUrl);
    Product.create({
      title: req.body.name,
      description: req.body.description,
      price: req.body.price,
      imageUrl: req.body.imageUrl,
      userId: req.user.id
    }).then((result) => {
      console.log(result);
      res.redirect('/');
    }).catch(err => {
      console.log(err);
    });
    
};

exports.getEditProduct = (req, res, next) => {
  const productId = req.params.productId;
  Product.findByPk(productId).then(product => {
    if (!product) {
        return res.status(404).render('404', { docTitle: 'Product Not Found', path: '/404' });
    }
    res.render('admin/edit-product', 
      {product: product, docTitle: 'Edit Product', path:'admin/products'});
  }).catch(err => console.log(err));
};

exports.postUpdateProduct = (req, res, next) => {
    console.log('Product updated:', req.body);
    // const product = new Product(req.body.name, req.body.price, req.body.description, req.body.imageUrl);
    const id = req.body.id;
    Product.findByPk(id).then(product => {
      product.title = req.body.name;
      product.price = req.body.price;
      product.description = req.body.description;
      product.imageUrl = req.body.imageUrl;
      return product.save();
    })
    .then(res => console.log('record updated.'))
    .catch(err => console.log(err));
    res.redirect('/products');
};

exports.postDeleteProduct = (req, res, next) => {
  console.log('product delete ', req.params);
  const id = req.params.productId;
  Product.findByPk(id).then(product => {
    return product.destroy();
  })
  .then(result => {
    res.redirect('/admin/products');
  })
  .catch(err => console.log(err));
  
  // Cart.delete(id, product.price);
  
}
