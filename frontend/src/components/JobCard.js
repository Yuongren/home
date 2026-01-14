import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import {
  ClockIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

function JobCard({ job, showActions = false, onQuote, onView }) {
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'assigned':
        return 'bg-purple-100 text-purple-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {job.title}
          </h3>
          <div className="flex items-center mt-1 space-x-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(job.urgency)}`}>
              {job.urgency} urgency
            </span>
            {job.status && (
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(job.status)}`}>
                {job.status.replace('_', ' ')}
              </span>
            )}
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">
            ${job.budget.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">budget</p>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-2">
        {job.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <MapPinIcon className="h-4 w-4 mr-1" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <ClockIcon className="h-4 w-4 mr-1" />
          <span>{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
        </div>
      </div>

      {job.services && job.services.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {job.services.slice(0, 3).map((service) => (
              <span
                key={service.id}
                className={`px-2 py-1 text-xs rounded-full ${
                  service.is_green_certified
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {service.name}
                {service.is_green_certified && ' 🌿'}
              </span>
            ))}
            {job.services.length > 3 && (
              <span className="px-2 py-1 text-xs text-gray-500">
                +{job.services.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {job.quotes_count !== undefined && (
            <span>{job.quotes_count} quote{job.quotes_count !== 1 ? 's' : ''}</span>
          )}
        </div>
        
        <div className="flex space-x-2">
          <Link
            to={`/job/${job.id}`}
            className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            View Details
          </Link>
          
          {showActions && onQuote && (
            <button
              onClick={() => onQuote(job)}
              className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              Submit Quote
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCard;