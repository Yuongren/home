import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchJobsQuery, useGetServicesQuery } from '../app/api';
import JobCard from '../components/JobCard';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  SparklesIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State for filters
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [minBudget, setMinBudget] = useState(searchParams.get('min_budget') || '');
  const [maxBudget, setMaxBudget] = useState(searchParams.get('max_budget') || '');
  const [urgency, setUrgency] = useState(searchParams.get('urgency') || 'all');
  const [greenCertified, setGreenCertified] = useState(searchParams.get('green_certified') === 'true');
  
  // Get data
  const { data: services = [] } = useGetServicesQuery();
  const { data: jobs = [], isLoading, error } = useSearchJobsQuery({
    q: searchTerm || undefined,
    category: category !== 'all' ? category : undefined,
    location: location || undefined,
    min_budget: minBudget ? parseFloat(minBudget) : undefined,
    max_budget: maxBudget ? parseFloat(maxBudget) : undefined,
    urgency: urgency !== 'all' ? urgency : undefined,
    green_certified: greenCertified || undefined,
  });
  
  // Update URL when filters change
  useEffect(() => {
    const params = {};
    if (searchTerm) params.q = searchTerm;
    if (category !== 'all') params.category = category;
    if (location) params.location = location;
    if (minBudget) params.min_budget = minBudget;
    if (maxBudget) params.max_budget = maxBudget;
    if (urgency !== 'all') params.urgency = urgency;
    if (greenCertified) params.green_certified = true;
    
    setSearchParams(params);
  }, [searchTerm, category, location, minBudget, maxBudget, urgency, greenCertified, setSearchParams]);
  
  const handleClearFilters = () => {
    setSearchTerm('');
    setCategory('all');
    setLocation('');
    setMinBudget('');
    setMaxBudget('');
    setUrgency('all');
    setGreenCertified(false);
  };
  
  const categories = [...new Set(services.map(s => s.category))];
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Find Repair Services</h1>
        <p className="text-gray-600 mt-2">
          Browse available jobs from homeowners in your area
        </p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow p-6 sticky top-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              <button
                onClick={handleClearFilters}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Clear all
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Search jobs..."
                  />
                </div>
              </div>
              
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPinIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="City, ZIP code..."
                  />
                </div>
              </div>
              
              {/* Budget Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={minBudget}
                    onChange={(e) => setMinBudget(e.target.value)}
                    placeholder="Min"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                  <span className="flex items-center">to</span>
                  <input
                    type="number"
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                    placeholder="Max"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Urgency
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md"
                >
                  <option value="all">Any Urgency</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              {/* Green Certified */}
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={greenCertified}
                    onChange={(e) => setGreenCertified(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700 flex items-center">
                    <SparklesIcon className="h-4 w-4 mr-1" />
                    Green Certified Only
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results */}
        <div className="lg:w-3/4">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'} Found
                </h2>
                <p className="text-sm text-gray-600">
                  {searchTerm && `Results for "${searchTerm}"`}
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <FunnelIcon className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-700">Filtered</span>
              </div>
            </div>
          </div>
          
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-gray-200 animate-pulse h-48 rounded-lg"></div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <XMarkIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Error loading jobs</h3>
              <p className="text-gray-600">Please try again later</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <MagnifyingGlassIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or check back later</p>
              <button
                onClick={handleClearFilters}
                className="text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {jobs.map(job => (
                <JobCard key={job.id} job={job} showActions={true} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;