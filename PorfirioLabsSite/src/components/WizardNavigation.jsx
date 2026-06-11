import './WizardNavigation.css';

export default function WizardNavigation({ onPrevious, onNext, isFirst, isLast }) {
  return (
    <div className="wizard-nav">
      <div className="wizard-nav__inner">
        <button 
          className={`wizard-nav__btn wizard-nav__btn--prev ${isFirst ? 'wizard-nav__btn--hidden' : ''}`}
          onClick={onPrevious}
          disabled={isFirst}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Anterior
        </button>

        <button 
          className={`wizard-nav__btn wizard-nav__btn--next ${isLast ? 'wizard-nav__btn--hidden' : ''}`}
          onClick={onNext}
          disabled={isLast}
        >
          Próximo
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
