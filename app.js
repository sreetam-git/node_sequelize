const express = require('express');
const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const errorController = require('./controllers/error');
const sequelize = require('./util/database');
const Product = require('./models/product');
const User = require('./models/user');
const Cart = require('./models/cart');
const CartItem = require('./models/cart-item');
const Order = require('./models/order');
const OrderItem = require('./models/order-item');

// db.execute('SELECT * FROM products')
// .then(result=>{
//     console.log(result);
// })
// .catch(err=>{
//     console.log(err);
// });

const bodyParser = require('body-parser');
const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views'); 


app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressLayouts);
app.set('layout', 'layouts/layout');

app.use((req, res, next) => {
    User.findByPk(1)
    .then(user => {
        console.log(user);
        req.user = user;
        next();
    })
    .catch(err => console.log(err));
});
app.use('/admin',adminRoutes);
app.use(shopRoutes);
app.use(errorController.get404);


Product.belongsTo(User, {constraints: true, onDelete: 'CASCADE'});
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product, {through: CartItem});
Product.belongsToMany(Cart, {through: CartItem});
Order.belongsTo(User);
User.hasMany(Order);
Order.belongsToMany(Product, { through: OrderItem});

sequelize
// .sync({ force: true }) //remove force: true in production
.sync()
.then(result => {
    return User.findByPk(1);
    
})
.then(user => {
    if(!user){
        User.create(
            {
                name: 'admin',
                email: 'admin@gmail.com'
            }
        );
    }
    return user;
})
.then(user => {
    console.log(user);
    // return user.createCart();
})
.then(cart => {
    app.listen(3000);
})
.catch(err => {
    console.log(err);
});

