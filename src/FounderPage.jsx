import { assetUrl } from './assetUrl.js'
import { founder, studio } from './data.js'
import { SiteLayout } from './components/SiteLayout.jsx'
import { ContactLink, Eyebrow } from './components/Shared.jsx'

export function FounderPage() {
  const home = assetUrl('/')

  return (
    <SiteLayout>
      <section className="section founder-hero" aria-labelledby="founder-title">
        <div className="wrap founder-hero-inner">
          <div className="founder-copy">
            <Eyebrow>Fundadora da Bannwart Studio</Eyebrow>
            <h1 id="founder-title">{founder.name}</h1>
            <p>{founder.summary}</p>
            <a className="button button-primary" href={`${home}#visita`}>Veja o estúdio por dentro</a>
          </div>
          <div className="founder-visual">
            <img src={assetUrl(founder.portrait)} alt={`Retrato de ${founder.name}`} width="480" height="480" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className="section founder-story" aria-labelledby="founder-story-title">
        <div className="wrap founder-story-inner">
          <div className="founder-story-copy">
            <h2 id="founder-story-title">Formação e <em>trajetória.</em></h2>
            <p>Fabiana criou a Bannwart Studio, que recebe alunos na {studio.district}, em São Paulo, desde {studio.since}. O estúdio oferece aulas pelo método original de Pilates, treinamento funcional e atendimento em reabilitação.</p>
            <div className="about-actions">
              <a className="text-link" href={`${home}#modalidades`}>Conheça as modalidades</a>
              <ContactLink />
            </div>
          </div>
          <div className="founder-highlights">
            {founder.highlights.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
