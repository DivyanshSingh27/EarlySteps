import React from 'react';
import { Bell, User, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary/10 p-2 rounded-xl text-primary">
              <Activity className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">
              Early<span className="text-primary">Step</span>
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-warning rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center space-x-2 p-1 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
              <div className="bg-slate-200 w-8 h-8 rounded-full flex items-center justify-center text-slate-600">
                <User className="w-5 h-5" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
