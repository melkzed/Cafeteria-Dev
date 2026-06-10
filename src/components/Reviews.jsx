const reviews = [
  {
    text: 'Melhor café coado de Recife, sem dúvida. O ambiente é perfeito para trabalhar. A galera do balcão é top.',
    img: 'https://i.pravatar.cc/80?img=11',
    name: 'João da Silva',
    stars: 4
  },
  {
    text: 'Vim com minha equipe para um hackathon informal e ficamos aqui o dia todo. Café, espaço, internet, tudo impecável.',
    img: 'https://i.pravatar.cc/80?img=5',
    name: 'Maria Eduarda',
    stars: 5
  },
  {
    text: 'O espresso deles tem aquele corpo e doçura que eu não acho em nenhum outro lugar aqui no bairro.',
    img: 'https://i.pravatar.cc/80?img=15',
    name: 'Rodolfo M.',
    stars: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="section-wrap">
        <div className="section-header">
          <div className="section-eyebrow">Avaliações</div>
          <h2 className="section-title">Nossos <span>Clientes</span></h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <p className="review-text">{review.text}</p>
              <div className="review-footer">
                <img src={review.img} alt={review.name} className="review-avatar" />
                <div>
                  <div className="review-name">{review.name}</div>
                  <div className="review-stars" aria-label={`${review.stars} estrelas`}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <span className={`star ${index >= review.stars ? 'empty' : ''}`} key={index}>★</span>
                    ))}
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
