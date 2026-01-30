import React from 'react';
import GradientText from './GradientText';
import GradientButton from './GradientButton';
import GradientBadge from './GradientBadge';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background blobs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse delay-700" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <div className="mb-8">
                    <GradientBadge>New v4.0 is Live</GradientBadge>
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight">
                    Modern <GradientText text="Gradients" from="from-pink-500" via="via-purple-500" to="to-indigo-500" /> <br />
                    For Your Next UI
                </h1>
                <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
                    Unlock a collection of premium, handcrafted gradient colors and micro-components designed to make your web applications look stunning and premium.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <GradientButton from="from-cyan-400" to="to-blue-600" className="w-full sm:w-auto text-lg py-1">
                        Explore Gallery
                    </GradientButton>
                    <button className="text-white hover:text-cyan-400 transition-colors font-semibold flex items-center group">
                        Documentation
                        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
