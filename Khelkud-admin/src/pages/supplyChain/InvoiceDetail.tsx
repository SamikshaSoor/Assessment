import React from 'react';
import { ArrowLeft, Edit, FileText, Download, Building2, Package, CreditCard, Clock, CheckCircle2, AlertCircle, FileCheck, Calendar, User, Phone, Mail, MapPin, TrendingUp } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ResponsivePageHeader } from '../../components/responsive/ResponsiveFilters';

interface InvoiceDetailProps {
  invoiceId?: string;
}

export function InvoiceDetail({ invoiceId = 'INV001' }: InvoiceDetailProps) {
  const navigateTo = (path: string) => {
    const event = new CustomEvent('navigate', { detail: { path } });
    window.dispatchEvent(event);
  };

  // Comprehensive invoice data
  const invoice = {
    id: invoiceId,
    invoiceNumber: 'INV-2024-001',
    invoiceDate: '2024-11-21',
    dueDate: '2024-12-21',
    paymentStatus: 'Paid',
    paymentDate: '2024-11-23',
    paymentMethod: 'Bank Transfer',
    vendor: {
      id: 'VEN001',
      name: 'SportsPro Equipment Ltd.',
      contactPerson: 'Rajesh Kumar',
      email: 'rajesh@sportspro.com',
      phone: '+91 98765 43210',
      address: '123 Sports Complex, MG Road, Bangalore - 560001',
      gst: 'GST29AABCS1234F1Z5',
    },
    purchaseOrder: {
      id: 'PO001',
      poNumber: 'PO-2024-001',
      poDate: '2024-11-15',
    },
    lineItems: [
      {
        id: 'ITEM001',
        productId: 'PRD001',
        productName: 'Premium Badminton Racket',
        sku: 'BAD-RACK-001',
        quantity: 20,
        unitPrice: 1500,
        tax: 270,
        discount: 0,
        total: 30270,
      },
      {
        id: 'ITEM002',
        productId: 'PRD002',
        productName: 'Professional Tennis Balls (Pack of 3)',
        sku: 'TEN-BALL-003',
        quantity: 50,
        unitPrice: 250,
        tax: 2250,
        discount: 500,
        total: 14250,
      },
      {
        id: 'ITEM003',
        productId: 'PRD003',
        productName: 'Training Cones Set (10 pieces)',
        sku: 'TRN-CONE-010',
        quantity: 10,
        unitPrice: 350,
        tax: 630,
        discount: 0,
        total: 3980,
      },
    ],
    subtotal: 45000,
    taxAmount: 3150,
    discountAmount: 500,
    totalAmount: 47650,
    amountPaid: 47650,
    balanceDue: 0,
    notes: 'All items delivered in good condition. Payment received via NEFT. Reference: TXN20241123001',
    termsAndConditions: 'Payment due within 30 days. Late payments subject to 2% monthly interest.',
  };

  // Activity history
  const activityHistory = [
    {
      id: 1,
      action: 'Payment Received',
      description: 'Full payment of ₹47,650 received via Bank Transfer',
      user: 'Priya Sharma',
      timestamp: '2024-11-23 14:30',
      icon: <CheckCircle2 className="w-4 h-4" />,
      color: 'text-[#48BB78]',
    },
    {
      id: 2,
      action: 'Invoice Sent',
      description: 'Invoice emailed to vendor contact person',
      user: 'System',
      timestamp: '2024-11-21 10:15',
      icon: <FileCheck className="w-4 h-4" />,
      color: 'text-[#0A6659]',
    },
    {
      id: 3,
      action: 'Invoice Created',
      description: 'Invoice generated from Purchase Order PO-2024-001',
      user: 'Amit Patel',
      timestamp: '2024-11-21 09:00',
      icon: <FileText className="w-4 h-4" />,
      color: 'text-[#718096]',
    },
  ];

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-[#d4f4dd] text-[#2d7738]';
      case 'Pending':
        return 'bg-[#fff8e6] text-[#f57c00]';
      case 'Overdue':
        return 'bg-[#ffe5e5] text-[#d32f2f]';
      case 'Partial':
        return 'bg-[#e3f2fd] text-[#1976d2]';
      default:
        return 'bg-[#f0f0f0] text-[#666666]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Breadcrumb
        items={[
          { label: 'Supply Chain Management', path: '/supply-chain/vendors' },
          { label: 'Invoices', path: '/supply-chain/invoices' },
          { label: invoice.invoiceNumber },
        ]}
      />

      <ResponsivePageHeader title={`Invoice Details - ${invoice.invoiceNumber}`} />

      <div className="p-6 space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigateTo('/supply-chain/invoices')}
          className="flex items-center gap-2 text-[#0A6659] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Invoices
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#262C36] mb-2">
                Invoice {invoice.invoiceNumber}
              </h2>
              <div className="flex items-center gap-3">
                <span className={`inline-block px-3 py-1 rounded-lg text-sm ${getPaymentStatusColor(invoice.paymentStatus)}`}>
                  {invoice.paymentStatus}
                </span>
                <span className="text-sm text-[#718096]">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {invoice.invoiceDate}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo(`/supply-chain/invoices/edit/${invoice.id}`)}
                className="h-[44px] px-6 border border-[#0A6659] text-[#0A6659] rounded-xl hover:bg-[#0A6659]/5 flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Invoice
              </button>
              <button className="h-[44px] px-6 bg-[#0A6659] text-white rounded-xl hover:bg-[#0A6659]/90 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-[#e7f3f1] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-[#0A6659]" />
                <p className="text-xs text-[#718096]">Total Amount</p>
              </div>
              <p className="text-2xl font-bold text-[#0A6659]">₹{invoice.totalAmount.toLocaleString()}</p>
            </div>
            <div className="bg-[#f7f9fc] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-[#48BB78]" />
                <p className="text-xs text-[#718096]">Amount Paid</p>
              </div>
              <p className="text-2xl font-bold text-[#48BB78]">₹{invoice.amountPaid.toLocaleString()}</p>
            </div>
            <div className="bg-[#fff8f0] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-[#ECC94B]" />
                <p className="text-xs text-[#718096]">Balance Due</p>
              </div>
              <p className="text-2xl font-bold text-[#ECC94B]">₹{invoice.balanceDue.toLocaleString()}</p>
            </div>
            <div className="bg-[#f0fdf4] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-[#718096]" />
                <p className="text-xs text-[#718096]">Due Date</p>
              </div>
              <p className="text-lg font-semibold text-[#262C36]">{invoice.dueDate}</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vendor Details Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-lg font-semibold text-[#262C36]">Vendor Information</h3>
              </div>
              <div 
                className="p-4 bg-[#f7f9fc] rounded-lg border border-[#e5e7eb] hover:border-[#0A6659] cursor-pointer transition-colors"
                onClick={() => navigateTo(`/supply-chain/vendors/${invoice.vendor.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-lg font-semibold text-[#262C36] mb-1">{invoice.vendor.name}</p>
                    <p className="text-sm text-[#718096]">Vendor ID: {invoice.vendor.id}</p>
                  </div>
                  <span className="text-xs text-[#0A6659] bg-[#e7f3f1] px-2 py-1 rounded">
                    Click to view details →
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <User className="w-4 h-4 text-[#718096] mt-0.5" />
                    <div>
                      <p className="text-xs text-[#718096]">Contact Person</p>
                      <p className="text-sm font-medium text-[#262C36]">{invoice.vendor.contactPerson}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 text-[#718096] mt-0.5" />
                    <div>
                      <p className="text-xs text-[#718096]">Phone</p>
                      <p className="text-sm font-medium text-[#262C36]">{invoice.vendor.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 text-[#718096] mt-0.5" />
                    <div>
                      <p className="text-xs text-[#718096]">Email</p>
                      <p className="text-sm font-medium text-[#262C36]">{invoice.vendor.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileText className="w-4 h-4 text-[#718096] mt-0.5" />
                    <div>
                      <p className="text-xs text-[#718096]">GST Number</p>
                      <p className="text-sm font-medium text-[#262C36]">{invoice.vendor.gst}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2 mt-3 pt-3 border-t border-[#e5e7eb]">
                  <MapPin className="w-4 h-4 text-[#718096] mt-0.5" />
                  <div>
                    <p className="text-xs text-[#718096]">Address</p>
                    <p className="text-sm font-medium text-[#262C36]">{invoice.vendor.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Line Items Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-lg font-semibold text-[#262C36]">Line Items</h3>
              </div>
              
              {/* Table */}
              <div className="border border-[#e5e7eb] rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[#f7f9fc]">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#718096]">Product</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-[#718096]">Qty</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-[#718096]">Unit Price</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-[#718096]">Tax</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-[#718096]">Discount</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-[#718096]">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.lineItems.map((item, index) => (
                      <tr 
                        key={item.id} 
                        className={`border-t border-[#e5e7eb] hover:bg-[#f7f9fc] cursor-pointer transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}`}
                        onClick={() => navigateTo(`/supply-chain/products/${item.productId}`)}
                      >
                        <td className="px-4 py-3">
                          <p className="text-sm font-medium text-[#262C36]">{item.productName}</p>
                          <p className="text-xs text-[#718096]">SKU: {item.sku}</p>
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-[#262C36]">{item.quantity}</td>
                        <td className="px-4 py-3 text-right text-sm text-[#262C36]">₹{item.unitPrice.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-sm text-[#718096]">₹{item.tax.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-sm text-[#48BB78]">
                          {item.discount > 0 ? `-₹${item.discount.toLocaleString()}` : '-'}
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-semibold text-[#262C36]">₹{item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Section */}
              <div className="mt-4 pt-4 border-t border-[#e5e7eb]">
                <div className="flex justify-end">
                  <div className="w-full md:w-1/2 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#718096]">Subtotal:</span>
                      <span className="text-[#262C36] font-medium">₹{invoice.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#718096]">Tax Amount:</span>
                      <span className="text-[#262C36] font-medium">₹{invoice.taxAmount.toLocaleString()}</span>
                    </div>
                    {invoice.discountAmount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[#718096]">Discount:</span>
                        <span className="text-[#48BB78] font-medium">-₹{invoice.discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg pt-2 border-t border-[#e5e7eb]">
                      <span className="font-semibold text-[#262C36]">Total Amount:</span>
                      <span className="font-bold text-[#0A6659]">₹{invoice.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes & Terms */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <h3 className="text-lg font-semibold text-[#262C36] mb-4">Notes & Terms</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[#718096] mb-2">Notes</p>
                  <p className="text-sm text-[#262C36] bg-[#f7f9fc] p-3 rounded-lg">{invoice.notes}</p>
                </div>
                <div>
                  <p className="text-xs text-[#718096] mb-2">Terms & Conditions</p>
                  <p className="text-sm text-[#262C36] bg-[#f7f9fc] p-3 rounded-lg">{invoice.termsAndConditions}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* Linked Purchase Order Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileCheck className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-lg font-semibold text-[#262C36]">Linked Purchase Order</h3>
              </div>
              <div 
                className="p-4 bg-[#e7f3f1] rounded-lg border border-[#0A6659]/20 hover:border-[#0A6659] cursor-pointer transition-colors"
                onClick={() => navigateTo(`/supply-chain/purchase-orders/${invoice.purchaseOrder.id}`)}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-lg font-semibold text-[#0A6659]">{invoice.purchaseOrder.poNumber}</p>
                  <span className="text-xs text-[#0A6659]">View →</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-[#718096]">PO ID</p>
                    <p className="text-sm font-medium text-[#262C36]">{invoice.purchaseOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#718096]">PO Date</p>
                    <p className="text-sm font-medium text-[#262C36]">{invoice.purchaseOrder.poDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-lg font-semibold text-[#262C36]">Payment Information</h3>
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-[#d4f4dd] rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2d7738]" />
                    <p className="text-xs font-medium text-[#2d7738]">Payment Status</p>
                  </div>
                  <p className="text-lg font-bold text-[#2d7738]">{invoice.paymentStatus}</p>
                </div>
                <div>
                  <p className="text-xs text-[#718096] mb-1">Payment Method</p>
                  <p className="text-sm font-medium text-[#262C36]">{invoice.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-xs text-[#718096] mb-1">Payment Date</p>
                  <p className="text-sm font-medium text-[#262C36]">{invoice.paymentDate}</p>
                </div>
                <div className="pt-3 border-t border-[#e5e7eb]">
                  <div className="flex justify-between mb-2">
                    <p className="text-xs text-[#718096]">Amount Paid</p>
                    <p className="text-sm font-semibold text-[#48BB78]">₹{invoice.amountPaid.toLocaleString()}</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-xs text-[#718096]">Balance Due</p>
                    <p className="text-sm font-semibold text-[#ECC94B]">₹{invoice.balanceDue.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity History Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-lg font-semibold text-[#262C36]">Activity History</h3>
              </div>
              <div className="space-y-4">
                {activityHistory.map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className={`mt-1 ${activity.color}`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#262C36]">{activity.action}</p>
                      <p className="text-xs text-[#718096] mt-0.5">{activity.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-[#718096]">{activity.user}</span>
                        <span className="text-xs text-[#718096]">•</span>
                        <span className="text-xs text-[#718096]">{activity.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Document Card */}
            <div className="bg-white rounded-xl border border-[#262C3633] p-6">
              <h3 className="text-lg font-semibold text-[#262C36] mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0A6659]" />
                Invoice Document
              </h3>
              <div className="p-4 bg-[#F7F7F7] border border-[#E5E7EB] rounded-lg hover:border-[#0A6659] transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="w-8 h-8 text-[#0A6659]" />
                  <div>
                    <p className="text-sm font-medium text-[#262C36]">Invoice_{invoice.invoiceNumber}.pdf</p>
                    <p className="text-xs text-[#718096]">245 KB • PDF Document</p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-[#0A6659] text-white rounded-lg hover:bg-[#0A6659]/90 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
