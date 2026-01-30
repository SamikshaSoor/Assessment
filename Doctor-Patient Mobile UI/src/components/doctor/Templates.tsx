import { ArrowLeft, Plus, Mail, MessageCircle, Copy, Edit } from 'lucide-react';

interface TemplatesProps {
  onNavigate: (screen: string) => void;
}

export function Templates({ onNavigate }: TemplatesProps) {
  const tabs = ['WhatsApp', 'Email'];

  const whatsappTemplates = [
    {
      id: 1,
      title: 'Appointment Reminder',
      preview: 'Hi {name}, this is a reminder for your appointment tomorrow at {time}. Please arrive 10 minutes early.',
      uses: 245
    },
    {
      id: 2,
      title: 'Follow-up Message',
      preview: 'Hello {name}, hope you are feeling better. Please take your medicines as prescribed and let me know if you have any concerns.',
      uses: 189
    },
    {
      id: 3,
      title: 'Lab Report Ready',
      preview: 'Hi {name}, your lab reports are ready. Please visit the clinic to collect them or reply for a digital copy.',
      uses: 132
    },
  ];

  const emailTemplates = [
    {
      id: 1,
      title: 'Prescription Email',
      preview: 'Dear {name}, Please find attached your prescription from today\'s consultation. Follow the medication schedule...',
      uses: 198
    },
    {
      id: 2,
      title: 'Health Tips Newsletter',
      preview: 'Dear Patient, Here are some important health tips for this season to keep you healthy and active...',
      uses: 87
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
              <h2 className="text-[#2D3748]">Templates</h2>
              <p className="text-[#718096] text-sm">Message templates</p>
            </div>
          </div>
          <button className="w-11 h-11 bg-[#0A6659] rounded-full flex items-center justify-center shadow-lg">
            <Plus size={20} className="text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`flex-1 py-3 rounded-2xl text-sm flex items-center justify-center space-x-2 ${
                index === 0
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-gray-50 text-[#718096]'
              }`}
            >
              {index === 0 ? (
                <MessageCircle size={18} />
              ) : (
                <Mail size={18} />
              )}
              <span>{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Templates List */}
      <div className="px-5 py-6 space-y-4">
        {whatsappTemplates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-[24px] p-5 shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                  <MessageCircle size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-[#2D3748] mb-1">{template.title}</p>
                  <p className="text-[#A0AEC0] text-xs">{template.uses} times used</p>
                </div>
              </div>
              <button className="text-[#0A6659]">
                <Edit size={18} />
              </button>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <p className="text-[#718096] text-sm leading-relaxed">
                {template.preview}
              </p>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-green-500 text-white py-3 rounded-xl text-sm flex items-center justify-center space-x-2">
                <MessageCircle size={16} />
                <span>Send</span>
              </button>
              <button className="px-5 bg-gray-100 text-[#4A5568] py-3 rounded-xl">
                <Copy size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}