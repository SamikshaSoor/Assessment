import { ArrowLeft, Search, Plus, User, Shield } from 'lucide-react';
import { useState } from 'react';

interface AdminEmployeesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminEmployeesScreen({ navigate }: AdminEmployeesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const employees = [
    { id: 'ADM001', name: 'Rajesh Sharma', role: 'Administrator', facility: 'Dharampeth', status: 'active', permissions: 'full' },
    { id: 'ADM002', name: 'Priya Singh', role: 'Administrator', facility: 'Manish Nagar', status: 'active', permissions: 'full' },
    { id: 'ADM003', name: 'Amit Patel', role: 'Administrator', facility: 'Mankapur', status: 'active', permissions: 'full' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-profile')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Employee / Admin Management</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-employee')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Employee
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search employees..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {employees.map((employee) => (
            <button
              key={employee.id}
              onClick={() => navigate('admin-employee-detail', { employee })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold">
                    {employee.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-semibold text-[14px] mb-0.5">{employee.name}</h3>
                    <p className="text-[#718096] text-[12px]">{employee.id} • {employee.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
                  <Shield className="w-3 h-3" />
                  {employee.permissions}
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                <div className="text-[12px] text-[#718096]">
                  <span>Facility: {employee.facility}</span>
                </div>
                <div className="px-2 py-0.5 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[10px] font-medium">
                  {employee.status}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
