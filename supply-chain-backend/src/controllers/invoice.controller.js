const sequelize = require('../config/database');
const { Invoice, InvoiceItem } = require('../models');
const generateInvoiceCode = require('../utils/generateInvoiceCode');

exports.createInvoice = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      vendorId,
      poId,
      invoiceDate,
      dueDate,
      items
    } = req.body;

    const invoiceCode = await generateInvoiceCode();

    let totalAmount = 0;

    const invoice = await Invoice.create({
      invoiceCode,
      vendorId,
      poId,
      invoiceDate,
      dueDate,
      status: 'pending'
    }, { transaction });

    for (const item of items) {
      const total =
        (item.quantity * item.unitPrice) +
        item.tax -
        item.discount;

      totalAmount += total;

      await InvoiceItem.create({
        invoiceId: invoice.id,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        tax: item.tax,
        discount: item.discount,
        total
      }, { transaction });
    }

    await invoice.update({ amount: totalAmount }, { transaction });

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Invoice created successfully',
      data: { invoiceId: invoice.id }
    });

  } catch (error) {
    await transaction.rollback();
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: InvoiceItem },
        { model: require('../models').Vendor },
        { model: require('../models').PurchaseOrder }
      ]
    });

    if (!invoice) {
      return res.status(404).json({ success: false });
    }

    res.json({
      success: true,
      data: invoice
    });

  } catch (error) {
    res.status(500).json({ success: false });
  }
};
