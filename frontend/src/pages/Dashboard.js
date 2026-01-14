import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCurrentUser } from '../features/auth/authSlice';
import { useGetDashboardStatsQuery, useGetMyJobsQuery } from '../app/api';
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

function Dashboard() {
  const user = useSelector(selectCurrentUser);
  const { data: stats, isLoading: statsLoading } = useGetDashboardStatsQuery();
  const { data: recentJobs, isLoading: jobsLoading } = useGetMyJobsQuery();

  const isLoading = statsLoading || jobsLoading;

  const getRoleSpecificContent = () => {
    if (user?.role === 'pro') {
      return {
        title: 'Professional Dashboard',
        subtitle: 'Manage your jobs, quotes, and earnings',
        cta: {
          text: 'Browse New Jobs',
          link: '/search',
          color: 'bg-blue-600 hover:bg-blue-700',
        },
        features: [
          {
            icon: DocumentTextIcon,
            title: 'Submit Quotes',
            description: 'Browse and quote on new jobs',
            color: 'text-blue-600',
          },
          {
            icon: CurrencyDollarIcon,
            title: 'Track Earnings',
            description: 'Monitor your income and payments',
            color: 'text-green-600',
          },
          {
            icon: UserGroupIcon,
            title: 'Build Reputation',
            description: 'Earn reviews and improve your rating',
            color: 'text-purple-600',
          },
        ],
      };
    }

    return {
      title: 'Homeowner Dashboard',
      subtitle: 'Manage your repair requests and hired professionals',
      cta: {
        text: 'Post a New Job',
        link: '/search?post=true',
        color: 'bg-blue-600 hover:bg-blue-700',
      },
      features: [
        {
          icon: DocumentTextIcon,
          title: 'Post Jobs',
          description: 'Describe what needs fixing',
          color: 'text-blue-600',
        },
        {
          icon: UserGroupIcon,
          title: 'Compare Quotes',
          description: 'Review bids from professionals',
          color: 'text-green-600',
        },
        {
          icon: CheckCircleIcon,
          title: 'Hire & Track',
          description: 'Choose pros and monitor progress',
          color: 'text-purple-600',
        },
      ],
    };
  };

  const roleContent = getRoleSpecificContent();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 animate-pulse rounded w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-gray-200 animate-pulse rounded"></div>
          ))}
        </div>
        <div className="h-64 bg-gray-200 animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600">{roleContent.subtitle}</p>
            <div className="flex items-center mt-2">
              <span className={`px-3 py-1 text-sm rounded-full ${
                user?.role === 'pro' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {user?.role === 'pro' ? 'Professional' : 'Homeowner'}
              </span>
              {user?.rating > 0 && (
                <div className="ml-4 flex items-center">
                  <SparklesIcon className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">{user.rating.toFixed(1)}/5.0</span>
                </div>
              )}
            </div>
          </div>
          <Link
            to={roleContent.cta.link}
            className={`mt-4 md:mt-0 px-6 py-3 ${roleContent.cta.color} text-white rounded-lg font-semibold hover:shadow-lg transition-all`}
          >
            {roleContent.cta.text}
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DocumentTextIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Jobs</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.total_jobs || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Active Jobs</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.active_jobs || 0}
              </p>
            </div>
          </div>
        </div>

        {user?.role === 'pro' ? (
          <>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <ClockIcon className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Pending Quotes</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.pending_quotes || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <CurrencyDollarIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${(stats?.total_earnings || 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <CalendarIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Upcoming</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.upcoming_jobs || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <ArrowTrendingUpIcon className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Avg. Rating Given</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(stats?.avg_rating || 0).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Quick Actions & Recent Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              {roleContent.features.map((feature, index) => (
                <Link
                  key={index}
                  to={roleContent.cta.link}
                  className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                >
                  <div className={`p-2 rounded-lg ${feature.color.replace('text', 'bg').replace('-600', '-100')}`}>
                    <feature.icon className={`h-5 w-5 ${feature.color}`} />
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-900 group-hover:text-blue-600">
                      {feature.title}
                    </p>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Jobs
              </h2>
              <Link
                to="/my-jobs"
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                View all
              </Link>
            </div>
            
            {recentJobs?.length > 0 ? (
              <div className="space-y-4">
                {recentJobs.slice(0, 5).map(job => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div>
                      <h3 className="font-medium text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.location}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 text-xs rounded-full ${
                        job.status === 'open' ? 'bg-blue-100 text-blue-800' :
                        job.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                        job.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {job.status.replace('_', ' ')}
                      </span>
                      <span className="font-medium">${job.budget.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No jobs yet
                </h3>
                <p className="text-gray-600 mb-4">
                  {user?.role === 'pro' 
                    ? 'Start browsing and quoting on jobs' 
                    : 'Post your first repair job'}
                </p>
                <Link
                  to={roleContent.cta.link}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {roleContent.cta.text}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;