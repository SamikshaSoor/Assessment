const sequelize = require('../config/database');
const {
  GoodsReceipt,
  GoodsReceiptItem,
  PurchaseOrder,
  PurchaseOrderItem,
  Vendor, Product
} = require('../models');

const createGRN = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { poId, receivedItems } = req.body;

    if (!poId || !receivedItems || receivedItems.length === 0) {
      return res.status(400).json({ message: 'Invalid GRN data' });
    }

    const po = await PurchaseOrder.findByPk(poId, {
      include: [{ model: PurchaseOrderItem, as: 'items' }]
    });

    if (!po) {
      return res.status(404).json({ message: 'Purchase Order not found' });
    }

    const grnCode = `GRN${Date.now()}`;

    const grn = await GoodsReceipt.create({
      grnCode,
      poId: po.id,
      vendorId: po.vendorId,
      status: 'pending'
    }, { transaction: t });

    for (const item of receivedItems) {
      const status =
        item.receivedQty === item.orderedQty ? 'complete' : 'partial';

      await GoodsReceiptItem.create({
        goodsReceiptId: grn.id,
        productId: item.productId,
        orderedQty: item.orderedQty,
        receivedQty: item.receivedQty,
        damagedQty: item.damagedQty || 0,
        status
      }, { transaction: t });
    }

    await t.commit();

    return res.status(201).json({
      success: true,
      message: 'GRN created successfully',
      data: grn
    });

  } catch (error) {
    await t.rollback();
    return res.status(500).json({ message: error.message });
  }
};

const getGRNs = async (req, res) => {
  const grns = await GoodsReceipt.findAll({
    include: [
      { model: Vendor, as: 'vendor', attributes: ['vendorName'] },
      { model: PurchaseOrder, as: 'po', attributes: ['poCode'] }
    ],
    order: [['createdAt', 'DESC']]
  });

  res.json({ success: true, data: grns });
};

const getGRNById = async (req, res) => {
  const grn = await GoodsReceipt.findByPk(req.params.id, {
    include: [
      { model: Vendor, as: 'vendor', attributes: ['vendorName'] },
      { model: PurchaseOrder, as: 'po', attributes: ['poCode'] },
      {
        model: GoodsReceiptItem,
        as: 'items',
        include: [{ model: Product, as: 'product', attributes: ['name'] }]
      }
    ]
  });

  if (!grn) {
    return res.status(404).json({ message: 'GRN not found' });
  }

  res.json({ success: true, data: grn });
};



module.exports = { createGRN, getGRNs, getGRNById };
