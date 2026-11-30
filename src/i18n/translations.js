export const LANGUAGES = [
  { code: 'es', name: 'Español', short: 'ES' },
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'pt', name: 'Português', short: 'PT' },
]

export const translations = {
  es: {
    hero: {
      eyebrow: 'Desarrollador Front End y Móvil',
      subtitle: 'Creando experiencias digitales inmersivas desde Canadá',
      cta: 'Di hola',
      scroll: 'Desliza',
      speak: 'Yo hablo',
    },
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      tech: 'Tech',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    about: {
      label: 'Sobre mí',
      heading: ['8 años creando', 'productos digitales'],
      bio: 'Soy un desarrollador creativo radicado en Canadá, apasionado por crear interfaces hermosas y de alto rendimiento. Desde UIs pixel-perfect hasta arquitecturas full-stack escalables, transformo ideas en productos reales.',
      stats: [
        { value: '8+', label: 'Años exp.' },
        { value: '20+', label: 'Proyectos' },
        { value: '3', label: 'Idiomas' },
      ],
      cv: 'Descargar CV',
      services: [
        {
          title: 'Desarrollo Web a Medida',
          desc: 'Aplicaciones web responsivas y optimizadas, construidas desde cero con arquitectura React moderna.',
        },
        {
          title: 'Desarrollo de Apps Móviles',
          desc: 'Apps multiplataforma con Flutter y React Native — publicadas en iOS y Android.',
        },
        {
          title: 'Optimización UI / UX',
          desc: 'Rediseños modernos que convierten — interfaces limpias respaldadas por ingeniería de rendimiento.',
        },
      ],
    },
    tech: {
      label: 'Ecosistema tecnológico',
      heading: ['La galaxia', 'que navego'],
      desc: 'Cada nodo del campo representa una tecnología con la que construyo. Pasa el cursor sobre cualquier nodo para explorar.',
      hint: 'Pasa el cursor sobre los nodos',
    },
    projects: {
      label: 'Trabajos seleccionados',
      heading: ['Proyectos del', 'vacío'],
      desc: 'Cada trabajo vive en un espacio tridimensional — exhibiciones flotantes en un museo digital. Desliza para que emerjan de la oscuridad.',
      items: [
        {
          title: 'Plataforma Digital',
          subtitle: 'App web full-stack\nDatos y analítica en tiempo real',
          stack: 'React  ·  Node.js  ·  PostgreSQL',
        },
        {
          title: 'Experiencia Móvil',
          subtitle: 'Aplicación multiplataforma\nMás de 10 mil usuarios activos',
          stack: 'Flutter  ·  Firebase  ·  GraphQL',
        },
        {
          title: 'Sistema E-Commerce',
          subtitle: 'Marketplace escalable\nIntegración de pagos y CMS',
          stack: 'Next.js  ·  Stripe  ·  AWS',
        },
      ],
    },
    contact: {
      label: 'Contacto',
      heading: ['Entra al', 'portal'],
      sub: 'La esfera frente a ti es una puerta. Atraviesa — construyamos algo extraordinario juntos.',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Correo',
      emailPlaceholder: 'tu@correo.com',
      project: 'Proyecto',
      projectPlaceholder: 'Cuéntame sobre tu proyecto...',
      submit: 'Enviar mensaje →',
      sending: 'Transmitiendo…',
      sent: '✓ Mensaje enviado',
      error: 'La transmisión falló. Intenta de nuevo o escríbeme directamente.',
      hint: '↑ El portal te espera arriba',
      whatsapp: '¡Hola! Me gustaría trabajar contigo',
    },
  },

  en: {
    hero: {
      eyebrow: 'Front End & Mobile Developer',
      subtitle: 'Building immersive digital experiences from Canada',
      cta: 'Say Hello',
      scroll: 'Scroll',
      speak: 'I speak',
    },
    nav: {
      home: 'Home',
      about: 'About',
      tech: 'Tech',
      projects: 'Projects',
      contact: 'Contact',
    },
    about: {
      label: 'About me',
      heading: ['8 years crafting', 'digital products'],
      bio: "I'm a creative developer based in Canada with a passion for building beautiful, high-performance interfaces. From pixel-perfect UIs to scalable full-stack architectures, I turn ideas into real products.",
      stats: [
        { value: '8+', label: 'Years exp.' },
        { value: '20+', label: 'Projects' },
        { value: '3', label: 'Languages' },
      ],
      cv: 'Download CV',
      services: [
        {
          title: 'Custom Web Development',
          desc: 'Responsive, performance-optimised web apps built from scratch with modern React architecture.',
        },
        {
          title: 'Mobile App Development',
          desc: 'Cross-platform apps with Flutter & React Native — deployed to iOS and Android.',
        },
        {
          title: 'UI / UX Optimization',
          desc: 'Modern redesigns that convert — clean interfaces backed by performance engineering.',
        },
      ],
    },
    tech: {
      label: 'Technology ecosystem',
      heading: ['The galaxy', 'I navigate'],
      desc: 'Every node in the field represents a technology I build with. Hover over any node to explore.',
      hint: 'Hover nodes to interact',
    },
    projects: {
      label: 'Selected works',
      heading: ['Projects from', 'the void'],
      desc: 'Each work lives in three-dimensional space — floating exhibits in a digital museum. Scroll to let them emerge from darkness.',
      items: [
        {
          title: 'Digital Platform',
          subtitle: 'Full-stack web app\nReal-time data & analytics',
          stack: 'React  ·  Node.js  ·  PostgreSQL',
        },
        {
          title: 'Mobile Experience',
          subtitle: 'Cross-platform application\n10k+ active users',
          stack: 'Flutter  ·  Firebase  ·  GraphQL',
        },
        {
          title: 'E-Commerce System',
          subtitle: 'Scalable marketplace\nPayment integration & CMS',
          stack: 'Next.js  ·  Stripe  ·  AWS',
        },
      ],
    },
    contact: {
      label: 'Contact',
      heading: ['Enter', 'the portal'],
      sub: "The sphere ahead is a gateway. Step through it — let's build something extraordinary together.",
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'your@email.com',
      project: 'Project',
      projectPlaceholder: 'Tell me about your project...',
      submit: 'Send message →',
      sending: 'Transmitting…',
      sent: '✓ Message sent',
      error: 'Transmission failed. Try again or email directly.',
      hint: '↑ The portal awaits above',
      whatsapp: 'Hey! I would like to work together',
    },
  },

  pt: {
    hero: {
      eyebrow: 'Desenvolvedor Front End e Mobile',
      subtitle: 'Criando experiências digitais imersivas a partir do Canadá',
      cta: 'Diga olá',
      scroll: 'Role',
      speak: 'Eu falo',
    },
    nav: {
      home: 'Início',
      about: 'Sobre mim',
      tech: 'Tech',
      projects: 'Projetos',
      contact: 'Contato',
    },
    about: {
      label: 'Sobre mim',
      heading: ['8 anos criando', 'produtos digitais'],
      bio: 'Sou um desenvolvedor criativo radicado no Canadá, apaixonado por construir interfaces bonitas e de alto desempenho. De UIs pixel-perfect a arquiteturas full-stack escaláveis, transformo ideias em produtos reais.',
      stats: [
        { value: '8+', label: 'Anos exp.' },
        { value: '20+', label: 'Projetos' },
        { value: '3', label: 'Idiomas' },
      ],
      cv: 'Baixar CV',
      services: [
        {
          title: 'Desenvolvimento Web Sob Medida',
          desc: 'Aplicações web responsivas e otimizadas, construídas do zero com arquitetura React moderna.',
        },
        {
          title: 'Desenvolvimento de Apps Mobile',
          desc: 'Apps multiplataforma com Flutter e React Native — publicados na iOS e Android.',
        },
        {
          title: 'Otimização de UI / UX',
          desc: 'Redesigns modernos que convertem — interfaces limpas com engenharia de performance.',
        },
      ],
    },
    tech: {
      label: 'Ecossistema tecnológico',
      heading: ['A galáxia', 'que eu navego'],
      desc: 'Cada nó do campo representa uma tecnologia com a qual eu construo. Passe o mouse sobre qualquer nó para explorar.',
      hint: 'Passe o mouse nos nós',
    },
    projects: {
      label: 'Trabalhos selecionados',
      heading: ['Projetos do', 'vazio'],
      desc: 'Cada trabalho vive no espaço tridimensional — exposições flutuantes em um museu digital. Role para vê-los emergir da escuridão.',
      items: [
        {
          title: 'Plataforma Digital',
          subtitle: 'App web full-stack\nDados e análises em tempo real',
          stack: 'React  ·  Node.js  ·  PostgreSQL',
        },
        {
          title: 'Experiência Mobile',
          subtitle: 'Aplicativo multiplataforma\nMais de 10 mil usuários ativos',
          stack: 'Flutter  ·  Firebase  ·  GraphQL',
        },
        {
          title: 'Sistema E-Commerce',
          subtitle: 'Marketplace escalável\nIntegração de pagamentos e CMS',
          stack: 'Next.js  ·  Stripe  ·  AWS',
        },
      ],
    },
    contact: {
      label: 'Contato',
      heading: ['Entre no', 'portal'],
      sub: 'A esfera à sua frente é um portal. Atravesse-a — vamos construir algo extraordinário juntos.',
      name: 'Nome',
      namePlaceholder: 'Seu nome',
      email: 'E-mail',
      emailPlaceholder: 'seu@email.com',
      project: 'Projeto',
      projectPlaceholder: 'Me conte sobre seu projeto...',
      submit: 'Enviar mensagem →',
      sending: 'Transmitindo…',
      sent: '✓ Mensagem enviada',
      error: 'Falha na transmissão. Tente novamente ou me envie um e-mail.',
      hint: '↑ O portal espera acima',
      whatsapp: 'Olá! Gostaria de trabalhar com você',
    },
  },
}

export const DEFAULT_LANGUAGE = 'es'
