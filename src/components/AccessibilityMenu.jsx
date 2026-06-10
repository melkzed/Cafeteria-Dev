import { useEffect, useState } from 'react';

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [contrast, setContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', fontScale.toString());
    document.body.classList.toggle('a11y-contrast', contrast);
    document.body.classList.toggle('a11y-reduced-motion', reducedMotion);
  }, [fontScale, contrast, reducedMotion]);

  function resetAccessibility() {
    setFontScale(1);
    setContrast(false);
    setReducedMotion(false);
  }

  return (
    <div className="accessibility-menu">
      <button
        className="accessibility-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="accessibility-panel"
        onClick={() => setOpen((current) => !current)}
      >
        Acessibilidade
      </button>
      <div className={`accessibility-panel ${open ? 'open' : ''}`} id="accessibility-panel">
        <strong>Preferências</strong>
        <button type="button" onClick={() => setFontScale((value) => Math.max(0.9, value - 0.1))}>
          A-
        </button>
        <button type="button" onClick={() => setFontScale((value) => Math.min(1.25, value + 0.1))}>
          A+
        </button>
        <button type="button" onClick={() => setContrast((value) => !value)}>
          {contrast ? 'Contraste normal' : 'Alto contraste'}
        </button>
        <button type="button" onClick={() => setReducedMotion((value) => !value)}>
          {reducedMotion ? 'Ativar animações' : 'Reduzir animações'}
        </button>
        <button type="button" onClick={resetAccessibility}>
          Redefinir
        </button>
      </div>
    </div>
  );
}
