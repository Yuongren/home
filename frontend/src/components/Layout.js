import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser, selectIsAuthenticated, logout } from '../features/auth/authSlice';
import {
  HomeIcon,
  MagnifyingGlassIcon,
  WrenchScrewdriverIcon,
  UserCircleIcon,
  CalendarIcon,
  DocumentTextIcon,
  BuildingStorefrontIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';

function Layout() {
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <WrenchScrewdriverIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">HomeReps</span>
              </Link>
              
              <div className="hidden md:ml-6 md:flex md:space-x-4">
                <Link
                  to="/"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  <HomeIcon className="h-5 w-5 mr-1" />
                  Home
                </Link>
                <Link
                  to="/search"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  <MagnifyingGlassIcon className="h-5 w-5 mr-1" />
                  Search
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  <BuildingStorefrontIcon className="h-5 w-5 mr-1" />
                  Services
                </Link>
                
                {isAuthenticated && (
                  <>
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/my-jobs"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                    >
                      <DocumentTextIcon className="h-5 w-5 mr-1" />
                      My Jobs
                    </Link>
                    {user?.role === 'pro' && (
                      <Link
                        to="/quotes"
                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                      >
                        Quotes
                      </Link>
                    )}
                  </>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="hidden md:flex items-center space-x-2">
                    <span className="text-sm text-gray-600">
                      Welcome, <span className="font-medium">{user?.name}</span>
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user?.role === 'pro' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user?.role === 'pro' ? 'Pro' : 'Customer'}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link
                      to="/profile"
                      className="p-1 text-gray-600 hover:text-blue-600"
                      title="Profile"
                    >
                      <UserCircleIcon className="h-6 w-6" />
                    </Link>
                    <Link
                      to="/calendar"
                      className="p-1 text-gray-600 hover:text-blue-600"
                      title="Calendar"
                    >
                      <CalendarIcon className="h-6 w-6" />
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                    >
                      <ArrowRightOnRectangleIcon className="h-5 w-5 mr-1" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <WrenchScrewdriverIcon className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-bold text-gray-900">HomeReps</span>
              </div>
              <p className="text-gray-600 text-sm mt-2">
                Connecting homeowners with trusted professionals
              </p>
            </div>
            
            <div className="flex space-x-6">
              <Link to="/services" className="text-gray-600 hover:text-blue-600 text-sm">
                Services
              </Link>
              <Link to="/search" className="text-gray-600 hover:text-blue-600 text-sm">
                Search
              </Link>
              {!isAuthenticated && (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-blue-600 text-sm">
                    Login
                  </Link>
                  <Link to="/register" className="text-gray-600 hover:text-blue-600 text-sm">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} HomeReps. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Fast home repairs, trusted professionals, eco-friendly solutions
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;