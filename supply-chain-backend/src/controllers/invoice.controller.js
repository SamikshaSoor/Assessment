const sequelize = require('../config/database');
const { Invoice, InvoiceItem, Vendor, PurchaseOrder, Product } = require('../models');
const { generateInvoiceCode } = require('../utils/codeGenerator');
const { Op } = require('sequelize');

// Create Invoice
const createInvoice = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      vendorId,
      poReference,
      invoiceDate,
      amount,
      invoiceDocument
    } = req.body;

    // Validation
    if (!vendorId || !invoiceDate || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Required fields missing'
      });
    }

    // Auto-generate invoice number
    const invoiceNumber = await generateInvoiceCode();

    const invoice = await Invoice.create({
      invoiceNumber,
      vendorId,
      poReference,
      invoiceDate,
      amount,
      paymentStatus: 'pending',
      invoiceDocument,
      status: 'active'
    }, { transaction });

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Invoice created successfully',
      data: invoice
    });

  } catch (error) {
    await transaction.rollback();
    console.error('Create Invoice Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create invoice'
    });
  }
};

// Get All Invoices
const getInvoices = async (req, res) => {
  try {
    const { search, paymentStatus, page = 1, limit = 10 } = req.query;
    const where = {};

    if (paymentStatus) where.paymentStatus = paymentStatus;
    if (search) {
      where[Op.or] = [
        { invoiceNumber: { [Op.iLike]: `%${search}%` } },
        { poReference: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const { rows: invoices, count } = await Invoice.findAndCountAll({
      where,
      include: [{
        model: Vendor,
        attributes: ['vendorName']
      }],
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      total: count,
      page: Number(page),
      totalPages: Math.ceil(count / limit),
      data: invoices
    });

  } catch (error) {
    console.error('Get Invoices Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch invoices'
    });
  }
};

// Get Invoice by ID
const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        {
          model: Vendor,
          attributes: ['vendorName', 'email', 'phone', 'address', 'gst']
        },
        {
          model: PurchaseOrder,
          attributes: ['poCode', 'totalAmount']
        }
      ]
    });

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: 'Invoice not found'
      });
    }

    res.json({
      success: true,
      data: invoice
    });

  } catch (error) {
    console.error('Get Invoice By ID Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch invoice'
    });
  }
};

// Update Payment Status
const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus } = req.body;

    const allowedStatus = ['pending', 'paid', 'overdue', 'cancelled'];
    if (!allowedStatus.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status'
      });
    }

    const invoice = await Invoice.findByPk(id);
    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: 'Invoice not found'
      });
    }

    await invoice.update({ paymentStatus });

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: invoice
    });

  } catch (error) {
    console.error('Update Payment Status Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update payment status'
    });
  }
};

module.exports = {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updatePaymentStatus
};
