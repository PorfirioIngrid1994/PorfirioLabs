import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import WizardNavigation from './components/WizardNavigation';
import Screen1 from './sections/Screen1_Institutional';
import Screen3 from './sections/Screen3_SLA';
import Screen4 from './sections/Screen4_Pareto';
import Screen5 from './sections/Screen5_Evolution';
import Screen6 from './sections/Screen6_Closing';
import './App.css';

function App() {
  const [isReportMode, setIsReportMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const reportScreens = [
    <Screen3 key="s3" />,
    <Screen4 key="s4" />,
    <Screen5 key="s5" />,
    <Screen6 key="s6" />
  ];

  const totalSteps = reportScreens.length;

  useEffect(() => {
    // Scroll to top when step changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep, isReportMode]);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) setCurrentStep(c => c + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  const handleHomeClick = () => {
    setIsReportMode(false);
    setCurrentStep(0);
  };

  return (
    <div className="app" id="app-root">
      <Navbar 
        isReportMode={isReportMode} 
        currentStep={currentStep} 
        totalSteps={totalSteps} 
        onHomeClick={handleHomeClick} 
      />
      
      <main className={`app__main ${isReportMode ? 'app__main--wizard' : ''}`}>
        {!isReportMode ? (
          <div className="app__landing">
            <Screen1 onStartReport={() => setIsReportMode(true)} />
          </div>
        ) : (
          <div className="app__wizard-container">
            <div className="app__wizard-step animate-on-scroll visible">
              {reportScreens[currentStep]}
            </div>
            <WizardNavigation 
              onPrevious={handlePrevious} 
              onNext={handleNext} 
              isFirst={currentStep === 0} 
              isLast={currentStep === totalSteps - 1} 
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
