import './Screen6_Closing.css';

export default function Screen6() {
  return (
    <section className="screen screen6" id="screen-closing">
      <div className="section-container">
        <div className="screen6__content">
          <div className="screen6__badge">Parceria de Sucesso</div>
          <h2 className="screen6__title">
            Resultados que<br />
            <span className="accent-text">transformam operacoes.</span>
          </h2>
          <p className="screen6__text">
            A analise apresentada demonstra o valor de uma abordagem orientada por dados 
            para a gestao de TI. Cada insight gerado e um passo em direcao a excelencia 
            operacional — e estamos apenas no inicio desta jornada juntos.
          </p>

          <div className="screen6__highlights">
            <div className="screen6__highlight">
              <span className="screen6__highlight-number">500</span>
              <span className="screen6__highlight-label">Chamados Analisados</span>
            </div>
            <div className="screen6__highlight">
              <span className="screen6__highlight-number">76%</span>
              <span className="screen6__highlight-label">SLA Atual</span>
            </div>
            <div className="screen6__highlight">
              <span className="screen6__highlight-number">-15%</span>
              <span className="screen6__highlight-label">Reducao de Volume</span>
            </div>
          </div>

          <div className="screen6__cta-area">
            <a href="mailto:contato@porfiriolabs.com" className="screen6__cta" id="cta-next-steps">
              Agendar proximos passos
            </a>
            <p className="screen6__cta-sub">
              Vamos definir juntos as acoes de melhoria para o proximo ciclo.
            </p>
          </div>
        </div>

        <footer className="screen6__footer">
          <div className="screen6__footer-inner">
            <div className="screen6__footer-brand">
              <span className="screen6__footer-logo-mark">P</span>
              <span className="screen6__footer-logo-text">PorfirioLabs</span>
            </div>
            <p className="screen6__footer-copy">
              Operational Intelligence. Data-Driven Decisions.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
