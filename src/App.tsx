import React from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection'; 

function App() {
  return (
    <div className="bg-premium-bg min-h-screen text-premium-text font-sans">
      <Navigation />
      <HeroSection />
    </div>
  );
}

export default App;