import React, { useState } from 'react';
import { Search, MessageCircle, Calendar, User, LogOut, Star, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ChatInterface from '../Chat/ChatInterface';
import BookCall from '../Booking/BookCall';

const PatientDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const doctors = [
    { 
      id: 1, 
      name: 'Dr. Sarah Johnson', 
      specialization: 'Cardiologist', 
      experience: '12 years',
      rating: 4.8,
      price: 50,
      availability: 'Today',
      image: 'https://via.placeholder.com/80'
    },
    { 
      id: 2, 
      name: 'Dr. Michael Chen', 
      specialization: 'Neurologist', 
      experience: '15 years',
      rating: 4.9,
      price: 65,
      availability: 'Tomorrow',
      image: 'https://via.placeholder.com/80'
    },
    { 
      id: 3, 
      name: 'Dr. Emily Davis', 
      specialization: 'Pediatrician', 
      experience: '8 years',
      rating: 4.7,
      price: 45,
      availability: 'Today',
      image: 'https://via.placeholder.com/80'
    },
    { 
      id: 4, 
      name: 'Dr. James Wilson', 
      specialization: 'Dermatologist', 
      experience: '10 years',
      rating: 4.8,
      price: 55,
      availability: 'Wed, 2 PM',
      image: 'https://via.placeholder.com/80'
    },
  ];

  const filteredDoctors = doctors.filter(doctor =>
    doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('afyalink_user');
    localStorage.removeItem('afyalink_user_type');
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src={user?.picture || 'https://via.placeholder.com/40'} alt="Profile" className="w-10 h-10 rounded-full" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Hello, {user?.name || 'Patient'}</h1>
                <p className="text-gray-600">Find the best care for your health</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {['search', 'chat', 'appointments'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedDoctor(null);
                  setShowBooking(false);
                }}
                className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab === 'search' && <Search className="w-5 h-5 inline mr-2" />}
                {tab === 'chat' && <MessageCircle className="w-5 h-5 inline mr-2" />}
                {tab === 'appointments' && <Calendar className="w-5 h-5 inline mr-2" />}
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'search' && (
          <>
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by disease (e.g., Heart, Brain, Skin) or doctor name..."
                  className="input-field pl-10 py-3 text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">Find specialists for your specific condition</p>
            </div>

            <div className="space-y-4">
              {filteredDoctors.map(doctor => (
                <div key={doctor.id} className="card hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <img src={doctor.image} alt={doctor.name} className="w-20 h-20 rounded-full object-cover" />
                      <div>
                        <h3 className="text-xl font-semibold">{doctor.name}</h3>
                        <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span>⭐ {doctor.rating}</span>
                          <span>📅 {doctor.experience} exp</span>
                          <span>💰 ${doctor.price}/session</span>
                        </div>
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                            Available {doctor.availability}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setSelectedDoctor(doctor);
                          setActiveTab('chat');
                        }}
                        className="btn-secondary flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedDoctor(doctor);
                          setShowBooking(true);
                        }}
                        className="btn-primary flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4" />
                        Book Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {showBooking && selectedDoctor && (
              <BookCall 
                doctor={selectedDoctor} 
                patient={user}
                onClose={() => setShowBooking(false)}
              />
            )}
          </>
        )}

        {activeTab === 'chat' && (
          <ChatInterface user={user} userType="patient" selectedDoctor={selectedDoctor} />
        )}

        {activeTab === 'appointments' && (
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Your Appointments</h3>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Dr. Sarah Johnson</h4>
                    <p className="text-sm text-gray-600">Cardiologist</p>
                    <p className="text-sm mt-2">📅 Today at 2:00 PM</p>
                    <p className="text-sm">💻 Video Call</p>
                  </div>
                  <button className="btn-primary text-sm">Join Call</button>
                </div>
              </div>
              <div className="p-4 border rounded-lg bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">Dr. Michael Chen</h4>
                    <p className="text-sm text-gray-600">Neurologist</p>
                    <p className="text-sm mt-2">📅 Tomorrow at 11:00 AM</p>
                    <p className="text-sm">💻 Video Call</p>
                  </div>
                  <button className="btn-secondary text-sm">Reschedule</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;