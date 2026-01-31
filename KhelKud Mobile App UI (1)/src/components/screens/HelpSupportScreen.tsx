import { ArrowLeft, MessageCircle, Mail, FileText, AlertCircle, CreditCard, Calendar, ChevronRight, Phone, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface HelpSupportScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function HelpSupportScreen({ navigate }: HelpSupportScreenProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const supportOptions = [
    { icon: MessageCircle, title: 'Contact Support', description: 'Chat with our support team', color: '#0A6659' },
    { icon: FileText, title: 'Raise a Ticket', description: 'Submit a support request', color: '#1E90FF' },
    { icon: AlertCircle, title: 'Report an Issue', description: 'Report bugs or problems', color: '#FF8A00' },
    { icon: Phone, title: 'Call Us', description: '+91 9876543210', color: '#0A6659' },
    { icon: Mail, title: 'Email Support', description: 'support@khelkud.com', color: '#1E90FF' },
  ];

  const categories = [
    { icon: CreditCard, title: 'Membership Queries', description: 'Plans, billing & benefits', color: '#0A6659' },
    { icon: Calendar, title: 'Booking Issues', description: 'Cancellations & refunds', color: '#1E90FF' },
    { icon: AlertCircle, title: 'Technical Support', description: 'App issues & bugs', color: '#FF8A00' },
  ];

  const faqs = [
    {
      question: 'How do I cancel my booking?',
      answer: 'You can cancel your booking up to 24 hours before the scheduled time from the Bookings section. Go to your booking details and tap "Cancel Booking".'
    },
    {
      question: 'What are the membership benefits?',
      answer: 'Members get unlimited FREE bookings at all venues, priority booking access, exclusive events, and special discounts on merchandise.'
    },
    {
      question: 'How do refunds work?',
      answer: 'For members, bookings are free so no refunds are needed. For non-members, cancellations made 24+ hours in advance receive full refunds within 5-7 business days.'
    },
    {
      question: 'Can I change my booking time?',
      answer: 'Yes, you can modify your booking time subject to availability. Go to booking details and tap "Reschedule" to choose a new time slot.'
    },
    {
      question: 'How do I upgrade to membership?',
      answer: 'Visit the Profile section and tap on "Membership" to view plans and upgrade. You can choose monthly, quarterly, or annual plans.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept all major credit/debit cards, UPI, net banking, and digital wallets like Paytm, PhonePe, and Google Pay.'
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 flex items-center gap-3 border-b border-[#ECEFF2]">
        <button onClick={() => navigate('profile')} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#39434F]" />
        </button>
        <h2 className="text-[#39434F] flex-1">Help & Support</h2>
      </div>

      <div className="px-[18px] py-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-6 text-white text-center">
          <div className="flex justify-center mb-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-white mb-2">How can we help you?</h2>
          <p className="text-white/90 text-[14px]">We're here to assist you 24/7</p>
        </div>

        {/* Contact Options */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Contact Us</h3>
          <div className="space-y-3">
            {supportOptions.map((option, idx) => {
              const Icon = option.icon;
              return (
                <button
                  key={idx}
                  className="w-full bg-white rounded-[16px] p-5 border border-[#ECEFF2] flex items-center gap-4 hover:border-[#0A6659] transition-colors"
                  onClick={() => {}}
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${option.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: option.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-[#39434F] font-medium mb-1">{option.title}</div>
                    <div className="text-[#718096] text-[13px]">{option.description}</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#718096]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Support Categories */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Browse by Category</h3>
          <div className="space-y-3">
            {categories.map((category, idx) => {
              const Icon = category.icon;
              return (
                <button
                  key={idx}
                  className="w-full bg-white rounded-[16px] p-5 border border-[#ECEFF2] flex items-center gap-4 hover:border-[#0A6659] transition-colors"
                  onClick={() => {}}
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: category.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-[#39434F] font-medium mb-1">{category.title}</div>
                    <div className="text-[#718096] text-[13px]">{category.description}</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#718096]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-[16px] border border-[#ECEFF2] overflow-hidden">
                <button
                  className="w-full p-5 flex items-center justify-between gap-3 text-left"
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                >
                  <span className="text-[#39434F] font-medium flex-1">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#718096] transition-transform ${
                      expandedFaq === idx ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedFaq === idx && (
                  <div className="px-5 pb-5">
                    <div className="text-[#718096] text-[14px] leading-relaxed pt-2 border-t border-[#ECEFF2]">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-[16px] p-6 mb-6 border border-[#ECEFF2] text-center">
          <h3 className="text-[#39434F] mb-3">Still need help?</h3>
          <p className="text-[#718096] text-[14px] mb-5">
            Our support team is available 24/7 to assist you with any queries or issues.
          </p>
          <div className="flex flex-col gap-3">
            <button className="bg-[#0A6659] text-white px-6 py-4 rounded-[14px] font-medium">
              Chat with Support
            </button>
            <button className="bg-[#F5F6F8] text-[#39434F] px-6 py-4 rounded-[14px] font-medium">
              Submit a Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
