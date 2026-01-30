import { ArrowLeft, Mic, Sparkles, Plus, Calendar, Save, Pill, X, Clock, Printer, FileText } from 'lucide-react';
import { useState } from 'react';

interface TreatmentProps {
  onNavigate: (screen: string) => void;
}

interface Medicine {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  color: string;
}

export function Treatment({ onNavigate }: TreatmentProps) {
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: 1,
      name: 'Paracetamol 500mg',
      dosage: '500mg',
      frequency: '1-0-1 after meals',
      duration: '5 days',
      color: 'emerald'
    },
    {
      id: 2,
      name: 'Cetirizine 10mg',
      dosage: '10mg',
      frequency: '0-0-1 before bed',
      duration: '3 days',
      color: 'blue'
    }
  ]);

  const [showAddMedicine, setShowAddMedicine] = useState(false);
  const [showChangeAppointment, setShowChangeAppointment] = useState(false);
  const [showPrescription, setShowPrescription] = useState(false);

  // Add Medicine Form State
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    dosage: '',
    morning: '0',
    afternoon: '0',
    night: '0',
    timing: 'after meals',
    duration: ''
  });

  // Appointment State
  const [appointment, setAppointment] = useState({
    date: 'Dec 15, 2025',
    time: '10:00 AM'
  });

  const [tempAppointment, setTempAppointment] = useState({
    date: '2025-12-15',
    time: '10:00'
  });

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.dosage && newMedicine.duration) {
      const frequency = `${newMedicine.morning}-${newMedicine.afternoon}-${newMedicine.night} ${newMedicine.timing}`;
      const colors = ['emerald', 'blue', 'purple', 'rose', 'amber'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const medicine: Medicine = {
        id: Date.now(),
        name: `${newMedicine.name} ${newMedicine.dosage}`,
        dosage: newMedicine.dosage,
        frequency: frequency,
        duration: `${newMedicine.duration} days`,
        color: randomColor
      };

      setMedicines([...medicines, medicine]);
      setShowAddMedicine(false);
      setNewMedicine({
        name: '',
        dosage: '',
        morning: '0',
        afternoon: '0',
        night: '0',
        timing: 'after meals',
        duration: ''
      });
    }
  };

  const handleRemoveMedicine = (id: number) => {
    setMedicines(medicines.filter(med => med.id !== id));
  };

  const handleSaveAppointment = () => {
    const date = new Date(tempAppointment.date);
    const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    const [hours, minutes] = tempAppointment.time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    const formattedTime = `${displayHour}:${minutes} ${ampm}`;

    setAppointment({
      date: formattedDate,
      time: formattedTime
    });
    setShowChangeAppointment(false);
  };

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string } } = {
      emerald: { bg: 'bg-emerald-50', text: 'text-[#0A6659]' },
      blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
      rose: { bg: 'bg-rose-50', text: 'text-rose-600' },
      amber: { bg: 'bg-amber-50', text: 'text-amber-600' }
    };
    return colorMap[color] || colorMap.emerald;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] relative">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('history')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">Treatment Plan</h2>
              <p className="text-[#718096] text-sm">Rajesh Kumar • 45 yrs</p>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop"
            alt="Patient"
            className="w-11 h-11 rounded-full object-cover"
          />
        </div>
      </div>

      {/* AI Summary */}
      <div className="px-5 py-6">
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-[24px] p-5 border-2 border-emerald-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-[#0A6659] to-[#085448] rounded-xl flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <p className="text-[#2D3748]">AI Summary</p>
              <p className="text-[#718096] text-xs">Generated from patient history</p>
            </div>
          </div>
          <p className="text-[#4A5568] text-sm leading-relaxed">
            Patient shows symptoms of viral fever. Blood pressure and vitals are normal. Recommend rest, hydration, and symptomatic treatment. Follow-up in 3 days if symptoms persist.
          </p>
        </div>
      </div>

      {/* Vitals */}
      <div className="px-5 mb-4">
        <label className="text-[#2D3748] mb-3 block">Vitals</label>
        <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
          <textarea
            placeholder="Enter vital signs (BP, Temp, Pulse, etc.)..."
            className="w-full p-5 text-[#2D3748] placeholder:text-[#A0AEC0] border-0 focus:outline-none focus:ring-2 focus:ring-emerald-200 min-h-[100px] resize-none"
          />
        </div>
      </div>

      {/* Observation */}
      <div className="px-5 mb-4">
        <label className="text-[#2D3748] mb-3 block">Observation</label>
        <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
          <textarea
            placeholder="Record your observations and examination findings..."
            className="w-full p-5 text-[#2D3748] placeholder:text-[#A0AEC0] border-0 focus:outline-none focus:ring-2 focus:ring-emerald-200 min-h-[120px] resize-none"
          />
          <div className="px-5 pb-4 flex justify-end space-x-2">
            <button className="w-10 h-10 bg-emerald-50 text-[#0A6659] rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
              <Mic size={18} />
            </button>
            <button className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-100 transition-colors">
              <Sparkles size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Treatment */}
      <div className="px-5 mb-4">
        <label className="text-[#2D3748] mb-3 block">Treatment & Advice</label>
        <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
          <textarea
            placeholder="Treatment plan and medical advice..."
            className="w-full p-5 text-[#2D3748] placeholder:text-[#A0AEC0] border-0 focus:outline-none min-h-[100px] resize-none"
          />
          <div className="px-5 pb-4 flex justify-end space-x-2">
            <button className="w-10 h-10 bg-emerald-50 text-[#0A6659] rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
              <Mic size={18} />
            </button>
            <button className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-100 transition-colors">
              <Sparkles size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Prescription */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <label className="text-[#2D3748]">Prescription</label>
          <button 
            onClick={() => setShowAddMedicine(true)}
            className="bg-[#0A6659] text-white px-4 py-2 rounded-xl text-sm flex items-center space-x-1.5 hover:bg-[#085448] active:scale-95 transition-all shadow-sm"
          >
            <Plus size={16} />
            <span>Add Medicine</span>
          </button>
        </div>

        <div className="space-y-3">
          {medicines.map((medicine) => {
            const colors = getColorClasses(medicine.color);
            return (
              <div key={medicine.id} className="bg-white rounded-[20px] p-4 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${colors.bg} rounded-xl flex items-center justify-center`}>
                      <Pill size={18} className={colors.text} />
                    </div>
                    <div>
                      <p className="text-[#2D3748] text-sm mb-1">{medicine.name}</p>
                      <p className="text-[#718096] text-xs">{medicine.frequency}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleRemoveMedicine(medicine.id)}
                    className="text-red-400 text-xs hover:text-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
                <div className={`${colors.bg} rounded-xl px-3 py-2`}>
                  <p className={`${colors.text} text-xs`}>Duration: {medicine.duration}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next Visit */}
      <div className="px-5 mb-4">
        <label className="text-[#2D3748] mb-3 block">Next Visit</label>
        <div className="w-full bg-white rounded-[20px] p-5 shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center">
              <Calendar size={20} className="text-[#0A6659]" />
            </div>
            <div className="text-left">
              <p className="text-[#2D3748] text-sm mb-1">Schedule Follow-up</p>
              <p className="text-[#718096] text-xs">{appointment.date} • {appointment.time}</p>
            </div>
          </div>
          <button 
            onClick={() => setShowChangeAppointment(true)}
            className="bg-[#0A6659] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#085448] active:scale-95 transition-all shadow-sm"
          >
            Change
          </button>
        </div>
      </div>

      {/* Charges */}
      <div className="px-5 mb-6">
        <label className="text-[#2D3748] mb-3 block">Charges</label>
        <div className="bg-white rounded-[20px] p-5 shadow-sm">
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#718096]">Consultation Fee</span>
              <span className="text-[#2D3748]">₹500</span>
            </div>
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[#2D3748]">Total Amount</span>
              <span className="text-[#0A6659]">₹500</span>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="flex-1 bg-[#0A6659] text-white py-3 rounded-xl text-sm">UPI</button>
            <button className="flex-1 bg-gray-100 text-[#718096] py-3 rounded-xl text-sm">Cash</button>
            <button className="flex-1 bg-gray-100 text-[#718096] py-3 rounded-xl text-sm">Card</button>
          </div>
        </div>
      </div>

      {/* Save & Print Button */}
      <div className="px-5 pb-8">
        <button
          onClick={() => onNavigate('prescription')}
          className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[24px] shadow-[0_8px_32px_rgba(10,102,89,0.3)] hover:shadow-[0_12px_48px_rgba(10,102,89,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
        >
          <Printer size={20} />
          <span>Save & Print</span>
        </button>
      </div>

      {/* Add Medicine Modal */}
      {showAddMedicine && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowAddMedicine(false)}
        >
          <div 
            className="bg-white rounded-t-[32px] w-full max-h-[85vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="sticky top-0 bg-white px-5 pt-4 pb-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[#2D3748]">Add Medicine</h3>
                  <p className="text-[#718096] text-sm mt-1">Enter medicine details</p>
                </div>
                <button
                  onClick={() => setShowAddMedicine(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <X size={20} className="text-[#4A5568]" />
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="px-5 pt-5 pb-8 space-y-5 overflow-y-auto max-h-[calc(85vh-140px)]">
              {/* Medicine Name */}
              <div>
                <label className="text-[#2D3748] text-sm mb-2 block">Medicine Name</label>
                <input
                  type="text"
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                  placeholder="e.g., Paracetamol"
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] placeholder:text-[#A0AEC0] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Dosage */}
              <div>
                <label className="text-[#2D3748] text-sm mb-2 block">Dosage</label>
                <input
                  type="text"
                  value={newMedicine.dosage}
                  onChange={(e) => setNewMedicine({ ...newMedicine, dosage: e.target.value })}
                  placeholder="e.g., 500mg"
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] placeholder:text-[#A0AEC0] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Frequency */}
              <div>
                <label className="text-[#2D3748] text-sm mb-3 block">Frequency (Morning-Afternoon-Night)</label>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <p className="text-xs text-[#718096] mb-2 text-center">Morning</p>
                    <input
                      type="number"
                      min="0"
                      max="9"
                      value={newMedicine.morning}
                      onChange={(e) => setNewMedicine({ ...newMedicine, morning: e.target.value })}
                      className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] text-center focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-[#718096] mb-2 text-center">Afternoon</p>
                    <input
                      type="number"
                      min="0"
                      max="9"
                      value={newMedicine.afternoon}
                      onChange={(e) => setNewMedicine({ ...newMedicine, afternoon: e.target.value })}
                      className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] text-center focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-[#718096] mb-2 text-center">Night</p>
                    <input
                      type="number"
                      min="0"
                      max="9"
                      value={newMedicine.night}
                      onChange={(e) => setNewMedicine({ ...newMedicine, night: e.target.value })}
                      className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] text-center focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Timing */}
              <div>
                <label className="text-[#2D3748] text-sm mb-2 block">Timing</label>
                <select
                  value={newMedicine.timing}
                  onChange={(e) => setNewMedicine({ ...newMedicine, timing: e.target.value })}
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] focus:outline-none focus:border-[#0A6659] transition-colors"
                >
                  <option value="before meals">Before meals</option>
                  <option value="after meals">After meals</option>
                  <option value="with meals">With meals</option>
                  <option value="empty stomach">Empty stomach</option>
                  <option value="before bed">Before bed</option>
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="text-[#2D3748] text-sm mb-2 block">Duration (days)</label>
                <input
                  type="number"
                  min="1"
                  value={newMedicine.duration}
                  onChange={(e) => setNewMedicine({ ...newMedicine, duration: e.target.value })}
                  placeholder="e.g., 5"
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] placeholder:text-[#A0AEC0] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  onClick={() => setShowAddMedicine(false)}
                  className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px] hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMedicine}
                  className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!newMedicine.name || !newMedicine.dosage || !newMedicine.duration}
                >
                  Add Medicine
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Appointment Modal */}
      {showChangeAppointment && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowChangeAppointment(false)}
        >
          <div 
            className="bg-white rounded-t-[32px] w-full max-h-[70vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="sticky top-0 bg-white px-5 pt-4 pb-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[#2D3748]">Change Appointment</h3>
                  <p className="text-[#718096] text-sm mt-1">Select new date and time</p>
                </div>
                <button
                  onClick={() => setShowChangeAppointment(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <X size={20} className="text-[#4A5568]" />
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="px-5 pt-6 pb-8 space-y-5">
              {/* Date */}
              <div>
                <label className="text-[#2D3748] text-sm mb-3 block flex items-center space-x-2">
                  <Calendar size={16} className="text-[#0A6659]" />
                  <span>Date</span>
                </label>
                <input
                  type="date"
                  value={tempAppointment.date}
                  onChange={(e) => setTempAppointment({ ...tempAppointment, date: e.target.value })}
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Time */}
              <div>
                <label className="text-[#2D3748] text-sm mb-3 block flex items-center space-x-2">
                  <Clock size={16} className="text-[#0A6659]" />
                  <span>Time</span>
                </label>
                <input
                  type="time"
                  value={tempAppointment.time}
                  onChange={(e) => setTempAppointment({ ...tempAppointment, time: e.target.value })}
                  className="w-full bg-white border-2 border-gray-200 rounded-[16px] px-4 py-3 text-[#2D3748] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <button
                  onClick={() => setShowChangeAppointment(false)}
                  className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px] hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAppointment}
                  className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Prescription Letterhead Modal */}
      {showPrescription && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowPrescription(false)}
        >
          <div 
            className="bg-white rounded-t-[32px] w-full max-h-[90vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] px-5 pt-5 pb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white">Prescription</h3>
                <button
                  onClick={() => setShowPrescription(false)}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>
            </div>

            {/* Prescription Content - Scrollable */}
            <div className="px-5 pt-6 pb-6 overflow-y-auto max-h-[calc(90vh-200px)] bg-white">
              {/* Letterhead */}
              <div className="border-b-2 border-[#0A6659] pb-4 mb-5">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-[#0A6659] mb-1">Dr. Rajesh Mehta</h2>
                    <p className="text-[#718096] text-sm">MBBS, MD (General Medicine)</p>
                    <p className="text-[#718096] text-sm">Reg. No: MH-2023-12345</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0A6659] to-[#0D8B7A] rounded-full flex items-center justify-center">
                    <FileText size={32} className="text-white" />
                  </div>
                </div>
                <div className="text-[#718096] text-sm mt-3">
                  <p>Mehta Clinic, Shop No. 12, Ground Floor</p>
                  <p>Green Park, Mumbai - 400001</p>
                  <p>Phone: +91 98765 43210 | Email: dr.mehta@clinic.com</p>
                </div>
              </div>

              {/* Patient Details */}
              <div className="bg-emerald-50 rounded-[16px] p-4 mb-5">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Patient Name</p>
                    <p className="text-[#2D3748]">Rajesh Kumar</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Age / Gender</p>
                    <p className="text-[#2D3748]">45 yrs / Male</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Date</p>
                    <p className="text-[#2D3748]">Jan 5, 2026</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Patient ID</p>
                    <p className="text-[#2D3748]">#P12345</p>
                  </div>
                </div>
              </div>

              {/* Chief Complaints */}
              <div className="mb-5">
                <h4 className="text-[#0A6659] mb-2 flex items-center space-x-2">
                  <span className="w-1.5 h-5 bg-[#0A6659] rounded-full" />
                  <span>Chief Complaints</span>
                </h4>
                <p className="text-[#2D3748] text-sm leading-relaxed ml-3.5">
                  Patient shows symptoms of viral fever. Blood pressure and vitals are normal.
                </p>
              </div>

              {/* Diagnosis */}
              <div className="mb-5">
                <h4 className="text-[#0A6659] mb-2 flex items-center space-x-2">
                  <span className="w-1.5 h-5 bg-[#0A6659] rounded-full" />
                  <span>Diagnosis</span>
                </h4>
                <p className="text-[#2D3748] text-sm leading-relaxed ml-3.5">
                  Viral Fever
                </p>
              </div>

              {/* Treatment & Advice */}
              <div className="mb-5">
                <h4 className="text-[#0A6659] mb-2 flex items-center space-x-2">
                  <span className="w-1.5 h-5 bg-[#0A6659] rounded-full" />
                  <span>Treatment & Advice</span>
                </h4>
                <p className="text-[#2D3748] text-sm leading-relaxed ml-3.5">
                  Recommend rest, hydration, and symptomatic treatment. Avoid cold beverages and take adequate rest.
                </p>
              </div>

              {/* Prescription */}
              <div className="mb-5">
                <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
                  <span className="w-1.5 h-5 bg-[#0A6659] rounded-full" />
                  <span>℞ Prescription</span>
                </h4>
                <div className="ml-3.5 space-y-3">
                  {medicines.map((medicine, index) => (
                    <div key={medicine.id} className="border-l-2 border-emerald-200 pl-4 py-2">
                      <p className="text-[#2D3748] text-sm mb-1">
                        {index + 1}. {medicine.name}
                      </p>
                      <p className="text-[#718096] text-xs mb-1">
                        Dosage: {medicine.frequency}
                      </p>
                      <p className="text-[#718096] text-xs">
                        Duration: {medicine.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Visit */}
              <div className="mb-5">
                <h4 className="text-[#0A6659] mb-2 flex items-center space-x-2">
                  <span className="w-1.5 h-5 bg-[#0A6659] rounded-full" />
                  <span>Next Visit</span>
                </h4>
                <p className="text-[#2D3748] text-sm ml-3.5">
                  {appointment.date} at {appointment.time}
                </p>
              </div>

              {/* Signature */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-end">
                  <div className="text-right">
                    <div className="mb-8">
                      <div className="text-3xl text-[#0A6659] italic mb-2">Dr. Rajesh Mehta</div>
                    </div>
                    <p className="text-[#2D3748] text-sm">Dr. Rajesh Mehta</p>
                    <p className="text-[#718096] text-xs">MBBS, MD (General Medicine)</p>
                    <p className="text-[#718096] text-xs mt-1">Reg. No: MH-2023-12345</p>
                  </div>
                </div>
              </div>

              {/* Footer Note */}
              <div className="mt-6 p-3 bg-gray-50 rounded-[12px] text-center">
                <p className="text-[#718096] text-xs">
                  This is a computer-generated prescription and is valid without signature
                </p>
              </div>
            </div>

            {/* Submit Button - Sticky at bottom */}
            <div className="sticky bottom-0 bg-white px-5 py-4 border-t border-gray-100 shadow-lg">
              <button
                onClick={() => {
                  setShowPrescription(false);
                  onNavigate('dashboard');
                }}
                className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[24px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                Submit & Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}