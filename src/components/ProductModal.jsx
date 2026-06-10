import { formatBRL } from '../utils/format.js';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  function addProduct() {
    onAddToCart(product.id);
    onClose();
  }

  return (
    <div className="product-modal-overlay open" onClick={onClose}>
      <article className="product-modal" onClick={(event) => event.stopPropagation()} aria-modal="true" role="dialog" aria-labelledby="product-title">
        <button className="product-modal-close" type="button" onClick={onClose} aria-label="Fechar detalhes">
          ×
        </button>
        <div className="product-detail-img">
          <img src={product.img} alt={product.name} />
          {product.badge && <span className="menu-card-badge">{product.badge}</span>}
        </div>
        <div className="product-detail-body">
          <span className="product-detail-category">{product.cat}</span>
          <h3 id="product-title">{product.name}</h3>
          <p>{product.desc}</p>
          <div className="product-detail-meta">
            <div>
              <span>Preço</span>
              <strong>{formatBRL(product.price)}</strong>
            </div>
            <div>
              <span>Antes</span>
              <strong>{formatBRL(product.old)}</strong>
            </div>
          </div>
          <button className="btn-primary product-detail-add" type="button" onClick={addProduct}>
            Adicionar ao Carrinho
          </button>
        </div>
      </article>
    </div>
  );
}
