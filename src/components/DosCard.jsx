import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const DosCard = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-safe/10 border-l-4 border-safe rounded-r-2xl p-6 my-6 shadow-sm">
      <div className="flex items-center mb-4">
        <div className="bg-safe text-white p-1 rounded-full mr-3">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">What to DO (Safe Actions)</h3>
      </div>
      
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex flex-col sm:flex-row sm:items-start ml-2">
            <span className="text-safe text-xl mr-3 font-bold block sm:hidden mb-1">•</span>
            <span className="text-safe text-xl mr-3 font-bold hidden sm:block mt-1">•</span>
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

export default DosCard;
