const aboutImage = new URL('../../assets/images/about-img.jpg', import.meta.url).href;

export default function About() {
  return (
    <section id="about">
      <div className="section-wrap">
        <div className="section-header">
          <div className="section-eyebrow">Nossa história</div>
          <h2 className="section-title">O que faz o nosso café <span>especial</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-img-wrap">
            <img src={aboutImage} alt="Café especial" />
            <div className="about-img-badge">
              <span>6+</span>
              <span>Anos</span>
            </div>
          </div>
          <div className="about-content">
            <h3>Da origem ao seu copo, cada detalhe importa.</h3>
            <p>Nossos grãos vêm diretamente de pequenos produtores do cerrado mineiro e da zona da mata pernambucana, selecionados pessoalmente pela nossa equipe a cada temporada.</p>
            <p>O resultado é uma xícara honesta: com personalidade própria, sem esconder as notas naturais de cada terroir por trás de torras excessivas.</p>
            <div className="about-features">
              <AboutFeature icon="☕" title="Grãos Especiais" text="Origem única, rastreada" />
              <AboutFeature icon="🌿" title="Sustentável" text="Embalagens recicláveis" />
              <AboutFeature icon="⚗️" title="Baristas Treinados" text="Certificação SCA" />
              <AboutFeature icon="📦" title="Atendimento à Mesa" text="Pedido identificado no salão" />
            </div>
            <a href="#menu" className="btn-primary btn-top-space">Explorar o Menu</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutFeature({ icon, title, text }) {
  return (
    <div className="about-feature">
      <div className="about-feature-icon">{icon}</div>
      <div className="about-feature-text">
        <strong>{title}</strong>
        {text}
      </div>
    </div>
  );
}
