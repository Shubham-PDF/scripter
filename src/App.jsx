import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import ChatSection from './components/ChatSection';

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-white via-neutral-50 to-white"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <ChatSection />
      )}
    </div>
  );
};

export default App;