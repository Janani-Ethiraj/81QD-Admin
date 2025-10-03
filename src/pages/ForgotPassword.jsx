import { useState } from 'react';
import pantheonLogo from '../assets/pantheonLogo.png'
import { useNavigate } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate(); // 👈 initialize hook


  const handleSubmit = () => {
    navigate('/');
    console.log('Reset link sent to:', email);
  };

  const handleBackToLogin = () => {

    console.log('Navigate back to login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-[#0E8AAD] text-white px-4 py-3 sm:px-6">
        <div className="flex items-center">
          <div className="bg-black/20 px-3 py-2 rounded">
            <img src={pantheonLogo} alt="Pantheon Logo" className="h-6" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-8 sm:py-12 md:py-16">
        <div className="w-full max-w-md">
          {/* Forgot Password Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3">
              Forgot your password?
            </h2>
            
            <p className="text-sm text-gray-600 mb-6">
              Please write the email address you'd like your password reset information sent to
            </p>

            <div className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Example@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E8AAD] focus:border-transparent transition"
                />
              </div>

              {/* Reset Link Button */}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-[#0E8AAD] hover:bg-[#0c7a9a] text-white font-semibold py-3 px-4 rounded-md transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Reset Link
              </button>

              {/* Back to Login Link */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="text-sm text-[#0E8AAD] hover:text-[#0c7a9a] font-medium transition"
                >
                  Back To Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}