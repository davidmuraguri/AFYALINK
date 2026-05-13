import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import DoctorLogin from './components/Auth/DoctorLogin';
import PatientLogin from './components/Auth/PatientLogin';
import DoctorDashboard from './components/Dashboard/DoctorDashboard';
import PatientDashboard from './components/Dashboard/PatientDashboard';
import PrivateRoute from './components/Auth/PrivateRoute';

function App() {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('afyalink_user');
    const storedType = localStorage.getItem('afyalink_user_type');
    if (storedUser && storedType) {
      setUser(JSON.parse(storedUser));
      setUserType(storedType);
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={
            <div className="flex flex-col items-center justify-center min-h-screen">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-blue-600 mb-4">AfyaLink</h1>
                <p className="text-xl text-gray-600 mb-8">Connect with the best doctors for your health</p>
                <div className="space-x-4">
                  <button onClick={() => window.location.href = '/doctor/login'} 
                    className="btn-primary text-lg">
                    Doctor Login
                  </button>
                  <button onClick={() => window.location.href = '/patient/login'} 
                    className="btn-primary text-lg bg-green-600 hover:bg-green-700">
                    Patient Login
                  </button>
                </div>
              </div>
            </div>
          } />
          
          <Route path="/doctor/login" element={<DoctorLogin setUser={setUser} setUserType={setUserType} />} />
          <Route path="/patient/login" element={<PatientLogin setUser={setUser} setUserType={setUserType} />} />
          
          <Route path="/doctor/dashboard" element={
            <PrivateRoute user={user} userType={userType} requiredType="doctor">
              <DoctorDashboard user={user} />
            </PrivateRoute>
          } />
          
          <Route path="/patient/dashboard" element={
            <PrivateRoute user={user} userType={userType} requiredType="patient">
              <PatientDashboard user={user} />
            </PrivateRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;