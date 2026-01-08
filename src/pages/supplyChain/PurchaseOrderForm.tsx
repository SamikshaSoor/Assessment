import React, { useState } from 'react';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ResponsivePageHeader } from '../../components/responsive/ResponsiveFilters';

interface PurchaseOrderFormProps {
  poId?: string;
  isEdit?: boolean;
}

export function PurchaseOrderForm({ poId, isEdit = false }: PurchaseOrderFormProps) {
  const [formData, setFormData] = useState({
    vendor: '',
    expectedDelivery: '',
    notes: '',
  });

  const [items, setItems] = useState([
    { product: '', quantity: '', rate: '', amount: '0' },
  ]);

  const navigateTo = (path: string) => {
    const event = new CustomEvent('navigate', { detail: { path } });
    window.dispatchEvent(event);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo(`/supply-chain/purchase-orders/${poId || 'PO006'}`);
  };

  const addItem = () => {
    setItems([...items, { product: '', quantity: '', rate: '', amount: '0' }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Breadcrumb
        items={[
          { label: 'Supply Chain Management', path: '/supply-chain/vendors' },
          { label: 'Purchase Orders', path: '/supply-chain/purchase-orders' },
          { label: isEdit ? 'Edit Purchase Order' : 'Add New Purchase Order' },
        ]}
      />

      <ResponsivePageHeader title={isEdit ? 'Edit Purchase Order' : 'Add New Purchase Order'} />

      <div className="p-6">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigateTo('/supply-chain/purchase-orders')}
            className="mb-6 flex items-center gap-2 text-[#0A6659] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Purchase Orders
          </button>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#262C3633] p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-[#262C36] mb-4">PO Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#262C36] mb-2">
                    Vendor <span className="text-[#F56565]">*</span>
                  </label>
                  <select
                    required
                    value={formData.vendor}
                    onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                    className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl"
                  >
                    <option value="">Select vendor</option>
                    <option value="VEN001">SportsPro Equipment Ltd.</option>
                    <option value="VEN002">FitGear Supplies</option>
                    <option value="VEN003">Aqua Sports International</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#262C36] mb-2">
                    Expected Delivery Date <span className="text-[#F56565]">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.expectedDelivery}
                    onChange={(e) => setFormData({ ...formData, expectedDelivery: e.target.value })}
                    className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-[#262C36]">Items</h3>
                <button
                  type="button"
                  onClick={addItem}
                  className="flex items-center gap-2 px-4 py-2 text-[#0A6659] border border-[#0A6659] rounded-xl hover:bg-[#0A6659]/5"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-3 items-end p-3 bg-[#F7F7F7] rounded-lg">
                    <div className="col-span-12 md:col-span-5">
                      <label className="block text-sm font-medium text-[#262C36] mb-2">Product</label>
                      <select
                        value={item.product}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].product = e.target.value;
                          setItems(newItems);
                        }}
                        className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl bg-white"
                      >
                        <option value="">Select product</option>
                        <option value="PRD001">Cricket Bat - Professional</option>
                        <option value="PRD002">Football - Match Quality</option>
                      </select>
                    </div>
                    <div className="col-span-6 md:col-span-2">
                      <label className="block text-sm font-medium text-[#262C36] mb-2">Qty</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].quantity = e.target.value;
                          setItems(newItems);
                        }}
                        className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl"
                        placeholder="0"
                      />
                    </div>
                    <div className="col-span-6 md:col-span-2">
                      <label className="block text-sm font-medium text-[#262C36] mb-2">Rate</label>
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].rate = e.target.value;
                          setItems(newItems);
                        }}
                        className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl"
                        placeholder="0"
                      />
                    </div>
                    <div className="col-span-10 md:col-span-2">
                      <label className="block text-sm font-medium text-[#262C36] mb-2">Amount</label>
                      <input
                        type="text"
                        value={`₹${(Number(item.quantity) * Number(item.rate)).toFixed(2)}`}
                        readOnly
                        className="w-full h-[44px] px-4 border border-[#262C3633] rounded-xl bg-[#F7F7F7]"
                      />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="w-full h-[44px] flex items-center justify-center text-[#F56565] hover:bg-[#FEF2F2] rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#262C36] mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 border border-[#262C3633] rounded-xl resize-none"
                rows={4}
                placeholder="Add any additional notes..."
              />
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => navigateTo('/supply-chain/purchase-orders')}
                className="h-[44px] px-6 border border-[#262C3633] text-[#262C36] rounded-xl hover:bg-[#F7F7F7] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[44px] px-6 bg-[#0A6659] text-white rounded-xl hover:bg-[#0A6659]/90 transition-colors flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                {isEdit ? 'Update Purchase Order' : 'Save Purchase Order'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
