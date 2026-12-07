export const languages = { pt: 'Português', en: 'English' } as const;
export const defaultLang = 'pt' as const;
export type Lang = keyof typeof languages;

/** Caminhos equivalentes entre idiomas, para o seletor de idioma funcionar. */
export const routes = {
  pt: { projects: 'projetos', services: 'consultoria', about: 'sobre' },
  en: { projects: 'projects', services: 'consulting', about: 'about' },
} as const;

export type RouteKey = keyof (typeof routes)['pt'];

export const ui = {
  pt: {
    'nav.projects': 'Projetos',
    'nav.services': 'Consultoria',
    'nav.about': 'Sobre',
    'nav.contact': 'Falar comigo',
    'nav.menu': 'Menu',

    'hero.eyebrow': 'Dados de ponta a ponta',
    'hero.title.a': 'Transformo dado bruto em',
    'hero.title.b': 'decisão defensável',
    'hero.lead':
      'Do pipeline que ninguém vê ao número que o diretor usa na reunião. Trabalho a cadeia inteira: ingestão, modelagem, análise e automação com IA.',
    'hero.cta.primary': 'Ver os projetos',
    'hero.cta.secondary': 'Contratar consultoria',

    'pillars.title': 'Quatro frentes, uma cadeia só',
    'pillars.lead':
      'A maioria dos problemas de dados não mora em uma dessas caixas — mora na emenda entre elas. É aí que eu atuo.',

    'cases.title': 'Carteira de projetos',
    'cases.lead': 'Cada caso abre com o problema de negócio e fecha com o número que mudou.',
    'cases.viewAll': 'Ver todos os projetos',
    'cases.read': 'Abrir estudo de caso',
    'cases.empty': 'Nenhum projeto publicado nesta área ainda.',
    'cases.filter.all': 'Todos',
    'cases.count.one': 'projeto',
    'cases.count.many': 'projetos',
    'cases.index': 'Projetos nesta página',
    'cases.data': 'Dados',

    'case.role': 'Meu papel',
    'case.period': 'Período',
    'case.stack': 'Stack',
    'case.client': 'Contexto',
    'case.impact': 'Resultado',
    'case.repo': 'Código no GitHub',
    'case.demo': 'Ver demo',
    'case.back': 'Todos os projetos',
    'case.next': 'Próximo projeto',
    'case.nda':
      'Dados e nomes alterados por confidencialidade. A arquitetura e os métodos são reais.',

    'stack.title': 'Ferramental',
    'stack.lead': 'Ferramenta é meio. Escolho pela restrição do cliente, não por preferência.',

    'services.title': 'Painéis e BI para quem decide',
    'services.lead':
      'Para empresa pequena e média que já gera dado e ainda decide no feeling. Escopo fechado, preço combinado antes de começar, time treinado no fim.',
    'services.deliverables': 'O que você recebe',
    'services.duration': 'Duração típica',
    'services.process.title': 'Como eu trabalho',
    'services.cta.title': 'O que você gostaria de saber sobre o seu negócio?',
    'services.cta.lead':
      'Me conte em três linhas o que você queria acompanhar e não consegue hoje. Respondo se dá para resolver, em quanto tempo e por quanto — e se não for comigo, digo com quem.',
    'services.cta.button': 'Começar uma conversa',

    'about.title': 'Sobre',
    'about.experience': 'Trajetória',
    'about.education': 'Formação & certificações',
    'about.cv': 'Baixar currículo (PDF)',

    'contact.title': 'Vamos conversar',
    'contact.lead': 'Resposta em até 24h em dia útil.',
    'contact.email': 'E-mail',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.whatsapp': 'WhatsApp',
    'contact.calendar': 'Agendar 30 min',

    'footer.built': 'Feito com Astro.',
    'footer.rights': 'Todos os direitos reservados.',

    'lang.switch': 'Mudar idioma',
    'skip.content': 'Pular para o conteúdo',
    'theme.toggle': 'Alternar tema claro/escuro',

    '404.title': 'Página não encontrada',
    '404.lead': 'Esse caminho não existe. Talvez o projeto tenha mudado de nome.',
    '404.cta': 'Voltar ao início',
  },

  en: {
    'nav.projects': 'Projects',
    'nav.services': 'Consulting',
    'nav.about': 'About',
    'nav.contact': 'Get in touch',
    'nav.menu': 'Menu',

    'hero.eyebrow': 'End-to-end data',
    'hero.title.a': 'I turn raw data into',
    'hero.title.b': 'defensible decisions',
    'hero.lead':
      'From the pipeline nobody sees to the number the director quotes in the meeting. I work the whole chain: ingestion, modeling, analysis and AI automation.',
    'hero.cta.primary': 'See the projects',
    'hero.cta.secondary': 'Hire consulting',

    'pillars.title': 'Four fronts, one chain',
    'pillars.lead':
      'Most data problems do not live inside one of these boxes — they live in the seams between them. That is where I work.',

    'cases.title': 'Project portfolio',
    'cases.lead': 'Every case opens with the business problem and closes with the number that moved.',
    'cases.viewAll': 'See all projects',
    'cases.read': 'Open case study',
    'cases.empty': 'No published project in this area yet.',
    'cases.filter.all': 'All',
    'cases.count.one': 'project',
    'cases.count.many': 'projects',
    'cases.index': 'Projects on this page',
    'cases.data': 'Data',

    'case.role': 'My role',
    'case.period': 'Period',
    'case.stack': 'Stack',
    'case.client': 'Context',
    'case.impact': 'Outcome',
    'case.repo': 'Code on GitHub',
    'case.demo': 'View demo',
    'case.back': 'All projects',
    'case.next': 'Next project',
    'case.nda':
      'Data and names changed for confidentiality. The architecture and methods are real.',

    'stack.title': 'Toolbox',
    'stack.lead': 'Tools are means. I pick by client constraint, not by preference.',

    'services.title': 'Dashboards and BI for decision makers',
    'services.lead':
      'For small and mid-sized companies that already generate data and still decide on gut feel. Fixed scope, price agreed before we start, team trained at the end.',
    'services.deliverables': 'What you get',
    'services.duration': 'Typical duration',
    'services.process.title': 'How I work',
    'services.cta.title': 'What would you like to know about your business?',
    'services.cta.lead':
      'Tell me in three lines what you wish you could track and cannot today. I will say whether it is solvable, how long it takes and what it costs — and if it is not for me, who it is for.',
    'services.cta.button': 'Start a conversation',

    'about.title': 'About',
    'about.experience': 'Track record',
    'about.education': 'Education & certifications',
    'about.cv': 'Download resume (PDF)',

    'contact.title': 'Let us talk',
    'contact.lead': 'I reply within 24h on business days.',
    'contact.email': 'Email',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.whatsapp': 'WhatsApp',
    'contact.calendar': 'Book 30 min',

    'footer.built': 'Built with Astro.',
    'footer.rights': 'All rights reserved.',

    'lang.switch': 'Switch language',
    'skip.content': 'Skip to content',
    'theme.toggle': 'Toggle light/dark theme',

    '404.title': 'Page not found',
    '404.lead': 'This path does not exist. The project may have been renamed.',
    '404.cta': 'Back to home',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];
