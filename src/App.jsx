import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GradientsSection from './components/GradientsSection';
import GradientGenerator from './components/GradientGenerator';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <main>
        <Hero />
        <GradientsSection />
        <GradientGenerator />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black text-center text-gray-500 text-sm">
        <p>&copy; 2026 Lumina Gradient Labs. Built for aesthetic excellence.</p>
      </footer>
    </div>
  );
}

export default App;
