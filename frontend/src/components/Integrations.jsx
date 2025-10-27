'use client';

import React from 'react';
import { mockData } from '@/data/mockData';

const Integrations = () => {
  const { integrations } = mockData;

  // Integration logo colors
  const logoColors = [
    'from-blue-500 to-blue-600',
    'from-orange-500 to-red-600',
    'from-green-500 to-teal-600',
    'from-purple-500 to-pink-600',
    'from-indigo-500 to-blue-600',
    'from-red-500 to-pink-600',
    'from-yellow-500 to-orange-600',
    'from-cyan-500 to-blue-600'
  ];

  return (
    <section id="integrations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Seamless 
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Integrations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with your favorite tools and platforms effortlessly
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className={`w-16 h-16 bg-gradient-to-br ${logoColors[index % logoColors.length]} rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform`}>
                  {integration.name.charAt(0)}
                </div>
                <span className="text-sm font-semibold text-gray-700 text-center">
                  {integration.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            Need a custom integration? 
            <a href="#" className="text-purple-600 font-semibold hover:underline ml-1">
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
