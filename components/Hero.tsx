
import React from 'react';

interface HeroProps {
  onStartQuiz: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartQuiz }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with abstract soft shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-soft-sage/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-soft-blush/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase bg-white/50 backdrop-blur-sm rounded-full text-sage-dark border border-sage-dark/10">
          Reimagine your routine
        </span>
        <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[1.1] text-gray-900">
          Elevate Your <br /> <span className="italic">Skin Care Ritual</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover tailored solutions for radiant, healthy skin. Our clean formulas are designed to work in harmony with your natural rhythm.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStartQuiz}
            className="px-10 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-black transition-all hover:scale-105 shadow-lg shadow-black/10"
          >
            Start Your Routine
          </button>
          <button className="px-10 py-4 bg-white text-gray-900 rounded-full font-medium border border-gray-200 hover:border-gray-900 transition-all hover:bg-gray-50">
            Explore Products
          </button>
        </div>
      </div>

      {/* Floating Product Teasers */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
