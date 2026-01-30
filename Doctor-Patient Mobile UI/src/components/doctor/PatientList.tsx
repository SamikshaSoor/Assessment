import { ArrowLeft, Search, Filter, ChevronRight, Check, MessageCircle, X, CheckSquare, Calendar, GripVertical, MoveVertical } from 'lucide-react';
import { useState, useRef } from 'react';
import { WhatsAppTemplates } from './WhatsAppTemplates';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface PatientListProps {
  onNavigate: (screen: string) => void;
}

export function PatientList({ onNavigate }: PatientListProps) {
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedPatients, setSelectedPatients] = useState<string[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [activeFilter, setActiveFilter] = useState(0);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'age'>('date');
  const pressTimer = useRef<NodeJS.Timeout | null>(null);
  const pressedPatient = useRef<string | null>(null);
  const justActivatedSelection = useRef(false);

  const handlePatientPress = (patientId: string) => {
    if (!selectionMode) {
      pressedPatient.current = patientId;
      pressTimer.current = setTimeout(() => {
        // Enter selection mode after 1.5 seconds
        setSelectionMode(true);
        setSelectedPatients([patientId]);
        pressTimer.current = null;
        justActivatedSelection.current = true;
      }, 1500);
    }
  };

  const handlePatientRelease = () => {
    // Only clear timer if selection mode hasn't been activated yet
    if (pressTimer.current && !selectionMode) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
    pressedPatient.current = null;
  };

  const handlePatientClick = (patientId: string) => {
    // Prevent immediate deselection after long press activation
    if (justActivatedSelection.current) {
      justActivatedSelection.current = false;
      return;
    }

    if (selectionMode) {
      // Toggle selection in selection mode
      if (selectedPatients.includes(patientId)) {
        const newSelection = selectedPatients.filter(id => id !== patientId);
        setSelectedPatients(newSelection);
        // Exit selection mode if no patients selected
        if (newSelection.length === 0) {
          setSelectionMode(false);
        }
      } else {
        setSelectedPatients([...selectedPatients, patientId]);
      }
    } else {
      // Don't navigate if we're in the middle of a long press
      if (!pressTimer.current) {
        onNavigate('history');
      }
    }
  };

  const handleCancelSelection = () => {
    setSelectionMode(false);
    setSelectedPatients([]);
  };

  const handleSelectAll = () => {
    if (selectedPatients.length === patients.length) {
      // Deselect all if all are selected
      setSelectedPatients([]);
    } else {
      // Select all patients
      setSelectedPatients(patients.map(p => p.id));
    }
  };

  const handleSendMessage = () => {
    setShowTemplates(true);
  };

  const handleTemplateSelect = (template: string) => {
    // Simulate sending WhatsApp message
    const patientNames = selectedPatients
      .map(id => patients.find(p => p.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    
    console.log(`Sending ${template} template to: ${patientNames}`);
    
    // Reset states
    setShowTemplates(false);
    setSelectionMode(false);
    setSelectedPatients([]);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const handleCloseTemplates = () => {
    setShowTemplates(false);
  };

  const filterChips = ['All Patients', 'Today', 'Follow-up', 'New'];

  const allPatients = [
    {
      id: 'P001',
      name: 'Priya Sharma',
      age: 32,
      lastVisit: 'Dec 8, 2025',
      condition: 'Fever & Cold',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      status: 'active',
      category: 'today'
    },
    {
      id: 'P002',
      name: 'Rajesh Kumar',
      age: 45,
      lastVisit: 'Dec 8, 2025',
      condition: 'Regular Checkup',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'active',
      category: 'today'
    },
    {
      id: 'P003',
      name: 'Amit Patel',
      age: 58,
      lastVisit: 'Dec 6, 2025',
      condition: 'Blood Pressure',
      image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      status: 'followup',
      category: 'followup'
    },
    {
      id: 'P004',
      name: 'Sneha Reddy',
      age: 28,
      lastVisit: 'Dec 5, 2025',
      condition: 'Follow-up',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      status: 'active',
      category: 'followup'
    },
    {
      id: 'P005',
      name: 'Vikram Singh',
      age: 38,
      lastVisit: 'Dec 4, 2025',
      condition: 'Diabetes',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'active',
      category: 'old'
    },
    {
      id: 'P006',
      name: 'Neha Gupta',
      age: 29,
      lastVisit: 'Dec 3, 2025',
      condition: 'Skin Allergy',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      status: 'active',
      category: 'old'
    },
    {
      id: 'P007',
      name: 'Arjun Malhotra',
      age: 41,
      lastVisit: 'Dec 2, 2025',
      condition: 'Diabetes Follow-up',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'followup',
      category: 'followup'
    },
    {
      id: 'P008',
      name: 'Kavya Iyer',
      age: 24,
      lastVisit: 'Dec 1, 2025',
      condition: 'Migraine',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      status: 'active',
      category: 'old'
    },
    {
      id: 'P009',
      name: 'Rohit Desai',
      age: 52,
      lastVisit: 'Nov 30, 2025',
      condition: 'Arthritis',
      image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      status: 'active',
      category: 'old'
    },
    {
      id: 'P010',
      name: 'Meera Shah',
      age: 35,
      lastVisit: 'Nov 29, 2025',
      condition: 'Thyroid',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      status: 'followup',
      category: 'followup'
    },
    {
      id: 'P011',
      name: 'Aditya Kumar',
      age: 27,
      lastVisit: 'Dec 8, 2025',
      condition: 'First Visit',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'new',
      category: 'new'
    },
    {
      id: 'P012',
      name: 'Riya Singh',
      age: 31,
      lastVisit: 'Dec 8, 2025',
      condition: 'New Patient',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      status: 'new',
      category: 'new'
    },
  ];

  const getFilteredPatients = () => {
    let filtered = allPatients;
    
    // Apply category filter
    if (activeFilter === 0) filtered = allPatients; // All Patients
    else if (activeFilter === 1) filtered = allPatients.filter(p => p.category === 'today'); // Today
    else if (activeFilter === 2) filtered = allPatients.filter(p => p.category === 'followup'); // Follow-up
    else if (activeFilter === 3) filtered = allPatients.filter(p => p.category === 'new'); // New
    else if (activeFilter === 4) filtered = allPatients.filter(p => p.category === 'old'); // Regular Patients
    
    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'age') {
        return a.age - b.age;
      } else {
        // Sort by date (most recent first)
        return new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime();
      }
    });
    
    return sorted;
  };

  const patients = getFilteredPatients();

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20 relative">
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
              <h2 className="text-[#2D3748]">{selectionMode ? 'Select Patients' : 'My Patients'}</h2>
              <p className="text-[#718096] text-sm">
                {selectionMode ? `${selectedPatients.length} selected` : `${patients.length} total patients`}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {selectionMode ? (
              <>
                <button 
                  onClick={handleSelectAll}
                  className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all ${
                    selectedPatients.length === patients.length 
                      ? 'bg-gradient-to-br from-[#0A6659] to-[#00D9FF]' 
                      : 'bg-emerald-50'
                  }`}
                >
                  <CheckSquare size={20} className={selectedPatients.length === patients.length ? 'text-white' : 'text-[#0A6659]'} />
                </button>
                <button 
                  onClick={handleSendMessage}
                  disabled={selectedPatients.length === 0}
                  className="w-11 h-11 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed relative"
                >
                  <MessageCircle size={20} className="text-white" />
                  {selectedPatients.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-[#0A6659] to-[#00D9FF] rounded-full flex items-center justify-center border-2 border-white text-white text-xs">
                      {selectedPatients.length}
                    </div>
                  )}
                </button>
                <button 
                  onClick={handleCancelSelection}
                  className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={20} className="text-[#4A5568]" />
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
          <input
            type="text"
            placeholder="Search by name or ID"
            className="w-full bg-gray-50 rounded-2xl pl-12 pr-4 py-3.5 text-[#2D3748] placeholder:text-[#A0AEC0] border-0 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="px-5 py-4">
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {filterChips.map((chip, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(index)}
              className={`px-5 py-2.5 rounded-2xl text-sm whitespace-nowrap flex-shrink-0 transition-all ${
                index === activeFilter
                  ? 'bg-[#0A6659] text-white shadow-sm'
                  : 'bg-white text-[#718096] shadow-sm'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Patient List */}
      <div className="px-5 space-y-3 pb-6">
        {patients.map((patient) => {
          const isSelected = selectedPatients.includes(patient.id);
          return (
            <button
              key={patient.id}
              onMouseDown={() => handlePatientPress(patient.id)}
              onMouseUp={handlePatientRelease}
              onMouseLeave={handlePatientRelease}
              onTouchStart={() => handlePatientPress(patient.id)}
              onTouchEnd={handlePatientRelease}
              onClick={() => handlePatientClick(patient.id)}
              className={`w-full bg-white rounded-[24px] p-5 shadow-sm hover:shadow-md text-left transition-all ${
                isSelected ? 'ring-2 ring-[#0A6659]' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src={patient.image}
                    alt={patient.name}
                    className="w-16 h-16 rounded-2xl object-cover"
                  />
                  {selectionMode && (
                    <div className="absolute -top-1 -right-1">
                      {isSelected ? (
                        <div className="w-6 h-6 bg-gradient-to-br from-[#0A6659] to-[#00D9FF] rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                          <Check size={14} className="text-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-white rounded-full border-2 border-gray-300" />
                      )}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="text-[#2D3748] whitespace-nowrap">{patient.name}</p>
                    <span className="text-[#A0AEC0] text-xs">#{patient.id}</span>
                  </div>
                  <p className="text-[#718096] text-sm mb-2">
                    {patient.age} years • {patient.condition}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-[#A0AEC0] text-xs">Last visit:</span>
                    <span className="text-[#718096] text-xs">{patient.lastVisit}</span>
                  </div>
                </div>
                {!selectionMode && (
                  <div className="flex flex-col items-end space-y-2">
                    {patient.status === 'followup' && (
                      <div className="px-3 py-1.5 bg-orange-50 text-orange-600 rounded-xl text-xs">
                        Follow-up
                      </div>
                    )}
                    <ChevronRight size={20} className="text-[#CBD5E0]" />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* WhatsApp Templates */}
      {showTemplates && (
        <WhatsAppTemplates
          selectedCount={selectedPatients.length}
          onClose={handleCloseTemplates}
          onSend={handleTemplateSelect}
        />
      )}

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-40 flex items-end">
          <div 
            className="w-full bg-white rounded-t-[32px] shadow-2xl animate-slide-up"
            style={{ maxHeight: '80vh' }}
          >
            {/* Modal Header */}
            <div className="px-5 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748]">Filter & Sort</h3>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={18} className="text-[#4A5568]" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Customize your patient list view</p>
            </div>

            {/* Modal Content */}
            <div className="px-5 py-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(80vh - 180px)' }}>
              {/* Filter by Category */}
              <div>
                <label className="text-[#2D3748] block mb-3">Filter by Category</label>
                <div className="space-y-2">
                  {[
                    { value: 'all', label: 'All Patients' },
                    { value: 'today', label: "Today's Appointments" },
                    { value: 'followup', label: 'Follow-up Required' },
                    { value: 'new', label: 'New Patients' },
                    { value: 'old', label: 'Regular Patients' }
                  ].map((category) => (
                    <button
                      key={category.value}
                      onClick={() => {
                        if (category.value === 'all') {
                          setActiveFilter(0);
                        } else if (category.value === 'today') {
                          setActiveFilter(1);
                        } else if (category.value === 'followup') {
                          setActiveFilter(2);
                        } else if (category.value === 'new') {
                          setActiveFilter(3);
                        } else {
                          // For 'old' category, we need custom logic
                          setActiveFilter(4);
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-[16px] text-left flex items-center justify-between transition-all ${
                        (activeFilter === 0 && category.value === 'all') ||
                        (activeFilter === 1 && category.value === 'today') ||
                        (activeFilter === 2 && category.value === 'followup') ||
                        (activeFilter === 3 && category.value === 'new') ||
                        (activeFilter === 4 && category.value === 'old')
                          ? 'bg-[#0A6659] text-white'
                          : 'bg-gray-50 text-[#2D3748]'
                      }`}
                    >
                      <span>{category.label}</span>
                      {((activeFilter === 0 && category.value === 'all') ||
                        (activeFilter === 1 && category.value === 'today') ||
                        (activeFilter === 2 && category.value === 'followup') ||
                        (activeFilter === 3 && category.value === 'new') ||
                        (activeFilter === 4 && category.value === 'old')) && (
                        <Check size={18} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort by */}
              <div>
                <label className="text-[#2D3748] block mb-3">Sort by</label>
                <div className="space-y-2">
                  {[
                    { value: 'date', label: 'Last Visit Date', icon: Calendar },
                    { value: 'name', label: 'Patient Name (A-Z)', icon: null },
                    { value: 'age', label: 'Age', icon: null }
                  ].map((sort) => (
                    <button
                      key={sort.value}
                      onClick={() => setSortBy(sort.value as 'name' | 'date' | 'age')}
                      className={`w-full px-4 py-3 rounded-[16px] text-left flex items-center justify-between transition-all ${
                        sortBy === sort.value
                          ? 'bg-[#0A6659] text-white'
                          : 'bg-gray-50 text-[#2D3748]'
                      }`}
                    >
                      <span>{sort.label}</span>
                      {sortBy === sort.value && <Check size={18} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setActiveFilter(0);
                    setSortBy('date');
                  }}
                  className="py-3 bg-gray-100 text-[#2D3748] rounded-[16px] hover:bg-gray-200 transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[16px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="absolute bottom-24 left-5 right-5 z-50 animate-slide-up">
          <div className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Check size={20} className="text-white" />
              </div>
              <p>Messages sent successfully!</p>
            </div>
            <button
              onClick={() => setShowSuccessToast(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}