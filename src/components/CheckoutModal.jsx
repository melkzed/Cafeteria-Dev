import { useEffect, useMemo, useState } from 'react';
import { formatBRL } from '../utils/format.js';

export default function CheckoutModal({ open, items, total, cartCount, onClose, onClearCart, showToast }) {
  const [step, setStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState({ name: '', table: '', notes: '' });
  const [successCode, setSuccessCode] = useState('');
  const success = step === 3;

  useEffect(() => {
    if (open) {
      setStep(1);
      setSuccessCode('');
    }
  }, [open]);

  const modalTitle = useMemo(() => {
    if (success) return 'Pedido Enviado!';
    return step === 1 ? 'Identificação da Mesa' : 'Revisão do Pedido';
  }, [step, success]);

  if (!open) return null;

  function updateField(field, value) {
    setOrderDetails((current) => ({
      ...current,
      [field]: value
    }));
  }

  function nextStep() {
    if (step === 1) {
      if (!orderDetails.name.trim() || !orderDetails.table.trim()) {
        showToast('Informe nome e mesa para continuar.');
        return;
      }
      setStep(2);
      return;
    }

    const code = `MS${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setSuccessCode(code);
    setStep(3);
    onClearCart();
  }

  function closeAfterSuccess() {
    onClose();
    setStep(1);
  }

  return (
    <div className="modal-overlay open" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="modal-header">
          <div className="modal-title" id="checkout-title">{modalTitle}</div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar finalização">
            ×
          </button>
        </div>

        {!success && (
          <div className="steps-bar">
            <div className={`step ${step === 1 ? 'active' : 'done'}`}>
              <div className="step-num">{step > 1 ? '✓' : '1'}</div>
              <span className="step-label">Mesa</span>
            </div>
            <div className={`step ${step === 2 ? 'active' : ''}`}>
              <div className="step-num">2</div>
              <span className="step-label">Revisão</span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="modal-body">
            <p className="form-helper">Informe como a equipe deve identificar o pedido no salão.</p>
            <div className="form-row two">
              <div className="form-group">
                <label className="form-label" htmlFor="customerName">Nome de identificação</label>
                <input
                  className="form-input"
                  id="customerName"
                  placeholder="Ex: Melk"
                  type="text"
                  value={orderDetails.name}
                  onChange={(event) => updateField('name', event.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="tableNumber">Mesa</label>
                <input
                  className="form-input"
                  id="tableNumber"
                  placeholder="Ex: 12"
                  type="text"
                  value={orderDetails.table}
                  onChange={(event) => updateField('table', event.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="orderNotes">Observações</label>
                <textarea
                  className="form-input form-textarea"
                  id="orderNotes"
                  placeholder="Ex: sem açúcar, entregar junto, alergias"
                  value={orderDetails.notes}
                  onChange={(event) => updateField('notes', event.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="modal-body">
            <div className="order-context">
              <div>
                <span>Nome</span>
                <strong>{orderDetails.name}</strong>
              </div>
              <div>
                <span>Mesa</span>
                <strong>{orderDetails.table}</strong>
              </div>
            </div>
            {orderDetails.notes && (
              <p className="order-notes"><strong>Observações:</strong> {orderDetails.notes}</p>
            )}
            <div className="order-summary-items">
              {items.map((item) => (
                <div className="summary-item" key={item.id}>
                  <div>
                    <div className="summary-item-name">{item.name}</div>
                    <div className="summary-item-qty">Quantidade: {item.qty}</div>
                  </div>
                  <div className="summary-item-price">{formatBRL(item.price * item.qty)}</div>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div className="summary-row"><span>Produtos</span><span>{cartCount} item(ns)</span></div>
              <div className="summary-row"><span>Atendimento</span><span className="text-success">Mesa {orderDetails.table}</span></div>
              <div className="summary-row total"><span>Total</span><span>{formatBRL(total)}</span></div>
            </div>
          </div>
        )}

        {success && (
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <h3>Pedido recebido pela cozinha.</h3>
            <p>Vamos preparar seu pedido e levar até a mesa {orderDetails.table}.<br />Identificação: {orderDetails.name}.</p>
            <div className="order-code">{successCode}</div>
            <p className="success-note">Use este código se precisar falar com a equipe.</p>
            <button className="btn-primary success-back-btn" type="button" onClick={closeAfterSuccess}>
              Voltar ao Menu
            </button>
          </div>
        )}

        {!success && (
          <div className="modal-footer">
            <button className={`btn-back ${step === 1 ? 'is-hidden' : ''}`} type="button" onClick={() => setStep(1)}>
              ← Voltar
            </button>
            <button className="btn-next" type="button" onClick={nextStep}>
              {step === 1 ? 'Revisar Pedido →' : '✓ Enviar Pedido'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
