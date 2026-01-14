import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { useUpdateProfileMutation } from '../app/api';
import {
  UserCircleIcon,
  StarIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';

function ProProfile() {
  const user = useSelector(selectCurrentUser);
  const [isEditing, setIsEditing] = useState(false);
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    profile_image: user?.profile_image || '',
  });
  
  const [certifications, setCertifications] = useState([
    {
      id: 1,
      name: 'Green Energy Certified',
      issuer: 'EcoHome Institute',
      issue_date: '2023-06-15',
      expiry_date: '2025-06-15',
    },
    {
      id: 2,
      name: 'Master Electrician',
      issuer: 'State Electrical Board',
      issue_date: '2022-03-10',
      expiry_date: '2024-03-10',
    },
  ]);
  
  const [services, setServices] = useState([
    { id: 1, name: 'Electrical Repair', category: 'electrical' },
    { id: 2, name: 'Solar Installation', category: 'solar' },
    { id: 3, name: 'Smart Home Setup', category: 'electrical' },
  ]);
  
  const stats = {
    completedJobs: 42,
    avgRating: 4.8,
    responseRate: 95,
    repeatClients: 28,
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({
        userId: user.id,
        ...formData,
      }).unwrap();
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };
  
  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      profile_image: user?.profile_image || '',
    });
    setIsEditing(false);
  };
  
  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };
  
  const isExpiringSoon = (days) => days <= 30 && days > 0;
  const isExpired = (days) => days <= 0;
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0">
          <div className="flex-1">
            <div className="flex items-center space-x-4">
              <div className="relative">
                {user?.profile_image ? (
                  <img
                    src={user.profile_image}
                    alt={user.name}
                    className="h-20 w-20 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <UserCircleIcon className="h-16 w-16 text-blue-600" />
                  </div>
                )}
                <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full hover:bg-blue-700">
                  <PencilIcon className="h-4 w-4" />
                </button>
              </div>
              
              <div>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="text-2xl font-bold text-gray-900 border-b border-gray-300 focus:outline-none focus:border-blue-500"
                  />
                ) : (
                  <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                )}
                <div className="flex items-center mt-1 space-x-4">
                  <div className="flex items-center">
                    <StarIcon className="h-5 w-5 text-yellow-500" />
                    <span className="ml-1 font-medium">{stats.avgRating}</span>
                    <span className="text-gray-500 text-sm ml-1">({stats.completedJobs} jobs)</span>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    Pro Member
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-800 rounded-full">
                    Green Certified
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                >
                  <CheckIcon className="h-4 w-4 mr-2" />
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={handleCancel}
                  className="inline-flex items-center px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  <XMarkIcon className="h-4 w-4 mr-2" />
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Stats & Contact */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-600">Completed Jobs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completedJobs}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-600">Avg. Rating</p>
              <p className="text-2xl font-bold text-gray-900 flex items-center">
                {stats.avgRating}
                <StarIcon className="h-5 w-5 text-yellow-500 ml-1" />
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-600">Response Rate</p>
              <p className="text-2xl font-bold text-gray-900">{stats.responseRate}%</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-600">Repeat Clients</p>
              <p className="text-2xl font-bold text-gray-900">{stats.repeatClients}</p>
            </div>
          </div>
          
          {/* Bio & About */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">About Me</h2>
              {isEditing && (
                <span className="text-sm text-blue-600">Editing</span>
              )}
            </div>
            
            {isEditing ? (
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell clients about your experience, expertise, and approach..."
              />
            ) : (
              <div className="prose max-w-none">
                <p className="text-gray-700">
                  {formData.bio || "No bio provided yet. Add information about your experience and expertise to attract more clients."}
                </p>
              </div>
            )}
          </div>
          
          {/* Services */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">My Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map(service => (
                <div key={service.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.category}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      service.category === 'electrical' ? 'bg-yellow-100 text-yellow-800' :
                      service.category === 'solar' ? 'bg-orange-100 text-orange-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {service.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
              + Add more services
            </button>
          </div>
        </div>
        
        {/* Right Column - Contact & Certifications */}
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{user?.email}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <PhoneIcon className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  {isEditing ? (
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="font-medium border-b border-gray-300 focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="font-medium">{formData.phone}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPinIcon className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Service Area</p>
                  <p className="font-medium">Within 25 miles of Downtown</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <CalendarIcon className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Response Time</p>
                  <p className="font-medium">Usually within 1 hour</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Certifications */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Certifications</h2>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                + Add New
              </button>
            </div>
            
            <div className="space-y-4">
              {certifications.map(cert => {
                const daysUntilExpiry = getDaysUntilExpiry(cert.expiry_date);
                const statusClass = isExpired(daysUntilExpiry)
                  ? 'border-red-200 bg-red-50'
                  : isExpiringSoon(daysUntilExpiry)
                  ? 'border-yellow-200 bg-yellow-50'
                  : 'border-green-200 bg-green-50';
                
                const statusText = isExpired(daysUntilExpiry)
                  ? 'Expired'
                  : isExpiringSoon(daysUntilExpiry)
                  ? 'Expiring Soon'
                  : 'Valid';
                
                const statusColor = isExpired(daysUntilExpiry)
                  ? 'text-red-800 bg-red-100'
                  : isExpiringSoon(daysUntilExpiry)
                  ? 'text-yellow-800 bg-yellow-100'
                  : 'text-green-800 bg-green-100';
                
                return (
                  <div key={cert.id} className={`border rounded-lg p-4 ${statusClass}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{cert.name}</h3>
                        <p className="text-sm text-gray-600">{cert.issuer}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor}`}>
                        {statusText}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-xs text-gray-500">Issued</p>
                        <p className="text-sm font-medium">{new Date(cert.issue_date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Expires</p>
                        <p className="text-sm font-medium">{new Date(cert.expiry_date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    {isExpiringSoon(daysUntilExpiry) && daysUntilExpiry > 0 && (
                      <div className="mt-2 text-xs text-yellow-700">
                        ⚠️ Expires in {daysUntilExpiry} day{daysUntilExpiry !== 1 ? 's' : ''}
                      </div>
                    )}
                    
                    {isExpired(daysUntilExpiry) && (
                      <div className="mt-2 text-xs text-red-700">
                        ❌ Certification expired. Please renew.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            <div className="mt-4 text-center">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center justify-center w-full">
                <AcademicCapIcon className="h-4 w-4 mr-2" />
                View All Certifications
              </button>
            </div>
          </div>
          
          {/* Availability */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Availability</h2>
            <div className="space-y-2">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                <div key={day} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{day}</span>
                  <span className="text-sm font-medium text-green-600">9:00 AM - 6:00 PM</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Saturday</span>
                <span className="text-sm font-medium text-yellow-600">10:00 AM - 2:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Sunday</span>
                <span className="text-sm font-medium text-red-600">Not Available</span>
              </div>
            </div>
            <button className="mt-4 w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium">
              Update Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProProfile;