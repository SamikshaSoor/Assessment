const Vendor = require("./Vendor");
const Product = require("./Product");
const PurchaseOrder = require("./PurchaseOrder");
const PurchaseOrderItem = require("./PurchaseOrderItem");
const Invoice = require('./Invoice');
const InvoiceItem = require('./InvoiceItem');


// Vendor → Purchase Orders
Vendor.hasMany(PurchaseOrder, {
  foreignKey: "vendor_id",
  as: "purchaseOrders",
});
PurchaseOrder.belongsTo(Vendor, { foreignKey: "vendor_id", as: "vendor" });

// PO → Items
PurchaseOrder.hasMany(PurchaseOrderItem, { foreignKey: "po_id", as: "items" });
PurchaseOrderItem.belongsTo(PurchaseOrder, {
  foreignKey: "po_id",
  as: "purchaseOrder",
});

// Product → PO Items
Product.hasMany(PurchaseOrderItem, {
  foreignKey: "product_id",
  as: "orderItems",
});
PurchaseOrderItem.belongsTo(Product, {
  foreignKey: "product_id",
  as: "product",
});

// GRN relations
// GoodsReceipt.belongsTo(PurchaseOrder, { foreignKey: "poId", as: "po" });
// GoodsReceipt.belongsTo(Vendor, { foreignKey: "vendorId", as: "vendor" });

// GoodsReceipt.hasMany(GoodsReceiptItem, {
//   foreignKey: "goodsReceiptId",
//   as: "items",
// });

// GoodsReceiptItem.belongsTo(Product, {
//   foreignKey: "productId",
//   as: "product",
// });

Invoice.belongsTo(Vendor, { foreignKey: 'vendorId' });
Invoice.belongsTo(PurchaseOrder, { foreignKey: 'poId' });

Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId' });

module.exports = {
  Vendor,
  Product,
  PurchaseOrder,
  PurchaseOrderItem,
  Invoice,
  InvoiceItem,
};
