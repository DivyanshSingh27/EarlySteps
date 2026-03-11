import React from 'react';
import { ArrowRight, Activity, Flame, Bone, Wind, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  Activity: Activity,
  Flame: Flame,
  Bone: Bone,
  Wind: Wind,
  HeartPulse: HeartPulse
};

const EmergencyCard = ({ id, category }) => {
  const IconComponent = iconMap[category.icon] || Activity;

  return (
    <div className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
      
      <div className="w-14 h-14 bg-red-50 text-warning rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-warning group-hover:text-white transition-colors duration-300">
        <IconComponent className="w-7 h-7" />
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2">{category.title}</h3>
      <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
        {category.description}
      </p>
      
      <Link 
        to={`/guidance/${id}`} 
        className="inline-flex items-center justify-center w-full py-3.5 px-4 bg-slate-50 hover:bg-primary hover:text-white text-slate-900 font-semibold rounded-xl transition-colors duration-300 border border-slate-100 group-hover:border-transparent group-hover:shadow-md"
      >
        Start Guidance
        <ArrowRight className="w-5 h-5 ml-2" />
      </Link>
    </div>
  );
};

export default EmergencyCard;
