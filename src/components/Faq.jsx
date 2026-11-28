import { Plus } from 'lucide-react'
import { faqs } from '../data.js'
import { ContactLink } from './Shared.jsx'

export function Faq() {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title">Perguntas <em>frequentes.</em></h2>
        <div className="faq-list">
          {faqs.map(({ question, answer }) => (
            <details key={question} name="studio-faq">
              <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <ContactLink className="text-link" message="Olá! Tenho uma dúvida sobre as aulas na Bannwart Studio.">Tire sua dúvida pelo WhatsApp</ContactLink>
      </div>
    </section>
  )
}
