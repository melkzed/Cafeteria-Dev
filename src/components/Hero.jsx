import Steam from './Steam.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <Steam />
      <div className="hero-inner">
        <div className="hero-eyebrow">Desde 2018 - Recife, PE</div>
        <h1>
          O café que<br />
          <em>inspira código.</em>
        </h1>
        <p className="hero-desc">
          Grãos especiais, preparo artesanal e ambiente pensado para quem cria. Venha codar com o melhor café de Recife.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn-primary">
            Ver o Menu
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#about" className="btn-ghost">
            <span className="arrow-circle">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </span>
            Nossa história
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <div className="hero-stat-num">12k+</div>
            <div className="hero-stat-label">Clientes Felizes</div>
          </div>
          <div>
            <div className="hero-stat-num">36</div>
            <div className="hero-stat-label">Itens no Menu</div>
          </div>
          <div>
            <div className="hero-stat-num">4.9</div>
            <div className="hero-stat-label">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  );
}
