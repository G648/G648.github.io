// =============================================================
//  ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR PARA O SITE SER SEU.
//  Tudo marcado com TODO é placeholder.
// =============================================================

export const SITE = {
  name: 'Guilherme Cezar',
  /**
   * Aparece no <title>, no preview do LinkedIn e na página Sobre.
   * Escrito a partir do seu currículo — veja a conversa, é a decisão
   * de posicionamento que ainda pode mudar.
   */
  role: {
    pt: 'IA aplicada e Ciência de Dados — do modelo ao time que sabe operá-lo',
    en: 'Applied AI and Data Science — from the model to the team that can run it',
  },
  location: {
    pt: 'São Caetano do Sul, SP · Remoto',
    en: 'São Caetano do Sul, Brazil · Remote',
  },
  /** Quem você é, numa linha. É o título da primeira tela. */
  headline: {
    pt: 'Cientista de dados e instrutor de IA',
    en: 'Data scientist and AI instructor',
  },
  /** A frase de apoio logo abaixo do título. */
  tagline: {
    pt: 'Transformo dado bruto em decisão defensável — e formo os times que vão manter isso funcionando.',
    en: 'I turn raw data into defensible decisions — and train the teams that will keep them running.',
  },
  /** Onde você está agora. Recrutador procura isso na primeira tela. */
  now: {
    pt: 'Hoje: instrutor de Ciência de Dados e IA no SENAI São Caetano do Sul · graduação em Big Data na São Judas',
    en: 'Now: Data Science and AI instructor at SENAI São Caetano do Sul · Big Data degree at São Judas',
  },
  /** TODO: você está aberto a quê, agora? */
  availability: {
    pt: 'Aberto a vagas e a projetos de consultoria',
    en: 'Open to roles and consulting projects',
  },
} as const;

export const CONTACT = {
  email: 'cezarguilherme03@gmail.com',
  github: 'G648',
  linkedin: 'guilherme-cezar-316a28197',
  /** TODO opcional: link do Calendly/Cal.com. Deixe vazio para esconder o botão */
  calendar: '',
  /** TODO opcional: WhatsApp internacional, só dígitos. Vazio esconde */
  whatsapp: '',
} as const;

/**
 * Números da primeira tela.
 *
 * REGRA: `value: 'TODO'` esconde o item. Se todos estiverem em TODO, a faixa
 * inteira some do site. É de propósito — número que você não defende numa
 * entrevista é pior do que número nenhum, e recrutador confere.
 *
 * Preencha só o que for verdade e verificável.
 */
export const STATS = [
  {
    value: '5+',
    label: { pt: 'anos em tecnologia', en: 'years in technology' },
  },
  {
    value: '6',
    label: { pt: 'certificações em cloud e IA', en: 'cloud and AI certifications' },
  },
  {
    value: '3',
    label: {
      pt: 'trilhas autorais em IA aplicada',
      en: 'self-authored applied-AI course tracks',
    },
  },
  {
    // TODO: quantos profissionais você já formou? É o número mais forte que
    // você tem e eu não tinha como saber. Se não souber o total, use o de 2025.
    value: 'TODO',
    label: { pt: 'profissionais formados', en: 'professionals trained' },
  },
] as const;

/** Um item de STATS só aparece se tiver valor real. */
export const visibleStats = () => STATS.filter((s) => s.value !== 'TODO' && s.value.trim() !== '');

/** Stack mostrada na home. Cada grupo vira uma coluna. */
export const STACK = [
  {
    group: { pt: 'Dados & Machine Learning', en: 'Data & Machine Learning' },
    items: ['Python', 'scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'LSTM / ARIMA'],
  },
  {
    group: { pt: 'Visão Computacional', en: 'Computer Vision' },
    items: ['YOLO', 'ResNet', 'EfficientNet', 'OpenCV', 'Segmentação semântica'],
  },
  {
    group: { pt: 'BI & Automação', en: 'BI & Automation' },
    items: ['Power BI', 'DAX', 'Power Query', 'Power Automate', 'RPA', 'OCR'],
  },
  {
    group: { pt: 'Engenharia & Cloud', en: 'Engineering & Cloud' },
    items: ['PostgreSQL', 'Java / Spring Boot', 'Docker', 'AWS', 'Azure', 'GCP'],
  },
] as const;

/**
 * Oferta de consultoria: BI e painéis para pequena e média empresa.
 * Os quatro itens formam uma escada — definir, organizar, construir, entregar.
 * O cliente pode comprar só um degrau.
 */
export const SERVICES = [
  {
    id: 'indicadores',
    icon: 'search',
    title: { pt: 'Indicadores que importam', en: 'Metrics that matter' },
    pitch: {
      pt: 'Antes de qualquer gráfico, definimos quais cinco números dizem se o mês foi bom. Muita empresa acompanha vinte indicadores e decide sem nenhum.',
      en: 'Before any chart, we define which five numbers tell you whether the month went well. Plenty of companies track twenty metrics and decide using none.',
    },
    deliverables: {
      pt: [
        'Lista de indicadores acordada com você',
        'Onde cada número nasce hoje na empresa',
        'O que dá para medir já e o que precisa de ajuste antes',
      ],
      en: [
        'A metric list agreed with you',
        'Where each number comes from today',
        'What can be measured now and what needs fixing first',
      ],
    },
    duration: { pt: '1 semana', en: '1 week' },
  },
  {
    id: 'dados',
    icon: 'layers',
    title: { pt: 'Dados fora da planilha', en: 'Data out of the spreadsheet' },
    pitch: {
      pt: 'O faturamento está no sistema, o custo numa planilha e o estoque na cabeça de alguém. Junto tudo numa base única que atualiza sozinha.',
      en: 'Revenue sits in the system, costs in a spreadsheet and inventory in someone’s head. I bring it into a single base that updates itself.',
    },
    deliverables: {
      pt: [
        'Base consolidada das suas fontes atuais',
        'Atualização automática, sem copiar e colar',
        'Regras de cálculo escritas, não combinadas de boca',
      ],
      en: [
        'A consolidated base from your current sources',
        'Automatic refresh, no copy and paste',
        'Calculation rules written down, not agreed verbally',
      ],
    },
    duration: { pt: '2 a 4 semanas', en: '2 to 4 weeks' },
  },
  {
    id: 'painel',
    icon: 'chart',
    title: { pt: 'Painel de gestão', en: 'Management dashboard' },
    pitch: {
      pt: 'Power BI com os números do seu negócio, no computador e no celular. Você abre, olha e decide — sem pedir relatório para ninguém.',
      en: 'Power BI with your business numbers, on desktop and phone. You open it, look and decide — without asking anyone for a report.',
    },
    deliverables: {
      pt: [
        'Painel publicado e acessível ao time',
        'Visão de celular para quem está na operação',
        'Destaque automático do que saiu da linha',
      ],
      en: [
        'A published dashboard your team can reach',
        'A phone view for whoever is on the floor',
        'Automatic highlighting of what went off track',
      ],
    },
    duration: { pt: '3 a 5 semanas', en: '3 to 5 weeks' },
  },
  {
    id: 'autonomia',
    icon: 'check',
    title: { pt: 'Seu time no comando', en: 'Your team in control' },
    pitch: {
      pt: 'Treino quem vai usar e quem vai manter. Consultor que deixa a empresa dependente dele não resolveu o problema, só trocou de dono.',
      en: 'I train whoever will use it and whoever will maintain it. A consultant who leaves the company dependent on him did not solve the problem, he just changed its owner.',
    },
    deliverables: {
      pt: [
        'Treinamento prático com o time, no painel de verdade',
        'Documentação do que foi construído e por quê',
        'Um mês de suporte depois da entrega',
      ],
      en: [
        'Hands-on training with the team, on the real dashboard',
        'Documentation of what was built and why',
        'One month of support after delivery',
      ],
    },
    duration: { pt: '1 a 2 semanas', en: '1 to 2 weeks' },
  },
] as const;

/** Como você trabalha. Vira a timeline da página de consultoria. */
export const PROCESS = [
  {
    title: { pt: 'Entender a decisão', en: 'Understand the decision' },
    body: {
      pt: 'Antes de tocar em dado, pergunto o que você precisa decidir e não consegue hoje. Se a resposta for "quero um painel", ainda não começamos.',
      en: 'Before touching data, I ask what you need to decide and cannot today. If the answer is "I want a dashboard", we have not started yet.',
    },
  },
  {
    title: { pt: 'Achar o dado onde ele está', en: 'Find the data where it lives' },
    body: {
      pt: 'Planilha, sistema de gestão, caderno do estoque, WhatsApp do vendedor. Trabalho com o que a empresa já tem, não com o que ela deveria ter.',
      en: 'Spreadsheet, management system, the stockroom notebook, the sales rep’s WhatsApp. I work with what the company already has, not with what it should have.',
    },
  },
  {
    title: { pt: 'Mostrar cedo, mesmo feio', en: 'Show it early, even rough' },
    body: {
      pt: 'Na segunda semana você já vê um painel rodando com seus números. É mais fácil dizer o que está errado olhando do que imaginando.',
      en: 'By week two you are already looking at a dashboard running on your numbers. It is easier to say what is wrong while looking at it than while imagining it.',
    },
  },
  {
    title: { pt: 'Sair de cena', en: 'Step out' },
    body: {
      pt: 'Treino o time, documento o que fiz e me afasto. Você não deveria precisar me ligar para mudar a cor de um gráfico.',
      en: 'I train the team, document what I built and step back. You should not need to call me to change the color of a chart.',
    },
  },
] as const;

/** Trajetória, do currículo. Mais recente primeiro. */
export const EXPERIENCE = [
  {
    period: 'mar/2025 — hoje',
    role: {
      pt: 'Instrutor de Formação Profissional II',
      en: 'Professional Training Instructor II',
    },
    org: 'SENAI São Caetano do Sul — Cyber e IA',
    body: {
      pt: 'Formo profissionais em Ciência de Dados, Inteligência Artificial, desenvolvimento back-end e front-end e cibersegurança. Concebo trilhas técnicas autorais em IA aplicada — previsão com séries temporais para energias renováveis, visão computacional para inspeção de edificações e aprendizado por reforço em jogos digitais — alinhadas a normas ABNT e IEC.',
      en: 'I train professionals in Data Science, Artificial Intelligence, back-end and front-end development, and cybersecurity. I design original technical tracks in applied AI — time-series forecasting for renewable energy, computer vision for building inspection, and reinforcement learning in digital games — aligned with ABNT and IEC standards.',
    },
  },
  {
    period: 'jul/2022 — abr/2025',
    role: {
      pt: 'Instrutor de Formação Profissional Nível 2',
      en: 'Professional Training Instructor Level 2',
    },
    org: 'Escola e Faculdade de Tecnologia SENAI Conde José Vicente de Azevedo',
    body: {
      pt: 'Coordenei projetos integradores que conectaram turmas de front-end e back-end na entrega de aplicações reais publicadas em nuvem, simulando times e stacks distintos num produto só. Desenvolvi material didático em IoT, IA, Ciência de Dados e defesa cibernética.',
      en: 'I coordinated capstone projects connecting front-end and back-end classes to ship real applications deployed to the cloud, simulating distinct teams and stacks inside a single product. I built course material in IoT, AI, Data Science and cyber defense.',
    },
  },
  {
    period: 'dez/2021 — jun/2022',
    role: { pt: 'Auxiliar Técnico', en: 'Technical Assistant' },
    org: 'Escola e Faculdade de Tecnologia SENAI Conde José Vicente de Azevedo',
    body: {
      pt: 'Suporte técnico e manutenção de infraestrutura de telecomunicações.',
      en: 'Technical support and maintenance of telecommunications infrastructure.',
    },
  },
  {
    period: 'fev/2021 — jul/2021',
    role: { pt: 'Estagiário em Suporte Técnico', en: 'Technical Support Intern' },
    org: 'Servilogi Telecom',
    body: {
      pt: 'Atendimento e resolução de chamados de suporte técnico a usuários.',
      en: 'Handling and resolving end-user technical support tickets.',
    },
  },
] as const;

/** Formação, do currículo. Lista vazia esconde a seção. */
export const EDUCATION = [
  {
    title: {
      pt: 'Graduação em Big Data e Inteligência Analítica (Data Science)',
      en: "Bachelor's in Big Data and Analytical Intelligence (Data Science)",
    },
    org: 'Universidade São Judas Tadeu',
    period: 'jul/2026 — jul/2028',
  },
  {
    title: {
      pt: 'Técnico em Desenvolvimento de Sistemas',
      en: 'Technical Degree in Systems Development',
    },
    org: 'Escola SENAI de Informática',
    period: 'jan/2023 — dez/2024',
  },
  {
    title: {
      pt: 'Técnico em Redes de Computadores',
      en: 'Technical Degree in Computer Networks',
    },
    org: 'Escola SENAI de Informática',
    period: '2019 — 2020',
  },
] as const;

/**
 * Certificações. Aparecem na home e na página Sobre.
 * `url`: link público de verificação (Credly, Microsoft Learn, AWS). Com
 * link, o nome vira link — é o que deixa o recrutador conferir em um clique.
 * Deixe '' enquanto não tiver.
 */
export const CERTIFICATIONS = [
  { name: 'Azure AI Fundamentals', issuer: 'Microsoft', url: '' },
  { name: 'Security, Compliance and Identity Fundamentals', issuer: 'Microsoft', url: '' },
  { name: 'Cloud Practitioner', issuer: 'AWS', url: '' },
  { name: 'AWS Academy Graduate — Cloud Foundations', issuer: 'AWS', url: '' },
  { name: 'Cloud Computing Foundations', issuer: 'Google Cloud', url: '' },
  { name: 'Perform Foundational Data, ML and AI Tasks in Google Cloud', issuer: 'Google Cloud', url: '' },
] as const satisfies readonly { name: string; issuer: string; url: string }[];

/** Idiomas, da página Sobre. */
export const LANGUAGES = {
  pt: 'Português (nativo) · Inglês (profissional avançado)',
  en: 'Portuguese (native) · English (professional working)',
} as const;

export const AREAS = {
  bi: { pt: 'Análise & BI', en: 'Analytics & BI' },
  engineering: { pt: 'Engenharia de Dados', en: 'Data Engineering' },
  ds: { pt: 'Ciência de Dados', en: 'Data Science' },
  ai: { pt: 'IA Aplicada', en: 'Applied AI' },
} as const;

export type Area = keyof typeof AREAS;

/**
 * Ensino: as trilhas que você escreveu e os projetos que coordenou.
 * Vira a seção "Ensino" da home. Só fatos do currículo — nada de número
 * que você não consiga mostrar.
 */
export const TEACHING = [
  {
    kind: { pt: 'Trilha autoral · IA aplicada', en: 'Original track · Applied AI' },
    title: {
      pt: 'Previsão com séries temporais para energias renováveis',
      en: 'Time-series forecasting for renewable energy',
    },
  },
  {
    kind: { pt: 'Trilha autoral · IA aplicada', en: 'Original track · Applied AI' },
    title: {
      pt: 'Visão computacional para inspeção de edificações',
      en: 'Computer vision for building inspection',
    },
  },
  {
    kind: { pt: 'Trilha autoral · IA aplicada', en: 'Original track · Applied AI' },
    title: {
      pt: 'Aprendizado por reforço em jogos digitais',
      en: 'Reinforcement learning in digital games',
    },
  },
  {
    kind: { pt: 'Coordenação de projetos', en: 'Project coordination' },
    title: {
      pt: 'Projetos integradores entre front-end e back-end, publicados em nuvem',
      en: 'Front-end and back-end capstone projects, deployed to the cloud',
    },
  },
] as const;
