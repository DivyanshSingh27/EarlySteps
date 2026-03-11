import React from 'react';
import Navbar from '../components/Navbar';
import Hero3D from '../components/Hero3D';
import EmergencyCard from '../components/EmergencyCard';
import emergencyData from '../data/emergencySteps.json';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow flex flex-col pt-16">
        <Hero3D />
        
        <section className="py-16 bg-white relative">
          {/* Subtle Top Divider */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight mb-4">
                Emergency Categories
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                Select a category below to access step-by-step guidance for immediate medical precautions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(emergencyData).map(([id, category]) => (
                <EmergencyCard key={id} id={id} category={category} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-slate-900 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2026 EarlyStep Emergency Guidance. Always call 911 for life-threatening emergencies.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
