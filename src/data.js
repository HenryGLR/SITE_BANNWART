export const studio = {
  name: 'Bannwart Studio',
  city: 'São Paulo',
  state: 'SP',
  description: 'Estúdio de Pilates na Penha desde 2014. Pilates pelo método original, treinamento funcional e reabilitação. Wellhub Golden e TotalPass TP2.',
  since: 2014,
  district: 'Penha',
  whatsapp: '5511975146604',
  acceptedBenefits: [
    { id: 'wellhub', name: 'Wellhub', plan: 'Golden', formerName: 'Gympass' },
    { id: 'totalpass', name: 'TotalPass', plan: 'TP2' },
  ],
  instagram: '',
  logo: '/marca-bannwart.svg',
  differentials: [],
}

export const founder = {
  name: 'Fabiana Bannwart',
  path: 'sobre-a-fundadora/',
  portrait: '/images/fabiana-bannwart.webp',
  description: 'Fabiana Bannwart é educadora física, pós-graduada em Reabilitação, ultramaratonista e fundadora da Bannwart Studio na Penha.',
  summary: 'Educadora física e pós-graduada em Reabilitação, com mais de 12 anos de experiência.',
  highlights: [
    {
      title: 'Pilates e experiência internacional',
      text: 'Fabiana fez sua formação em Pilates em Londres e se especializou em Pilates em cruzeiros internacionais. Atuou por três anos na Royal Caribbean.',
    },
    {
      title: 'Ultramaratonas',
      text: 'Atleta de ultramaratonas, Fabiana é tricampeã e recordista brasileira dos 1000 km Brasil.',
    },
  ],
}

export const pages = [
  { id: 'home', path: '', title: 'Bannwart Studio | Pilates e Reabilitação na Penha', description: studio.description },
  { id: 'founder', path: founder.path, title: `${founder.name} | Fundadora da Bannwart Studio`, description: founder.description },
]

export const navigation = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'fundadora', label: 'Fundadora', path: founder.path },
  { id: 'modalidades', label: 'Modalidades' },
  { id: 'unidades', label: 'Localização' },
  { id: 'contato', label: 'Contato' },
]

export const photos = {
  studio: { file: 'sala-pilates-tratada', alt: 'Aparelhos de Pilates em madeira em frente a um painel floral laranja' },
  equipment: { file: 'aparelhos', alt: 'Sala com aparelhos de Pilates, estruturas metálicas e piso de madeira' },
  pilates: { file: 'reformer', alt: 'Aparelhos de Pilates ao lado de uma ilustração de movimento na parede' },
  room: { file: 'segunda-sala', alt: 'Aparelhos de Pilates em frente a um painel com estampa de onça' },
  reception: { file: 'entrada', alt: 'Entrada do estúdio vista da recepção, com portão branco, sofás e paredes de pedra' },
  training: { file: 'treinamento', alt: 'Sala do estúdio com esteiras e uma bicicleta ergométrica' },
}

export const modalities = [
  {
    id: 'pilates',
    name: 'Pilates',
    description: 'Aulas baseadas no método original de Pilates, com exercícios que combinam respiração, precisão e controle do movimento.',
    photo: photos.pilates,
  },
  {
    id: 'funcional',
    name: 'Treinamento funcional',
    description: 'Exercícios de força, coordenação e resistência que trabalham movimentos presentes no dia a dia.',
    photo: photos.training,
  },
  {
    id: 'reabilitacao',
    name: 'Reabilitação',
    description: 'O estúdio também oferece atendimento em reabilitação. Converse com a equipe para conhecer o atendimento e saber como agendar.',
    photo: photos.room,
  },
]

export const locations = [
  {
    id: 'vila-sao-geraldo',
    name: 'Vila São Geraldo',
    address: 'Rua Guilherme Rudge, 179',
    photo: photos.reception,
    hours: [],
    modalities: [],
    whatsapp: '',
  },
]

export const gallery = [
  { ...photos.equipment, caption: 'Aparelhos de Pilates' },
  { ...photos.room, caption: 'Sala de Pilates' },
  { ...photos.reception, caption: 'Recepção' },
]

export const pilatesVideo = {
  src: '/videos/pilates.mp4',
  poster: '/images/video-pilates.webp',
  captions: '',
  description: 'Veja uma demonstração de Pilates no reformer, um dos aparelhos usados no estúdio.',
  transcript: 'A pessoa está deitada de costas no reformer, com os pés nas alças do aparelho. Ela flexiona os joelhos, estende as pernas na diagonal e repete o movimento.',
}

export const studioVideos = [
  {
    id: 'visita',
    title: 'Um passeio pelas salas',
    description: 'Veja as salas de Pilates, os aparelhos e a área com esteiras e bicicleta.',
    src: '/videos/estudio-2.mp4',
    poster: '/images/estudio-visita-video.webp',
    width: 576,
    height: 1024,
  },
  {
    id: 'funcional',
    title: 'Espaço de treinamento funcional',
    description: 'Veja a estrutura de treino, as barras e a área livre para os exercícios.',
    src: '/videos/estudio-1.mp4',
    poster: '/images/estudio-funcional-video.webp',
    width: 576,
    height: 768,
  },
]

const benefitPlans = studio.acceptedBenefits.map(({ name, plan }) => `${name} ${plan}`).join(' e ')

export const testimonials = [
  {
    name: 'Natalia Cardoso',
    rating: 5,
    quote: 'Aulas maravilhosas, conseguimos treinar o corpo e relaxar a mente. Fabiana e Denise nos acompanham de perto na execução de cada exercício. Mais do q recomendado.',
  },
  {
    name: 'Jaqueline Batista da Silva',
    rating: 5,
    quote: 'Estúdio maravilhoso de pilates, aparelhos novos e bem cuidado, professora super profissional.... Minhas dores sumiram depois de começar o tratamento com mega professora Fabiana 🌹❤️',
  },
  {
    name: 'Oliceia Ferreira',
    rating: 5,
    quote: 'Boa professora excelente atenciosa ambiente muito bom',
  },
  {
    name: 'Lourdes Okawa',
    rating: 5,
    quote: 'Excelente profissional. Recomendo.',
    excerpt: true,
  },
  {
    name: 'Fabiana Bannwart',
    rating: 5,
    quote: 'Perfeito 👏👏👏',
    role: 'Fundadora do estúdio',
  },
]

export const faqs = [
  {
    question: 'Como agendo uma aula?',
    answer: 'Toque em “Agendar pelo WhatsApp” e diga se você tem interesse em Pilates, treinamento funcional ou reabilitação. A equipe confirma os horários disponíveis com você.',
  },
  {
    question: 'Quais planos do Wellhub e do TotalPass são aceitos?',
    answer: `O estúdio aceita ${benefitPlans}. Informe qual benefício você usa ao entrar em contato para combinar o agendamento.`,
  },
  {
    question: 'Onde fica o estúdio?',
    answer: `Na ${locations[0].address}, Vila São Geraldo, na Penha, em São Paulo. Use o botão “Como chegar” na seção Localização para abrir o endereço no Google Maps.`,
  },
  {
    question: 'O que devo informar se for minha primeira aula?',
    answer: 'Conte pelo WhatsApp se você já praticou a modalidade e quais horários funcionam para você. Aproveite para perguntar o que levar no dia.',
  },
  {
    question: 'Como posso conhecer o Pilates antes de agendar?',
    answer: 'Na seção “Pilates na prática”, você pode assistir a uma demonstração no reformer, um dos aparelhos usados no estúdio.',
  },
]

export function whatsappLink(number, message) {
  const digits = number.replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null
}

export function mapsLink(location) {
  const address = `${location.address}, ${location.name}, ${studio.district}, ${studio.city} - ${studio.state}`
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: address })}`
}
