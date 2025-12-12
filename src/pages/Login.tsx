// src/pages/Login.tsx - CREATE THIS FILE
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Mail, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Input from '../components/common/Input/Input';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch } = useAuth();
  const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const user = loginType === 'admin' 
        ? {
            id: '1',
            name: 'Dr. Sarah Johnson',
            email: 'admin@healthbook.com',
            role: 'ADMIN' as const,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
          }
        : {
            id: '2',
            name: 'John Patient',
            email: 'patient@example.com',
            role: 'USER' as const,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Patient',
          };

      dispatch({ type: 'LOGIN', payload: user });
      
      // Redirect based on role
      if (loginType === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = (type: 'user' | 'admin') => {
    setLoginType(type);
    const user = type === 'admin' 
      ? {
          id: '1',
          name: 'Dr. Sarah Johnson',
          email: 'admin@healthbook.com',
          role: 'ADMIN' as const,
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
        }
      : {
          id: '2',
          name: 'John Patient',
          email: 'patient@example.com',
          role: 'USER' as const,
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Patient',
        };

    dispatch({ type: 'LOGIN', payload: user });
    
    // Redirect based on role
    if (type === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-100 flex items-center justify-center p-4">
      <div className="absolute top-4 left-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-secondary-600 hover:text-primary-600"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>
      </div>

      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">
            Welcome to HealthBook
          </h1>
          <p className="text-secondary-600 text-lg">
            Book appointments with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Card */}
          <Card className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-secondary-900 mb-2">
                Login to your account
              </h2>
              <p className="text-secondary-600">
                Choose your account type to continue
              </p>
            </div>

            {/* Account Type Selection */}
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setLoginType('user')}
                className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                  loginType === 'user'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-secondary-200 hover:border-secondary-300'
                }`}
              >
                <User className="w-6 h-6 mx-auto mb-2 text-secondary-600" />
                <div className="font-medium">Patient</div>
                <div className="text-sm text-secondary-500">Book appointments</div>
              </button>
              
              <button
                onClick={() => setLoginType('admin')}
                className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                  loginType === 'admin'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-secondary-200 hover:border-secondary-300'
                }`}
              >
                <Lock className="w-6 h-6 mx-auto mb-2 text-secondary-600" />
                <div className="font-medium">Doctor/Admin</div>
                <div className="text-sm text-secondary-500">Manage appointments</div>
              </button>
            </div>

            {/* Demo Login Buttons */}
            <div className="space-y-4 mb-6">
              <Button
                variant="primary"
                fullWidth
                onClick={() => handleDemoLogin('user')}
                icon={<User className="w-4 h-4" />}
              >
                Quick Patient Login
              </Button>
              
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleDemoLogin('admin')}
                icon={<Lock className="w-4 h-4" />}
              >
                Quick Admin Login
              </Button>
            </div>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-secondary-200"></div>
              <span className="mx-4 text-secondary-500 text-sm">Or continue with</span>
              <div className="flex-grow border-t border-secondary-200"></div>
            </div>

            {/* Demo Credentials */}
            <div className="bg-secondary-50 p-4 rounded-lg mb-6">
              <h4 className="font-medium text-secondary-900 mb-2">Demo Credentials</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary-600">Account:</span>
                  <span className="font-medium">{loginType === 'admin' ? 'Admin' : 'Patient'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Email:</span>
                  <span className="font-medium">
                    {loginType === 'admin' ? 'admin@healthbook.com' : 'patient@example.com'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Password:</span>
                  <span className="font-medium">••••••••</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter your email"
                icon={<Mail className="w-4 h-4" />}
                required
              />
              
              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Enter your password"
                icon={<Lock className="w-4 h-4" />}
                required
              />
              
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isLoading}
              >
                {loginType === 'admin' ? 'Login as Admin' : 'Login as Patient'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-secondary-500">
              <p>This is a demo application. Use quick login buttons for instant access.</p>
            </div>
          </Card>

          {/* Info Card */}
          <Card className="p-8 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
            <div className="h-full flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                  {loginType === 'admin' ? 'Admin Features' : 'Patient Features'}
                </h3>
                <ul className="space-y-3">
                  {loginType === 'admin' ? (
                    <>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Create and manage doctor appointment slots</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>View booking statistics and analytics</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Monitor appointment availability in real-time</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Generate reports and insights</span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Browse available doctor appointments</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Book appointments with top specialists</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>View and manage your bookings</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span>Receive appointment reminders</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
              
              <div className="mt-auto pt-6 border-t border-primary-200">
                <div className="text-center">
                  <div className="text-primary-600 font-medium mb-2">
                    {loginType === 'admin' ? 'Doctor/Admin Portal' : 'Patient Portal'}
                  </div>
                  <p className="text-secondary-600 text-sm">
                    Secure, reliable, and user-friendly healthcare management
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;