'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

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
            <Link href="/solutions" className="text-gray-700 hover:text-gray-900 transition-colors">
              Solutions
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-gray-900 transition-colors">
              How It Works
            </Link>
            <Link href="/integrations" className="text-gray-700 hover:text-gray-900 transition-colors">
              Integrations
            </Link>
            {/* <Link href="/pricing" className="text-gray-700 hover:text-gray-900 transition-colors">
              Pricing
            </Link> */}
            <Link href="/help-center" className="text-gray-700 hover:text-gray-900 transition-colors">
              Help Center
            </Link>
            {/* <Link href="/resources" className="text-gray-700 hover:text-gray-900 transition-colors">
              Resources
            </Link> */}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/contact-sales">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                Request a Demo
              </Button>
            </Link>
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
            <Link href="/solutions" className="block py-2 text-gray-700 hover:text-gray-900">
              Solutions
            </Link>
            <Link href="/how-it-works" className="block py-2 text-gray-700 hover:text-gray-900">
              How It Works
            </Link>
            <Link href="/integrations" className="block py-2 text-gray-700 hover:text-gray-900">
              Integrations
            </Link>
            {/* <Link href="/pricing" className="block py-2 text-gray-700 hover:text-gray-900">
              Pricing
            </Link> */}
            <Link href="/help-center" className="block py-2 text-gray-700 hover:text-gray-900">
              Help Center
            </Link>
            {/* <Link href="/resources" className="block py-2 text-gray-700 hover:text-gray-900">
              Resources
            </Link> */}
            <Link href="/contact-sales">
              <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
