import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import VideoCalls from './pages/VideoCalls';
import CRM from './pages/CRM';
import Emails from './pages/Emails';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('comm1173-theme');
    return saved !== null ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('comm1173-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('comm1173-theme', 'light');
    }
  }, [isDark]);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen w-full flex flex-col bg-[#E8EAED] dark:bg-[#0E1013] text-zinc-900 dark:text-zinc-200 antialiased transition-colors duration-150 ease-out">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-700 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar isDark={isDark} setIsDark={setIsDark} />

        <main
          id="main-content"
          className="flex-1 pt-24 pb-16 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/video-calls" element={<VideoCalls />} />
            <Route path="/crm" element={<CRM />} />
            <Route path="/emails" element={<Emails />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}