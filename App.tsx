
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import SkinQuizModal from './components/SkinQuizModal';
import { ARTICLES } from './constants';

const App: React.FC = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero onStartQuiz={() => setIsQuizOpen(true)} />

        <section id="experience" className="py-24 max-w-7xl mx-auto px-6">
          <div className="bg-soft-sage/40 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=1200" 
                alt="Personalized experience"
                className="w-full h-full object-cover opacity-80 mix-blend-multiply"
              />
            </div>
            <div className="relative z-10 max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage-dark">Your Ritual</span>
              <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-6 leading-tight">
                Personalized Care <br /> <span className="italic">Powered by Science</span>
              </h2>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                No more guessing. Our interactive experience analyzes your skin profile to build a custom morning and evening ritual that evolves with you.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'Targeted Ingredient Selection',
                  'Evolving Seasonal Routines',
                  'One-on-one Expert Guidance'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <svg className="w-5 h-5 text-sage-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setIsQuizOpen(true)}
                className="px-8 py-4 bg-sage-dark text-white rounded-full font-medium shadow-lg shadow-sage-dark/20 hover:scale-105 transition-all"
              >
                Start Your Skin Profile
              </button>
            </div>
          </div>
        </section>

        <FeaturedProducts />
        
        <HowItWorks />

        <section id="journal" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-4xl font-serif">The Journal</h2>
              <button className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1">View Journal</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {ARTICLES.map((article) => (
                <div key={article.id} className="group cursor-pointer">
                  <div className="aspect-video overflow-hidden rounded-3xl mb-6 bg-gray-50">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sage-dark">{article.category}</span>
                  <h3 className="text-xl font-serif mt-2 mb-3 group-hover:text-sage-dark transition-colors">{article.title}</h3>
                  <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">{article.readTime}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
      </main>

      <Footer />

      <SkinQuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </div>
  );
};

export default App;
