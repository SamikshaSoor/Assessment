import { X, Send, MessageCircle, PartyPopper, Heart, Sparkles, Edit3, Check, Upload, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

interface WhatsAppTemplatesProps {
  selectedCount: number;
  onClose: () => void;
  onSend: (template: string) => void;
}

export function WhatsAppTemplates({ selectedCount, onClose, onSend }: WhatsAppTemplatesProps) {
  const [showCustomEditor, setShowCustomEditor] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [greetingMessage, setGreetingMessage] = useState('');

  const templates = [
    {
      id: 'custom',
      title: 'Custom Template',
      icon: Edit3,
      color: 'from-purple-500 to-indigo-500',
      message: 'Create your own personalized message for patients',
      isGreeting: false
    },
    {
      id: 'birthday',
      title: 'Birthday Wishes',
      icon: PartyPopper,
      color: 'from-pink-500 to-rose-500',
      message: '🎉 Send birthday greetings with beautiful images',
      isGreeting: true
    },
    {
      id: 'festival',
      title: 'Festival Greetings',
      icon: Sparkles,
      color: 'from-orange-500 to-amber-500',
      message: '🪔 Celebrate festivals with your patients',
      isGreeting: true
    },
    {
      id: 'newyear',
      title: 'New Year Wishes',
      icon: PartyPopper,
      color: 'from-purple-500 to-indigo-500',
      message: '🎊 Welcome the new year with festive greetings',
      isGreeting: true
    },
    {
      id: 'getwell',
      title: 'Get Well Soon',
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      message: '💐 Send healing wishes to your patients',
      isGreeting: true
    },
    {
      id: 'health',
      title: 'Health Tips',
      icon: Heart,
      color: 'from-emerald-500 to-teal-500',
      message: '💊 Health Tip: Remember to drink 8 glasses of water daily and take a 30-min walk. - Dr. Mehta',
      isGreeting: false
    },
    {
      id: 'appointment',
      title: 'Appointment Reminder',
      icon: MessageCircle,
      color: 'from-blue-500 to-cyan-500',
      message: '📅 Reminder: Your health checkup is due. Please schedule an appointment. - Dr. Mehta',
      isGreeting: false
    },
    {
      id: 'followup',
      title: 'Follow-up Message',
      icon: MessageCircle,
      color: 'from-teal-500 to-cyan-500',
      message: '🩺 Hope you are feeling better. Please let me know if you need any assistance. - Dr. Mehta',
      isGreeting: false
    },
  ];

  const greetingImages = {
    birthday: [
      {
        id: 'b1',
        url: 'https://images.unsplash.com/photo-1656237825388-de2a5f3e8d34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY2FrZXxlbnwxfHx8fDE3Njc1NDI4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Birthday Cake'
      },
      {
        id: 'b2',
        url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJpcnRoZGF5JTIwYmFsbG9vbnN8ZW58MXx8fHwxNzY3NjA2OTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Colorful Balloons'
      },
      {
        id: 'b3',
        url: 'https://images.unsplash.com/photo-1601676852981-9e04461ddc35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY29uZmV0dGl8ZW58MXx8fHwxNzY3NTMyOTc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Party Confetti'
      },
      {
        id: 'b4',
        url: 'https://images.unsplash.com/photo-1617118601021-4992c028fe5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGdpZnQlMjBwcmVzZW50fGVufDF8fHx8MTc2NzYwNjk4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Gift Box'
      },
      {
        id: 'b5',
        url: 'https://images.unsplash.com/photo-1605024848884-4e8e2a56602e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGN1cGNha2UlMjBjYW5kbGVzfGVufDF8fHx8MTc2NzYwNjk4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Cupcake Candles'
      },
      {
        id: 'b6',
        url: 'https://images.unsplash.com/photo-1715281007002-0c6951203c55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY29sb3JmdWx8ZW58MXx8fHwxNzY3NTI0MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Celebration'
      },
      {
        id: 'b7',
        url: 'https://images.unsplash.com/photo-1610089252470-e72e5063c5e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJpcnRoZGF5JTIwZmxvd2Vyc3xlbnwxfHx8fDE3Njc2MDY5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Birthday Flowers'
      },
    ],
    festival: [
      {
        id: 'f1',
        url: 'https://images.unsplash.com/photo-1762107470765-a70bbbf57b85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjBjZWxlYnJhdGlvbiUyMGxpZ2h0c3xlbnwxfHx8fDE3Njc2MDYzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Diwali Lights'
      },
      {
        id: 'f2',
        url: 'https://images.unsplash.com/photo-1761097332824-a80511520bca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjBmZXN0aXZhbCUyMGxhbXBzfGVufDF8fHx8MTc2NzYwNjk4OHww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Festival Lamps'
      },
      {
        id: 'f3',
        url: 'https://images.unsplash.com/photo-1635192592106-77a5aacbe1a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjByYW5nb2xpJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3Njc2MDY5ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Rangoli Art'
      },
      {
        id: 'f4',
        url: 'https://images.unsplash.com/photo-1590906424086-3dbc808fd54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2NzUyNDA4MHww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Festival Celebration'
      },
      {
        id: 'f5',
        url: 'https://images.unsplash.com/photo-1761016883021-0d86e968ec96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjBmaXJld29ya3MlMjBkaXNwbGF5fGVufDF8fHx8MTc2NzYwNjk4OXww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Fireworks Display'
      },
      {
        id: 'f6',
        url: 'https://images.unsplash.com/photo-1718221235455-d250cff31a41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGxpZ2h0cyUyMGRlY29yYXRpdmV8ZW58MXx8fHwxNzY3NjA2OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Decorative Lights'
      },
      {
        id: 'f7',
        url: 'https://images.unsplash.com/photo-1605455021703-13b57dcb9efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXdhbGklMjBkaXlhJTIwb2lsfGVufDF8fHx8MTc2NzYwNjk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Diya Lamps'
      },
    ],
    newyear: [
      {
        id: 'ny1',
        url: 'https://images.unsplash.com/photo-1704399527621-82de0422490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzY3NTQyODczfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'New Year Celebration'
      },
      {
        id: 'ny2',
        url: 'https://images.unsplash.com/photo-1546353097-7041348f74a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwZmlyZXdvcmtzfGVufDF8fHx8MTc2NzYwNjk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Fireworks'
      },
      {
        id: 'ny3',
        url: 'https://images.unsplash.com/photo-1699730164892-d7c433524ff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwcGFydHl8ZW58MXx8fHwxNzY3NjA2OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Party Time'
      },
      {
        id: 'ny4',
        url: 'https://images.unsplash.com/photo-1609421141185-8a4f37a5d063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwY2hhbXBhZ25lfGVufDF8fHx8MTc2NzYwNjk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Champagne Toast'
      },
      {
        id: 'ny5',
        url: 'https://images.unsplash.com/photo-1609322131088-c014aa68fce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwbWlkbmlnaHR8ZW58MXx8fHwxNzY3NjA2OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Midnight Clock'
      },
      {
        id: 'ny6',
        url: 'https://images.unsplash.com/photo-1759107548290-eb1cec6ebfae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwY291bnRkb3dufGVufDF8fHx8MTc2NzYwNjk5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Countdown'
      },
      {
        id: 'ny7',
        url: 'https://images.unsplash.com/photo-1703192163828-a99b96cbf412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwY29uZmV0dGl8ZW58MXx8fHwxNzY3NjA2OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Confetti'
      },
    ],
    getwell: [
      {
        id: 'gw1',
        url: 'https://images.unsplash.com/photo-1495045841167-6af3bc97aad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZXQlMjB3ZWxsJTIwZmxvd2Vyc3xlbnwxfHx8fDE3Njc2MDY5OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Healing Flowers'
      },
      {
        id: 'gw2',
        url: 'https://images.unsplash.com/photo-1603676429893-c763cb7cb2bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNvdmVyeSUyMGhlYWxpbmclMjBob3BlfGVufDF8fHx8MTc2NzYwNjk5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Hope & Recovery'
      },
      {
        id: 'gw3',
        url: 'https://images.unsplash.com/photo-1687181082775-32b5a6e69017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsaW5nJTIwd2VsbG5lc3MlMjBoZWFsdGh8ZW58MXx8fHwxNzY3NjA2OTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Wellness'
      },
      {
        id: 'gw4',
        url: 'https://images.unsplash.com/photo-1586810164142-5455a250a029?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZWVsJTIwYmV0dGVyJTIwc29vbnxlbnwxfHx8fDE3Njc2MDY5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Feel Better'
      },
      {
        id: 'gw5',
        url: 'https://images.unsplash.com/photo-1766808982720-964d455d8f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlJTIwc3VwcG9ydCUyMGNvbWZvcnR8ZW58MXx8fHwxNzY3NjA2OTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Care & Support'
      },
      {
        id: 'gw6',
        url: 'https://images.unsplash.com/photo-1758273239813-cecda76c6c19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMHJlY292ZXJ5JTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3Njc2MDY5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Peaceful Recovery'
      },
      {
        id: 'gw7',
        url: 'https://images.unsplash.com/photo-1646311160455-fee0d761bfb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3BlJTIwZW5jb3VyYWdlbWVudCUyMGZsb3dlcnN8ZW58MXx8fHwxNzY3NjA2OTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        title: 'Encouragement'
      },
    ],
  };

  const handleTemplateClick = (template: any) => {
    if (template.id === 'custom') {
      setShowCustomEditor(true);
    } else if (template.isGreeting) {
      // Show image selection for greeting templates
      setSelectedCategory(template.id);
      setSelectedImage(null);
      setGreetingMessage('');
    } else {
      // Send non-greeting templates immediately
      onSend(template.message);
    }
  };

  const handleImageSelect = (imageId: string) => {
    setSelectedImage(imageId);
  };

  const handleSendCustomMessage = () => {
    if (customMessage.trim()) {
      onSend(customMessage);
      setCustomMessage('');
      setShowCustomEditor(false);
    }
  };

  const handleSendGreeting = () => {
    if (greetingMessage.trim()) {
      const categoryName = templates.find(t => t.id === selectedCategory)?.title || '';
      onSend(`${categoryName} - Image: ${selectedImage}, Message: ${greetingMessage}`);
      // Reset state
      setSelectedCategory(null);
      setSelectedImage(null);
      setGreetingMessage('');
    }
  };

  const handleBackToTemplates = () => {
    setSelectedCategory(null);
    setSelectedImage(null);
    setGreetingMessage('');
  };

  const getCurrentImages = () => {
    if (!selectedCategory) return [];
    return greetingImages[selectedCategory as keyof typeof greetingImages] || [];
  };

  return (
    <div 
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-t-[32px] w-full max-h-[85vh] overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        </div>

        {/* Main Templates View */}
        {!selectedCategory && !showCustomEditor && (
          <>
            {/* Modal Header */}
            <div className="sticky top-0 bg-white px-5 pt-4 pb-5 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-[#2D3748]">WhatsApp Templates</h3>
                  <p className="text-[#718096] text-sm mt-1">
                    {selectedCount} patient{selectedCount > 1 ? 's' : ''} selected
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={20} className="text-[#4A5568]" />
                </button>
              </div>
            </div>

            {/* Templates - Scrollable Area */}
            <div className="px-5 pt-5 pb-8 space-y-3 overflow-y-auto max-h-[calc(85vh-120px)]">
              {templates.map((template) => {
                const Icon = template.icon;
                return (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateClick(template)}
                    className="w-full bg-white rounded-[24px] p-5 border-2 border-gray-100 shadow-sm hover:shadow-lg hover:border-[#0A6659] active:scale-[0.97] text-left group transition-all"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${template.color} rounded-[18px] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform shadow-md`}>
                        <Icon size={24} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-2">{template.title}</p>
                        <p className="text-[#718096] text-sm leading-relaxed line-clamp-2">
                          {template.message}
                        </p>
                      </div>
                      <div className="flex-shrink-0 pt-1">
                        <div className="w-10 h-10 bg-[#25D366] rounded-[14px] flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
                          {template.id === 'custom' ? (
                            <Edit3 size={18} className="text-white" />
                          ) : (
                            <Send size={18} className="text-white" />
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Greeting Image Selection View */}
        {selectedCategory && (
          <div className="flex flex-col h-[85vh]">
            {/* Header */}
            <div className="sticky top-0 bg-white px-5 pt-4 pb-5 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleBackToTemplates}
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                  >
                    <X size={20} className="text-[#4A5568]" />
                  </button>
                  <div>
                    <h3 className="text-[#2D3748]">
                      {templates.find(t => t.id === selectedCategory)?.title}
                    </h3>
                    <p className="text-[#718096] text-sm mt-1">
                      {selectedImage ? 'Add your message' : 'Select an image template'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Grid */}
            {!selectedImage && (
              <div className="flex-1 overflow-y-auto px-5 pt-5 pb-6">
                <div className="grid grid-cols-2 gap-3">
                  {getCurrentImages().map((image) => (
                    <button
                      key={image.id}
                      onClick={() => handleImageSelect(image.id)}
                      className="relative aspect-square rounded-[20px] overflow-hidden group hover:shadow-lg active:scale-[0.97] transition-all"
                    >
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-3">
                        <p className="text-white text-sm">{image.title}</p>
                      </div>
                    </button>
                  ))}
                  
                  {/* Upload from Gallery Option */}
                  <button
                    onClick={() => {
                      // Simulate file upload - in real app, this would trigger file picker
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) {
                          // In a real implementation, you would upload the file here
                          // For demo purposes, we'll just select a placeholder
                          handleImageSelect('custom-upload');
                        }
                      };
                      input.click();
                    }}
                    className="relative aspect-square rounded-[20px] border-2 border-dashed border-[#0A6659] bg-emerald-50 hover:bg-emerald-100 active:scale-[0.97] transition-all flex flex-col items-center justify-center space-y-3 group"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-[#0A6659] to-[#00D9FF] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Upload size={28} className="text-white" />
                    </div>
                    <div className="text-center px-3">
                      <p className="text-[#0A6659] text-sm mb-1">Upload from Gallery</p>
                      <p className="text-[#718096] text-xs">Choose your own image</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Message Editor */}
            {selectedImage && (
              <div className="flex-1 overflow-y-auto px-5 pt-5 pb-6 space-y-5">
                {/* Selected Image Preview */}
                <div className="relative rounded-[24px] overflow-hidden h-48">
                  <img
                    src={getCurrentImages().find(img => img.id === selectedImage)?.url}
                    alt="Selected"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                    >
                      <X size={16} className="text-[#4A5568]" />
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-[#0A6659] px-3 py-1.5 rounded-lg flex items-center space-x-2">
                    <Check size={14} className="text-white" />
                    <span className="text-white text-sm">Selected</span>
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="text-[#2D3748] mb-3 block">Your Message</label>
                  <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4 focus-within:border-[#0A6659] transition-colors">
                    <textarea
                      value={greetingMessage}
                      onChange={(e) => setGreetingMessage(e.target.value)}
                      placeholder="Type your greeting message here..."
                      rows={4}
                      className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0] resize-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px]"
                  >
                    Change Image
                  </button>
                  <button
                    onClick={handleSendGreeting}
                    disabled={!greetingMessage.trim()}
                    className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <Send size={18} />
                    <span>Send Message</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Custom Message Editor */}
        {showCustomEditor && (
          <div className="flex flex-col h-[85vh]">
            {/* Header */}
            <div className="sticky top-0 bg-white px-5 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748]">Custom Message</h3>
                <button
                  onClick={() => setShowCustomEditor(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <X size={20} className="text-[#4A5568]" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Write your personalized message</p>
            </div>

            {/* Message Input */}
            <div className="flex-1 px-5 pt-6 space-y-5 overflow-y-auto">
              <div>
                <label className="text-[#2D3748] mb-3 block">Your Message</label>
                <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
                  <textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows={6}
                    className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0] resize-none"
                  />
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2 pb-8">
                <button
                  onClick={() => setShowCustomEditor(false)}
                  className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendCustomMessage}
                  disabled={!customMessage.trim()}
                  className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}