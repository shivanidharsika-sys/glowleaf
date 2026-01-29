
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold tracking-tight text-sage-dark mb-6 uppercase">GLOWLEAF</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Empowering you to feel confident in your natural skin through science-backed, clean formulas and intentional rituals.
            </p>
            <div className="flex space-x-4">
              {['instagram', 'pinterest', 'twitter'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-sage-dark hover:border-sage-dark transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current opacity-70 rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Cleansers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Serums</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Moisturizers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Sets & Gifts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Stay in the Glow</h4>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Subscribe for skin care tips, early access, and 10% off your first order.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full pb-3 border-b border-gray-200 outline-none text-sm focus:border-sage-dark transition-colors"
              />
              <button className="absolute right-0 top-0 text-sage-dark font-bold text-xs uppercase tracking-widest">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium uppercase tracking-widest">
          <p>© 2024 Glowleaf Skin Care. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-black">Privacy</a>
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
