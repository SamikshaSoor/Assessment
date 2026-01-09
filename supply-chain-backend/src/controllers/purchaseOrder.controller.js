const sequelize = require("../config/database");
const {
  Vendor,
  Product,
  PurchaseOrder,
  PurchaseOrderItem,
} = require("../models");

const { generatePOCode } = require("../utils/codeGenerator");

const createPurchaseOrder = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { vendorName, expectedDelivery, items, notes } = req.body;

    if (!vendorName || !expectedDelivery || !items?.length) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const vendor = await Vendor.findOne({
      where: { vendorName },
      transaction,
    });

    if (!vendor) {
      throw new Error("Vendor not found");
    }

    // Bulk fetch products to avoid N+1 query
    const productNames = items.map(item => item.productName);
    const products = await Product.findAll({
      where: { productName: productNames },
      transaction,
    });

    const productMap = products.reduce((map, product) => {
      map[product.productName] = product;
      return map;
    }, {});

    let totalItems = 0;
    let totalAmount = 0;
    const poItems = [];

    for (const item of items) {
      const product = productMap[item.productName];
      
      if (!product) {
        throw new Error(`Product not found: ${item.productName}`);
      }

      totalItems += Number(item.quantity);
      totalAmount += Number(item.quantity) * Number(item.rate);

      poItems.push({
        product_id: product.id,
        quantity: item.quantity,
        rate: item.rate,
        amount: item.quantity * item.rate,
      });
    }

    const poCode = await generatePOCode();

    const po = await PurchaseOrder.create(
      {
        poCode,
        vendor_id: vendor.id,
        expectedDelivery,
        totalItems,
        totalAmount,
        notes,
        status: "draft",
      },
      { transaction }
    );

    await PurchaseOrderItem.bulkCreate(
      poItems.map((i) => ({ ...i, po_id: po.id })),
      { transaction }
    );

    await transaction.commit();

    return res.status(201).json({
      success: true,
      message: "Purchase Order created successfully",
      data: {
        poCode: po.poCode,
      },
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPurchaseOrders = async (req, res) => {
  try {
    const orders = await PurchaseOrder.findAll({
      include: [
        {
          model: Vendor,
          as: 'vendor',
          attributes: ['vendorName']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getPurchaseOrderById = async (req, res) => {
  try {
    const po = await PurchaseOrder.findByPk(req.params.id, {
      include: [
        {
          model: Vendor,
          as: 'vendor',
          attributes: ['vendorName']
        },
        {
          model: PurchaseOrderItem,
          as: 'items',
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['productName']
            }
          ]
        }
      ]
    });

    if (!po) {
      return res.status(404).json({ 
        success: false,
        message: 'Purchase Order not found' 
      });
    }

    res.json({
      success: true,
      data: po
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createPurchaseOrder,
  getPurchaseOrders,
  getPurchaseOrderById
};
