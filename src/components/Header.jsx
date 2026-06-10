export default function Header({ cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#home" className="logo">
          Cof<span>fee</span>
        </a>
        <nav className="navbar" aria-label="Navegação principal">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">Sobre</a>
          <a href="#reviews">Avaliações</a>
          <a href="#address">Endereço</a>
        </nav>
        <div className="header-actions">
          <button className="search-btn" type="button" aria-label="Buscar">
            <svg width="18" height="18" fill="none" stroke="#d3ad7f" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="cart-btn" type="button" onClick={onOpenCart} aria-label="Abrir carrinho">
            <svg width="18" height="18" fill="none" stroke="#d3ad7f" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className={`cart-count ${cartCount > 0 ? 'visible' : ''}`}>{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
