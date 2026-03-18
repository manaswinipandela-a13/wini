import React, { useState } from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import Footer from './components/Footer.jsx';
import OnboardingModal from './components/OnboardingModal.jsx';
import { Toaster } from './components/ui/toaster';

function App() {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  const handleGetStartedClick = () => {
    setIsOnboardingOpen(true);
  };

  const handleJoinNowClick = () => {
    setIsOnboardingOpen(true);
  };

  const handleCloseOnboarding = () => {
    setIsOnboardingOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header onGetStartedClick={handleGetStartedClick} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onJoinNowClick={handleJoinNowClick} />} />
          </Routes>
        </main>
        <Footer />
        <OnboardingModal isOpen={isOnboardingOpen} onClose={handleCloseOnboarding} />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;