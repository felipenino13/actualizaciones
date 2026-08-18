export type Tool = { category: string; name: string; use: string; type: string; url?: string; mark: string; color: string; rating?: number; isNew?: boolean; recommended?: boolean; alternativeTo?: string };

export const tools: Tool[] = [
  { category: "Sistema operativo", name: "Windows 11", use: "Sistema principal de trabajo; configuración, actualizaciones, terminal y desarrollo local", type: "Escritorio", mark: "⊞", color: "#1687d9" },
  { category: "Sistema operativo", name: "Linux / Ubuntu", use: "Desarrollo, terminal, servidores y entorno Linux", type: "SO / desarrollo", mark: "U", color: "#e95420" },
  { category: "Sistema operativo", name: "WSL", use: "Ejecutar Linux dentro de Windows", type: "Desarrollo", mark: ">_", color: "#665f57" },
  { category: "Terminal", name: "PowerShell", use: "Git, Docker, comandos, gestión de proyectos y diagnóstico", type: "CLI", mark: ">_", color: "#3974c6" },
  { category: "Terminal", name: "Bash", use: "Comandos Linux, servidores y desarrollo", type: "CLI", mark: "$_", color: "#2e3330" },
  { category: "Desarrollo", name: "Visual Studio Code", use: "Editor principal para código, WordPress, React, Next.js, etc.", type: "Escritorio", mark: "⌁", color: "#1976d2" },
  { category: "Control de versiones", name: "Git", use: "Versionado, commits, ramas, pull/push y sincronización entre computadores", type: "CLI", mark: "⑂", color: "#f05033" },
  { category: "Repositorios", name: "GitHub", use: "Repositorios de proyectos, colaboración y sincronización de código", type: "Cloud", mark: "GH", color: "#24292f", url: "https://github.com/" },
  { category: "Contenedores", name: "Docker", use: "Entornos locales reproducibles, especialmente WordPress + MySQL", type: "Escritorio / DevOps", mark: "▰", color: "#2496ed" },
  { category: "Contenedores", name: "Docker Compose", use: "Levantar WordPress, bases de datos y servicios juntos", type: "DevOps", mark: "DC", color: "#1d63ed" },
  { category: "CMS", name: "WordPress", use: "Una de tus principales plataformas para construir sitios", type: "Web", mark: "W", color: "#21759b" },
  { category: "WordPress", name: "Elementor", use: "Construcción visual de páginas", type: "Plugin", mark: "E", color: "#92003b" },
  { category: "WordPress", name: "Avada", use: "Tema/builder utilizado en algunos proyectos", type: "Tema / Builder", mark: "A", color: "#65bd7d" },
  { category: "WordPress", name: "Hello Elementor", use: "Tema base para Elementor", type: "Tema", mark: "H", color: "#d30c5c" },
  { category: "WordPress", name: "Astra", use: "Tema utilizado en proyectos WordPress", type: "Tema", mark: "A", color: "#6c2bd9" },
  { category: "WordPress", name: "ACF", use: "Campos personalizados y estructuras dinámicas", type: "Plugin", mark: "ACF", color: "#00a0d2" },
  { category: "WordPress", name: "CPT UI", use: "Creación de Custom Post Types y taxonomías", type: "Plugin", mark: "CPT", color: "#f05a28" },
  { category: "WordPress", name: "Polylang", use: "Sitios multidioma", type: "Plugin", mark: "文", color: "#1f4c7c" },
  { category: "WordPress", name: "Yoast SEO", use: "SEO técnico y contenido", type: "Plugin", mark: "Y", color: "#a4286a" },
  { category: "WordPress", name: "Defender", use: "Seguridad de WordPress", type: "Plugin", mark: "D", color: "#1abc9c" },
  { category: "WordPress", name: "All-In-One Security", use: "Seguridad y hardening", type: "Plugin", mark: "S", color: "#eb5e28" },
  { category: "WordPress", name: "The Events Calendar", use: "Gestión de eventos", type: "Plugin", mark: "31", color: "#334aff" },
  { category: "WordPress", name: "LearnPress", use: "Plataformas educativas / cursos", type: "Plugin", mark: "LP", color: "#ffb606" },
  { category: "Base de datos", name: "MySQL", use: "Bases de datos de WordPress y desarrollo local", type: "Base de datos", mark: "SQL", color: "#00758f" },
  { category: "Automatización", name: "n8n", use: "Automatizaciones, formularios, APIs, correo y flujos entre plataformas", type: "Cloud / servidor", mark: "n8n", color: "#ea4b71" },
  { category: "Frontend", name: "HTML", use: "Estructura web y personalizaciones", type: "Lenguaje", mark: "5", color: "#e44d26" },
  { category: "Frontend", name: "CSS", use: "Estilos y personalizaciones", type: "Lenguaje", mark: "3", color: "#1572b6" },
  { category: "Frontend", name: "JavaScript", use: "Interactividad, tracking, formularios y desarrollo web", type: "Lenguaje", mark: "JS", color: "#d6b900" },
  { category: "Frontend", name: "React", use: "Desarrollo de interfaces modernas", type: "Framework", mark: "⚛", color: "#149eca" },
  { category: "Frontend", name: "Next.js", use: "Aplicaciones y sitios React", type: "Framework", mark: "N", color: "#111111" },
  { category: "Frontend", name: "Tailwind CSS", use: "Estilos en proyectos modernos", type: "Framework CSS", mark: "≈", color: "#06b6d4" },
  { category: "UI", name: "shadcn/ui", use: "Componentes para interfaces React/Next.js", type: "Librería UI", mark: "⌘", color: "#111111" },
  { category: "Backend / CMS", name: "Strapi", use: "CMS headless y APIs de contenido", type: "Plataforma", mark: "S", color: "#4945ff" },
  { category: "Hosting / Deploy", name: "Vercel", use: "Deploy de Next.js y otros proyectos, dominios y producción", type: "Cloud", mark: "▲", color: "#111111", url: "https://vercel.com/" },
  { category: "Hosting / servidor", name: "DigitalOcean", use: "Infraestructura/servidores para algunos proyectos", type: "Cloud", mark: "DO", color: "#0080ff", url: "https://www.digitalocean.com/" },
  { category: "Analítica", name: "Google Analytics 4", use: "Analítica de sitios y conversiones", type: "Web", mark: "GA", color: "#f9ab00" },
  { category: "Analítica", name: "Google Tag Manager", use: "Etiquetas, eventos y tracking", type: "Web", mark: "GT", color: "#246fdb" },
  { category: "Analítica", name: "dataLayer", use: "Eventos personalizados como formSubmission", type: "Desarrollo / analítica", mark: "{ }", color: "#607d8b" },
  { category: "CRM / Marketing", name: "RD Station", use: "Leads, formularios y marketing", type: "SaaS", mark: "RD", color: "#5c46e8" },
  { category: "CRM", name: "Clientify", use: "Gestión de leads y automatizaciones", type: "SaaS", mark: "C", color: "#16a085" },
  { category: "Email marketing", name: "Mailchimp", use: "Campañas y gestión de contactos", type: "SaaS", mark: "M", color: "#f4c947" },
  { category: "Email/API", name: "Resend", use: "Envío de emails desde aplicaciones y automatizaciones", type: "API", mark: "R", color: "#111111" },
  { category: "Email", name: "Gmail", use: "Comunicación laboral y accesos/cuentas de proyectos", type: "SaaS", mark: "M", color: "#ea4335" },
  { category: "Formularios", name: "intl-tel-input", use: "Inputs internacionales de teléfono y prefijos como +1", type: "Librería JS", mark: "+1", color: "#2f855a" },
  { category: "IA", name: "ChatGPT", use: "Código, UX/UI, troubleshooting, redacción, análisis y soporte técnico", type: "IA", mark: "✣", color: "#10a37f" },
  { category: "IA local", name: "Ollama", use: "Ejecución local de modelos de IA", type: "Escritorio / CLI", mark: "O", color: "#111111" },
  { category: "IA local", name: "Qwen", use: "Modelo utilizado mediante Ollama", type: "Modelo IA", mark: "Q", color: "#6750ff" },
  { category: "Cloud/API", name: "Google Cloud", use: "APIs, credenciales y servicios cloud relacionados con proyectos", type: "Cloud", mark: "G", color: "#4285f4", url: "https://cloud.google.com/" }
];

export const alternatives: Tool[] = [
  { category: "Desarrollo", name: "Cursor", use: "Editor basado en VS Code con agentes que entienden el repositorio, editan archivos y ejecutan comandos.", type: "Editor con IA", mark: "C", color: "#242424", url: "https://www.cursor.com/", rating: 5, isNew: true, recommended: true, alternativeTo: "Visual Studio Code" },
  { category: "Contenedores", name: "DDEV", use: "Entorno local basado en Docker que simplifica proyectos WordPress y bases de datos.", type: "DevOps local", mark: "D", color: "#02a8e0", url: "https://ddev.com/", rating: 4, isNew: true, alternativeTo: "Docker Compose" },
  { category: "Contenedores", name: "Podman Desktop", use: "Gestión visual de contenedores y pods con una alternativa compatible con flujos Docker.", type: "Escritorio / DevOps", mark: "P", color: "#892ca0", url: "https://podman-desktop.io/", rating: 4, isNew: true, alternativeTo: "Docker" },
  { category: "WordPress", name: "Bricks", use: "Builder visual enfocado en rendimiento, accesibilidad, CSS Grid y contenido dinámico.", type: "Tema / Builder", mark: "B", color: "#ffd64f", url: "https://bricksbuilder.io/", rating: 5, isNew: true, recommended: true, alternativeTo: "Elementor / Avada" },
  { category: "WordPress", name: "Rank Math", use: "SEO modular con schema, redirecciones, monitor 404 y análisis integrado.", type: "Plugin", mark: "RM", color: "#7244e9", url: "https://rankmath.com/", rating: 5, isNew: true, recommended: true, alternativeTo: "Yoast SEO" },
  { category: "Backend / CMS", name: "Directus", use: "Plataforma de datos y CMS headless que expone APIs sobre una base SQL existente.", type: "Plataforma", mark: "D", color: "#6644ff", url: "https://directus.io/", rating: 4, isNew: true, alternativeTo: "Strapi" },
  { category: "Backend / CMS", name: "Supabase", use: "Backend para aplicaciones con Postgres, autenticación, APIs, realtime, funciones y almacenamiento.", type: "Backend cloud", mark: "S", color: "#3ecf8e", url: "https://supabase.com/", rating: 5, isNew: true, recommended: true, alternativeTo: "MySQL + backend propio" },
  { category: "Frontend", name: "Astro", use: "Framework orientado a sitios de contenido rápidos con JavaScript mínimo por defecto.", type: "Framework", mark: "A", color: "#ff5d01", url: "https://astro.build/", rating: 4, isNew: true, alternativeTo: "Next.js para sitios de contenido" },
  { category: "Analítica", name: "PostHog", use: "Analítica de producto, sesiones, feature flags, experimentos y errores en una sola plataforma.", type: "Plataforma", mark: "PH", color: "#f7a501", url: "https://posthog.com/", rating: 5, isNew: true, recommended: true, alternativeTo: "GA4 + GTM para producto" },
  { category: "Analítica", name: "Plausible", use: "Analítica web ligera y centrada en privacidad para sitios que no necesitan el alcance de GA4.", type: "SaaS", mark: "P", color: "#5850ec", url: "https://plausible.io/", rating: 4, isNew: true, alternativeTo: "Google Analytics 4" },
  { category: "CRM / Marketing", name: "Brevo", use: "CRM, campañas, automatizaciones y correo transaccional desde una plataforma unificada.", type: "SaaS", mark: "B", color: "#0b996e", url: "https://www.brevo.com/", rating: 5, isNew: true, recommended: true, alternativeTo: "Mailchimp + CRM + email API" },
  { category: "IA local", name: "LM Studio", use: "Interfaz de escritorio para descubrir, ejecutar y servir modelos locales mediante una API compatible.", type: "Escritorio", mark: "LM", color: "#3d54f5", url: "https://lmstudio.ai/", rating: 4, isNew: true, alternativeTo: "Ollama para uso visual" }
];

const ratings: Record<string, number> = {
  "Windows 11": 5, Ubuntu: 5, WSL: 5, PowerShell: 5, Bash: 5, "Visual Studio Code": 5,
  Git: 5, GitHub: 5, Docker: 5, "Docker Compose": 5, WordPress: 5, Elementor: 4,
  Avada: 3, "Hello Elementor": 4, Astra: 4, ACF: 5, "CPT UI": 4, Polylang: 4,
  "Yoast SEO": 4, Defender: 4, "All-In-One Security": 4, "The Events Calendar": 4,
  LearnPress: 4, MySQL: 5, n8n: 5, HTML: 5, CSS: 5, JavaScript: 5, React: 5,
  "Next.js": 5, "Tailwind CSS": 5, "shadcn/ui": 5, Strapi: 4, Vercel: 5,
  DigitalOcean: 4, "Google Analytics 4": 4, "Google Tag Manager": 5, dataLayer: 5,
  "RD Station": 4, Clientify: 4, Mailchimp: 3, Resend: 5, Gmail: 5,
  "intl-tel-input": 4, ChatGPT: 5, Ollama: 5, Qwen: 5, "Google Cloud": 5
};

const recommended = new Set(["Windows 11", "WSL", "PowerShell", "Git", "GitHub", "Docker", "WordPress", "ACF", "MySQL", "n8n", "JavaScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Vercel", "Google Tag Manager", "dataLayer", "Resend", "ChatGPT", "Ollama", "Qwen"]);

export const catalog = [...tools.map((tool) => ({ ...tool, rating: ratings[tool.name] ?? 4, recommended: recommended.has(tool.name) })), ...alternatives];

export const workAreas: Record<string, string[]> = {
  "Entorno y código": ["Sistema operativo", "Terminal", "Desarrollo", "Control de versiones", "Repositorios", "Contenedores"],
  "Web y WordPress": ["CMS", "WordPress", "Frontend", "UI", "Formularios"],
  "Backend e infraestructura": ["Base de datos", "Backend / CMS", "Hosting / Deploy", "Hosting / servidor", "Cloud/API"],
  "Datos y automatización": ["Automatización", "Analítica"],
  "Clientes y comunicación": ["CRM / Marketing", "CRM", "Email marketing", "Email/API", "Email"],
  "Inteligencia artificial": ["IA", "IA local"]
};
