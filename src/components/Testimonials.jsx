import { Quote, Star } from 'lucide-react'
import { testimonials } from '../data.js'
import { Eyebrow } from './Shared.jsx'

export function Testimonials() {
  return (
    <section id="depoimentos" className="section reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section-intro">
          <Eyebrow>Avaliações do Google</Eyebrow>
          <h2 id="reviews-title">O que dizem sobre <em>o estúdio.</em></h2>
        </div>
        <div className="review-grid">
          {testimonials.map(({ name, quote, rating, excerpt, role }) => (
            <figure key={name} className="review-card">
              <div className="review-card-header">
                <span className="review-stars" role="img" aria-label={`${rating} de 5 estrelas`}>
                  {Array.from({ length: rating }, (_, index) => <Star key={index} size={17} aria-hidden="true" />)}
                </span>
                <Quote className="review-quote-icon" size={27} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <blockquote><p>{quote}</p></blockquote>
              <figcaption>
                <span className="review-author">{name}</span>
                {role && <span className="review-note">{role}</span>}
                {excerpt && <span className="review-note">Trecho da avaliação</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
