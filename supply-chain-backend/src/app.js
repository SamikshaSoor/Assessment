const express = require('express');
const app = express();

app.use(express.json());

app.use('/api/vendors', require('./routes/vendor.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/purchase-orders', require('./routes/purchaseOrder.routes'));
app.use('/api/goods-receipts', require('./routes/goodsReceipt.routes'));
app.use('/api/invoice', require('./routes/invoice.routes'));

module.exports = app;
