import { formatBRL } from '../utils/format.js';

export default function CartSidebar({ open, items, total, onClose, onCheckout, onChangeQty, onRemove }) {
  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`cart-sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="cart-header">
          <div className="cart-title">Seu Carrinho</div>
          <button className="cart-close" type="button" onClick={onClose} aria-label="Fechar carrinho">
            ×
          </button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>Seu carrinho está vazio.<br />Adicione algum item do menu!</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{formatBRL(item.price)}</div>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" type="button" onClick={() => onChangeQty(item.id, -1)} aria-label={`Remover uma unidade de ${item.name}`}>
                    −
                  </button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" type="button" onClick={() => onChangeQty(item.id, 1)} aria-label={`Adicionar uma unidade de ${item.name}`}>
                    +
                  </button>
                </div>
                <button className="cart-remove" type="button" onClick={() => onRemove(item.id)} aria-label={`Remover ${item.name}`}>
                  🗑
                </button>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>{formatBRL(total)}</span>
            </div>
            <div className="cart-subtotal">
              <span>Atendimento</span>
              <span className="text-success">Mesa</span>
            </div>
            <div className="cart-total">
              <span>Total</span>
              <span className="cart-total-price">{formatBRL(total)}</span>
            </div>
            <button className="checkout-btn" type="button" onClick={onCheckout}>
              Finalizar Pedido
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
