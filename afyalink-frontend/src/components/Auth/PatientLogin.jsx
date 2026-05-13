import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import toast from 'react-hot-toast';
import { Activity } from 'lucide-react';

const PatientLogin = ({ setUser, setUserType }) => {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);

      const patientData = {
        id: decoded.sub,
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        role: 'patient'
      };

      // Save locally
      localStorage.setItem('afyalink_user', JSON.stringify(patientData));
      localStorage.setItem('afyalink_user_type', 'patient');

      setUser(patientData);
      setUserType('patient');

      // Send to backend
      await fetch("http://localhost:5000/api/auth/firebase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(patientData)
      });

      toast.success(`Welcome ${decoded.name}!`);
      navigate('/patient/dashboard');

    } catch (error) {
      console.error(error);
      toast.error("Login failed");
    }
  };

  const handleGoogleError = () => {
    toast.error('Google login failed. Please try again.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        <div className="text-center mb-8">
          <Activity className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">Patient Login</h2>
          <p className="text-gray-600 mt-2">Login with Google to access AfyaLink</p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-2">Why login with Google?</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✓ Quick and secure access</li>
              <li>✓ Find best doctors for your condition</li>
              <li>✓ Chat with healthcare providers</li>
              <li>✓ Book video calls easily</li>
            </ul>
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
              theme="outline"
              size="large"
              text="continue_with"
              shape="rectangular"
              logo_alignment="center"
            />
          </div>

          <div className="text-center text-sm text-gray-500">
            <p>By continuing, you agree to AfyaLink's Terms of Service and Privacy Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientLogin;