import React from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ResponsivePageHeader } from '../../components/responsive/ResponsiveFilters';
import { ResponsiveTable, TableColumn } from '../../components/responsive/ResponsiveTable';

interface GoodsReceiptDetailProps {
  grnId?: string;
}

export function GoodsReceiptDetail({ grnId = 'GRN001' }: GoodsReceiptDetailProps) {
  const navigateTo = (path: string) => {
    const event = new CustomEvent('navigate', { detail: { path } });
    window.dispatchEvent(event);
  };

  const grn = {
    id: 'GRN001',
    poId: 'PO001',
    poReference: 'PO001',
    vendorId: 'VEN001',
    vendor: 'SportsPro Equipment Ltd.',
    receivedDate: '2024-11-22',
    status: 'Confirmed',
  };

  const items = [
    { id: 'PRD001', product: 'Cricket Bat', ordered: 10, received: 10, damage: 0, status: 'Complete' },
    { id: 'PRD002', product: 'Cricket Ball', ordered: 20, received: 18, damage: 2, status: 'Partial' },
  ];

  const itemColumns: TableColumn[] = [
    { key: 'product', label: 'Product', priority: 1 },
    { key: 'ordered', label: 'Ordered', priority: 2 },
    { key: 'received', label: 'Received', priority: 3 },
    { key: 'damage', label: 'Damage', hiddenOn: ['mobile'] },
    { key: 'status', label: 'Status', priority: 4 },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Breadcrumb
        items={[
          { label: 'Supply Chain Management', path: '/supply-chain/vendors' },
          { label: 'Goods Receipt', path: '/supply-chain/goods-receipt' },
          { label: `GRN ${grn.id}` },
        ]}
      />

      <ResponsivePageHeader title={`Goods Receipt - ${grn.id}`} />

      <div className="p-6 space-y-6">
        <button
          onClick={() => navigateTo('/supply-chain/goods-receipt')}
          className="flex items-center gap-2 text-[#0A6659] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Goods Receipt
        </button>

        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <h2 className="text-2xl font-semibold text-[#262C36] mb-4">{grn.id}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#718096]">PO Reference</p>
              <button
                onClick={() => navigateTo(`/supply-chain/purchase-orders/${grn.poId}`)}
                className="text-sm font-medium text-[#0A6659] hover:underline text-left"
              >
                {grn.poReference}
              </button>
            </div>
            <div>
              <p className="text-xs text-[#718096]">Vendor</p>
              <button
                onClick={() => navigateTo(`/supply-chain/vendors/${grn.vendorId}`)}
                className="text-sm font-medium text-[#0A6659] hover:underline text-left"
              >
                {grn.vendor}
              </button>
            </div>
            <div>
              <p className="text-xs text-[#718096]">Received Date</p>
              <p className="text-sm font-medium text-[#262C36]">{grn.receivedDate}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#262C3633] p-6">
          <h3 className="font-semibold text-[#262C36] mb-4">Received Items</h3>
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
          <button className="px-6 py-2 bg-[#48BB78] text-white rounded-xl hover:bg-[#48BB78]/90 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Confirm Receipt
          </button>
        </div>
      </div>
    </div>
  );
}