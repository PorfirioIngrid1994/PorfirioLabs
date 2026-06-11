import { useEffect, useRef, useState } from 'react';
import './BigNumber.css';

export default function BigNumber({ value, label, suffix = '', prefix = '', delay = 0 }) {
  const [displayed, setDisplayed] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const numericValue = parseFloat(String(value).replace(',', '.'));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1200;
    const startTime = Date.now() + delay;
    const isFloat = !Number.isInteger(numericValue);

    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericValue * eased;
      
      setDisplayed(isFloat ? parseFloat(current.toFixed(1)) : Math.round(current));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, numericValue, delay]);

  return (
    <div className={`big-number ${isVisible ? 'big-number--visible' : ''}`} ref={ref}>
      <div className="big-number__value">
        {prefix && <span className="big-number__prefix">{prefix}</span>}
        <span className="big-number__digits">{displayed}</span>
        {suffix && <span className="big-number__suffix">{suffix}</span>}
      </div>
      <p className="big-number__label">{label}</p>
    </div>
  );
}
