import { ArrowLeft, Plus, Activity, Heart, Thermometer, TrendingUp, TrendingDown } from 'lucide-react';

interface VitalsProps {
  onNavigate: (screen: string) => void;
}

export function Vitals({ onNavigate }: VitalsProps) {
  const vitals = [
    {
      label: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'normal',
      trend: 'stable',
      icon: Heart,
      color: 'from-red-400 to-red-600',
      bgColor: 'from-red-50 to-red-100',
      history: ['122/82', '118/78', '120/80', '119/79']
    },
    {
      label: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      trend: 'up',
      icon: Activity,
      color: 'from-[#0A6659] to-[#085448]',
      bgColor: 'from-emerald-50 to-emerald-100',
      history: ['70', '68', '71', '72']
    },
    {
      label: 'Temperature',
      value: '98.6',
      unit: '°F',
      status: 'normal',
      trend: 'stable',
      icon: Thermometer,
      color: 'from-orange-400 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      history: ['98.4', '98.6', '98.5', '98.6']
    },
    {
      label: 'Weight',
      value: '75',
      unit: 'kg',
      status: 'healthy',
      trend: 'down',
      icon: TrendingDown,
      color: 'from-green-400 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      history: ['76', '76', '75.5', '75']
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">Health Vitals</h2>
              <p className="text-[#718096] text-sm">Track your health</p>
            </div>
          </div>
          <button className="w-11 h-11 bg-[#0A6659] rounded-full flex items-center justify-center shadow-lg">
            <Plus size={20} className="text-white" />
          </button>
        </div>
      </div>

      {/* Overall Health Card */}
      <div className="px-5 py-6">
        <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-[24px] p-6 shadow-lg mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <Activity size={24} className="text-white" />
            </div>
            <div>
              <p className="text-white">Overall Health Status</p>
              <p className="text-white/80 text-sm">All vitals within normal range</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-white rounded-full" />
            </div>
            <span className="text-white">85%</span>
          </div>
        </div>

        {/* Vitals Grid */}
        <h3 className="text-[#2D3748] mb-4">Your Vitals</h3>
        <div className="space-y-4">
          {vitals.map((vital, index) => {
            const Icon = vital.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-[24px] p-5 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${vital.color} rounded-2xl flex items-center justify-center`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[#2D3748] mb-1">{vital.label}</p>
                      <p className="text-[#718096] text-sm">
                        {vital.value} <span className="text-xs">{vital.unit}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1.5 bg-green-50 text-green-600 text-xs rounded-xl mb-2">
                      {vital.status}
                    </span>
                    <div className="flex items-center justify-end space-x-1 text-xs text-[#718096]">
                      {vital.trend === 'up' ? (
                        <TrendingUp size={12} className="text-green-600" />
                      ) : vital.trend === 'down' ? (
                        <TrendingDown size={12} className="text-blue-600" />
                      ) : (
                        <div className="w-3 h-0.5 bg-gray-400 rounded" />
                      )}
                      <span className="capitalize">{vital.trend}</span>
                    </div>
                  </div>
                </div>

                {/* Mini Chart */}
                <div className={`bg-gradient-to-br ${vital.bgColor} rounded-2xl p-4`}>
                  <p className="text-[#718096] text-xs mb-3">Last 4 readings</p>
                  <div className="flex items-end justify-between h-16">
                    {vital.history.map((reading, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center flex-1"
                      >
                        <div
                          className={`w-8 bg-gradient-to-t ${vital.color} rounded-t-lg`}
                          style={{ height: `${40 + idx * 5}%` }}
                        />
                        <p className="text-[#718096] text-xs mt-2">{reading}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}