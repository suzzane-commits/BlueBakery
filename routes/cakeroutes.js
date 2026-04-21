const express = require('express');
const productcontroller = require('../controllers/cakecontrollers');
const app = express.Router();
app.post('/cakes/add', productcontroller.createProduct);
app.get('/allcakes', productcontroller.getAllProducts);
app.get('/cakes/:id', productcontroller.getProductId);
app.put('/cakes/update/:id', productcontroller.updateProduct);
app.delete('/cakes/delete/:id',productcontroller.deleteProduct);
module.exports = app;