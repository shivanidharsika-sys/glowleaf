
import React from 'react';
import { PRODUCTS } from '../constants';

const FeaturedProducts: React.FC = () => {
  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif mb-4">Our Essentials</h2>
            <p className="text-gray-500 leading-relaxed">
              Curated formulas crafted with clean, sustainably sourced ingredients to address your unique skin needs.
            </p>
          </div>
          <button className="text-sage-dark font-semibold border-b-2 border-soft-sage hover:border-sage-dark transition-all pb-1 uppercase tracking-widest text-xs">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-50 mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 hover:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button className="w-full py-3 bg-gray-900 text-white rounded-2xl font-medium shadow-xl">
                    Add to Cart
                  </button>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{product.category}</span>
                    <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  </div>
                  <span className="font-medium text-gray-900">{product.price}</span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                  {product.benefits}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
