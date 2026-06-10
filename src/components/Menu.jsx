import { useState } from 'react';
import { formatBRL } from '../utils/format.js';

const filters = [
  { label: 'Todos', value: 'all' },
  { label: 'Quentes', value: 'quente' },
  { label: 'Gelados', value: 'gelado' },
  { label: 'Especiais', value: 'especial' },
  { label: 'Comes', value: 'alimento' }
];

export default function Menu({ products, onAddToCart, onShowDetails }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const filteredProducts = activeFilter === 'all'
    ? products
    : products.filter((product) => product.cat === activeFilter);

  return (
    <section id="menu" className="menu-section">
      <div className="section-wrap">
        <div className="section-header">
          <div className="section-eyebrow">Cardápio</div>
          <h2 className="section-title">Nosso <span>Menu</span></h2>
        </div>
        <div className="menu-filters" role="list" aria-label="Filtrar cardápio">
          {filters.map((filter) => (
            <button
              className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="menu-grid">
          {filteredProducts.map((product) => (
            <article className="menu-card" key={product.id}>
              <button className="menu-card-img" type="button" onClick={() => onShowDetails(product)} aria-label={`Ver detalhes de ${product.name}`}>
                <img src={product.img} alt={product.name} />
                {product.badge && <span className="menu-card-badge">{product.badge}</span>}
              </button>
              <div className="menu-card-body">
                <h3 className="menu-card-name">{product.name}</h3>
                <p className="menu-card-desc">{product.desc}</p>
                <div className="menu-card-footer">
                  <div className="menu-card-prices">
                    <span className="price-current">{formatBRL(product.price)}</span>
                    <span className="price-old">{formatBRL(product.old)}</span>
                  </div>
                  <div className="menu-card-actions">
                    <button className="menu-detail-btn" type="button" onClick={() => onShowDetails(product)}>
                      Detalhes
                    </button>
                    <button className="add-to-cart-btn" type="button" onClick={() => onAddToCart(product.id)} aria-label={`Adicionar ${product.name} ao carrinho`}>
                      +
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
