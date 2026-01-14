import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { useGetMyJobsQuery, useDeleteJobMutation, useUpdateJobMutation } from '../app/api';
import JobCard from '../components/JobCard';
import {
  PlusIcon,
  FunnelIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

function MyJobs() {
  const user = useSelector(selectCurrentUser);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  
  const { data: jobs = [], isLoading, refetch } = useGetMyJobsQuery();
  const [deleteJob] = useDeleteJobMutation();
  const [updateJob] = useUpdateJobMutation();
  
  const filteredJobs = statusFilter === 'all' 
    ? jobs 
    : jobs.filter(job => job.status === statusFilter);
  
  const stats = {
    total: jobs.length,
    open: jobs.filter(j => j.status === 'open').length,
    in_progress: jobs.filter(j => j.status === 'in_progress').length,
    completed: jobs.filter(j => j.status === 'completed').length,
  };
  
  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteJob(jobId).unwrap();
        refetch();
      } catch (error) {
        console.error('Failed to delete job:', error);
      }
    }
  };
  
  const handleUpdateStatus = async (jobId, newStatus) => {
    try {
      await updateJob({ jobId, status: newStatus }).unwrap();
      refetch();
    } catch (error) {
      console.error('Failed to update job:', error);
    }
  };
  
  const statusOptions = [
    { value: 'open', label: 'Open', color: 'bg-blue-100 text-blue-800' },
    { value: 'assigned', label: 'Assigned', color: 'bg-purple-100 text-purple-800' },
    { value: 'in_progress', label: 'In Progress', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' },
    { value: 'cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  ];
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 animate-pulse rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-24 bg-gray-200 animate-pulse rounded"></div>
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-gray-200 animate-pulse rounded"></div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
          <p className="text-gray-600 mt-1">
            {user?.role === 'pro' 
              ? 'Manage your quoted and assigned jobs' 
              : 'Track your repair requests and hired professionals'}
          </p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            <PlusIcon className="h-5 w-5 mr-2" />
            {user?.role === 'pro' ? 'Browse New Jobs' : 'Post New Job'}
          </button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClockIcon className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600">Total Jobs</p>
              <p className="text-xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <ClockIcon className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600">Open</p>
              <p className="text-xl font-bold text-gray-900">{stats.open}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ClockIcon className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-xl font-bold text-gray-900">{stats.in_progress}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CheckCircleIcon className="h-5 w-5 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-xl font-bold text-gray-900">{stats.completed}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <FunnelIcon className="h-5 w-5 text-gray-500 mr-2" />
            <span className="text-sm font-medium text-gray-700">Filter by status:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1 text-sm rounded-full ${
                statusFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {statusOptions.map(option => {
              const count = jobs.filter(j => j.status === option.value).length;
              return count > 0 ? (
                <button
                  key={option.value}
                  onClick={() => setStatusFilter(option.value)}
                  className={`px-3 py-1 text-sm rounded-full ${
                    statusFilter === option.value
                      ? option.color.replace('100', '600').replace('text', 'bg') + ' text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label} ({count})
                </button>
              ) : null;
            })}
          </div>
        </div>
      </div>
      
      {/* Jobs List */}
      <div className="space-y-6">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <ClockIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {statusFilter === 'all' ? 'No jobs yet' : `No ${statusFilter} jobs`}
            </h3>
            <p className="text-gray-600">
              {statusFilter === 'all'
                ? user?.role === 'pro'
                  ? 'Start browsing and quoting on jobs to see them here'
                  : 'Post your first repair job to get started'
                : `You don't have any ${statusFilter} jobs at the moment`
              }
            </p>
          </div>
        ) : (
          filteredJobs.map(job => (
            <div key={job.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 mt-1">{job.description}</p>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ml-4 ${
                        statusOptions.find(s => s.value === job.status)?.color || 'bg-gray-100 text-gray-800'
                      }`}>
                        {statusOptions.find(s => s.value === job.status)?.label || job.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium">{job.location}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Budget</p>
                        <p className="font-medium text-blue-600">${job.budget.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Urgency</p>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          job.urgency === 'high' ? 'bg-red-100 text-red-800' :
                          job.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {job.urgency}
                        </span>
                      </div>
                    </div>
                    
                    {job.quotes_count > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-500">
                          {job.quotes_count} quote{job.quotes_count !== 1 ? 's' : ''} received
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 border-t">
                <div className="flex flex-wrap gap-2 justify-between items-center">
                  <div className="space-x-2">
                    <button className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800">
                      <PencilIcon className="h-4 w-4 mr-1" />
                      Edit
                    </button>
                    
                    {user?.role === 'customer' && (
                      <button className="inline-flex items-center px-3 py-1 text-sm font-medium text-green-600 hover:text-green-800">
                        View Quotes
                      </button>
                    )}
                    
                    {user?.role === 'pro' && job.status === 'assigned' && (
                      <button
                        onClick={() => handleUpdateStatus(job.id, 'in_progress')}
                        className="inline-flex items-center px-3 py-1 text-sm font-medium text-yellow-600 hover:text-yellow-800"
                      >
                        Mark as In Progress
                      </button>
                    )}
                    
                    {user?.role === 'pro' && job.status === 'in_progress' && (
                      <button
                        onClick={() => handleUpdateStatus(job.id, 'completed')}
                        className="inline-flex items-center px-3 py-1 text-sm font-medium text-green-600 hover:text-green-800"
                      >
                        Mark as Completed
                      </button>
                    )}
                  </div>
                  
                  <div className="space-x-2">
                    {(job.status === 'open' || job.status === 'cancelled') && (
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        className="inline-flex items-center px-3 py-1 text-sm font-medium text-red-600 hover:text-red-800"
                      >
                        <TrashIcon className="h-4 w-4 mr-1" />
                        Delete
                      </button>
                    )}
                    
                    {job.status === 'open' && user?.role === 'customer' && (
                      <button
                        onClick={() => handleUpdateStatus(job.id, 'cancelled')}
                        className="inline-flex items-center px-3 py-1 text-sm font-medium text-red-600 hover:text-red-800"
                      >
                        <XCircleIcon className="h-4 w-4 mr-1" />
                        Cancel Job
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyJobs;