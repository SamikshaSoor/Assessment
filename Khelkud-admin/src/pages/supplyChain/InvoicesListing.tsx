import React, { useState } from 'react';
import { Search, Plus, MoreVertical, Edit, Eye } from 'lucide-react';
import { ResponsiveTable, TableColumn } from '../../components/responsive/ResponsiveTable';
import { ResponsivePageHeader } from '../../components/responsive/ResponsiveFilters';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FilterButtonDropdown } from '../../components/FilterButtonDropdown';
import { ExportButtonDropdown } from '../../components/ExportButtonDropdown';
import { ImportButtonDropdown } from '../../components/ImportButtonDropdown';
import { exportTableToCSV } from '../../utils/csvUtils';
import { useResponsive } from '../../design-system/useResponsive';

export function InvoicesListing() {
  const { isMobile } = useResponsive();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

  const navigateTo = (path: string) => {
    const event = new CustomEvent('navigate', { detail: { path } });
    window.dispatchEvent(event);
  };

  const invoices = [
    { id: 'INV001', vendor: 'SportsPro Equipment Ltd.', poReference: 'PO001', invoiceDate: '2024-11-21', amount: '₹45,000', paymentStatus: 'Paid' },
    { id: 'INV002', vendor: 'FitGear Supplies', poReference: 'PO002', invoiceDate: '2024-11-16', amount: '₹28,500', paymentStatus: 'Pending' },
    { id: 'INV003', vendor: 'Aqua Sports International', poReference: 'PO003', invoiceDate: '2024-11-12', amount: '₹67,200', paymentStatus: 'Paid' },
    { id: 'INV004', vendor: 'TeamWear India', poReference: 'PO004', invoiceDate: '2024-11-10', amount: '₹92,400', paymentStatus: 'Pending' },
  ];

  const getFilteredData = () => {
    let filtered = [...invoices];
    if (statusFilter !== 'all') {
      filtered = filtered.filter(i => i.paymentStatus.toLowerCase() === statusFilter);
    }
    if (searchQuery) {
      filtered = filtered.filter(i =>
        i.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.vendor.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  const filteredData = getFilteredData();

  const columns: TableColumn[] = [
    { key: 'id', label: 'Invoice Number', priority: 1 },
    { key: 'vendor', label: 'Vendor', priority: 2 },
    { key: 'poReference', label: 'PO Reference', hiddenOn: ['mobile'] },
    { key: 'invoiceDate', label: 'Invoice Date', hiddenOn: ['mobile'] },
    { key: 'amount', label: 'Amount', priority: 3 },
    {
      key: 'paymentStatus',
      label: 'Payment Status',
      priority: 4,
      renderCell: (row) => (
        <span className={`status-badge ${row.paymentStatus === 'Paid' ? 'status-success' : 'status-warning'}`}>
          {row.paymentStatus}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      priority: 5,
      renderCell: (row) => (
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowActionMenu(showActionMenu === row.id ? null : row.id);
            }}
            className="p-2 hover:bg-[#F7F7F7] rounded-lg"
          >
            <MoreVertical className="w-4 h-4 text-[#718096]" />
          </button>
          {showActionMenu === row.id && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-[#E5E7EB] py-1 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo(`/supply-chain/invoices/${row.id}`);
                  setShowActionMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm text-[#262C36] hover:bg-[#F7F7F7] flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                View Details
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo(`/supply-chain/invoices/edit/${row.id}`);
                  setShowActionMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-sm text-[#262C36] hover:bg-[#F7F7F7] flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Invoice
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Breadcrumb
        items={[
          { label: 'Supply Chain Management', path: '/supply-chain/vendors' },
          { label: 'Invoices' },
        ]}
      />

      <ResponsivePageHeader title="Invoices" />

      <div className="p-6">
        <div className="bg-white rounded-xl border border-[#262C3633] p-4">
          <div className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'} gap-3 mb-4`}>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[44px] pl-10 pr-4 border border-[#262C3633] rounded-xl"
              />
            </div>

            <FilterButtonDropdown
              filters={[
                {
                  id: 'status',
                  label: 'Payment Status',
                  options: [
                    { label: 'All Status', value: 'all' },
                    { label: 'Paid', value: 'paid' },
                    { label: 'Pending', value: 'pending' },
                  ],
                  value: statusFilter,
                  onChange: setStatusFilter,
                },
              ]}
              onClear={() => setStatusFilter('all')}
            />

            <ExportButtonDropdown onExport={(format) => exportTableToCSV(filteredData, 'invoices.csv')} />
            <ImportButtonDropdown onImport={(file) => console.log(file)} />

            <button
              onClick={() => navigateTo('/supply-chain/invoices/add')}
              className="h-[44px] px-6 bg-[#0A6659] text-white rounded-xl hover:bg-[#0A6659]/90 flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Add Invoice
            </button>
          </div>

          <ResponsiveTable
            columns={columns}
            data={filteredData}
            currentPage={currentPage}
            totalPages={Math.ceil(filteredData.length / pageSize)}
            onPageChange={setCurrentPage}
            onRowClick={(row) => navigateTo(`/supply-chain/invoices/${row.id}`)}
          />

          <div className="mt-4 pt-4 border-t border-[#262C3633]">
            <p className="text-sm text-[#718096]">
              Showing <strong className="text-[#262C36]">{filteredData.length}</strong> of{' '}
              <strong className="text-[#262C36]">{invoices.length}</strong> invoices
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
