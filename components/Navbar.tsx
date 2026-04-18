'use client';

import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-900">LaunchPad</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Testimonials</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Blog</a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50">Sign in</a>
            <a href="#" className="text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-2 rounded-lg transition-all shadow-sm hover:shadow-md">Get started free</a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          <a href="#features" className="text-sm font-medium text-gray-700 hover:text-blue-600 py-2" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#testimonials" className="text-sm font-medium text-gray-700 hover:text-blue-600 py-2" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-blue-600 py-2" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 py-2">Blog</a>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <a href="#" className="text-sm font-medium text-gray-700 text-center py-2 rounded-lg border border-gray-200 hover:bg-gray-50">Sign in</a>
            <a href="#" className="text-sm font-semibold text-white text-center bg-gradient-to-r from-blue-600 to-indigo-600 py-2 rounded-lg">Get started free</a>
          </div>
        </div>
      )}
    </nav>
  );
}
