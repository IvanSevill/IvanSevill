export const FEATURED_PROJECT_SLUGS = [
  'gymhub',
  'personal-cloud-homelab',
  'quota-watch',
  'aiss-miner',
]

// Optional per-locale `delivery` block inside content.en / content.es, rendered as a "CI/CD" section
// on the case-study page only when `delivery.items` is non-empty:
//   delivery: { summary?: string, items: string[] }   // items: verifiable facts, e.g. workflow names and checks
// Leave it as `null` (or omit it) to render nothing.
const project = (shared, en, es) => ({ ...shared, content: { en, es } })

const projectEntries = [
  project(
    {
      slug: 'gymhub',
      name: 'GymHub',
      type: { en: 'Independent personal product and bachelor capstone', es: 'Producto personal independiente y trabajo de fin de grado' },
      status: { en: 'Active development', es: 'Desarrollo activo' },
      role: { en: 'Creator and full-stack developer', es: 'Creador y desarrollador full-stack' },
      stack: ['React 19', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Google Calendar', 'Fitbit', 'Gemini', 'MCP'],
      links: { github: 'https://github.com/IvanSevill/GymHub', live: 'https://gym-hub-frontend-opal.vercel.app' },
      deployment: {
        en: 'Public frontend deployed on Vercel; availability of the rest of the stack is not asserted here.',
        es: 'Frontend público desplegado en Vercel; aquí no se afirma la disponibilidad del resto del stack.',
      },
      architectureImage: '/images/projects/gymhub/architecture.svg',
      media: [
        {
          src: '/images/projects/gymhub/gymhub-dashboard.webp',
          width: 1107,
          height: 631,
          kind: 'screenshot',
          alt: {
            en: 'GymHub analytics dashboard with workout volume, frequency and personal records',
            es: 'Panel de analítica de GymHub con volumen, frecuencia y récords personales',
          },
          caption: {
            en: 'GymHub analytics dashboard with synthetic training data.',
            es: 'Panel de analítica de GymHub con datos sintéticos de entrenamiento.',
          },
        },
        {
          src: '/images/projects/gymhub/login-page.webp',
          width: 1135,
          height: 748,
          kind: 'screenshot',
          alt: {
            en: 'GymHub login screen with Google sign-in and product feature summary',
            es: 'Pantalla de acceso de GymHub con inicio de sesión de Google y resumen del producto',
          },
          caption: {
            en: 'Genuine login screen from the project documentation; it contains no account or health data.',
            es: 'Pantalla de acceso real de la documentación del proyecto; no contiene datos de cuenta ni salud.',
          },
        },
      ],
    },
    {
      // TODO(owner): CI/CD placeholder, renders nothing until filled. Shape: { summary?, items: string[] }.
      delivery: null,
      summary: 'A responsive React fitness platform with a FastAPI core, calendar and Fitbit integrations, analytics, and a separate Gemini assistant service backed by 27 MCP tools.',
      eyebrow: 'Personal fitness data platform',
      problem: 'Workout logs, calendar plans and wearable data live in separate systems. GymHub joins them into one single-user workspace that turns raw records into actionable training context.',
      features: [
        'Creates and tracks workouts with bidirectional Google Calendar synchronization.',
        'Imports Fitbit activity, sleep and health summaries and relates activity to workout sessions.',
        'Presents responsive analytics for volume, frequency, personal records, duration and muscle balance.',
        'Runs a separate FastAPI AI service that streams Gemini responses over SSE.',
        'Exposes 27 MCP tools through a dedicated server for authenticated read and write workflows.',
      ],
      decisions: [
        'React and Vite provide a focused SPA while TanStack Query owns remote server state.',
        'FastAPI and SQLAlchemy keep validation, API boundaries and local/hosted databases explicit.',
        'The AI service never reads the database directly; it reaches user data through authenticated backend APIs.',
      ],
      challenges: [
        'Keeping Calendar and Fitbit synchronization understandable when external providers partially fail.',
        'Building useful analytics around flexible historical set-value notation.',
        'Maintaining user authentication across the web core, AI service and per-request MCP process.',
      ],
      lessons: [
        'External integrations need visible partial-success diagnostics, not a single optimistic success flag.',
        'Separating the assistant service reduces coupling and makes AI availability independent from core tracking.',
      ],
      limitations: [
        'Single-user personal product rather than a general multi-tenant platform.',
        'No Android application is part of GymHub; the client is a responsive React web app.',
        'This portfolio does not claim current production availability or a current coverage percentage.',
        'No license claim is made because the repository does not currently contain a LICENSE file.',
      ],
      future: [
        'Continue improving synchronization diagnostics and recovery.',
        'Expand analytics only where additional metrics lead to clear training decisions.',
      ],
    },
    {
      // TODO(owner): CI/CD placeholder, renders nothing until filled. Shape: { summary?, items: string[] }.
      delivery: null,
      summary: 'Plataforma web responsive de fitness con React, núcleo FastAPI, integraciones con Calendar y Fitbit, analítica y un servicio Gemini separado respaldado por 27 herramientas MCP.',
      eyebrow: 'Plataforma personal de datos de entrenamiento',
      problem: 'Los entrenamientos, la planificación y los datos del wearable viven en sistemas distintos. GymHub los reúne en un espacio personal que convierte registros en contexto útil para entrenar.',
      features: [
        'Crea y registra entrenamientos con sincronización bidireccional de Google Calendar.',
        'Importa actividad, sueño y salud de Fitbit y relaciona cada actividad con su entrenamiento.',
        'Ofrece analítica responsive de volumen, frecuencia, récords, duración y equilibrio muscular.',
        'Ejecuta un servicio FastAPI de IA separado que transmite respuestas de Gemini mediante SSE.',
        'Expone 27 herramientas MCP en un servidor dedicado para flujos autenticados de lectura y escritura.',
      ],
      decisions: [
        'React y Vite forman una SPA enfocada, mientras TanStack Query gestiona el estado remoto.',
        'FastAPI y SQLAlchemy explicitan validación, límites API y bases de datos locales o alojadas.',
        'El servicio de IA no accede directamente a la base de datos; usa las APIs autenticadas del backend.',
      ],
      challenges: [
        'Hacer comprensibles los fallos parciales de sincronización con Calendar y Fitbit.',
        'Construir analítica útil sobre la notación flexible de series históricas.',
        'Mantener la identidad entre núcleo web, servicio de IA y proceso MCP por petición.',
      ],
      lessons: [
        'Las integraciones externas necesitan diagnósticos de éxito parcial, no una única señal optimista.',
        'Separar el asistente reduce acoplamiento y desacopla su disponibilidad del registro principal.',
      ],
      limitations: [
        'Producto personal para un usuario, no plataforma multiusuario general.',
        'GymHub no incluye una aplicación Android; el cliente es una web React responsive.',
        'No se afirma disponibilidad actual en producción ni un porcentaje actual de cobertura.',
        'No se afirma una licencia porque el repositorio no contiene actualmente un archivo LICENSE.',
      ],
      future: [
        'Seguir mejorando el diagnóstico y recuperación de sincronizaciones.',
        'Ampliar la analítica solo cuando nuevas métricas conduzcan a decisiones claras.',
      ],
    },
  ),
  project(
    {
      slug: 'personal-cloud-homelab',
      name: 'Personal Cloud & Homelab',
      type: { en: 'Independent infrastructure case study', es: 'Caso independiente de infraestructura' },
      status: { en: 'Implemented and maintained', es: 'Implementado y mantenido' },
      role: { en: 'Infrastructure designer and operator', es: 'Diseñador y operador de infraestructura' },
      stack: ['Dokploy', 'Docker Compose', 'Ubuntu ARM64', 'Oracle VPS', 'Nginx Proxy Manager', 'Tailscale', 'Pi-hole', 'SMB/CIFS', 'Restic', 'Uptime Kuma', 'Homepage'],
      links: {},
      deployment: {
        en: 'Private infrastructure under the public-safe host label `ivansevill-vm`; no public repository is required.',
        es: 'Infraestructura privada bajo el nombre público seguro `ivansevill-vm`; no requiere repositorio público.',
      },
      architectureImage: '/images/projects/personal-cloud-homelab/architecture.svg',
      media: [],
    },
    {
      summary: 'A private Ubuntu ARM64 cloud and homelab platform whose services are deployed through Dokploy, with private access, layered monitoring and tested encrypted Vaultwarden recovery.',
      eyebrow: 'Private infrastructure case study',
      problem: 'A useful personal platform needs repeatable operations, private access and recoverable state without exposing the services or operational details that make it safe.',
      features: [
        'Deploys the Docker Compose stacks of an Ubuntu ARM64 Oracle VPS through Dokploy, from a versioned infrastructure repository with no committed secrets.',
        'Injects configuration as Dokploy environment variables; every stack ships an .env.example instead of real values.',
        'Releases this portfolio from Git tags through the Dokploy API, with build, tests and a post-deploy check in CI.',
        'Builds a Homepage dashboard automatically from the reverse-proxy routes with npm-homepage-discovery, an open-source tool I wrote.',
        'Combines Nginx Proxy Manager with Tailscale and Pi-hole private DNS for intentionally separated access paths.',
        'Starts storage-dependent containers only after the SMB/CIFS mounts are ready, through a fail-closed systemd guard.',
        'Monitors availability, hosts, DNS and container health with independent signals, and keeps encrypted Restic backups of Vaultwarden with a tested restore.',
      ],
      decisions: [
        'The reverse proxy and DNS stay outside Dokploy as plain Compose stacks, because they are the access path to Dokploy itself.',
        'Public documentation describes control layers and outcomes while omitting addresses, private names and service inventory.',
        'Private-network access is the default for sensitive services instead of relying only on application login screens.',
        'Recovery is treated as a tested procedure, not merely a successful backup command.',
      ],
      challenges: [
        'Keeping operational documentation useful without publishing attack-useful topology.',
        'Coordinating persistent data across a virtual machine and network-backed storage.',
        'Separating health signals so a single failed monitor cannot define the whole system state.',
      ],
      lessons: [
        'A backup becomes trustworthy only after an isolated restore demonstrates usable data.',
        'Architecture documentation should state residual failure domains as clearly as implemented controls.',
      ],
      limitations: [
        'Central storage remains a single, non-redundant failure domain.',
        'The encrypted Vaultwarden backup is off-host from the VPS, but the system is not presented as full 3-2-1 backup coverage.',
        'Addresses, private hostnames, internal service inventory and security-sensitive configuration are intentionally omitted.',
      ],
      future: [
        'AI infrastructure is planned exploration, not an implemented capability.',
        'Add independent storage redundancy and broaden restore exercises before claiming stronger resilience.',
      ],
    },
    {
      summary: 'Plataforma privada de nube y homelab sobre Ubuntu ARM64 cuyos servicios se despliegan con Dokploy, con acceso privado, monitorización por capas y recuperación cifrada de Vaultwarden probada.',
      eyebrow: 'Caso de estudio de infraestructura privada',
      problem: 'Una plataforma personal útil necesita operaciones repetibles, acceso privado y estado recuperable sin exponer los detalles operativos que la mantienen segura.',
      features: [
        'Despliega con Dokploy los stacks Docker Compose de un VPS Oracle Ubuntu ARM64, desde un repositorio de infraestructura versionado sin secretos.',
        'Inyecta la configuración como variables de entorno de Dokploy; cada stack incluye un .env.example en lugar de valores reales.',
        'Publica este portfolio a partir de tags de Git mediante la API de Dokploy, con build, tests y verificación tras el despliegue en CI.',
        'Genera automáticamente un dashboard de Homepage a partir de las rutas del proxy inverso con npm-homepage-discovery, una herramienta open source propia.',
        'Combina Nginx Proxy Manager con Tailscale y DNS privado en Pi-hole para separar intencionadamente las vías de acceso.',
        'Arranca los contenedores que dependen del almacenamiento solo cuando los montajes SMB/CIFS están listos, mediante un guard de systemd que falla de forma segura.',
        'Monitoriza disponibilidad, host, DNS y salud de contenedores con señales independientes, y mantiene copias Restic cifradas de Vaultwarden con restauración probada.',
      ],
      decisions: [
        'El proxy inverso y el DNS quedan fuera de Dokploy como stacks Compose normales, porque son la vía de acceso al propio Dokploy.',
        'La documentación pública explica controles y resultados sin direcciones, nombres privados ni inventario.',
        'Los servicios sensibles usan acceso por red privada en lugar de depender solo del inicio de sesión.',
        'La recuperación se trata como procedimiento probado, no como un comando de copia exitoso.',
      ],
      challenges: [
        'Documentar operaciones sin publicar una topología útil para un atacante.',
        'Coordinar datos persistentes entre una máquina virtual y almacenamiento de red.',
        'Separar señales de salud para que un monitor no defina por sí solo el estado completo.',
      ],
      lessons: [
        'Una copia solo es fiable cuando una restauración aislada demuestra que sus datos son utilizables.',
        'La arquitectura debe declarar los dominios de fallo residuales con la misma claridad que los controles.',
      ],
      limitations: [
        'El almacenamiento central sigue siendo un punto de fallo único sin redundancia.',
        'La copia cifrada de Vaultwarden está fuera del VPS, pero no se presenta como una estrategia 3-2-1 completa.',
        'Se omiten deliberadamente direcciones, nombres privados, inventario y configuración sensible.',
      ],
      future: [
        'La infraestructura de IA es una exploración planificada, no una capacidad implementada.',
        'Añadir redundancia de almacenamiento y ampliar las pruebas antes de afirmar mayor resiliencia.',
      ],
    },
  ),
  project(
    {
      slug: 'quota-watch',
      coverIndex: 1,
      name: 'quota-watch',
      type: { en: 'Independent developer tool', es: 'Herramienta independiente para desarrollo' },
      status: { en: 'Active development', es: 'Desarrollo activo' },
      role: { en: 'Creator and maintainer', es: 'Creador y mantenedor' },
      stack: ['Node.js', 'ES modules', 'Claude Code', 'Codex app-server', 'OpenCode plugin', 'Terminal UI'],
      links: { github: 'https://github.com/IvanSevill/quota-watch' },
      deployment: {
        en: 'Local-first command-line and OpenCode integration; no hosted service or npm publication is claimed.',
        es: 'Integración local de línea de comandos y OpenCode; no se afirma servicio alojado ni publicación en npm.',
      },
      architectureImage: '/images/projects/quota-watch/architecture.svg',
      media: [
        {
          src: '/images/projects/quota-watch/quota-watch-tui.webp',
          width: 430,
          height: 238,
          kind: 'terminal',
          alt: {
            en: 'quota-watch indicator inside OpenCode TUI showing Claude and Codex quota status',
            es: 'Indicador de quota-watch en la TUI de OpenCode con cuotas de Claude y Codex',
          },
          caption: {
            en: 'quota-watch OpenCode TUI indicator with synthetic quota data.',
            es: 'Indicador de quota-watch en la TUI de OpenCode con datos sintéticos.',
          },
        },
        {
          src: '/images/projects/quota-watch/quota-terminal.svg',
          width: 1400,
          height: 760,
          kind: 'terminal',
          alt: {
            en: 'Synthetic quota-watch terminal sample showing Claude and Codex freshness-aware quota data',
            es: 'Muestra sintética de quota-watch con cuotas de Claude y Codex y estado de frescura',
          },
          caption: {
            en: 'Synthetic, non-sensitive values rendered in the real documented CLI/schema format; local execution had no usage snapshot available.',
            es: 'Valores sintéticos y no sensibles con el formato real documentado; la ejecución local no disponía de una captura de uso.',
          },
        },
      ],
    },
    {
      summary: 'A local-first Node.js tool that normalizes Claude and Codex quota data, freshness and fallback provenance for people, scripts and OpenCode.',
      eyebrow: 'Quota observability',
      problem: 'Claude and Codex expose limits through different local surfaces. Automation needs one bounded schema that says not only what a value is, but how fresh and trustworthy it is.',
      features: [
        'Reads Claude quota snapshots captured by the status-line integration.',
        'Uses the Codex local app-server first and a tightly allow-listed rollout fallback when required.',
        'Normalizes provider, source, freshness, limits, credits and reached state into a provider-neutral schema.',
        'Caches last-known-good values and marks stale data instead of silently presenting it as current.',
        'Exposes CLI, OpenCode server-tool and optional TUI integrations.',
      ],
      decisions: [
        'The core uses zero runtime dependencies and does not read credentials or make its own network calls.',
        'Every fallback identifies its source and official status rather than hiding provenance.',
        'The optional OpenCode TUI has its own dependencies and is not described as dependency-free.',
      ],
      challenges: [
        'Normalizing different quota window shapes without inventing precision a provider does not expose.',
        'Extracting only allow-listed rate-limit records from local Codex rollouts.',
        'Treating stale, unavailable and exhausted states as distinct automation outcomes.',
      ],
      lessons: [
        'Freshness and provenance belong in the domain schema, not in UI-only warning text.',
        'A conservative unknown state is safer than converting missing provider data into zero.',
      ],
      limitations: [
        'Implemented provider collection covers Claude and Codex only.',
        'Gemini and generic OpenAI provider support are not claimed.',
        'No npm publication, production proof or precise cumulative context accounting is claimed.',
        'Codex rollout parsing is a bounded best-effort fallback and is labeled unofficial.',
      ],
      future: [
        'Add providers only after a verifiable local source and explicit freshness contract exist.',
        'Continue validating the optional TUI against real OpenCode host behavior.',
      ],
    },
    {
      summary: 'Herramienta Node.js local que normaliza cuota, frescura y procedencia de Claude y Codex para personas, scripts y OpenCode.',
      eyebrow: 'Observabilidad de cuota',
      problem: 'Claude y Codex exponen límites mediante superficies locales distintas. La automatización necesita un esquema acotado que indique valor, frescura y procedencia.',
      features: [
        'Lee capturas de cuota de Claude generadas por la integración de la línea de estado.',
        'Usa primero el app-server local de Codex y un fallback de rollout estrictamente limitado.',
        'Normaliza proveedor, fuente, frescura, límites, créditos y estado en un esquema neutral.',
        'Conserva el último valor válido y marca datos obsoletos en vez de presentarlos como actuales.',
        'Ofrece CLI, herramienta de servidor OpenCode e integración TUI opcional.',
      ],
      decisions: [
        'El núcleo no tiene dependencias de ejecución, no lee credenciales y no realiza llamadas de red propias.',
        'Cada fallback identifica su procedencia y carácter oficial.',
        'La TUI opcional de OpenCode tiene sus propias dependencias y no se presenta como libre de dependencias.',
      ],
      challenges: [
        'Normalizar ventanas distintas sin inventar una precisión que el proveedor no ofrece.',
        'Extraer únicamente registros de cuota permitidos de los rollouts locales de Codex.',
        'Tratar obsolescencia, indisponibilidad y agotamiento como resultados diferentes.',
      ],
      lessons: [
        'La frescura y procedencia pertenecen al esquema de dominio, no solo a avisos visuales.',
        'Un estado desconocido conservador es más seguro que convertir datos ausentes en cero.',
      ],
      limitations: [
        'La recolección implementada cubre únicamente Claude y Codex.',
        'No se afirma soporte para Gemini ni para un proveedor OpenAI genérico.',
        'No se afirma publicación npm, prueba de producción ni contexto acumulado preciso.',
        'El análisis de rollouts de Codex es un fallback acotado y se identifica como no oficial.',
      ],
      future: [
        'Añadir proveedores solo cuando exista una fuente local verificable y un contrato explícito de frescura.',
        'Seguir validando la TUI opcional en el host real de OpenCode.',
      ],
    },
  ),
  project(
    {
      slug: 'aiss-miner',
      name: 'AISS-Miner',
      type: { en: 'Academic team project', es: 'Proyecto académico en equipo' },
      status: { en: 'Completed academic prototype', es: 'Prototipo académico completado' },
      role: { en: 'Co-developer and public repository curator', es: 'Codesarrollador y responsable del repositorio público' },
      stack: ['Java 21', 'Spring Boot', 'REST', 'GraphQL', 'JPA', 'H2', 'GitHub API', 'GitLab API', 'Bitbucket API'],
      links: { github: 'https://github.com/IvanSevill/AISS-Miner' },
      deployment: {
        en: 'Academic prototype with no verified live deployment.',
        es: 'Prototipo académico sin despliegue en vivo verificado.',
      },
      architectureImage: '/images/projects/aiss-miner/architecture.svg',
      media: [
        {
          src: '/images/projects/aiss-miner/aiss-miner-swagger.webp',
          width: 1293,
          height: 551,
          kind: 'screenshot',
          alt: {
            en: 'AISS-Miner local Swagger UI showing REST API endpoints',
            es: 'Swagger UI local de AISS-Miner con endpoints REST',
          },
          caption: {
            en: 'AISS-Miner local Swagger UI with REST API endpoints.',
            es: 'Swagger UI local de AISS-Miner con endpoints REST.',
          },
        },
        {
          src: '/images/projects/aiss-miner/aiss-miner-graphiql.webp',
          width: 700,
          height: 501,
          kind: 'screenshot',
          alt: {
            en: 'AISS-Miner GraphiQL interface with a query and JSON response',
            es: 'Interfaz GraphiQL de AISS-Miner con consulta y respuesta JSON',
          },
          caption: {
            en: 'AISS-Miner GraphiQL query with JSON response.',
            es: 'Consulta GraphiQL de AISS-Miner con respuesta JSON.',
          },
        },
      ],
    },
    {
      summary: 'A three-person academic integration project where three Spring adapters normalize GitHub, GitLab and Bitbucket repository data into a central GitMiner core.',
      eyebrow: 'Secondary academic case study',
      problem: 'Repository platforms expose similar concepts through incompatible APIs. The project explored a canonical model that lets one core ingest and query repositories from three providers.',
      features: [
        'Three Spring Boot adapters map GitHub, GitLab and Bitbucket responses into a common model.',
        'A central GitMiner service exposes REST and GraphQL interfaces.',
        'JPA persists canonical repositories, commits, issues, comments and users in H2.',
        'Adapter-to-core flows demonstrate cross-service normalization in an academic setting.',
      ],
      decisions: [
        'Provider concerns stay in separate adapters while the core owns canonical persistence and query APIs.',
        'The project favors a visible multi-service integration model over a single provider-switching codebase.',
      ],
      challenges: [
        'Reconciling provider fields and identifiers into one shared domain model.',
        'Keeping REST forwarding and GraphQL naming aligned across independently developed modules.',
      ],
      lessons: [
        'Canonical models need explicit provider identity when source identifiers can collide.',
        'Integration errors must propagate consistently; an upstream failure cannot be hidden behind a success response.',
      ],
      limitations: [
        'Academic prototype, not a production, analytics or deployment case study.',
        'H2 persistence is transient and there is no verified CI, release or live service.',
        'Specific module ownership is not attributed because the public aggregate history was re-uploaded and flattened.',
        'No valid MIT license claim is made because the repository has no LICENSE file.',
      ],
      future: [
        'Add provider-qualified identifiers and durable persistence.',
        'Align GraphQL examples with the schema and propagate adapter failures with accurate HTTP status.',
        'Replace live-API smoke tests with deterministic contract fixtures.',
      ],
    },
    {
      summary: 'Proyecto académico de tres personas donde tres adaptadores Spring normalizan datos de GitHub, GitLab y Bitbucket en un núcleo GitMiner central.',
      eyebrow: 'Caso académico secundario',
      problem: 'Las plataformas de repositorios exponen conceptos similares mediante APIs incompatibles. El proyecto exploró un modelo canónico para ingerir y consultar tres proveedores desde un núcleo.',
      features: [
        'Tres adaptadores Spring Boot transforman respuestas de GitHub, GitLab y Bitbucket a un modelo común.',
        'Un servicio GitMiner central expone interfaces REST y GraphQL.',
        'JPA persiste repositorios, commits, incidencias, comentarios y usuarios canónicos en H2.',
        'Los flujos adaptador-núcleo demuestran normalización entre servicios en un entorno académico.',
      ],
      decisions: [
        'Cada adaptador contiene las particularidades del proveedor y el núcleo gestiona persistencia y consultas.',
        'El proyecto prioriza un modelo visible de integración multiservicio frente a un único código con conmutadores.',
      ],
      challenges: [
        'Conciliar campos e identificadores de proveedores en un dominio compartido.',
        'Mantener alineados el reenvío REST y los nombres GraphQL entre módulos independientes.',
      ],
      lessons: [
        'Los modelos canónicos necesitan identidad de proveedor cuando los identificadores pueden colisionar.',
        'Los errores de integración deben propagarse; un fallo upstream no puede ocultarse tras una respuesta exitosa.',
      ],
      limitations: [
        'Prototipo académico, no caso de producción, analítica ni despliegue.',
        'La persistencia H2 es transitoria y no hay CI, versión ni servicio en vivo verificados.',
        'No se atribuyen módulos concretos porque el historial público agregado fue reimportado y aplanado.',
        'No se afirma una licencia MIT válida porque el repositorio carece de archivo LICENSE.',
      ],
      future: [
        'Añadir identificadores cualificados por proveedor y persistencia duradera.',
        'Alinear ejemplos GraphQL con el esquema y propagar fallos con estados HTTP correctos.',
        'Sustituir smoke tests contra APIs reales por fixtures de contrato deterministas.',
      ],
    },
  ),
]

export const featuredProjects = FEATURED_PROJECT_SLUGS.map((slug) => projectEntries.find((item) => item.slug === slug))

export function getProjectBySlug(slug) {
  return featuredProjects.find((item) => item.slug === slug)
}

export function getLocalizedProject(projectData, language = 'en') {
  if (!projectData) return undefined
  const locale = language.toLowerCase().startsWith('es') ? 'es' : 'en'
  const localizedFacts = Object.fromEntries(
    ['type', 'status', 'role', 'deployment'].map((key) => [key, projectData[key][locale]]),
  )
  const pendingMedia = (projectData.pendingMedia ?? []).map((item) => ({
    ...item,
    title: item.title[locale],
  }))
  return { ...projectData, ...localizedFacts, ...projectData.content[locale], pendingMedia, locale }
}

export function projectPath(slug) {
  return `/projects/${slug}`
}
