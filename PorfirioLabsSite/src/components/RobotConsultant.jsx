import { useEffect, useRef, useState } from 'react';
import './RobotConsultant.css';

export default function RobotConsultant({ insight, visible = true }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!insight || !visible) return;
    
    setDisplayedText('');
    setIsTyping(true);
    indexRef.current = 0;
    
    const interval = setInterval(() => {
      if (indexRef.current < insight.length) {
        setDisplayedText(insight.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [insight, visible]);

  if (!visible) return null;

  return (
    <div className="robot-consultant" id="robot-consultant">
      <div className="robot__avatar">
        <svg viewBox="0 0 80 80" className="robot__svg" aria-hidden="true">
          {/* Head */}
          <rect x="16" y="12" width="48" height="40" rx="8" fill="#000" />
          {/* Eyes */}
          <circle cx="32" cy="30" r="5" fill="#FF7F00" className="robot__eye" />
          <circle cx="48" cy="30" r="5" fill="#FF7F00" className="robot__eye" />
          {/* Mouth */}
          <rect x="28" y="40" width="24" height="3" rx="1.5" fill="#FF7F00" />
          {/* Antenna */}
          <line x1="40" y1="12" x2="40" y2="4" stroke="#FF7F00" strokeWidth="2" />
          <circle cx="40" cy="3" r="3" fill="#FF7F00" className="robot__antenna-tip" />
          {/* Body */}
          <rect x="24" y="54" width="32" height="18" rx="4" fill="#000" />
          {/* Body accent */}
          <rect x="36" y="58" width="8" height="4" rx="2" fill="#FF7F00" />
        </svg>
        <span className="robot__label">Consultor IA</span>
      </div>
      <div className="robot__bubble">
        <div className="robot__bubble-arrow" />
        <p className="robot__text">
          {displayedText}
          {isTyping && <span className="robot__cursor">|</span>}
        </p>
      </div>
    </div>
  );
}
