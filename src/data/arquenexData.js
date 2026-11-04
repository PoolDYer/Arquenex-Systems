import { Globe, Smartphone, BarChart3, Cloud } from 'lucide-react';

export const WHATSAPP_NUMBER = '51900430554';

export const NODES_DATA = [
  {
    id: 'gateway',
    name: 'API Gateway & Load Balancer',
    role: 'Enrutamiento & Seguridad Zero-Trust',
    tech: 'NGINX / Kong / JWT OAuth2',
    latency: '4.2 ms',
    uptime: '99.99%',
    rps: '14,820 req/s',
    status: 'Óptimo',
    description: 'Punto de entrada blindado que gestiona tráfico masivo, encriptación TLS 1.3, limitación de tasa (Rate Limiting) y autenticación centralizada.'
  },
  {
    id: 'core',
    name: 'Núcleo de Microservicios',
    role: 'Lógica de Negocio Escalable',
    tech: 'Node.js / .NET 8 / Docker',
    latency: '11.8 ms',
    uptime: '99.98%',
    rps: '9,450 ops/s',
    status: 'Activo',
    description: 'Arquitectura modular desacoplada diseñada específicamente bajo las reglas operativas, financieras y logísticas de su organización.'
  },
  {
    id: 'data',
    name: 'Clúster de Datos & Caché',
    role: 'Persistencia ACID & Alta Velocidad',
    tech: 'PostgreSQL HA + Redis Cluster',
    latency: '1.9 ms',
    uptime: '99.99%',
    rps: '28,100 iops',
    status: 'Sincronizado',
    description: 'Almacenamiento transaccional con replicación automática, respaldos continuos y memoria en caché para consultas en milisegundos.'
  },
  {
    id: 'clients',
    name: 'Ecosistema Web, Móvil & BI',
    role: 'Interfaces de Usuario & Analítica',
    tech: 'React / Next.js / Flutter',
    latency: '18.0 ms',
    uptime: '100%',
    rps: 'Tiempo Real',
    status: 'Conectado',
    description: 'Experiencias UX/UI fluidas con soporte offline/online en campo y paneles gerenciales actualizados mediante WebSockets.'
  }
];

export const SOLUTIONS_CATALOG = [
  {
    id: 'erp-web',
    title: 'Sistemas de Gestión & Plataformas Web Corporativas',
    subtitle: 'ERP / CRM / Intranets Operativas a Medida',
    icon: Globe,
    badge: 'Alta Demanda B2B',
    description: 'Centralizamos las operaciones complejas de su empresa en una plataforma web única, eliminando hojas de cálculo dispersas, tareas manuales y cuellos de botella.',
    benefits: [
      'Automatización de flujos de aprobación, inventario, compras y facturación electrónica.',
      'Control granular de roles, permisos y auditoría completa de acciones por usuario.',
      'Arquitectura sin licencias mensuales por usuario: 100% propiedad intelectual de su empresa.'
    ],
    stack: ['React / Next.js', 'TypeScript', 'Node.js / .NET Core', 'PostgreSQL']
  },
  {
    id: 'mobile-enterprise',
    title: 'Aplicaciones Móviles de Nivel Empresarial',
    subtitle: 'iOS, Android & Trabajo de Campo Sincronizado',
    icon: Smartphone,
    badge: 'Operación en Campo',
    description: 'Lleve el control de su negocio al terreno. Desarrollamos aplicaciones nativas y multiplataforma diseñadas para logística, fuerzas de ventas, supervisión e interacción con clientes.',
    benefits: [
      'Modo Offline-First: opere sin conexión a internet y sincronice automáticamente al recuperar señal.',
      'Geolocalización en tiempo real, lectura de códigos QR/Barras, captura de firmas y evidencias.',
      'Notificaciones push inteligentes y biometría para acceso corporativo seguro.'
    ],
    stack: ['Flutter / React Native', 'SQLite Local Sync', 'REST & GraphQL', 'Firebase / Push']
  },
  {
    id: 'data-bi',
    title: 'Arquitectura de Datos & Paneles Analíticos',
    subtitle: 'Business Intelligence & Reportería en Tiempo Real',
    icon: BarChart3,
    badge: 'Toma de Decisiones',
    description: 'Transforme datos aislados en rentabilidad. Construimos centros de comando ejecutivos que procesan miles de registros para ofrecerle visibilidad financiera y operativa al instante.',
    benefits: [
      'Dashboards interactivos con KPIs personalizados por gerencia o unidad de negocio.',
      'Alertas predictivas ante desviaciones de presupuesto, stock crítico o caídas de rendimiento.',
      'Exportación automatizada de reportes gerenciales y conexión con múltiples fuentes de datos.'
    ],
    stack: ['Python / Data Pipelines', 'PostgreSQL / Timescale', 'Redis Cache', 'Recharts / D3']
  },
  {
    id: 'api-cloud',
    title: 'Integración de APIs & Modernización Cloud',
    subtitle: 'Interoperabilidad, Microservicios & Alta Disponibilidad',
    icon: Cloud,
    badge: 'Escalabilidad Pura',
    description: 'Conectamos sus sistemas actuales con pasarelas de pago, bancos, SUNAT/entidades regulatorias y servicios externos mediante arquitecturas limpias y contenedores.',
    benefits: [
      'Migración de sistemas antiguos (Legacy) hacia infraestructuras modernas en la nube.',
      'Desarrollo de APIs RESTful y Webhooks documentados y protegidos contra ataques.',
      'Despliegue en contenedores Docker con balanceo de carga y respaldos automatizados.'
    ],
    stack: ['Docker & Kubernetes', 'AWS / Google Cloud / Azure', 'API Gateway', 'CI/CD Pipelines']
  }
];

export const PROJECT_TYPES = [
  { id: 'web', name: 'Plataforma Web / ERP a Medida', weeks: 3, baseArch: 'Next.js + Node.js/NestJS + PostgreSQL' },
  { id: 'mobile', name: 'Aplicación Móvil Corporativa', weeks: 3.5, baseArch: 'Flutter (iOS/Android) + API REST + Cloud DB' },
  { id: 'ecosystem', name: 'Ecosistema Completo (Web + App Móvil)', weeks: 4, baseArch: 'Monorepo Web/Móvil + Microservicios + Redis' },
  { id: 'api', name: 'Modernización Cloud / Integración API', weeks: 2, baseArch: 'API Gateway + Contenedores Docker + CI/CD' }
];

export const MODULES_LIST = [
  { id: 'auth', name: 'Roles, Permisos & Auditoría Avanzada', weeks: 0.4 },
  { id: 'dashboard', name: 'Dashboard Gerencial & Métricas en Vivo', weeks: 0.5 },
  { id: 'billing', name: 'Facturación Electrónica / Pasarela de Pagos', weeks: 0.5 },
  { id: 'geo', name: 'Geolocalización / Operación Offline en Campo', weeks: 0.5 },
  { id: 'erp_sync', name: 'Integración con APIs Externas / Bancos / ERP', weeks: 0.5 },
  { id: 'workflow', name: 'Automatización de Flujos y Notificaciones', weeks: 0.4 }
];

export const SCALE_OPTIONS = [
  { id: 'internal', name: 'Operación Interna', desc: '10 a 100 usuarios concurrentes', extraWeeks: 0, infra: 'Servidor Cloud Dedicado Optimizado' },
  { id: 'medium', name: 'Crecimiento Corporativo', desc: '100 a 2,500 usuarios activos', extraWeeks: 0.5, infra: 'Clúster Balanceado + Caché Redis' },
  { id: 'high', name: 'Alta Concurrencia / Masivo', desc: '+10,000 usuarios / Misión Crítica', extraWeeks: 1, infra: 'Arquitectura Auto-Escalable Multi-Nodo HA' }
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico Estratégico & Requerimientos',
    duration: 'Semana 1',
    description: 'Analizamos a fondo sus flujos de trabajo actuales, cuellos de botella y objetivos financieros antes de escribir una sola línea de código. Entregamos un blueprint técnico claro.',
    deliverables: ['Mapa de Procesos y Arquitectura', 'Especificación Funcional Detallada', 'Cronograma y Presupuesto Cerrado']
  },
  {
    step: '02',
    title: 'Diseño UX/UI & Arquitectura de Datos',
    duration: 'Semana 2',
    description: 'Creamos prototipos interactivos de alta fidelidad para que visualice y valide cada pantalla del sistema, mientras estructuramos una base de datos normalizada y segura.',
    deliverables: ['Prototipo Interactivo Navegable', 'Diseño de Base de Datos Relacional', 'Definición de Contratos API']
  },
  {
    step: '03',
    title: 'Ingeniería Ágil, Sprints & QA Automatizado',
    duration: 'Semanas 3 - 6',
    description: 'Construimos el software en ciclos acelerados con entregas demostrables cada semana. Usted supervisa el avance real en un entorno de pruebas dedicado.',
    deliverables: ['Avances Funcionales Semanales', 'Pruebas de Seguridad y Estrés', 'Código Limpio y Documentado']
  },
  {
    step: '04',
    title: 'Despliegue Cloud, Capacitación & Propiedad Total',
    duration: 'Semana 7 (Máx.)',
    description: 'Lanzamos el sistema en servidores de alta disponibilidad, capacitamos a su personal y le entregamos el control total del activo tecnológico sin ataduras mensuales.',
    deliverables: ['Puesta en Producción (Go-Live)', 'Capacitación a Usuarios y Manuales', 'Entrega de Propiedad & Garantía']
  }
];

export const TECH_STACK = [
  { name: 'React & Next.js', category: 'Frontend', level: 'Interfaces Web Ultrarrápidas', tag: 'UI/UX' },
  { name: 'TypeScript', category: 'Frontend', level: 'Tipado Seguro Empresarial', tag: 'Core' },
  { name: 'Flutter Multiplataforma', category: 'Frontend', level: 'Apps Nativas iOS & Android', tag: 'Móvil' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Sistemas de Diseño a Medida', tag: 'Diseño' },
  { name: 'Node.js / NestJS', category: 'Backend', level: 'Microservicios de Alta Concurrencia', tag: 'API' },
  { name: '.NET Core 8 (C#)', category: 'Backend', level: 'Arquitectura Corporativa Robusta', tag: 'Enterprise' },
  { name: 'Python / FastAPI', category: 'Backend', level: 'Procesamiento de Datos & IA', tag: 'Data/IA' },
  { name: 'GraphQL & REST APIs', category: 'Backend', level: 'Integraciones Seguras', tag: 'Nexo' },
  { name: 'PostgreSQL', category: 'Cloud & Datos', level: 'Motor Transaccional Principal', tag: 'DB' },
  { name: 'Redis Cluster', category: 'Cloud & Datos', level: 'Caché en Memoria de Baja Latencia', tag: 'Speed' },
  { name: 'Docker & Contenedores', category: 'Cloud & Datos', level: 'Despliegue Estandarizado', tag: 'DevOps' },
  { name: 'AWS / DigitalOcean / Azure', category: 'Cloud & Datos', level: 'Infraestructura Escalable', tag: 'Cloud' }
];
