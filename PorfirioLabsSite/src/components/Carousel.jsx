import { useRef, useEffect, useState } from 'react';
import './Carousel.css';

export default function Carousel({ items, title, autoPlay = true, direction = 'left' }) {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!autoPlay || isPaused) return;
    const track = trackRef.current;
    if (!track) return;

    let animationId;
    let position = direction === 'right' ? track.scrollWidth / 2 : 0;

    const animate = () => {
      if (direction === 'right') {
        position -= 0.5;
        if (position <= 0) {
          position = track.scrollWidth / 2;
        }
      } else {
        position += 0.5;
        if (position >= track.scrollWidth / 2) {
          position = 0;
        }
      }
      
      track.style.transform = `translateX(-${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [autoPlay, isPaused, direction]);

  const displayItems = [...items, ...items];

  return (
    <div className="carousel" id={`carousel-${(title || '').replace(/\s+/g, '-').toLowerCase()}`}>
      {title && <h3 className="carousel__title">{title}</h3>}
      <div
        className="carousel__viewport"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="carousel__track" ref={trackRef}>
          {displayItems.map((item, i) => (
            <div className="carousel__item" key={i}>
              {item.icon && <span className="carousel__icon">{item.icon}</span>}
              <span className="carousel__name">{item.name}</span>
              {item.description && (
                <span className="carousel__desc">{item.description}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
