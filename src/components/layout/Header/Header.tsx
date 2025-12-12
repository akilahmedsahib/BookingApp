// src/components/layout/Header/Header.tsx
import React, { useState } from 'react';
import { Menu, X, User, Calendar, Bell, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../common/Button/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state, dispatch } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  const handleLogin = () => {
    // Mock login - in real app, this would be actual authentication
    dispatch({
      type: 'LOGIN',
      payload: {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: state.user ? state.user.role : 'USER',
      },
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-secondary-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-secondary-900">
              Health<span className="text-primary-600">Book</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/booking"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium"
            >
              My Bookings
            </Link>
            {state.isAuthenticated && state.user?.role === 'ADMIN' && (
              <Link
                to="/admin"
                className="text-secondary-700 hover:text-primary-600 transition-colors font-medium"
              >
                Admin Dashboard
              </Link>
            )}
            <Link
              to="/doctors"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium"
            >
              Doctors
            </Link>
            <Link
              to="/about"
              className="text-secondary-700 hover:text-primary-600 transition-colors font-medium"
            >
              About
            </Link>
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {state.isAuthenticated ? (
              <>
                <button className="p-2 hover:bg-secondary-100 rounded-lg transition-colors relative">
                  <Bell className="w-5 h-5 text-secondary-600" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-2 px-3 py-2 hover:bg-secondary-100 rounded-lg transition-colors">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="font-medium">{state.user?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200">
                    <div className="py-2">
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                      >
                        Profile
                      </Link>
                      <Link
                        to="/settings"
                        className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={handleLogin}
                  icon={<User className="w-4 h-4" />}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    handleLogin();
                    dispatch({
                      type: 'LOGIN',
                      payload: {
                        id: '1',
                        name: 'Admin User',
                        email: 'admin@example.com',
                        role: 'ADMIN',
                      },
                    });
                  }}
                >
                  Admin Login
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-secondary-600" />
            ) : (
              <Menu className="w-6 h-6 text-secondary-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary-200">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-secondary-700 hover:text-primary-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/booking"
                className="text-secondary-700 hover:text-primary-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                My Bookings
              </Link>
              {state.isAuthenticated && state.user?.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className="text-secondary-700 hover:text-primary-600 transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin Dashboard
                </Link>
              )}
              <div className="pt-4 border-t border-secondary-200">
                {state.isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium">{state.user?.name}</p>
                        <p className="text-sm text-secondary-500">{state.user?.email}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      fullWidth
                      onClick={handleLogout}
                      icon={<LogOut className="w-4 h-4" />}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      fullWidth
                      onClick={handleLogin}
                      icon={<User className="w-4 h-4" />}
                    >
                      Login
                    </Button>
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => {
                        handleLogin();
                        dispatch({
                          type: 'LOGIN',
                          payload: {
                            id: '1',
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'ADMIN',
                          },
                        });
                      }}
                    >
                      Admin Login
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;