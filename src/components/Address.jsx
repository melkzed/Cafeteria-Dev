export default function Address() {
  return (
    <section id="address" className="address-section">
      <div className="section-wrap">
        <div className="section-header">
          <div className="section-eyebrow">Localização</div>
          <h2 className="section-title">Nos <span>Encontre</span></h2>
        </div>
        <div className="map-wrap">
          <iframe
            title="Mapa da cafeteria"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15799.326847163155!2d-34.923857744580076!3d-8.118611099999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1fad6113eb0d%3A0xce72a16ab5119e6d!2sThe%20American%20Coffee%20and%20Cake%2C%20Co.!5e0!3m2!1spt-BR!2sbr!4v1754933853794!5m2!1spt-BR!2sbr"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
