import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { useGetOpenJobsQuery, useCreateQuoteMutation } from '../app/api';
import {
  CurrencyDollarIcon,
  ClockIcon,
  MapPinIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

function Quotes() {
  const user = useSelector(selectCurrentUser);
  const [activeTab, setActiveTab] = useState('available'); // 'available', 'pending', 'accepted', 'rejected'
  const [selectedJob, setSelectedJob] = useState(null);
  const [quoteAmount, setQuoteAmount] = useState('');
  const [estimatedHours, setEstimatedHours] = useState('');
  const [materials, setMaterials] = useState('');
  
  const { data: availableJobs = [], isLoading: jobsLoading } = useGetOpenJobsQuery();
  const [createQuote, { isLoading: isSubmitting }] = useCreateQuoteMutation();
  
  // Mock data for demonstration
  const mockQuotes = {
    pending: [
      {
        id: 1,
        job_id: 101,
        job_title: 'Fix leaky kitchen faucet',
        amount: 150,
        estimated_hours: 2,
        materials: 'New faucet, plumber\'s tape',
        submitted_date: '2024-01-15',
        status: 'pending',
      },
    ],
    accepted: [
      {
        id: 2,
        job_id: 102,
        job_title: 'Install ceiling fan',
        amount: 250,
        estimated_hours: 3,
        materials: 'Ceiling fan, mounting bracket',
        submitted_date: '2024-01-10',
        accepted_date: '2024-01-12',
        status: 'accepted',
      },
    ],
    rejected: [
      {
        id: 3,
        job_id: 103,
        job_title: 'Repair garage door',
        amount: 350,
        estimated_hours: 4,
        materials: 'Garage door parts',
        submitted_date: '2024-01-05',
        rejected_date: '2024-01-07',
        status: 'rejected',
      },
    ],
  };
  
  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    if (!selectedJob || !quoteAmount || !estimatedHours) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      await createQuote({
        job_id: selectedJob.id,
        amount: parseFloat(quoteAmount),
        estimated_hours: parseInt(estimatedHours),
        materials: materials,
      }).unwrap();
      
      // Reset form
      setSelectedJob(null);
      setQuoteAmount('');
      setEstimatedHours('');
      setMaterials('');
      
      alert('Quote submitted successfully!');
    } catch (error) {
      console.error('Failed to submit quote:', error);
      alert('Failed to submit quote. Please try again.');
    }
  };
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  if (!user || user.role !== 'pro') {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
        <p className="text-gray-600">This page is only available for professionals.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Quotes & Bids</h1>
        <p className="text-gray-600 mt-2">
          Browse available jobs and submit competitive quotes
        </p>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {['available', 'pending', 'accepted', 'rejected'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Jobs
              {tab === 'pending' && (
                <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                  {mockQuotes.pending.length}
                </span>
              )}
              {tab === 'accepted' && (
                <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  {mockQuotes.accepted.length}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Content */}
      {activeTab === 'available' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Available Jobs List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Available Jobs ({availableJobs.length})
                  </h2>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search jobs..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              {jobsLoading ? (
                <div className="p-6 space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 bg-gray-200 animate-pulse rounded"></div>
                  ))}
                </div>
              ) : availableJobs.length === 0 ? (
                <div className="p-12 text-center">
                  <MagnifyingGlassIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs available</h3>
                  <p className="text-gray-600">Check back later for new job postings</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {availableJobs.map(job => (
                    <div
                      key={job.id}
                      className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedJob?.id === job.id ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => setSelectedJob(job)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{job.description}</p>
                        </div>
                        <span className="text-lg font-bold text-blue-600">
                          ${job.budget.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          <span className="truncate">{job.location}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          <span>{job.urgency} urgency</span>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            job.urgency === 'high' ? 'bg-red-100 text-red-800' :
                            job.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {job.urgency}
                          </span>
                        </div>
                      </div>
                      
                      {job.services && job.services.length > 0 && (
                        <div className="mt-3">
                          <div className="flex flex-wrap gap-2">
                            {job.services.slice(0, 3).map(service => (
                              <span
                                key={service.id}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                              >
                                {service.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Quote Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow sticky top-6">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  Submit Quote
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedJob ? 'Ready to bid on this job' : 'Select a job to submit a quote'}
                </p>
              </div>
              
              <div className="p-6">
                {selectedJob ? (
                  <form onSubmit={handleSubmitQuote} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Selected Job
                      </label>
                      <div className="p-3 bg-gray-50 rounded border">
                        <p className="font-medium text-gray-900">{selectedJob.title}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Budget: <span className="font-medium">${selectedJob.budget.toFixed(2)}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedJob(null)}
                          className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                        >
                          Change job
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quote Amount *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <CurrencyDollarIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={quoteAmount}
                          onChange={(e) => setQuoteAmount(e.target.value)}
                          className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          placeholder="0.00"
                          required
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Client's budget: ${selectedJob.budget.toFixed(2)}
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estimated Hours *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <ClockIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="number"
                          min="1"
                          value={estimatedHours}
                          onChange={(e) => setEstimatedHours(e.target.value)}
                          className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., 2"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Materials & Notes
                      </label>
                      <textarea
                        value={materials}
                        onChange={(e) => setMaterials(e.target.value)}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="List any materials needed or special notes..."
                      />
                    </div>
                    
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Quote'}
                      </button>
                      <p className="text-xs text-gray-500 mt-2 text-center">
                        Quotes are binding for 7 days
                      </p>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <PlusIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No job selected
                    </h3>
                    <p className="text-gray-600">
                      Select a job from the list to submit a quote
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Quote History */
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Quotes
            </h2>
            
            {mockQuotes[activeTab].length === 0 ? (
              <div className="text-center py-8">
                <CheckCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No {activeTab} quotes
                </h3>
                <p className="text-gray-600">
                  {activeTab === 'pending'
                    ? 'You have no pending quotes'
                    : `You have no ${activeTab} quotes`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockQuotes[activeTab].map(quote => (
                  <div key={quote.id} className="border rounded-lg p-6 hover:bg-gray-50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-900">{quote.job_title}</h3>
                          <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                            quote.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            quote.status === 'accepted' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {quote.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                          <div>
                            <p className="text-sm text-gray-500">Quote Amount</p>
                            <p className="text-xl font-bold text-blue-600">
                              {formatCurrency(quote.amount)}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Estimated Time</p>
                            <p className="font-medium">{quote.estimated_hours} hours</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Submitted</p>
                            <p className="font-medium">
                              {new Date(quote.submitted_date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        
                        {quote.materials && (
                          <div className="mt-4">
                            <p className="text-sm text-gray-500">Materials & Notes</p>
                            <p className="text-gray-700">{quote.materials}</p>
                          </div>
                        )}
                        
                        {quote.accepted_date && (
                          <div className="mt-2">
                            <p className="text-sm text-green-600 flex items-center">
                              <CheckCircleIcon className="h-4 w-4 mr-1" />
                              Accepted on {new Date(quote.accepted_date).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                        
                        {quote.rejected_date && (
                          <div className="mt-2">
                            <p className="text-sm text-red-600 flex items-center">
                              <XCircleIcon className="h-4 w-4 mr-1" />
                              Not selected on {new Date(quote.rejected_date).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800">
                          View Job Details
                        </button>
                        {quote.status === 'pending' && (
                          <button className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800">
                            Withdraw Quote
                          </button>
                        )}
                        {quote.status === 'accepted' && (
                          <button className="px-4 py-2 text-sm font-medium text-green-600 hover:text-green-800">
                            Contact Client
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Quotes;