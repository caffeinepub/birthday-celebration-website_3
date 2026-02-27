import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import MessageSection from './components/MessageSection';
import CountdownSection from './components/CountdownSection';
import SurpriseSection from './components/SurpriseSection';
import Footer from './components/Footer';
import MusicToggle from './components/MusicToggle';

function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ background: 'oklch(0.99 0.005 340)' }}
    >
      <MusicToggle />
      <HeroSection />
      <GallerySection />
      <MessageSection />
      <CountdownSection />
      <SurpriseSection />
      <Footer />
    </div>
  );
}

export default App;
