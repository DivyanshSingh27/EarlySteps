import React from 'react';
import { PhoneCall } from 'lucide-react';

const EmergencyButton = () => {
  const handleCall = () => {
    // In a real mobile app/PWA, this would trigger the dialer
    window.location.href = 'tel:911';
  };

  return (
    <div className="fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 md:p-6 z-50 flex justify-center">
      <button 
        onClick={handleCall}
        className="w-full max-w-lg flex items-center justify-center space-x-3 bg-warning hover:bg-warning/90 text-white py-4 px-8 rounded-2xl font-bold text-lg lg:text-xl shadow-lg hover:shadow-warning/25 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
      >
        <PhoneCall className="w-6 h-6 animate-pulse" />
        <span>CALL EMERGENCY (911)</span>
      </button>
    </div>
  );
};

export default EmergencyButton;
