import { AudioLines, CircleCheck, Clock, Dumbbell, Image, Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react'
import { showContentPreview } from './contentPreview.js'
import { locations, mapsLink, modalities, navigation, photos, pilatesVideo, studio, whatsappLink } from './data.js'
import { Brand, ContactLink, Eyebrow, Photo } from './components/Shared.jsx'
import { Header } from './components/Header.jsx'
import { Gallery } from './components/Gallery.jsx'
import { Faq } from './components/Faq.jsx'
import { PilatesVideo } from './components/PilatesVideo.jsx'

const studioWhatsApp = whatsappLink(studio.whatsapp, 'Olá! Gostaria de agendar uma aula na Bannwart Studio.')
const hasWhatsApp = studioWhatsApp || locations.some(({ whatsapp }) => whatsappLink(whatsapp, 'Olá!'))

function Hero() {
  return (
    <>
      <section id="inicio" className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <Eyebrow>Pilates e treinamento funcional</Eyebrow>
            <h1 id="hero-title">Movimento,<br />equilíbrio e<br /><em>qualidade de vida.</em></h1>
            <p className="hero-description">Cuide do corpo e do seu bem-estar com Pilates e treinamento funcional em São Paulo.</p>
            <div className="hero-actions">
              <ContactLink />
              <a className="text-link hero-units" href="#unidades">Veja como chegar</a>
            </div>
            <a className="hero-benefit" href="#beneficios"><CircleCheck size={18} aria-hidden="true" /> Aceitamos {studio.acceptedBenefits.map(({ name }) => name).join(' e ')}</a>
          </div>
          <figure className="hero-visual">
            <Photo photo={photos.studio} sizes="(max-width: 780px) 100vw, (max-width: 1150px) 55vw, 665px" priority />
            <figcaption><MapPin size={16} aria-hidden="true" /> Bannwart Studio <span>·</span> São Paulo, SP</figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}

function Benefits() {
  return (
    <section id="beneficios" className="benefits" aria-labelledby="benefits-title">
      <div className="wrap benefits-inner">
        <div>
          <h2 id="benefits-title">Use seu benefício <em>no estúdio.</em></h2>
          <p>Consulte pelo WhatsApp como agendar com seu plano.</p>
        </div>
        <ul className="benefits-list" aria-label="Benefícios aceitos">
          {studio.acceptedBenefits.map(({ id, name, plan, formerName }) => (
            <li className={`benefit-card benefit-${id}`} key={id}>
              <CircleCheck size={20} aria-hidden="true" />
              <span>
                <strong>{name}</strong>
                <span className="benefit-plan">Plano {plan}</span>
                {formerName && <small>Antigo {formerName}</small>}
              </span>
            </li>
          ))}
        </ul>
        <ContactLink className="button button-benefits" message="Olá! Gostaria de saber como agendar uma aula pelo Wellhub ou TotalPass na Bannwart Studio.">
          Agendar com benefício
        </ContactLink>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="sobre" className="section about" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <figure className="about-visual">
          <Photo photo={photos.equipment} sizes="(max-width: 780px) 100vw, 48vw" />
        </figure>
        <div className="about-copy">
          <Eyebrow>Sobre a Bannwart</Eyebrow>
          <h2 id="about-title">Um espaço para se mover <em>no seu ritmo.</em></h2>
          <p>A Bannwart Studio reúne Pilates e treinamento funcional na Vila São Geraldo, em São Paulo.</p>
          <p>O convite é fazer do movimento um momento de cuidado com o corpo, no seu próprio ritmo.</p>
          {studio.differentials.length > 0 && <ul>{studio.differentials.map((item) => <li key={item}>{item}</li>)}</ul>}
          <a className="text-link" href="#modalidades">Explore as modalidades</a>
        </div>
      </div>
    </section>
  )
}

function Modalities() {
  return (
    <section id="modalidades" className="section modalities" aria-labelledby="modalities-title">
      <div className="wrap">
        <div className="section-intro">
          <Eyebrow>Modalidades</Eyebrow>
          <h2 id="modalities-title">Escolha como <em>se mover.</em></h2>
        </div>
        <div className="two-columns">
          {modalities.map(({ id, name, description, photo }) => {
            const Icon = id === 'pilates' ? AudioLines : Dumbbell
            return (
              <article key={id} id={id} className="modality-card">
                <Photo photo={photo} sizes="(max-width: 700px) 100vw, 48vw" />
                <div className="card-body">
                  <div className="card-icon"><Icon size={22} aria-hidden="true" /></div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="modality-actions">
                    <ContactLink className="text-link" message={`Olá! Gostaria de saber mais sobre ${name} na Bannwart Studio.`}>Tenho interesse <span className="sr-only">em {name}</span></ContactLink>
                    {id === 'pilates' && (pilatesVideo.src || showContentPreview) && <a className="text-link" href="#demonstracao">Ver demonstração</a>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Locations() {
  return (
    <section id="unidades" className="section locations" aria-labelledby="locations-title">
      <div className="wrap locations-inner">
        <div className="section-intro">
          <Eyebrow>Localização</Eyebrow>
          <h2 id="locations-title">Encontre <em>o estúdio.</em></h2>
        </div>
        <div className="locations-list">
          {locations.map((location) => {
            const { id, name, address, photo, hours, modalities, whatsapp } = location
            const number = whatsapp || studio.whatsapp
            return (
              <article key={id} className="location-card">
                {photo && <Photo photo={photo} sizes="(max-width: 700px) 100vw, 48vw" />}
                {!photo && showContentPreview && (
                  <div className="facade-preview"><Image size={26} aria-hidden="true" /> Espaço para a foto da fachada</div>
                )}
                <div className="location-body">
                  <div className="card-icon"><MapPin size={23} aria-hidden="true" /></div>
                  <h3>{name}</h3>
                  <address>{address}<br />São Paulo, SP</address>
                  {hours.length > 0 && <p className="location-hours"><Clock size={17} aria-hidden="true" /><span>{hours.join(' · ')}</span></p>}
                  {!hours.length && showContentPreview && <p className="location-hours"><Clock size={17} aria-hidden="true" /> Horários a confirmar</p>}
                  {modalities.length > 0 && <p>{modalities.join(' · ')}</p>}
                  <div className="location-actions">
                    <a href={mapsLink(location)} className="button button-map" target="_blank" rel="noopener noreferrer">
                      <Navigation size={17} aria-hidden="true" /> Como chegar <span className="sr-only">à unidade {name} no Google Maps</span>
                    </a>
                    {number && <ContactLink number={number} message={`Olá! Gostaria de agendar uma aula na unidade ${name} da Bannwart Studio.`} />}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contato" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <Eyebrow>Contato</Eyebrow>
          <h2 id="contact-title">Seu próximo passo <em>começa aqui.</em></h2>
          {hasWhatsApp && <p>Fale com a Bannwart Studio para agendar sua aula.</p>}
          <div className="contact-actions">
            {studioWhatsApp && <ContactLink />}
            {studio.instagram && <a className="button button-outline" href={studio.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} aria-hidden="true" /> Instagram</a>}
          </div>
        </div>
        <div className="contact-addresses">
          {locations.map((location) => (
            <div className="contact-location" key={location.id}>
              <MapPin size={21} aria-hidden="true" />
              <div>
                <a href={mapsLink(location)} target="_blank" rel="noopener noreferrer">{location.name}</a>
                <address>{location.address}</address>
                {location.hours.map((line) => <p key={line}>{line}</p>)}
                {location.whatsapp && <ContactLink className="text-link" number={location.whatsapp} message={`Olá! Gostaria de agendar uma aula na unidade ${location.name}.`}>Agende na unidade</ContactLink>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-inner">
          <Brand />
          <nav aria-label="Navegação do rodapé">
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          {studio.instagram && <a className="icon-button" href={studio.instagram} target="_blank" rel="noopener noreferrer" aria-label="Bannwart Studio no Instagram"><Instagram aria-hidden="true" /></a>}
        </div>
        <p>© Bannwart Studio. Todos os direitos reservados.</p>
      </div>
      {hasWhatsApp && (
        <a className="floating-contact" href={studioWhatsApp || '#contato'} target={studioWhatsApp ? '_blank' : undefined} rel={studioWhatsApp ? 'noopener noreferrer' : undefined} aria-label="Agendar pelo WhatsApp">
          <MessageCircle size={25} aria-hidden="true" />
        </a>
      )}
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Ir para o conteúdo</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Benefits />
        <About />
        <Modalities />
        <PilatesVideo />
        <Locations />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
