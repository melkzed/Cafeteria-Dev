export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#home" className="logo">Cof<span>fee</span></a>
          <p>Grãos especiais, preparo artesanal e um espaço pensado para quem cria. Em Recife desde 2018.</p>
          <div className="footer-socials">
            <SocialLink label="Instagram">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </SocialLink>
            <SocialLink label="Facebook">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </SocialLink>
            <SocialLink label="Twitter">
              <path d="M4 4l16 16M4 20 20 4" />
            </SocialLink>
          </div>
        </div>
        <FooterCol title="Menu" links={['Cafés Quentes', 'Cafés Gelados', 'Especiais', 'Comes & Bebes']} />
        <FooterCol title="Empresa" links={['Sobre Nós', 'Franquias', 'Blog', 'Contato']} />
        <FooterCol title="Horários" links={['Seg-Sex: 7h-22h', 'Sáb: 8h-23h', 'Dom: 9h-20h']} />
      </div>
      <div className="footer-bottom">
        <p>© 2025 Coffee - Melk Zedek Soluções Tech. Todos os direitos reservados.</p>
        <p>Feito com café em Recife</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      {links.map((link) => (
        <a href="#menu" key={link}>{link}</a>
      ))}
    </div>
  );
}

function SocialLink({ label, children }) {
  return (
    <a className="social-link" href="#home" aria-label={label}>
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </svg>
    </a>
  );
}
