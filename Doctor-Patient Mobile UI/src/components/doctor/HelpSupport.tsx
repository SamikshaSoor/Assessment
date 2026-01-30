import { ArrowLeft, MessageCircle, Phone, Mail, Search } from 'lucide-react';
import { useState } from 'react';

interface HelpSupportProps {
  onNavigate: (screen: string) => void;
}

export function HelpSupport({ onNavigate }: HelpSupportProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const contactOptions = [
    {
      id: 'chat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: MessageCircle,
      color: 'from-blue-500 to-blue-600',
      available: true
    },
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Call us: +91 1800-123-4567',
      icon: Phone,
      color: 'from-emerald-500 to-teal-600',
      available: true
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'support@healthcare.com',
      icon: Mail,
      color: 'from-purple-500 to-purple-600',
      available: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Help & Support</h2>
            <p className="text-[#718096] text-sm">We're here to help</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
          />
        </div>
      </div>

      <div className="px-5 py-6 space-y-6">
        {/* Contact Options */}
        <div>
          <h3 className="text-[#2D3748] mb-4">Contact Us</h3>
          <div className="space-y-3">
            {contactOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  className="w-full bg-white rounded-[24px] p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${option.color} rounded-[16px] flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-[#2D3748] mb-1">{option.title}</p>
                      <p className="text-[#718096] text-sm">{option.description}</p>
                    </div>
                  </div>
                  {option.available && (
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-green-600 text-sm">Available</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}