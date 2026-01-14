import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../features/auth/authSlice';
import { useGetServicesQuery, useGetOpenJobsQuery } from '../app/api';
import JobCard from '../components/JobCard';
import {
  BoltIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ArrowRightIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

function Home() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: services = [], isLoading: servicesLoading } = useGetServicesQuery();
  const { data: jobs = [], isLoading: jobsLoading } = useGetOpenJobsQuery({ limit: 6 });
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  const featuredServices = services.filter(s => s.is_green_certified).slice(0, 4);
  const recentJobs = jobs.slice(0, 4);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Trusted Home Service Professionals
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Connect with verified electricians, plumbers, and handymen for fast, reliable repairs.
            Book in minutes, pay securely, get quality work.
          </p>
          
          <form onSubmit={handleSearch} className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What needs fixing? (e.g., 'leaky pipe', 'light not working')"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Search Now
              </button>
            </div>
          </form>
          
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 mr-2" />
              <span>Verified Professionals</span>
            </div>
            <div className="flex items-center">
              <ShieldCheckIcon className="h-5 w-5 mr-2" />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 mr-2" />
              <span>Same-Day Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">How HomeReps Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Post Your Job</h3>
            <p className="text-gray-600">
              Describe what needs fixing, set your budget, and choose your location.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Receive Quotes</h3>
            <p className="text-gray-600">
              Get competitive quotes from available professionals in your area.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Hire & Pay Securely</h3>
            <p className="text-gray-600">
              Choose your pro, pay securely through escrow, and leave a review.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Featured Services</h2>
          <Link to="/services" className="text-blue-600 hover:text-blue-800 flex items-center">
            View all <ArrowRightIcon className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        {servicesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-200 animate-pulse h-48 rounded-lg"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <div className="text-3xl mb-4">{service.icon || '🔧'}</div>
                <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">{service.price_range}</span>
                  {service.is_green_certified && (
                    <span className="text-emerald-600 text-sm flex items-center">
                      <SparklesIcon className="h-4 w-4 mr-1" />
                      Eco-friendly
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Jobs */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Recent Jobs</h2>
          <Link to="/search" className="text-blue-600 hover:text-blue-800 flex items-center">
            Browse all jobs <ArrowRightIcon className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        {jobsLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 animate-pulse h-32 rounded-lg"></div>
            ))}
          </div>
        ) : recentJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recentJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <WrenchScrewdriverIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs available</h3>
            <p className="text-gray-600 mb-4">Be the first to post a job!</p>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Sign Up to Post a Job
              </Link>
            )}
          </div>
        )}
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of homeowners and professionals using HomeReps
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register?role=customer"
              className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Sign Up as Homeowner
            </Link>
            <Link
              to="/register?role=pro"
              className="bg-emerald-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-900 transition-colors"
            >
              Join as Professional
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;