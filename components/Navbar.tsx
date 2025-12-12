import React, { useState } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  const getLinkClass = (view: ViewState) => {
    const base = "px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer";
    return currentView === view
      ? `${base} text-teal-600 bg-teal-50`
      : `${base} text-gray-500 hover:text-teal-600 hover:bg-gray-50`;
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <TrendingUp className="h-6 w-6 text-teal-600 mr-2" />
            <span className="text-xl font-bold text-teal-600 tracking-wide">
              复盘高手 <span className="text-sm text-gray-500 font-normal ml-1 hidden sm:inline">实战工具版</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-4 items-center">
            <button onClick={() => handleNav('home')} className={getLinkClass('home')}>
              核心理念
            </button>
            <button onClick={() => handleNav('grai')} className={getLinkClass('grai')}>
              开始复盘
            </button>
            <button onClick={() => handleNav('scenarios')} className={getLinkClass('scenarios')}>
              应用场景
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-500 hover:text-teal-600 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => handleNav('home')}
              className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-teal-600"
            >
              核心理念
            </button>
            <button
              onClick={() => handleNav('grai')}
              className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-teal-600"
            >
              开始复盘
            </button>
            <button
              onClick={() => handleNav('scenarios')}
              className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-teal-600"
            >
              应用场景
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;