/* Selector de idioma del sitio (ES por defecto, EN y PT).
   Traduce todo el contenido mediante atributos data-i18n / data-i18n-html. */
(function () {
  var DEFAULT_LANG = 'es'
  var STORAGE_KEY = 'nsz-lang'

  var I18N = {
    es: {
      'meta.title': 'Nicolás Silva Zúñiga — Ingeniero de Software Full-Stack',
      'meta.description': 'Ingeniero de software full-stack con más de 10 años de experiencia: TypeScript, React, Next.js, Node.js, PostgreSQL, SaaS multitenant, serverless en Cloudflare Workers, CI/CD e IA aplicada con LLMs.',

      'nav.home': 'Inicio',
      'nav.sections': 'Secciones',
      'nav.menu': 'Menú',
      'nav.openMenu': 'Abrir menú',
      'nav.experience': 'Experiencia',
      'nav.stack': 'Stack',
      'nav.projects': 'Proyectos',
      'nav.education': 'Educación',

      'lang.label': 'Yo hablo',

      'hero.eyebrow': 'Ingeniero de Software Full-Stack · IA aplicada',
      'hero.lead': 'Más de 10 años diseñando, construyendo y desplegando software en producción. Hoy desarrollo la plataforma interna de Constructora Harcha: apps web con control de acceso por roles, Row Level Security en PostgreSQL y una conciliación bancaria automatizada con LLMs y pipelines en n8n.',
      'hero.email': 'Email',
      'hero.zikarTitle': 'ZIKAR · SaaS de gestión de flotas',
      'hero.lukyTitle': 'LUKY · portal inmobiliario',

      'exp.heading': 'Experiencia',
      'exp.harcha.title': 'Ingeniero de Software · <span><a href="https://www.harcha.cl" target="_blank" rel="noopener">Constructora Harcha</a></span>',
      'exp.harcha.time': 'May 2026 — Actual',
      'exp.harcha.b1': 'Diseño y desarrollo full-stack de la plataforma interna: más de 200 usuarios en más de 4 obras, con autenticación corporativa, <strong>RBAC</strong> por rol y obra, <strong>Row Level Security</strong> en PostgreSQL y audit log de cambios.',
      'exp.harcha.b2': 'Conciliación bancaria y rendiciones automatizadas con <strong>LLMs</strong>, workflows en <strong>n8n</strong> y un chatbot de WhatsApp: extracción de cartolas y documentos, matching de transacciones, deduplicación y validación <em>human-in-the-loop</em>.',
      'exp.harcha.b3': 'Plataforma de control presupuestario de obras (APU, avance físico, costos reales, estados de pago y flujo de caja) que reemplazó planillas y procesos manuales.',
      'exp.harcha.b4': 'Digitalización de colaciones y reportes diarios de maquinaria con carga de fotos, flujo de aprobación y trazabilidad para facturación.',

      'exp.goauto.title': 'Software Developer · <span><a href="https://www.goauto.ca" target="_blank" rel="noopener">Go Auto</a>, Edmonton (Canadá)</span>',
      'exp.goauto.time': 'Jun 2024 — Abr 2026',
      'exp.goauto.b1': 'Desarrollo y mantenimiento de más de 60 sitios en React, Next.js y Tailwind; optimización de rendimiento con mejoras de más de 10 puntos en <strong>Lighthouse</strong>.',
      'exp.goauto.b2': 'Infraestructura en AWS como código (<strong>IaC</strong>) con <strong>Terraform</strong>: entornos reproducibles y despliegues automatizados.',
      'exp.goauto.b3': 'Componentes de UI sobre APIs <strong>GraphQL</strong> y tracking de eventos (GA4, GTM, Segment) encapsulado en hooks propios de React.',

      'exp.nttdata.b1': '<strong>Project Lead en Enel</strong> (2023–2024): liderazgo técnico y levantamiento de requerimientos con equipos de Chile, Brasil, Perú, Colombia e Italia; ahorros de más de 50.000 € en 4 meses con estimaciones por puntos de función.',
      'exp.nttdata.b2': '<strong>Team Lead en Telefónica</strong> (2022–2023): célula <strong>Scrum</strong> que lanzó la app de Movistar (más de 10 millones de descargas) y el sitio privado de movistar.cl.',
      'exp.nttdata.b3': '<strong>Web &amp; Mobile Developer en Telefónica</strong> (2020–2022): área privada en Angular y app híbrida Android/iOS con Ionic, con migración a NativeScript.',

      'exp.earlier.summary': 'Experiencia anterior (2012 — 2020)',
      'exp.earlier.i1': 'Full-Stack Developer · <a href="https://www.uach.cl" target="_blank" rel="noopener">Universidad Austral de Chile</a> · .NET, Oracle',
      'exp.earlier.i2': 'Full-Stack Developer · <a href="https://www.minsal.cl" target="_blank" rel="noopener">Ministerio de Salud</a> · PHP, CodeIgniter, Oracle',
      'exp.earlier.i3': 'Soporte de Sistemas · <a href="https://www.nttdata.com/global/en/" target="_blank" rel="noopener">Everis</a> (<a href="https://www.latamairlines.com" target="_blank" rel="noopener">LATAM Airlines</a>) · PL/SQL',
      'exp.earlier.i4': 'Software Developer · <a href="https://www.cepal.org" target="_blank" rel="noopener">CEPAL, Naciones Unidas</a> · ASP.NET',

      'stack.heading': 'Stack técnico',
      'stack.frontend.dt': 'Frontend y mobile',
      'stack.backend.dt': 'Backend y datos',
      'stack.ai.dt': 'IA y automatización',
      'stack.cloud.dt': 'Cloud, DevOps y CI/CD',
      'stack.arch.dt': 'Arquitectura y prácticas',
      'stack.langs.dt': 'Idiomas',
      'stack.langs.dd': 'Español nativo · Inglés C1 (<a href="https://cert.efset.org/w7fnGT" target="_blank" rel="noopener">EF SET</a>) · Portugués fluido',

      'projects.heading': 'Proyectos personales',
      'projects.why': 'Por qué',
      'projects.arch': 'Arquitectura y soluciones técnicas',
      'projects.stack': 'Stack',

      'projects.zikar.tagline': 'SaaS multitenant B2B de gestión de flotas para empresas con varias sucursales.',
      'projects.zikar.why': 'Las empresas de transporte, construcción y minería suelen llevar su flota en planillas distintas por sucursal: documentos que vencen sin aviso, traslados de vehículos sin registro y ninguna trazabilidad de quién condujo qué. ZIKAR centraliza vehículos, conductores, documentos y contratos en una sola plataforma, con workflows de aprobación y auditoría.',
      'projects.zikar.b1': '<strong>Multitenancy con Row Level Security:</strong> aislamiento de datos por tenant (<code>company_id</code>) a nivel de base con políticas RLS en Postgres. RBAC con cuatro roles; el backend resuelve el rol desde la base y no confía en los claims del JWT.',
      'projects.zikar.b2': '<strong>Workflow de aprobaciones:</strong> la sucursal solicita traslados o bajas, la empresa aprueba, y cada evento queda en un audit log, incluida la impersonación de soporte vía magic link.',
      'projects.zikar.b3': '<strong>QR por vehículo:</strong> token aleatorio y rotable; el conductor lo escanea para registrar el trabajo diario contra un contrato, validado con funciones RPC en Postgres. Sticker y credencial se exportan a PDF en el cliente.',
      'projects.zikar.b4': '<strong>Billing recurrente con Transbank Oneclick:</strong> tokenización de la tarjeta y un job de <strong>pg_cron</strong> que llama a un endpoint protegido por secreto para hacer cobros idempotentes.',
      'projects.zikar.b5': '<strong>CI/CD de base de datos:</strong> 66 migraciones SQL versionadas que GitHub Actions aplica con <code>supabase db push</code> en cada push a main, más un webhook de GitHub firmado con HMAC que publica el changelog.',

      'projects.luky.tagline': 'Portal inmobiliario map-first para venta y arriendo en Chile, web y app móvil.',
      'projects.luky.why': 'Buscar casa en Chile significa recorrer comunas a ciegas, llamar por precios que no están publicados y conocer el barrio recién después de firmar. LUKY pone todo el mercado sobre un mapa, con precios por zona, contacto directo con quien publica y sin comisión.',
      'projects.luky.b1': '<strong>Geoprocesamiento "Zona Luky":</strong> al geolocalizar una propiedad, el servidor consulta matrices e isócronas a pie de OpenRouteService contra puntos de interés de OpenStreetMap ingeridos en la base, y calcula un score de caminabilidad.',
      'projects.luky.b2': '<strong>Mapa de precios:</strong> agregación en grilla hexagonal y clasificación de cada celda (económica, media o premium) por terciles calculados sobre datos reales. Render con MapLibre GL y clustering con supercluster.',
      'projects.luky.b3': '<strong>API de publicación segura:</strong> verificación de JWT y membresía en la organización, validación de schema con zod, cuotas por plan y requests idempotentes. El service role solo se usa en el servidor.',
      'projects.luky.b4': '<strong>Matching en la base:</strong> funciones SQL y triggers que puntúan las búsquedas guardadas contra el inventario para generar recomendaciones.',
      'projects.luky.b5': '<strong>Pipeline de deploy:</strong> GitHub Actions despliega a Cloudflare Workers solo si las migraciones de producción pasan, con preview deployments por PR y CI de base de datos.',

      'educ.heading': 'Educación',
      'educ.title': 'Ingeniería en Computación · <span>Universidad del Alba</span>',

      'footer.talk': '¿Conversamos?'
    },

    en: {
      'meta.title': 'Nicolás Silva Zúñiga — Full-Stack Software Engineer',
      'meta.description': 'Full-stack software engineer with 10+ years of experience: TypeScript, React, Next.js, Node.js, PostgreSQL, multi-tenant SaaS, serverless on Cloudflare Workers, CI/CD and applied AI with LLMs.',

      'nav.home': 'Home',
      'nav.sections': 'Sections',
      'nav.menu': 'Menu',
      'nav.openMenu': 'Open menu',
      'nav.experience': 'Experience',
      'nav.stack': 'Stack',
      'nav.projects': 'Projects',
      'nav.education': 'Education',

      'lang.label': 'I speak',

      'hero.eyebrow': 'Full-Stack Software Engineer · Applied AI',
      'hero.lead': 'Over 10 years designing, building and shipping software in production. Today I build the internal platform at Constructora Harcha: web apps with role-based access control, Row Level Security in PostgreSQL, and automated bank reconciliation powered by LLMs and n8n pipelines.',
      'hero.email': 'Email',
      'hero.zikarTitle': 'ZIKAR · fleet management SaaS',
      'hero.lukyTitle': 'LUKY · real estate portal',

      'exp.heading': 'Experience',
      'exp.harcha.title': 'Software Engineer · <span><a href="https://www.harcha.cl" target="_blank" rel="noopener">Constructora Harcha</a></span>',
      'exp.harcha.time': 'May 2026 — Present',
      'exp.harcha.b1': 'Full-stack design and development of the internal platform: 200+ users across 4+ construction sites, with corporate authentication, <strong>RBAC</strong> by role and site, <strong>Row Level Security</strong> in PostgreSQL and a change audit log.',
      'exp.harcha.b2': 'Automated bank reconciliation and expense reports with <strong>LLMs</strong>, <strong>n8n</strong> workflows and a WhatsApp chatbot: statement and document extraction, transaction matching, deduplication and <em>human-in-the-loop</em> validation.',
      'exp.harcha.b3': 'Construction budget control platform (unit price analysis, physical progress, actual costs, payment certificates and cash flow) that replaced spreadsheets and manual processes.',
      'exp.harcha.b4': 'Digitisation of meal allowances and daily machinery reports with photo uploads, approval workflow and traceability for invoicing.',

      'exp.goauto.title': 'Software Developer · <span><a href="https://www.goauto.ca" target="_blank" rel="noopener">Go Auto</a>, Edmonton (Canada)</span>',
      'exp.goauto.time': 'Jun 2024 — Apr 2026',
      'exp.goauto.b1': 'Development and maintenance of 60+ sites in React, Next.js and Tailwind; performance optimisation with 10+ point gains in <strong>Lighthouse</strong>.',
      'exp.goauto.b2': 'AWS infrastructure as code (<strong>IaC</strong>) with <strong>Terraform</strong>: reproducible environments and automated deployments.',
      'exp.goauto.b3': 'UI components on <strong>GraphQL</strong> APIs and event tracking (GA4, GTM, Segment) encapsulated in custom React hooks.',

      'exp.nttdata.b1': '<strong>Project Lead at Enel</strong> (2023–2024): technical leadership and requirements gathering with teams in Chile, Brazil, Peru, Colombia and Italy; €50,000+ saved in 4 months through function point estimates.',
      'exp.nttdata.b2': '<strong>Team Lead at Telefónica</strong> (2022–2023): <strong>Scrum</strong> squad that launched the Movistar app (10M+ downloads) and the private movistar.cl site.',
      'exp.nttdata.b3': '<strong>Web &amp; Mobile Developer at Telefónica</strong> (2020–2022): private area in Angular and hybrid Android/iOS app with Ionic, later migrated to NativeScript.',

      'exp.earlier.summary': 'Earlier experience (2012 — 2020)',
      'exp.earlier.i1': 'Full-Stack Developer · <a href="https://www.uach.cl" target="_blank" rel="noopener">Universidad Austral de Chile</a> · .NET, Oracle',
      'exp.earlier.i2': 'Full-Stack Developer · <a href="https://www.minsal.cl" target="_blank" rel="noopener">Ministry of Health</a> · PHP, CodeIgniter, Oracle',
      'exp.earlier.i3': 'Systems Support · <a href="https://www.nttdata.com/global/en/" target="_blank" rel="noopener">Everis</a> (<a href="https://www.latamairlines.com" target="_blank" rel="noopener">LATAM Airlines</a>) · PL/SQL',
      'exp.earlier.i4': 'Software Developer · <a href="https://www.cepal.org" target="_blank" rel="noopener">CEPAL, United Nations</a> · ASP.NET',

      'stack.heading': 'Tech stack',
      'stack.frontend.dt': 'Frontend & mobile',
      'stack.backend.dt': 'Backend & data',
      'stack.ai.dt': 'AI & automation',
      'stack.cloud.dt': 'Cloud, DevOps & CI/CD',
      'stack.arch.dt': 'Architecture & practices',
      'stack.langs.dt': 'Languages',
      'stack.langs.dd': 'Native Spanish · English C1 (<a href="https://cert.efset.org/w7fnGT" target="_blank" rel="noopener">EF SET</a>) · Fluent Portuguese',

      'projects.heading': 'Personal projects',
      'projects.why': 'Why',
      'projects.arch': 'Architecture & technical solutions',
      'projects.stack': 'Stack',

      'projects.zikar.tagline': 'B2B multi-tenant fleet management SaaS for companies with multiple branches.',
      'projects.zikar.why': 'Transport, construction and mining companies often track their fleet in separate spreadsheets per branch: documents expiring unnoticed, vehicle transfers with no record and no traceability of who drove what. ZIKAR centralises vehicles, drivers, documents and contracts in a single platform, with approval and audit workflows.',
      'projects.zikar.b1': '<strong>Multi-tenancy with Row Level Security:</strong> per-tenant data isolation (<code>company_id</code>) at the database level with RLS policies in Postgres. Four-role RBAC; the backend resolves the role from the database and does not trust JWT claims.',
      'projects.zikar.b2': '<strong>Approval workflow:</strong> the branch requests transfers or disposals, the company approves, and every event is written to an audit log, including support impersonation via magic link.',
      'projects.zikar.b3': '<strong>QR per vehicle:</strong> random, rotatable token; the driver scans it to log daily work against a contract, validated with Postgres RPC functions. Sticker and ID card are exported to PDF client-side.',
      'projects.zikar.b4': '<strong>Recurring billing with Transbank Oneclick:</strong> card tokenisation and a <strong>pg_cron</strong> job that calls a secret-protected endpoint to run idempotent charges.',
      'projects.zikar.b5': '<strong>Database CI/CD:</strong> 66 versioned SQL migrations that GitHub Actions applies with <code>supabase db push</code> on every push to main, plus an HMAC-signed GitHub webhook that publishes the changelog.',

      'projects.luky.tagline': 'Map-first real estate portal for sale and rent in Chile, on web and mobile.',
      'projects.luky.why': 'Searching for a home in Chile means wandering through neighbourhoods blind, calling about prices that are not published, and discovering the area only after signing. LUKY puts the whole market on a map, with prices by zone, direct contact with whoever lists the property, and no commission.',
      'projects.luky.b1': '<strong>"Zona Luky" geoprocessing:</strong> when a property is geolocated, the server queries walking matrices and isochrones from OpenRouteService against OpenStreetMap points of interest ingested into the database, and computes a walkability score.',
      'projects.luky.b2': '<strong>Price map:</strong> hexagonal grid aggregation and classification of each cell (budget, mid or premium) by terciles calculated on real data. Rendered with MapLibre GL and clustered with supercluster.',
      'projects.luky.b3': '<strong>Secure publishing API:</strong> JWT and organisation membership verification, zod schema validation, per-plan quotas and idempotent requests. The service role is only used server-side.',
      'projects.luky.b4': '<strong>Matching in the database:</strong> SQL functions and triggers that score saved searches against inventory to generate recommendations.',
      'projects.luky.b5': '<strong>Deploy pipeline:</strong> GitHub Actions deploys to Cloudflare Workers only if production migrations pass, with per-PR preview deployments and database CI.',

      'educ.heading': 'Education',
      'educ.title': 'Computer Engineering · <span>Universidad del Alba</span>',

      'footer.talk': "Let's talk?"
    },

    pt: {
      'meta.title': 'Nicolás Silva Zúñiga — Engenheiro de Software Full-Stack',
      'meta.description': 'Engenheiro de software full-stack com mais de 10 anos de experiência: TypeScript, React, Next.js, Node.js, PostgreSQL, SaaS multitenant, serverless no Cloudflare Workers, CI/CD e IA aplicada com LLMs.',

      'nav.home': 'Início',
      'nav.sections': 'Seções',
      'nav.menu': 'Menu',
      'nav.openMenu': 'Abrir menu',
      'nav.experience': 'Experiência',
      'nav.stack': 'Stack',
      'nav.projects': 'Projetos',
      'nav.education': 'Educação',

      'lang.label': 'Eu falo',

      'hero.eyebrow': 'Engenheiro de Software Full-Stack · IA aplicada',
      'hero.lead': 'Mais de 10 anos projetando, construindo e colocando software em produção. Hoje desenvolvo a plataforma interna da Constructora Harcha: apps web com controle de acesso por perfis, Row Level Security no PostgreSQL e conciliação bancária automatizada com LLMs e pipelines no n8n.',
      'hero.email': 'E-mail',
      'hero.zikarTitle': 'ZIKAR · SaaS de gestão de frotas',
      'hero.lukyTitle': 'LUKY · portal imobiliário',

      'exp.heading': 'Experiência',
      'exp.harcha.title': 'Engenheiro de Software · <span><a href="https://www.harcha.cl" target="_blank" rel="noopener">Constructora Harcha</a></span>',
      'exp.harcha.time': 'Mai 2026 — Atual',
      'exp.harcha.b1': 'Design e desenvolvimento full-stack da plataforma interna: mais de 200 usuários em mais de 4 obras, com autenticação corporativa, <strong>RBAC</strong> por perfil e obra, <strong>Row Level Security</strong> no PostgreSQL e audit log de alterações.',
      'exp.harcha.b2': 'Conciliação bancária e prestações de contas automatizadas com <strong>LLMs</strong>, workflows no <strong>n8n</strong> e um chatbot de WhatsApp: extração de extratos e documentos, matching de transações, deduplicação e validação <em>human-in-the-loop</em>.',
      'exp.harcha.b3': 'Plataforma de controle orçamentário de obras (APU, avanço físico, custos reais, medições de pagamento e fluxo de caixa) que substituiu planilhas e processos manuais.',
      'exp.harcha.b4': 'Digitalização de colações e relatórios diários de maquinário com upload de fotos, fluxo de aprovação e rastreabilidade para faturamento.',

      'exp.goauto.title': 'Desenvolvedor de Software · <span><a href="https://www.goauto.ca" target="_blank" rel="noopener">Go Auto</a>, Edmonton (Canadá)</span>',
      'exp.goauto.time': 'Jun 2024 — Abr 2026',
      'exp.goauto.b1': 'Desenvolvimento e manutenção de mais de 60 sites em React, Next.js e Tailwind; otimização de performance com ganhos de mais de 10 pontos no <strong>Lighthouse</strong>.',
      'exp.goauto.b2': 'Infraestrutura na AWS como código (<strong>IaC</strong>) com <strong>Terraform</strong>: ambientes reproduzíveis e deploys automatizados.',
      'exp.goauto.b3': 'Componentes de UI sobre APIs <strong>GraphQL</strong> e tracking de eventos (GA4, GTM, Segment) encapsulado em hooks próprios de React.',

      'exp.nttdata.b1': '<strong>Project Lead na Enel</strong> (2023–2024): liderança técnica e levantamento de requisitos com equipes do Chile, Brasil, Peru, Colômbia e Itália; economia de mais de € 50.000 em 4 meses com estimativas por pontos de função.',
      'exp.nttdata.b2': '<strong>Team Lead na Telefónica</strong> (2022–2023): célula <strong>Scrum</strong> que lançou o app da Movistar (mais de 10 milhões de downloads) e o site privado da movistar.cl.',
      'exp.nttdata.b3': '<strong>Web &amp; Mobile Developer na Telefónica</strong> (2020–2022): área privada em Angular e app híbrido Android/iOS com Ionic, migrado para NativeScript.',

      'exp.earlier.summary': 'Experiência anterior (2012 — 2020)',
      'exp.earlier.i1': 'Desenvolvedor Full-Stack · <a href="https://www.uach.cl" target="_blank" rel="noopener">Universidad Austral de Chile</a> · .NET, Oracle',
      'exp.earlier.i2': 'Desenvolvedor Full-Stack · <a href="https://www.minsal.cl" target="_blank" rel="noopener">Ministério da Saúde</a> · PHP, CodeIgniter, Oracle',
      'exp.earlier.i3': 'Suporte de Sistemas · <a href="https://www.nttdata.com/global/en/" target="_blank" rel="noopener">Everis</a> (<a href="https://www.latamairlines.com" target="_blank" rel="noopener">LATAM Airlines</a>) · PL/SQL',
      'exp.earlier.i4': 'Desenvolvedor de Software · <a href="https://www.cepal.org" target="_blank" rel="noopener">CEPAL, Nações Unidas</a> · ASP.NET',

      'stack.heading': 'Stack técnico',
      'stack.frontend.dt': 'Frontend e mobile',
      'stack.backend.dt': 'Backend e dados',
      'stack.ai.dt': 'IA e automação',
      'stack.cloud.dt': 'Cloud, DevOps e CI/CD',
      'stack.arch.dt': 'Arquitetura e práticas',
      'stack.langs.dt': 'Idiomas',
      'stack.langs.dd': 'Espanhol nativo · Inglês C1 (<a href="https://cert.efset.org/w7fnGT" target="_blank" rel="noopener">EF SET</a>) · Português fluente',

      'projects.heading': 'Projetos pessoais',
      'projects.why': 'Por quê',
      'projects.arch': 'Arquitetura e soluções técnicas',
      'projects.stack': 'Stack',

      'projects.zikar.tagline': 'SaaS multitenant B2B de gestão de frotas para empresas com várias filiais.',
      'projects.zikar.why': 'Empresas de transporte, construção e mineração costumam controlar sua frota em planilhas separadas por filial: documentos que vencem sem aviso, transferências de veículos sem registro e nenhuma rastreabilidade de quem dirigiu o quê. O ZIKAR centraliza veículos, motoristas, documentos e contratos em uma única plataforma, com workflows de aprovação e auditoria.',
      'projects.zikar.b1': '<strong>Multitenancy com Row Level Security:</strong> isolamento de dados por tenant (<code>company_id</code>) no nível do banco com políticas RLS no Postgres. RBAC com quatro perfis; o backend resolve o perfil a partir do banco e não confia nas claims do JWT.',
      'projects.zikar.b2': '<strong>Workflow de aprovações:</strong> a filial solicita transferências ou baixas, a empresa aprova, e cada evento fica em um audit log, incluindo impersonação de suporte via magic link.',
      'projects.zikar.b3': '<strong>QR por veículo:</strong> token aleatório e rotativo; o motorista o escaneia para registrar o trabalho diário contra um contrato, validado com funções RPC no Postgres. Adesivo e credencial são exportados para PDF no cliente.',
      'projects.zikar.b4': '<strong>Billing recorrente com Transbank Oneclick:</strong> tokenização do cartão e um job de <strong>pg_cron</strong> que chama um endpoint protegido por segredo para realizar cobranças idempotentes.',
      'projects.zikar.b5': '<strong>CI/CD de banco de dados:</strong> 66 migrações SQL versionadas que o GitHub Actions aplica com <code>supabase db push</code> a cada push na main, mais um webhook do GitHub assinado com HMAC que publica o changelog.',

      'projects.luky.tagline': 'Portal imobiliário map-first para venda e aluguel no Chile, web e app mobile.',
      'projects.luky.why': 'Procurar casa no Chile significa percorrer bairros às cegas, ligar sobre preços que não estão publicados e conhecer a região só depois de assinar. O LUKY coloca todo o mercado sobre um mapa, com preços por zona, contato direto com quem anuncia e sem comissão.',
      'projects.luky.b1': '<strong>Geoprocessamento "Zona Luky":</strong> ao geolocalizar um imóvel, o servidor consulta matrizes e isócronas a pé do OpenRouteService contra pontos de interesse do OpenStreetMap ingeridos no banco, e calcula um score de caminhabilidade.',
      'projects.luky.b2': '<strong>Mapa de preços:</strong> agregação em grade hexagonal e classificação de cada célula (econômica, média ou premium) por tercis calculados sobre dados reais. Renderização com MapLibre GL e clustering com supercluster.',
      'projects.luky.b3': '<strong>API de publicação segura:</strong> verificação de JWT e associação à organização, validação de schema com zod, cotas por plano e requests idempotentes. O service role só é usado no servidor.',
      'projects.luky.b4': '<strong>Matching no banco:</strong> funções SQL e triggers que pontuam as buscas salvas contra o inventário para gerar recomendações.',
      'projects.luky.b5': '<strong>Pipeline de deploy:</strong> o GitHub Actions faz deploy no Cloudflare Workers apenas se as migrações de produção passarem, com preview deployments por PR e CI de banco de dados.',

      'educ.heading': 'Educação',
      'educ.title': 'Engenharia da Computação · <span>Universidad del Alba</span>',

      'footer.talk': 'Vamos conversar?'
    }
  }

  function getStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved && I18N[saved]) return saved
    } catch (e) { /* ignore */ }
    return DEFAULT_LANG
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N[DEFAULT_LANG]

    document.documentElement.lang = lang
    document.title = dict['meta.title']

    var desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', dict['meta.description'])

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')]
      if (typeof v === 'string') el.textContent = v
    })

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-html')]
      if (typeof v === 'string') el.innerHTML = v
    })

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-title')]
      if (typeof v === 'string') el.setAttribute('title', v)
    })

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')]
      if (typeof v === 'string') el.setAttribute('aria-label', v)
    })

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false')
    })

    try { window.localStorage.setItem(STORAGE_KEY, lang) } catch (e) { /* ignore */ }
  }

  function init() {
    var lang = getStoredLang()
    applyLang(lang)

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang')
        if (I18N[next]) applyLang(next)
      })
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
