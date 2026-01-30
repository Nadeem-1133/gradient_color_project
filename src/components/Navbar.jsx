import React from 'react';
import GradientText from './GradientText';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-blue-600 animate-pulse" />
                    <GradientText text="Lumina" className="text-2xl tracking-tighter" />
                </div>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
                    <a href="#" className="hover:text-white transition-colors">Gradients</a>
                    <a href="#" className="hover:text-white transition-colors">Components</a>
                    <a href="#" className="hover:text-white transition-colors">Resources</a>
                    <button className="px-5 py-2 rounded-full bg-white text-black font-bold hover:bg-cyan-400 transition-all duration-300">
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
