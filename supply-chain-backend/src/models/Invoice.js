const Invoice = sequelize.define('Invoice', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  invoiceCode: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false,
    field: 'invoice_code'
  },

  vendorId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'vendor_id'
  },

  poId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'po_id'
  },

  invoiceDate: {
    type: DataTypes.DATE,
    field: 'invoice_date'
  },

  dueDate: {
    type: DataTypes.DATE,
    field: 'due_date'
  },

  amount: {
    type: DataTypes.DECIMAL(10, 2)
  },

  amountPaid: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    field: 'amount_paid'
  },

  status: {
    type: DataTypes.ENUM('paid', 'pending', 'partial'),
    defaultValue: 'pending'
  },

  paymentMethod: {
    type: DataTypes.STRING(50),
    field: 'payment_method'
  },

  documentPath: {
    type: DataTypes.STRING,
    field: 'document_path'
  },

  isDeleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_deleted'
  }

}, {
  tableName: 'invoices',
  underscored: true
});
