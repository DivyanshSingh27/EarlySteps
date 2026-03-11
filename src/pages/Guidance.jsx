import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';
import emergencyData from '../data/emergencySteps.json';

import StepImage from '../components/StepImage';
import DosCard from '../components/DosCard';
import DontsCard from '../components/DontsCard';
import EmergencyButton from '../components/EmergencyButton';

const Guidance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const emergency = emergencyData[id];

  // If the ID is invalid or not found, return to home
  useEffect(() => {
    if (!emergency) {
      navigate('/');
    }
  }, [emergency, navigate]);

  if (!emergency) return null;

  const totalSteps = emergency.steps.length;
  const currentStep = emergency.steps[currentStepIndex];
  const progressPercentage = ((currentStepIndex + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
       window.scrollTo({ top: 0, behavior: 'smooth' });
       setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-32">
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 z-40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button 
            onClick={() => navigate('/')} 
            className="p-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">
              {emergency.title} Guidance
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Step {currentStepIndex + 1} of {totalSteps}
            </p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-100">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {currentStep.title}
          </h2>
          
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-medium mb-8">
            {currentStep.description}
          </p>

          <StepImage src={currentStep.image} caption={currentStep.title} />

          <DosCard items={currentStep.dos} />
          <DontsCard items={currentStep.donts} />

        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8">
          <button 
            onClick={handlePrev} 
            disabled={currentStepIndex === 0}
            className={`flex items-center space-x-2 py-3 px-6 rounded-xl font-bold transition-colors ${
              currentStepIndex === 0 
                ? 'text-slate-400 bg-slate-100 cursor-not-allowed opacity-50' 
                : 'text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {currentStepIndex < totalSteps - 1 ? (
            <button 
              onClick={handleNext}
              className="flex items-center space-x-2 py-3 px-6 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 shadow-sm transition-colors"
            >
              <span>Next Step</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 py-3 px-6 rounded-xl font-bold bg-safe text-white hover:bg-safe/90 shadow-sm transition-colors"
            >
              <span>Finish</span>
              <CheckCircle className="w-5 h-5" />
            </button>
          )}
        </div>
      </main>

      <EmergencyButton />
    </div>
  );
};

export default Guidance;
