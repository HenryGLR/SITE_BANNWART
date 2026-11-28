export const studio = {
  name: 'Bannwart Studio',
  city: 'São Paulo',
  state: 'SP',
  description: 'Pilates e treinamento funcional na Vila São Geraldo, em São Paulo. Aceitamos Wellhub Golden (Gympass) e TotalPass TP2. Agende pelo WhatsApp.',
  whatsapp: '5511975146604',
  acceptedBenefits: [
    { id: 'wellhub', name: 'Wellhub', plan: 'Golden', formerName: 'Gympass' },
    { id: 'totalpass', name: 'TotalPass', plan: 'TP2' },
  ],
  instagram: '',
  logo: '/marca-bannwart.svg',
  differentials: [],
}

export const navigation = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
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
    description: 'Exercícios que combinam respiração e controle do movimento, com foco em força, mobilidade e equilíbrio.',
    photo: photos.pilates,
  },
  {
    id: 'funcional',
    name: 'Treinamento funcional',
    description: 'Exercícios de força, coordenação e resistência que trabalham movimentos presentes no dia a dia.',
    photo: photos.training,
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
  transcript: 'A pessoa está deitada de costas no reformer, com os pés nas alças do aparelho. Ela dobra os joelhos, estende as pernas na diagonal e repete o movimento.',
}

const benefitPlans = studio.acceptedBenefits.map(({ name, plan }) => `${name} ${plan}`).join(' e ')

export const faqs = [
  {
    question: 'Como agendo uma aula?',
    answer: 'Toque em “Agendar pelo WhatsApp” e diga se você tem interesse em Pilates ou treinamento funcional. A equipe confirma os horários disponíveis com você.',
  },
  {
    question: 'Quais planos do Wellhub e do TotalPass são aceitos?',
    answer: `O estúdio aceita ${benefitPlans}. Informe qual benefício você usa ao entrar em contato para combinar o agendamento.`,
  },
  {
    question: 'Onde fica o estúdio?',
    answer: `Na ${locations[0].address}, Vila São Geraldo, em São Paulo. Use o botão “Como chegar” na seção Localização para abrir o endereço no Google Maps.`,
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
  const address = `${location.address}, ${location.name}, ${studio.city} - ${studio.state}`
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: address })}`
}
