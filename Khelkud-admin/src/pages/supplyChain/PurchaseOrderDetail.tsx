import React from 'react';
import { ArrowLeft, Edit, CheckCircle, Send, XCircle } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ResponsivePageHeader } from '../../components/responsive/ResponsiveFilters';
import { ResponsiveTable, TableColumn } from '../../components/responsive/ResponsiveTable';

interface PurchaseOrderDetailProps {
  poId?: string;
}

export function PurchaseOrderDetail({ poId = 'PO001' }: PurchaseOrderDetailProps) {
  const navigateTo = (path: string) => {
    const event = new CustomEvent('navigate', { detail: { path } });
    window.dispatchEvent(event);
  };

  const po = {
    id: 'PO001',
    vendorId: 'VEN001',
    vendor: 'SportsPro Equipment Ltd.',
    totalAmount: '₹45,000',
    expectedDelivery: '2024-11-25',
    status: 'Received',
    createdDate: '2024-11-18',
  };

  const items = [
    { id: 'PRD001', product: 'Cricket Bat - Professional', quantity: 10, rate: '₹1,500', amount: '₹15,000' },
    { id: 'PRD002', product: 'Cricket Ball - Leather', quantity: 20, rate: '₹800', amount: '₹16,000' },
    { id: 'PRD003', product: 'Team Jersey - Cricket', quantity: 25, rate: '₹560', amount: '₹14,000' },
  ];

  const itemColumns: TableColumn[] = [
    { key: 'product', label: 'Product', priority: 1 },
    { key: 'quantity', label: 'Quantity', priority: 2 },
    { key: 'rate', label: 'Rate', hiddenOn: ['mobile'] },
    { key: 'amount', label: 'Amount', priority: 3 },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Breadcrumb
        items={[
          { label: 'Supply Chain Management', path: '/supply-chain/vendors' },
          { label: 'Purchase Orders', path: '/supply-chain/purchase-orders' },
          { label: `PO ${po.id}` },
        ]}
      />

      <ResponsivePageHeader title={`Purchase Order - ${po.id}`} />

      <div className="p-6 space-y-6">
        <button
          onClick={() => navigateTo('/supply-chain/purchase-orders')}
          className="flex items-center gap-2 text-[#0A6659] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Purchase Orders
        </button>

        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#262C36] mb-2">Purchase Order {po.id}</h2>
              <span className={`status-badge ${po.status === 'Received' ? 'status-success' : 'status-info'}`}>
                {po.status}
              </span>
            </div>
            <button
              onClick={() => navigateTo(`/supply-chain/purchase-orders/edit/${po.id}`)}
              className="h-[44px] px-6 border border-[#0A6659] text-[#0A6659] rounded-xl hover:bg-[#0A6659]/5 flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit PO
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#718096] mb-1">Vendor</p>
              <button
                onClick={() => navigateTo(`/supply-chain/vendors/${po.vendorId}`)}
                className="text-sm font-medium text-[#0A6659] hover:underline text-left"
              >
                {po.vendor}
              </button>
            </div>
            <div>
              <p className="text-xs text-[#718096] mb-1">Expected Delivery</p>
              <p className="text-sm font-medium text-[#262C36]">{po.expectedDelivery}</p>
            </div>
            <div>
              <p className="text-xs text-[#718096] mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-[#0A6659]">{po.totalAmount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <h3 className="font-semibold text-[#262C36] mb-4">Items</h3>
          <ResponsiveTable
            columns={itemColumns}
            data={items}
            currentPage={1}
            totalPages={1}
            onPageChange={() => {}}
            onRowClick={(row) => navigateTo(`/supply-chain/products/${row.id}`)}
          />
        </div>

        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <h3 className="font-semibold text-[#262C36] mb-4">Actions</h3>
          <div className="flex items-center gap-4">
            <button className="px-6 py-2 bg-[#3B82F6] text-white rounded-xl hover:bg-[#3B82F6]/90 flex items-center gap-2">
              <Send className="w-4 h-4" />
              Mark as Sent
            </button>
            <button className="px-6 py-2 bg-[#48BB78] text-white rounded-xl hover:bg-[#48BB78]/90 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Mark as Received
            </button>
            <button className="px-6 py-2 border border-[#F56565] text-[#F56565] rounded-xl hover:bg-[#FEF2F2] flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              Cancel PO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}