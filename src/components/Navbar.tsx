/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  Menu, 
  X, 
  User, 
  Stethoscope, 
  ShoppingBag, 
  ShieldAlert, 
  Settings, 
  PhoneCall, 
  Bell,
  Calendar
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const { loggedInPatient, loggedInDoctor, isAdminMode, cart } = useHospital();
  const [isOpen, setIsOpen] = React.useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'cost-calculator', label: 'Cost Calculator' },
    { id: 'blog', label: 'Blog' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'optical', label: 'Optical Store' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-emerald-800 text-white text-xs px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <PhoneCall className="w-3.5 h-3.5 mr-1" />
            Emergency Hotline: <strong>+91 93800 01455</strong>
          </span>
          <span className="hidden md:inline text-blue-100">|</span>
          <span className="hidden md:inline text-blue-100">
            Open 24/7 for Trauma &amp; Emergency Cases
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => handleTabClick('admin')} 
            className={`flex items-center hover:text-emerald-300 transition-colors text-[11px] uppercase tracking-wider font-semibold ${currentTab === 'admin' ? 'text-emerald-300' : ''}`}
            id="nav-admin-portal"
          >
            <Settings className="w-3 h-3 mr-1" />
            Admin &amp; Reports
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 md:h-28">
          
          {/* Logo Brand matching provided Disha Logo image */}
          <div 
            onClick={() => handleTabClick('home')} 
            className="flex items-center cursor-pointer space-x-3 select-none"
            id="nav-logo"
          >
            {/* Highly customized SVG duplicating the exact Disha Eye Hospital logo */}
            <svg viewBox="0 0 200 185" className="h-20 md:h-24 w-auto py-1.5 transition-all duration-300" alt="Disha Eye Hospital Logo">
              {/* Orange Diamond rotated 45 deg */}
              <rect x="58" y="23" width="84" height="84" rx="4" transform="rotate(45, 100, 65)" fill="#f26522" />
              
              {/* High-Fidelity Eye Shape matching the brand image */}
              {/* Outer Black Contour of Eye */}
              <path d="M 68 47 Q 100 25 132 47 Q 100 69 68 47 Z" fill="#000000" />
              {/* Inner White of Eye */}
              <path d="M 72 47 Q 100 29 128 47 Q 100 65 72 47 Z" fill="#ffffff" />
              {/* Vibrant Mint-Green Iris */}
              <circle cx="100" cy="47" r="11.5" fill="#5aeecf" stroke="#000000" strokeWidth="1" />
              {/* Black Pupil */}
              <circle cx="100" cy="47" r="5" fill="#000000" />
              {/* Pupil Highlight */}
              <circle cx="98.2" cy="45.2" r="1.5" fill="#ffffff" />
              
              {/* 3D Drop Shadow layer for the tall 'DISHA' characters (Black Underlay) */}
              <g transform="translate(1.8, 1.8)" fill="#000000">
                {/* D */}
                <path d="M 72 67 H 78 C 82 67 84 71 84 81 C 84 91 82 95 78 95 H 72 Z M 75 71 V 91 H 77 C 80 91 81 87 81 81 C 81 75 80 71 77 71 Z" />
                {/* I */}
                <path d="M 84 67 H 90 V 69.5 H 88.5 V 92.5 H 90 V 95 H 84 V 92.5 H 85.5 V 69.5 H 84 Z" />
                {/* S */}
                <path d="M 103 70 C 103 68 101.5 67 98.5 67 C 95 67 93.5 69 93.5 71.5 C 93.5 74 95 75.5 98.5 77 C 101.5 78.5 103 80.5 103 84 C 103 91.5 99 95 93.5 95 C 92 95 90.5 94.5 90 94 L 90 89.5 C 91 90 92 90.5 93.5 90.5 C 96.5 90.5 98 89.5 98 86.5 C 98 84.5 96.5 83.5 93.5 82 C 90 80.5 88.5 78.5 88.5 75 C 88.5 69.5 92.5 67 98 67 C 99.8 67 101.5 67.5 103 68.5 Z" />
                {/* H */}
                <path d="M 106 67 H 108.5 V 78.5 H 112.5 V 67 H 115 V 95 H 112.5 V 81 H 108.5 V 95 H 106 Z" />
                {/* A */}
                <path d="M 123 67 L 128 95 H 125 L 124.2 90 H 121.8 L 121 95 H 118 Z M 123.8 86 L 123 81.5 L 122.2 86 Z" />
              </g>

              {/* Foreground crisp white text letters layer */}
              <g fill="#ffffff">
                {/* D */}
                <path d="M 72 67 H 78 C 82 67 84 71 84 81 C 84 91 82 95 78 95 H 72 Z M 75 71 V 91 H 77 C 80 91 81 87 81 81 C 81 75 80 71 77 71 Z" />
                {/* I */}
                <path d="M 84 67 H 90 V 69.5 H 88.5 V 92.5 H 90 V 95 H 84 V 92.5 H 85.5 V 69.5 H 84 Z" />
                {/* S */}
                <path d="M 103 70 C 103 68 101.5 67 98.5 67 C 95 67 93.5 69 93.5 71.5 C 93.5 74 95 75.5 98.5 77 C 101.5 78.5 103 80.5 103 84 C 103 91.5 99 95 93.5 95 C 92 95 90.5 94.5 90 94 L 90 89.5 C 91 90 92 90.5 93.5 90.5 C 96.5 90.5 98 89.5 98 86.5 C 98 84.5 96.5 83.5 93.5 82 C 90 80.5 88.5 78.5 88.5 75 C 88.5 69.5 92.5 67 98 67 C 99.8 67 101.5 67.5 103 68.5 Z" />
                {/* H */}
                <path d="M 106 67 H 108.5 V 78.5 H 112.5 V 67 H 115 V 95 H 112.5 V 81 H 108.5 V 95 H 106 Z" />
                {/* A */}
                <path d="M 123 67 L 128 95 H 125 L 124.2 90 H 121.8 L 121 95 H 118 Z M 123.8 86 L 123 81.5 L 122.2 86 Z" />
              </g>

              {/* Black rounded capsule-like bar */}
              <rect x="6" y="128" width="188" height="23" rx="11.5" fill="#000000" />
              {/* Capsule text */}
              <text x="100" y="144.5" fontFamily="'Inter', 'Helvetica Neue', sans-serif" fontWeight="800" fontSize="8.2" fill="#ffffff" letterSpacing="0.2" textAnchor="middle">SUPER SPECIALITY EYE HOSPITAL</text>

              {/* Subtitle with wide letter tracking */}
              <text x="100" y="172" fontFamily="'Inter', 'Helvetica Neue', sans-serif" fontWeight="600" fontSize="10.5" fill="#000000" letterSpacing="5" textAnchor="middle">RESTORING VISION</text>
            </svg>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all ${
                  currentTab === item.id
                    ? 'text-blue-900 bg-blue-50/80 font-semibold'
                    : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
                }`}
                id={`nav-tab-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right Portals / Actions */}
          <div className="hidden xl:flex items-center space-x-2">
            {/* Optical Store Cart quick indicator */}
            <button
              onClick={() => handleTabClick('optical')}
              className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-slate-50 rounded-full relative mr-1"
              title="Optical Store Cart"
              id="nav-cart-btn"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-2xs font-bold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-emerald-500 rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Doctor Portal Button */}
            <button
              onClick={() => handleTabClick('doctor-portal')}
              className={`flex items-center px-3 py-2 border rounded-lg text-sm font-medium transition-all ${
                loggedInDoctor
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="nav-doctor-portal"
            >
              <Stethoscope className="w-4 h-4 mr-1.5 text-emerald-600" />
              {loggedInDoctor ? `Dr. ${loggedInDoctor.name.split(' ')[1]}` : 'Doctor Portal'}
            </button>

            {/* Patient Portal Button */}
            <button
              onClick={() => handleTabClick('patient-portal')}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                loggedInPatient
                  ? 'bg-blue-950 text-white hover:bg-blue-900 shadow-sm'
                  : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm'
              }`}
              id="nav-patient-portal"
            >
              <User className="w-4 h-4 mr-1.5" />
              {loggedInPatient ? loggedInPatient.patientName.split(' ')[0] : 'Patient Portal'}
            </button>

            {/* Book Appointment CTA Button */}
            <button
              onClick={() => {
                setCurrentTab('home');
                setIsOpen(false);
                setTimeout(() => {
                  const element = document.getElementById('appointment-booking-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }, 100);
              }}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg text-sm hover:from-orange-600 hover:to-red-600 shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              id="nav-book-appointment-cta"
            >
              <Calendar className="w-4 h-4 mr-1.5 animate-pulse" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center space-x-3">
            <button
              onClick={() => handleTabClick('optical')}
              className="p-2 text-slate-500 hover:text-emerald-600 rounded-full relative"
              id="nav-cart-mobile"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-3xs font-bold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-emerald-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-500 hover:text-blue-900 hover:bg-slate-100 focus:outline-none"
              id="nav-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-slate-50 border-t border-slate-100 animate-fadeIn" id="nav-mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium ${
                  currentTab === item.id
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-600 hover:text-blue-900 hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-4 pb-2 border-t border-slate-200 mt-2 space-y-2 px-4">
              <button
                onClick={() => {
                  setCurrentTab('home');
                  setIsOpen(false);
                  setTimeout(() => {
                    const element = document.getElementById('appointment-booking-section');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }, 100);
                }}
                className="flex items-center justify-center w-full px-4 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg text-sm shadow-sm hover:from-orange-600 hover:to-red-600 cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-2 animate-pulse" />
                Book Appointment
              </button>

              <button
                onClick={() => handleTabClick('doctor-portal')}
                className={`flex items-center justify-center w-full px-4 py-2.5 border rounded-lg text-sm font-medium ${
                  loggedInDoctor
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <Stethoscope className="w-4 h-4 mr-2 text-emerald-600" />
                {loggedInDoctor ? `Dr. Portal: Dr. ${loggedInDoctor.name.split(' ')[1]}` : 'Doctor Portal Login'}
              </button>
              
              <button
                onClick={() => handleTabClick('patient-portal')}
                className="flex items-center justify-center w-full px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-500 shadow-sm"
              >
                <User className="w-4 h-4 mr-2" />
                {loggedInPatient ? `Patient: ${loggedInPatient.patientName}` : 'Patient Portal Login'}
              </button>

              <button
                onClick={() => handleTabClick('admin')}
                className="flex items-center justify-center w-full px-4 py-2 bg-slate-800 text-slate-100 rounded-lg text-xs font-semibold tracking-wider uppercase"
              >
                <Settings className="w-3.5 h-3.5 mr-2" />
                System Admin &amp; Reports
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
