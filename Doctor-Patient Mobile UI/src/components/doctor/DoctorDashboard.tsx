import { Search, Bell, ChevronRight, Clock, MapPin, Phone, IndianRupee, GripVertical } from 'lucide-react';
import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface DoctorDashboardProps {
  onNavigate: (screen: string) => void;
}

interface CheckedInPatient {
  id: number;
  name: string;
  age: number;
  case: string;
  image: string;
  status: string;
  waitTime: string;
}

interface DraggablePatientProps {
  patient: CheckedInPatient;
  index: number;
  movePatient: (dragIndex: number, hoverIndex: number) => void;
  onNavigate: (screen: string) => void;
}

const DraggablePatient = ({ patient, index, movePatient, onNavigate }: DraggablePatientProps) => {
  const [{ isDragging }, drag, preview] = useDrag({
    type: 'patient',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'patient',
    hover: (item: { index: number }) => {
      if (item.index !== index) {
        movePatient(item.index, index);
        item.index = index;
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={(node) => preview(drop(node))}
      className={`transition-all duration-200 ${
        isDragging ? 'opacity-40 scale-95' : 'opacity-100'
      } ${isOver ? 'scale-[1.02]' : ''}`}
    >
      <button
        onClick={() => onNavigate('history')}
        className={`w-full bg-white rounded-[24px] p-5 shadow-sm hover:shadow-md text-left transition-all relative`}
      >
        {/* Priority Badge */}
        

        {/* Drag Handle */}
        <div
          ref={drag}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-4 right-4 w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center cursor-move hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          <GripVertical size={18} className="text-[#718096]" />
        </div>

        <div className="flex items-center space-x-4 pr-10">
          <div className="relative">
            <img
              src={patient.image}
              alt={patient.name}
              className="w-16 h-16 rounded-2xl object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
          </div>
          <div className="flex-1">
            <p className="text-[#2D3748] mb-1">{patient.name}</p>
            <p className="text-[#718096] text-sm mb-2">{patient.age} years • {patient.case}</p>
            <div className="flex items-center space-x-2">
              <Clock size={14} className="text-[#0A6659]" />
              <span className="text-[#0A6659] text-xs">Waiting {patient.waitTime}</span>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mt-3 flex items-center justify-between">
          <div className="px-3 py-1.5 bg-emerald-50 text-[#0A6659] rounded-xl text-xs font-semibold">
            Ready
          </div>
          <ChevronRight size={18} className="text-[#CBD5E0]" />
        </div>
      </button>
    </div>
  );
};

export function DoctorDashboard({ onNavigate }: DoctorDashboardProps) {
  const [isAvailable, setIsAvailable] = useState(true);
  
  const [checkedInPatients, setCheckedInPatients] = useState<CheckedInPatient[]>([
    {
      id: 1,
      name: 'Priya Sharma',
      age: 32,
      case: 'Fever & Cold',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      status: 'checked-in',
      waitTime: '5 min'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      age: 45,
      case: 'Regular Checkup',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'checked-in',
      waitTime: '10 min'
    },
    {
      id: 3,
      name: 'Amit Patel',
      age: 58,
      case: 'Blood Pressure',
      image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      status: 'checked-in',
      waitTime: '15 min'
    },
    {
      id: 4,
      name: 'Neha Gupta',
      age: 29,
      case: 'Skin Allergy',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      status: 'checked-in',
      waitTime: '20 min'
    },
    {
      id: 5,
      name: 'Arjun Malhotra',
      age: 41,
      case: 'Diabetes Follow-up',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      status: 'checked-in',
      waitTime: '25 min'
    },
  ]);

  const movePatient = (dragIndex: number, hoverIndex: number) => {
    const updatedPatients = [...checkedInPatients];
    const [removed] = updatedPatients.splice(dragIndex, 1);
    updatedPatients.splice(hoverIndex, 0, removed);
    setCheckedInPatients(updatedPatients);
  };

  const recentPatients = [
    {
      id: 1,
      name: 'Priya Sharma',
      age: 32,
      case: 'Fever & Cold',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      age: 45,
      case: 'Regular Checkup',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    },
    {
      id: 3,
      name: 'Amit Patel',
      age: 58,
      case: 'Blood Pressure',
      image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      age: 28,
      case: 'Thyroid',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      age: 38,
      case: 'Diabetes',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    },
    {
      id: 6,
      name: 'Kavya Iyer',
      age: 24,
      case: 'Migraine',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
    },
  ];

  const upcomingAppointment = {
    patientName: 'Sneha Reddy',
    patientImage: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
    time: '11:00 AM',
    date: 'Today, Dec 8',
    type: 'Follow-up',
    mode: 'In-person',
    location: 'Mehta Medical Center',
    age: 28
  };

  const paymentData = [
    { time: '9AM', amount: 50 },
    { time: '10AM', amount: 75 },
    { time: '11AM', amount: 60 },
    { time: '12PM', amount: 90 },
    { time: '1PM', amount: 70 },
    { time: '2PM', amount: 85 },
  ];

  const maxAmount = Math.max(...paymentData.map(d => d.amount));

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20 relative">
      {/* Header */}
      <div className="px-5 pt-16 pb-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <button onClick={() => onNavigate('profile')}>
              <img
                src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop"
                alt="Doctor"
                className="w-11 h-11 rounded-full object-cover"
              />
            </button>
            <div>
              <h1 className="text-[#2D3748] mb-1 text-[24px] m-[0px]">Hello, Dr. Mehta!</h1>
              <p className="text-[#718096]">Have a great day at work</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('notifications')}
            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-sm"
          >
            <Bell size={20} className="text-[#4A5568]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
          <input
            type="text"
            placeholder="Search Patient"
            className="w-full bg-white rounded-2xl pl-12 pr-4 py-4 text-[#2D3748] placeholder:text-[#A0AEC0] shadow-sm border-0 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>

        {/* Availability Toggle */}
        <div className="mt-4 bg-white rounded-[24px] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[#2D3748] font-semibold mb-1">Availability Status</p>
              <p className="text-[#718096] text-sm">
                {isAvailable 
                  ? 'Accepting new appointments' 
                  : 'Not accepting appointments today'}
              </p>
            </div>
            <button
              onClick={() => setIsAvailable(!isAvailable)}
              className={`relative w-14 h-8 rounded-full transition-all ${
                isAvailable 
                  ? 'bg-gradient-to-r from-[#0A6659] to-[#0D8B7A]' 
                  : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                  isAvailable ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>
          
          {!isAvailable && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2 px-3 py-2 bg-orange-50 rounded-xl">
                <div className="w-2 h-2 bg-orange-500 rounded-full" />
                <p className="text-orange-700 text-sm">Patients cannot book appointments while you're unavailable</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Appointment Card */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#2D3748]">Next Appointment</h2>
          <button
            onClick={() => onNavigate('appointments')}
            className="text-[#0A6659] text-sm flex items-center space-x-1"
          >
            <span>See all</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div
          className="w-full bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[28px] p-6 shadow-lg"
        >
          <div className="flex items-start justify-between mb-4">
            <button
              onClick={() => onNavigate('history')}
              className="flex items-center space-x-4 flex-1 text-left"
            >
              <img
                src={upcomingAppointment.patientImage}
                alt={upcomingAppointment.patientName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30"
              />
              <div>
                <p className="text-white mb-1">{upcomingAppointment.patientName}</p>
                <p className="text-white/80 text-sm">{upcomingAppointment.age} years • {upcomingAppointment.type}</p>
              </div>
            </button>
            <div className="flex space-x-2">
              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                <Phone size={18} className="text-white" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-white/90" />
                <span className="text-white text-sm">{upcomingAppointment.time}</span>
              </div>
              
            </div>
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
              <span className="text-white text-sm whitespace-nowrap">{upcomingAppointment.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Checked-In Patients */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[#2D3748] mb-1">Checked-In Patients</h2>
            <p className="text-[#718096] text-sm">{checkedInPatients.length} patients waiting</p>
          </div>
        </div>

        {/* Drag Info Banner */}
        

        <DndProvider backend={HTML5Backend}>
          <div className="space-y-3">
            {checkedInPatients.map((patient, index) => {
              return (
                <DraggablePatient
                  key={patient.id}
                  patient={patient}
                  index={index}
                  movePatient={movePatient}
                  onNavigate={onNavigate}
                />
              );
            })}
          </div>
        </DndProvider>
      </div>

      {/* My Recent Patients */}
      

      {/* Today's Payment */}
      <div className="px-5 pb-2">
        <h2 className="text-[#2D3748] mb-4">Today&apos;s Payment</h2>
        <div className="bg-white rounded-[24px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#718096] text-sm mb-1">Total Earned Today</p>
              <h3 className="text-[#2D3748]">₹4,320</h3>
            </div>
            <div className="w-12 h-12 bg-[#0A6659]/10 rounded-2xl flex items-center justify-center">
              <IndianRupee size={24} className="text-[#0A6659]" />
            </div>
          </div>

          {/* Payment Graph */}
          <div className="relative h-32 flex items-end justify-between space-x-2">
            {paymentData.map((data, index) => {
              const height = (data.amount / maxAmount) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center space-y-2">
                  <div className="w-full flex items-end justify-center" style={{ height: '96px' }}>
                    <div
                      className="w-full bg-gradient-to-t from-[#0A6659] to-[#0A6659]/60 rounded-t-lg relative group cursor-pointer transition-all hover:opacity-80"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-[#2D3748] text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          ₹{data.amount * 10}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#718096] text-xs">{data.time}</p>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => onNavigate('payments')}
            className="w-full mt-6 text-[#0A6659] text-sm py-3 bg-emerald-50 rounded-xl"
          >
            View All Payments
          </button>
        </div>
      </div>
    </div>
  );
}