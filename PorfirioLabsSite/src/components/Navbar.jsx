import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ isReportMode, currentStep, totalSteps, onHomeClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-navbar">
      <div className="navbar__inner">
        <button 
          className="navbar__logo" 
          onClick={onHomeClick}
          id="logo-home-btn"
          aria-label="Voltar à página inicial"
        >
          <span className="navbar__logo-mark">P</span>
          <span className="navbar__logo-text">PorfírioLabs</span>
        </button>

        {isReportMode && (
          <div className="navbar__step-indicator">
            <span className="navbar__step-text">Etapa {currentStep + 1} de {totalSteps}</span>
          </div>
        )}

        <div className="navbar__progress">
          <div 
            className="navbar__progress-bar" 
            style={{ width: isReportMode ? `${((currentStep + 1) / totalSteps) * 100}%` : '0%' }}
          />
        </div>
      </div>
    </nav>
  );
}
