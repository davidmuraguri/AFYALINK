import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Stethoscope, Mail, Lock, UserPlus } from 'lucide-react';

const DoctorLogin = ({ setUser, setUserType }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    specialization: '',
    experience: '',
    hospital: '',
    licenseNumber: ''
  });

  const specializations = [
    'Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 
    'Psychiatrist', 'Orthopedic', 'Gynecologist', 'Oncologist', 
    'Radiologist', 'General Physician', 'Dentist', 'Ophthalmologist'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // Simulate login
      if (formData.email && formData.password) {
        const doctorData = {
          id: 'doc_' + Date.now(),
          email: formData.email,
          name: formData.name || 'Dr. Smith',
          specialization: 'General Physician',
          role: 'doctor'
        };
        localStorage.setItem('afyalink_user', JSON.stringify(doctorData));
        localStorage.setItem('afyalink_user_type', 'doctor');
        setUser(doctorData);
        setUserType('doctor');
        toast.success('Welcome back, Doctor!');
        navigate('/doctor/dashboard');
      } else {
        toast.error('Please enter email and password');
      }
    } else {
      // Simulate registration
      if (formData.name && formData.email && formData.password && formData.specialization) {
        const doctorData = {
          id: 'doc_' + Date.now(),
          name: formData.name,
          email: formData.email,
          specialization: formData.specialization,
          experience: formData.experience,
          hospital: formData.hospital,
          licenseNumber: formData.licenseNumber,
          role: 'doctor'
        };
        localStorage.setItem('afyalink_user', JSON.stringify(doctorData));
        localStorage.setItem('afyalink_user_type', 'doctor');
        setUser(doctorData);
        setUserType('doctor');
        toast.success('Registration successful! Please login.');
        setIsLogin(true);
      } else {
        toast.error('Please fill all required fields');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        <div className="text-center mb-8">
          <Stethoscope className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">
            {isLogin ? 'Doctor Login' : 'Doctor Registration'}
          </h2>
          <p className="text-gray-600 mt-2">
            {isLogin ? 'Welcome back to AfyaLink' : 'Join our network of healthcare professionals'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Specialization *</label>
                <select
                  className="input-field"
                  value={formData.specialization}
                  onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                  required
                >
                  <option value="">Select Specialization</option>
                  {specializations.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                <input
                  type="number"
                  className="input-field"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hospital/Affiliation</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.hospital}
                  onChange={(e) => setFormData({...formData, hospital: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">License Number *</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                  required
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              <input
                type="email"
                className="input-field pl-10"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                className="input-field pl-10"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;