'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Zlavox
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors">
              Home
            </Link>
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors">
                <span>Solutions</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <a href="#solutions" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Customer Support</a>
                  <a href="#solutions" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Sales & Leads</a>
                  <a href="#solutions" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Scheduling</a>
                  <a href="#solutions" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Survey & Feedback</a>
                </div>
              </div>
            </div>
            <a href="#integrations" className="text-gray-700 hover:text-gray-900 transition-colors">
              Integrations
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 transition-colors">
              Pricing
            </a>
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors">
                <span>Resources</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <a href="#faqs" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">FAQs</a>
                  <a href="#testimonials" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Testimonials</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Documentation</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Blog</a>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
              Contact Sales
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-gray-900"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <button
              onClick={() => setSolutionsOpen(!solutionsOpen)}
              className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-gray-900"
            >
              <span>Solutions</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`} />
            </button>
            {solutionsOpen && (
              <div className="pl-4 space-y-2">
                <a href="#solutions" className="block py-1 text-gray-600">Customer Support</a>
                <a href="#solutions" className="block py-1 text-gray-600">Sales & Leads</a>
                <a href="#solutions" className="block py-1 text-gray-600">Scheduling</a>
                <a href="#solutions" className="block py-1 text-gray-600">Survey & Feedback</a>
              </div>
            )}
            <a href="#integrations" className="block py-2 text-gray-700 hover:text-gray-900">
              Integrations
            </a>
            <a href="#pricing" className="block py-2 text-gray-700 hover:text-gray-900">
              Pricing
            </a>
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-gray-900"
            >
              <span>Resources</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${resourcesOpen ? 'rotate-180' : ''}`} />
            </button>
            {resourcesOpen && (
              <div className="pl-4 space-y-2">
                <a href="#faqs" className="block py-1 text-gray-600">FAQs</a>
                <a href="#testimonials" className="block py-1 text-gray-600">Testimonials</a>
                <a href="#" className="block py-1 text-gray-600">Documentation</a>
                <a href="#" className="block py-1 text-gray-600">Blog</a>
              </div>
            )}
            <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
              Contact Sales
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
