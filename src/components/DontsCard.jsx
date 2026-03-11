import React from 'react';
import { AlertOctagon } from 'lucide-react';

const DontsCard = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-warning/10 border-l-4 border-warning rounded-r-2xl p-6 my-6 shadow-sm">
      <div className="flex items-center mb-4">
        <div className="bg-warning text-white p-1 rounded-full mr-3">
          <AlertOctagon className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">What NOT to Do (Dangerous)</h3>
      </div>
      
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex flex-col sm:flex-row sm:items-start ml-2">
            <span className="text-warning text-xl mr-3 font-bold block sm:hidden mb-1">✕</span>
            <span className="text-warning text-xl mr-3 font-bold hidden sm:block mt-1">✕</span>
            <div>
              <strong className="text-slate-900 block sm:inline">{item.title}</strong>
              <span className="text-slate-600 sm:ml-2 block sm:inline">{item.desc}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DontsCard;
