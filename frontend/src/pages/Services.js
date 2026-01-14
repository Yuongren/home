import React, { useState } from 'react';
import { useGetServicesQuery } from '../app/api';
import {
  SparklesIcon,
  BoltIcon,
  WrenchScrewdriverIcon,
  FireIcon,
  SunIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

function Services() {
  const { data: services = [], isLoading } = useGetServicesQuery();
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', ...new Set(services.map(s => s.category))];
  
  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(s => s.category === selectedCategory);
  
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'electrical':
        return <BoltIcon className="h-6 w-6" />;
      case 'plumbing':
        return <FireIcon className="h-6 w-6" />;
      case 'handyman':
        return <WrenchScrewdriverIcon className="h-6 w-6" />;
      case 'solar':
        return <SunIcon className="h-6 w-6" />;
      default:
        return <ShieldCheckIcon className="h-6 w-6" />;
    }
  };
  
  const getCategoryColor = (category) => {
    switch (category) {
      case 'electrical':
        return 'bg-yellow-100 text-yellow-800';
      case 'plumbing':
        return 'bg-blue-100 text-blue-800';
      case 'handyman':
        return 'bg-gray-100 text-gray-800';
      case 'solar':
        return 'bg-orange-100 text-orange-800';
      case 'hvac':
        return 'bg-cyan-100 text-cyan-800';
      default:
        return 'bg-purple-100 text-purple-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Professional home repair services for every need. All our professionals are vetted,
          insured, and ready to help with your home projects.
        </p>
      </div>
      
      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat === 'all' ? 'All Services' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      {/* Services Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-gray-200 animate-pulse h-64 rounded-xl"></div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getCategoryColor(service.category)}`}>
                      {getCategoryIcon(service.category)}
                    </div>
                    {service.is_green_certified && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                        <SparklesIcon className="h-4 w-4 mr-1" />
                        Eco-friendly
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-500">
                      <BoltIcon className="h-4 w-4 mr-2" />
                      <span>Duration: {service.duration}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <ShieldCheckIcon className="h-4 w-4 mr-2" />
                      <span>Typical Price: {service.price_range}</span>
                    </div>
                    
                    <div className="pt-4">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(service.category)}`}>
                        {service.category}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 px-6 py-4 border-t">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Book This Service
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <WrenchScrewdriverIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No services found</h3>
              <p className="text-gray-600">Try selecting a different category</p>
            </div>
          )}
        </>
      )}
      
      {/* Green Certification Section */}
      <div className="mt-16 bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-2xl p-8 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <SparklesIcon className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Green Certified Services</h2>
          <p className="text-xl mb-6 opacity-90">
            Choose eco-friendly solutions for your home. Our green-certified professionals
            specialize in sustainable repairs, energy-efficient installations, and
            environmentally conscious practices.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-emerald-600 bg-opacity-50 px-4 py-2 rounded-lg">
              Solar Panel Installation
            </div>
            <div className="bg-emerald-600 bg-opacity-50 px-4 py-2 rounded-lg">
              Energy-Efficient Lighting
            </div>
            <div className="bg-emerald-600 bg-opacity-50 px-4 py-2 rounded-lg">
              Water-Saving Plumbing
            </div>
            <div className="bg-emerald-600 bg-opacity-50 px-4 py-2 rounded-lg">
              Smart Home Integration
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;