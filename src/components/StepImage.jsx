import React from 'react';

const StepImage = ({ src, caption }) => {
  if (!src) return null;

  return (
    <div className="w-full my-6 bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200 group">
      <div className="relative pt-[56.25%] overflow-hidden">
        <img 
          src={src} 
          alt={caption || "Emergency reference"} 
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            // Fallback for missing images in dev
            e.target.style.display = 'none';
          }}
        />
        {/* Placeholder if image fails or is missing (we will style the fallback) */}
        <div className="absolute inset-0 bg-slate-100/10 flex items-center justify-center -z-10">
          <span className="text-slate-400 font-medium text-sm">Image Reference Pending</span>
        </div>
      </div>
      {caption && (
        <div className="p-4 bg-white border-t border-slate-200">
          <p className="text-sm text-slate-600 font-medium italic text-center">
            Reference: {caption}
          </p>
        </div>
      )}
    </div>
  );
};

export default StepImage;
