import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import {
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  UserCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';

function Calendar() {
  const user = useSelector(selectCurrentUser);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month'); // 'month', 'week', 'day'
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showEventModal, setShowEventModal] = useState(false);
  
  // Mock data for demonstration
  const mockJobs = [
    {
      id: 1,
      title: 'Electrical Inspection',
      customer: 'Sarah Johnson',
      date: '2024-01-15',
      time: '09:00',
      duration: 2,
      location: '123 Main St',
      status: 'confirmed',
      type: 'job',
    },
    {
      id: 2,
      title: 'Plumbing Repair',
      customer: 'Mike Chen',
      date: '2024-01-15',
      time: '14:00',
      duration: 3,
      location: '456 Oak Ave',
      status: 'pending',
      type: 'job',
    },
    {
      id: 3,
      title: 'Quote Appointment',
      customer: 'Emily Rodriguez',
      date: '2024-01-16',
      time: '11:00',
      duration: 1,
      location: '789 Pine Rd',
      status: 'confirmed',
      type: 'quote',
    },
    {
      id: 4,
      title: 'Solar Installation',
      customer: 'David Wilson',
      date: '2024-01-18',
      time: '08:00',
      duration: 6,
      location: '321 Elm St',
      status: 'confirmed',
      type: 'job',
    },
    {
      id: 5,
      title: 'Maintenance Check',
      customer: 'Lisa Thompson',
      date: '2024-01-19',
      time: '13:00',
      duration: 2,
      location: '654 Maple Dr',
      status: 'cancelled',
      type: 'job',
    },
  ];
  
  const mockAvailability = [
    { day: 1, start: '09:00', end: '17:00', available: true }, // Monday
    { day: 2, start: '09:00', end: '17:00', available: true }, // Tuesday
    { day: 3, start: '09:00', end: '17:00', available: true }, // Wednesday
    { day: 4, start: '09:00', end: '17:00', available: true }, // Thursday
    { day: 5, start: '09:00', end: '17:00', available: true }, // Friday
    { day: 6, start: '10:00', end: '14:00', available: true }, // Saturday
    { day: 0, start: '00:00', end: '00:00', available: false }, // Sunday
  ];
  
  const getDayName = (dayIndex) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayIndex];
  };
  
  const getMonthName = (monthIndex) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return months[monthIndex];
  };
  
  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return mockJobs.filter(job => job.date === dateStr);
  };
  
  const getDayAvailability = (dayIndex) => {
    return mockAvailability.find(avail => avail.day === dayIndex);
  };
  
  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days = [];
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
        events: [],
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date,
        isCurrentMonth: true,
        events: getEventsForDate(date),
      });
    }
    
    // Next month days
    const totalCells = 42; // 6 weeks
    for (let i = 1; days.length < totalCells; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false,
        events: [],
      });
    }
    
    return (
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="bg-gray-50 p-2 text-center font-medium text-gray-700">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <div
            key={index}
            className={`min-h-32 p-2 ${
              day.isCurrentMonth ? 'bg-white' : 'bg-gray-50'
            } ${
              day.date.toDateString() === selectedDate.toDateString()
                ? 'ring-2 ring-blue-500 ring-inset'
                : ''
            }`}
            onClick={() => setSelectedDate(day.date)}
          >
            <div className="flex justify-between items-center">
              <span className={`text-sm font-medium ${
                day.isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
              }`}>
                {day.date.getDate()}
              </span>
              {day.isCurrentMonth && getDayAvailability(day.date.getDay()).available && (
                <span className="text-xs text-green-600">Available</span>
              )}
            </div>
            
            <div className="mt-2 space-y-1">
              {day.events.slice(0, 2).map(event => (
                <div
                  key={event.id}
                  className={`text-xs p-1 rounded truncate ${
                    event.status === 'confirmed'
                      ? 'bg-blue-100 text-blue-800'
                      : event.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                  title={`${event.title} at ${event.time}`}
                >
                  {event.time} - {event.title}
                </div>
              ))}
              {day.events.length > 2 && (
                <div className="text-xs text-gray-500">
                  +{day.events.length - 2} more
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  const renderDayView = () => {
    const events = getEventsForDate(selectedDate);
    const availability = getDayAvailability(selectedDate.getDay());
    
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </h3>
          <div className="mt-2 flex items-center">
            <ClockIcon className="h-5 w-5 text-gray-400 mr-1" />
            <span className="text-sm text-gray-600">
              {availability.available
                ? `Available: ${availability.start} - ${availability.end}`
                : 'Not available'}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          {events.length === 0 ? (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No scheduled jobs
              </h3>
              <p className="text-gray-600">
                You have no jobs scheduled for this day
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map(event => (
                <div
                  key={event.id}
                  className="border rounded-lg p-4 hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center">
                        <h4 className="font-semibold text-gray-900">{event.title}</h4>
                        <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${
                          event.status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : event.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      
                      <div className="mt-2 grid grid-cols-2 gap-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          <span>{event.time} ({event.duration} hours)</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <UserCircleIcon className="h-4 w-4 mr-1" />
                          <span>{event.customer}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className={`h-3 w-3 rounded-full mr-1 ${
                            event.type === 'job' ? 'bg-blue-500' : 'bg-purple-500'
                          }`} />
                          <span>{event.type === 'job' ? 'Job' : 'Quote Appointment'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="p-1 text-blue-600 hover:text-blue-800">
                        <CheckCircleIcon className="h-5 w-5" />
                      </button>
                      <button className="p-1 text-red-600 hover:text-red-800">
                        <XCircleIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };
  
  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else {
      newDate.setDate(newDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };
  
  const navigateToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };
  
  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h1>
        <p className="text-gray-600">You need to be logged in to view the calendar.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-2">
            {user.role === 'pro' 
              ? 'Manage your schedule and appointments'
              : 'Track your scheduled services'}
          </p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <button
            onClick={() => setShowEventModal(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Event
          </button>
        </div>
      </div>
      
      {/* Calendar Controls */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateDate(-1)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            
            <button
              onClick={navigateToToday}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Today
            </button>
            
            <button
              onClick={() => navigateDate(1)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900 ml-4">
              {getMonthName(currentDate.getMonth())} {currentDate.getFullYear()}
            </h2>
          </div>
          
          <div className="flex space-x-2">
            {['month', 'week', 'day'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 text-sm font-medium rounded-md ${
                  view === v
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Calendar View */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {view === 'month' ? renderMonthView() : renderDayView()}
      </div>
      
      {/* Side Panel - Selected Day Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Availability Settings */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Weekly Availability
            </h2>
            <div className="space-y-3">
              {mockAvailability.map(day => (
                <div
                  key={day.day}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center">
                    <div className="w-24">
                      <span className="font-medium text-gray-900">
                        {getDayName(day.day)}
                      </span>
                    </div>
                    {day.available ? (
                      <span className="text-sm text-gray-600">
                        {day.start} - {day.end}
                      </span>
                    ) : (
                      <span className="text-sm text-red-600">Not available</span>
                    )}
                  </div>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={day.available}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      onChange={() => {}}
                    />
                  </label>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-md hover:border-gray-400 hover:text-gray-800">
              + Set Custom Hours
            </button>
          </div>
        </div>
        
        <div className="space-y-6">
          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Upcoming This Week
            </h2>
            <div className="space-y-3">
              {mockJobs
                .filter(job => {
                  const jobDate = new Date(job.date);
                  const today = new Date();
                  const nextWeek = new Date(today);
                  nextWeek.setDate(nextWeek.getDate() + 7);
                  return jobDate >= today && jobDate <= nextWeek;
                })
                .slice(0, 3)
                .map(job => (
                  <div key={job.id} className="border-l-4 border-blue-500 pl-3 py-2">
                    <p className="font-medium text-gray-900">{job.title}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(job.date).toLocaleDateString()} at {job.time}
                    </p>
                  </div>
                ))}
            </div>
          </div>
          
          {/* Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              This Month
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Scheduled Jobs</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Available Hours</p>
                <p className="text-2xl font-bold text-gray-900">120</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Booked Hours</p>
                <p className="text-2xl font-bold text-gray-900">68</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Add New Event
              </h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Client Meeting, Job Estimate"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time
                    </label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration (hours)
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Additional details..."
                  />
                </div>
              </form>
            </div>
            
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
              >
                Save Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Calendar;