/**
 * ============================================================================
 * ARQUENEX SYSTEMS - GENERADOR DE ARQUITECTURA MODULAR & AUTO-PUSH A GITHUB
 * ============================================================================
 * Este script crea automáticamente la estructura profesional de carpetas y
 * módulos (Vite + React + Tailwind CSS + Vercel Config) y ejecuta los comandos
 * de Git para subir el proyecto a:
 * https://github.com/PoolDYer/Arquenex-Systems.git
 *
 * INSTRUCCIONES DE USO EN TU COMPUTADORA:
 * 1. Crea una carpeta vacía llamada "Arquenex-Systems" y entra en ella.
 * 2. Guarda este archivo dentro de la carpeta como: setup_and_push.mjs
 * 3. Abre tu terminal en esa carpeta y ejecuta:
 *    node setup_and_push.mjs
 * ============================================================================
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const REPO_URL = 'https://github.com/PoolDYer/Arquenex-Systems.git';

// Mapa completo de archivos y módulos del proyecto
const files = {
  // 1. CONFIGURACIÓN DEL PROYECTO Y VERCEL
  'package.json': JSON.stringify(
    {
      name: 'arquenex-systems-web',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies: {
        'lucide-react': '^0.454.0',
        react: '^18.3.1',
        'react-dom': '^18.3.1'
      },
      devDependencies: {
        '@vitejs/plugin-react': '^4.3.3',
        autoprefixer: '^10.4.20',
        postcss: '^8.4.47',
        tailwindcss: '^3.4.14',
        vite: '^5.4.10'
      }
    },
    null,
    2
  ),

  'vercel.json': JSON.stringify(
    {
      framework: 'vite',
      buildCommand: 'npm run build',
      outputDirectory: 'dist',
      rewrites: [{ source: '/(.*)', destination: '/index.html' }]
    },
    null,
    2
  ),

  'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`,

  '.gitignore': `node_modules
dist
dist-ssr
*.local
.env
.env.*
.DS_Store
.vercel
`,

  'index.html': `<!doctype html>
<html lang="es" class="dark scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arquenex Systems | Ingeniería de Software & Arquitectura Empresarial</title>
    <meta name="description" content="En Arquenex Systems transformamos sus procesos en ventaja competitiva mediante software y plataformas web a medida, diseñadas exclusivamente para la rentabilidad, seguridad y escalabilidad de su empresa." />
  </head>
  <body class="bg-[#0B0F17] text-slate-100 antialiased selection:bg-[#0066FF] selection:text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

  // 2. PUNTO DE ENTRADA Y ESTILOS GLOBALES
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #0B0F17;
  color: #f1f5f9;
  overflow-x: hidden;
}
`,

  'src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,

  // 3. MÓDULO DE DATOS Y CONSTANTES (src/data/arquenexData.js)
  'src/data/arquenexData.js': `import { Globe, Smartphone, BarChart3, Cloud } from 'lucide-react';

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
`,

  // 4. COMPONENTE LOGOTIPO OFICIAL (src/components/ArquenexLogo.jsx)
  'src/components/ArquenexLogo.jsx': `import React from 'react';

export default function ArquenexLogo({ className = "h-10", showText = true }) {
  return (
    <div className={\`flex items-center gap-3 select-none group cursor-pointer \${className}\`}>
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#0066FF] to-[#00F0FF] rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
        <svg
          viewBox="0 0 120 110"
          className="w-11 h-11 relative z-10 drop-shadow-[0_2px_10px_rgba(0,240,255,0.25)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="arquenexGradMain" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0052FF" />
              <stop offset="50%" stopColor="#00A3FF" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
            <linearGradient id="arquenexGradInner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#0052FF" />
            </linearGradient>
          </defs>
          <path d="M52 10 L68 10 L108 98 L91 98 L60 28 L29 98 L12 98 Z" fill="url(#arquenexGradMain)" />
          <path d="M60 36 L83 88 L71 88 L60 61 L49 88 L37 88 Z" fill="url(#arquenexGradInner)" opacity="0.85" />
          <path d="M18 85 L52 64 L68 71 L104 24 L82 68 L66 61 L30 92 Z" fill="url(#arquenexGradMain)" />
          <path d="M25 81 L46 68 L60 75 L79 58 L95 36" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="81" r="4" fill="#00F0FF" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="46" cy="68" r="4" fill="#FFFFFF" />
          <circle cx="60" cy="75" r="4" fill="#00F0FF" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="79" cy="58" r="4.5" fill="#FFFFFF" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl md:text-2xl font-extrabold tracking-wider text-white font-sans">
            ARQUENEX
          </span>
          <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.34em] text-[#00F0FF] uppercase mt-0.5 text-right">
            SYSTEMS
          </span>
        </div>
      )}
    </div>
  );
}
`,

  // 5. COMPONENTE NAVBAR (src/components/Navbar.jsx)
  'src/components/Navbar.jsx': `import React, { useState } from 'react';
import { Sliders, ArrowRight, Menu, X } from 'lucide-react';
import ArquenexLogo from './ArquenexLogo';

export default function Navbar({ scrollToSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F17]/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div onClick={() => handleNav('inicio')}>
          <ArquenexLogo />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button onClick={() => handleNav('soluciones')} className="hover:text-[#00F0FF] transition">
            Soluciones
          </button>
          <button onClick={() => handleNav('cotizador')} className="hover:text-[#00F0FF] transition flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#00F0FF]" />
            Arquitecto & Cotizador
          </button>
          <button onClick={() => handleNav('metodologia')} className="hover:text-[#00F0FF] transition">
            Metodología
          </button>
          <button onClick={() => handleNav('tecnologias')} className="hover:text-[#00F0FF] transition">
            Stack Tecnológico
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleNav('contacto')}
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0066FF] to-[#00C2FF] hover:from-[#0052CC] hover:to-[#00F0FF] shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all duration-300 cursor-pointer"
          >
            <span>Agendar Consultoría</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:text-[#00F0FF]"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F1623] border-b border-slate-800 px-6 py-6 space-y-4">
          <button onClick={() => handleNav('soluciones')} className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-[#00F0FF]">
            Soluciones Corporativas
          </button>
          <button onClick={() => handleNav('cotizador')} className="block w-full text-left py-2 text-base font-medium text-[#00F0FF]">
            Simulador de Arquitectura & Cotizador
          </button>
          <button onClick={() => handleNav('metodologia')} className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-[#00F0FF]">
            El Enfoque Arquenex
          </button>
          <button onClick={() => handleNav('tecnologias')} className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-[#00F0FF]">
            Stack Tecnológico
          </button>
          <button onClick={() => handleNav('contacto')} className="w-full py-3 rounded-lg font-semibold text-center text-white bg-gradient-to-r from-[#0066FF] to-[#00F0FF]">
            Agendar Consultoría Técnica
          </button>
        </div>
      )}
    </header>
  );
}
`,

  // 6. COMPONENTE HERO & TELEMETRY MONITOR (src/components/HeroSection.jsx)
  'src/components/HeroSection.jsx': `import React, { useState, useEffect } from 'react';
import { Cpu, ChevronRight, Activity } from 'lucide-react';
import { NODES_DATA } from '../data/arquenexData';

export default function HeroSection({ scrollToSection }) {
  const [activeNode, setActiveNode] = useState(NODES_DATA[0]);
  const [livePing, setLivePing] = useState(12);
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const base = isSimulatingLoad ? 8 : 12;
      setLivePing(base + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, [isSimulatingLoad]);

  return (
    <section id="inicio" className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0066FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
            Ingeniería de Software & Arquitectura Empresarial
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.15]">
            No adaptamos su negocio al software;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00C2FF] to-[#00F0FF]">
              construimos el software
            </span>{' '}
            que su negocio necesita para liderar.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            En <strong className="text-white font-semibold">Arquenex Systems</strong> transformamos sus procesos en ventaja competitiva mediante software y plataformas web a medida, diseñadas exclusivamente para la rentabilidad, seguridad y escalabilidad de su empresa.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={() => scrollToSection('cotizador')}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00C2FF] hover:from-[#0052CC] hover:to-[#00F0FF] shadow-[0_0_30px_rgba(0,102,255,0.45)] transition-all cursor-pointer"
            >
              <Cpu className="w-5 h-5" />
              <span>Diseñar y Cotizar mi Sistema</span>
            </button>

            <button
              onClick={() => scrollToSection('soluciones')}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-[#00F0FF]/50 transition-all cursor-pointer"
            >
              <span>Explorar Soluciones</span>
              <ChevronRight className="w-4 h-4 text-[#00F0FF]" />
            </button>
          </div>

          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 sm:gap-8">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1">
                ≤ 7 <span className="text-[#00F0FF] text-lg sm:text-2xl">Sem.</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Entrega ágil garantizada (Máx. 7 semanas)
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1">
                100<span className="text-[#00F0FF]">%</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Propiedad del código sin licencias atadas
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1">
                99.98<span className="text-[#00F0FF]">%</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Estándar de disponibilidad Cloud HA
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl bg-[#111827]/90 border border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden backdrop-blur-xl">
            <div className="px-5 py-3.5 bg-[#0B0F17] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">
                  arquenex-core://telemetry-monitor
                </span>
              </div>
              <button
                onClick={() => setIsSimulatingLoad(!isSimulatingLoad)}
                className={\`text-[11px] font-mono px-2.5 py-1 rounded border transition cursor-pointer flex items-center gap-1.5 \${
                  isSimulatingLoad
                    ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }\`}
              >
                <Activity className="w-3 h-3" />
                {isSimulatingLoad ? 'Alta Concurrencia Activa' : 'Simular Pico de Tráfico'}
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Haga clic en un nodo para inspeccionar:</span>
                <span className="font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Ping: {livePing} ms
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {NODES_DATA.map((node) => {
                  const isSelected = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setActiveNode(node)}
                      className={\`text-left p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden \${
                        isSelected
                          ? 'bg-gradient-to-br from-[#0066FF]/25 to-[#00F0FF]/10 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                          : 'bg-[#0B0F17]/70 border-slate-800/90 hover:border-slate-700'
                      }\`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#00F0FF]">
                          {node.status}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {node.latency}
                        </span>
                      </div>
                      <div className="font-bold text-sm text-white leading-snug">
                        {node.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-1 truncate">
                        {node.tech}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-[#0B0F17] border border-slate-800/90 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-[#00F0FF] uppercase tracking-wider">
                      {activeNode.role}
                    </div>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {activeNode.name}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                    Uptime {activeNode.uptime}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeNode.description}
                </p>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">
                    Stack: <strong className="text-slate-200">{activeNode.tech}</strong>
                  </span>
                  <span className="text-[#00F0FF]">
                    {isSimulatingLoad ? '⚡ x3.5 ' : ''}{activeNode.rps}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`,

  // 7. COMPONENTE CATÁLOGO DE SOLUCIONES (src/components/SolutionsSection.jsx)
  'src/components/SolutionsSection.jsx': `import React, { useState } from 'react';
import { ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { SOLUTIONS_CATALOG } from '../data/arquenexData';

export default function SolutionsSection({ scrollToSection }) {
  const [selectedSolution, setSelectedSolution] = useState(SOLUTIONS_CATALOG[0]);

  return (
    <section id="soluciones" className="relative z-10 py-20 bg-[#0E1420]/70 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00F0FF] mb-2">
            Ingeniería de Software a Medida
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Soluciones de Alto Rendimiento para Operaciones Exigentes
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Superamos las limitaciones del software enlatado construyendo plataformas que se adaptan milimétricamente a las reglas de su negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {SOLUTIONS_CATALOG.map((sol) => {
              const IconComponent = sol.icon;
              const active = selectedSolution.id === sol.id;
              return (
                <button
                  key={sol.id}
                  onClick={() => setSelectedSolution(sol)}
                  className={\`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-start gap-4 \${
                    active
                      ? 'bg-gradient-to-r from-[#0066FF]/20 to-[#111827] border-[#00F0FF] shadow-[0_0_25px_rgba(0,102,255,0.2)]'
                      : 'bg-[#111827]/70 border-slate-800 hover:border-slate-700'
                  }\`}
                >
                  <div
                    className={\`p-3 rounded-lg shrink-0 \${
                      active
                        ? 'bg-gradient-to-br from-[#0066FF] to-[#00F0FF] text-slate-950'
                        : 'bg-slate-800 text-[#00F0FF]'
                    }\`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00F0FF]">
                        {sol.badge}
                      </span>
                      <ChevronRight
                        className={\`w-4 h-4 transition-transform \${
                          active ? 'text-[#00F0FF] translate-x-1' : 'text-slate-600'
                        }\`}
                      />
                    </div>
                    <h3 className="text-base font-bold text-white mt-1">
                      {sol.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {sol.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="pb-6 border-b border-slate-800">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0066FF]/20 text-[#00F0FF] border border-[#00F0FF]/30">
                {selectedSolution.badge}
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-3">
                {selectedSolution.title}
              </h3>
              <p className="text-sm text-[#00F0FF] font-medium mt-1">
                {selectedSolution.subtitle}
              </p>
            </div>

            <p className="text-slate-300 text-base leading-relaxed mt-6">
              {selectedSolution.description}
            </p>

            <div className="mt-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Capacidades y Entregables Clave:
              </h4>
              {selectedSolution.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-[#0B0F17]/70 p-3.5 rounded-xl border border-slate-800/80">
                  <CheckCircle2 className="w-5 h-5 text-[#00F0FF] shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">Tecnologías Base:</div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedSolution.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 border border-slate-700 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => scrollToSection('cotizador')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-[#00F0FF] hover:bg-white transition cursor-pointer shrink-0"
              >
                <span>Configurar esta Solución</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`,

  // 8. COMPONENTE SIMULADOR Y COTIZADOR B2B (src/components/EstimatorSection.jsx)
  'src/components/EstimatorSection.jsx': `import React from 'react';
import { Sliders, Check, Boxes, Clock, ArrowRight } from 'lucide-react';
import { PROJECT_TYPES, MODULES_LIST, SCALE_OPTIONS } from '../data/arquenexData';

export default function EstimatorSection({
  projectType,
  setProjectType,
  selectedModules,
  toggleModule,
  userScale,
  setUserScale,
  currentTypeObj,
  currentScaleObj,
  timeRangeLabel,
  onSelectBlueprint
}) {
  return (
    <section id="cotizador" className="relative z-10 py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0066FF]/15 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-bold uppercase tracking-widest mb-3">
          <Sliders className="w-3.5 h-3.5" />
          Herramienta Interactiva B2B
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          Simulador de Arquitectura & Estimador de Proyecto
        </h2>
        <p className="text-slate-400 mt-3 text-base">
          Seleccione los parámetros de su requerimiento para generar al instante la arquitectura recomendada por <strong className="text-white">Arquenex Systems</strong> y el tiempo estimado de ejecución.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8 bg-[#111827]/90 border border-slate-800 rounded-2xl p-6 sm:p-8">
          <div>
            <label className="block text-sm font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
              1. Seleccione el Tipo de Sistema a Construir
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setProjectType(type.id)}
                  className={\`p-4 rounded-xl border text-left transition cursor-pointer \${
                    projectType === type.id
                      ? 'bg-[#0066FF]/20 border-[#00F0FF] text-white shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-700'
                  }\`}
                >
                  <div className="font-bold text-sm">{type.name}</div>
                  <div className="text-xs text-slate-400 mt-1 font-mono">{type.baseArch}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
              2. Módulos y Capacidades Funcionales (Selección Múltiple)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULES_LIST.map((mod) => {
                const isChecked = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={\`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer \${
                      isChecked
                        ? 'bg-[#0066FF]/15 border-[#00F0FF]/80 text-white'
                        : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
                    }\`}
                  >
                    <div
                      className={\`w-5 h-5 rounded flex items-center justify-center shrink-0 border \${
                        isChecked
                          ? 'bg-[#00F0FF] border-[#00F0FF] text-slate-950'
                          : 'border-slate-600'
                      }\`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className="text-xs sm:text-sm font-medium">{mod.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
              3. Escala de Usuarios y Concurrencia Esperada
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SCALE_OPTIONS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setUserScale(sc.id)}
                  className={\`p-4 rounded-xl border text-left transition cursor-pointer \${
                    userScale === sc.id
                      ? 'bg-[#0066FF]/20 border-[#00F0FF] text-white'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
                  }\`}
                >
                  <div className="font-bold text-sm text-white">{sc.name}</div>
                  <div className="text-xs text-slate-400 mt-1">{sc.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-b from-[#111827] to-[#0B0F17] border-2 border-[#00F0FF]/50 rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,102,255,0.2)] space-y-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#00F0FF]">
                Propuesta Técnica Preliminar
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                Blueprint Arquenex
              </h3>
            </div>
            <Boxes className="w-8 h-8 text-[#00F0FF]" />
          </div>

          <div className="space-y-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-slate-800">
              <div className="text-xs text-slate-400">Arquitectura Sugerida:</div>
              <div className="font-mono font-semibold text-[#00F0FF] mt-1">
                {currentTypeObj.baseArch}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-slate-800">
              <div className="text-xs text-slate-400">Infraestructura Recomendada:</div>
              <div className="font-semibold text-white mt-1">
                {currentScaleObj.infra}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-[#00F0FF]/40">
                <div className="text-xs text-slate-400 flex items-center justify-between">
                  <span>Tiempo Estimado:</span>
                  <Clock className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl font-extrabold text-white mt-1">
                  {timeRangeLabel} <span className="text-xs font-normal text-[#00F0FF]">semanas</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                  Límite garantizado: Máx. 7 sem.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-slate-800">
                <div className="text-xs text-slate-400">Modalidad de Entrega:</div>
                <div className="text-sm font-bold text-emerald-400 mt-1.5">
                  Sprints Ágiles + Llave en Mano
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Metodología de Despliegue Rápido
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 mb-2">
                Módulos Integrados ({selectedModules.length}):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedModules.length === 0 ? (
                  <span className="text-xs text-slate-500 italic">
                    Arquitectura núcleo base seleccionada
                  </span>
                ) : (
                  selectedModules.map((id) => {
                    const mod = MODULES_LIST.find((m) => m.id === id);
                    return (
                      <span
                        key={id}
                        className="px-2.5 py-1 rounded-md text-xs bg-[#0066FF]/20 border border-[#0066FF]/40 text-slate-200"
                      >
                        {mod?.name}
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelectBlueprint}
            className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00C2FF] hover:from-[#0052CC] hover:to-[#00F0FF] shadow-[0_0_25px_rgba(0,102,255,0.5)] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Solicitar Cotización Formal de este Diseño</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-slate-400">
            * Metodología ágil optimizada: ningún sistema supera las 7 semanas de desarrollo.
          </p>
        </div>
      </div>
    </section>
  );
}
`,

  // 9. COMPONENTE METODOLOGÍA (src/components/MethodologySection.jsx)
  'src/components/MethodologySection.jsx': `import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/arquenexData';

export default function MethodologySection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="metodologia" className="relative z-10 py-20 bg-[#0E1420]/70 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00F0FF] mb-2">
            Ingeniería Predecible & Transparente
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            El Enfoque Arquenex: De la Idea a Producción en 4 Etapas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {METHODOLOGY_STEPS.map((item, index) => {
            const isCurrent = activeStep === index;
            return (
              <div
                key={item.step}
                onClick={() => setActiveStep(index)}
                className={\`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between \${
                  isCurrent
                    ? 'bg-[#111827] border-[#00F0FF] shadow-[0_0_30px_rgba(0,240,255,0.15)]'
                    : 'bg-[#0B0F17]/80 border-slate-800 hover:border-slate-700'
                }\`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#00F0FF] font-mono">
                      {item.step}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                    Entregables:
                  </div>
                  {item.deliverables.map((deliv, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
`,

  // 10. COMPONENTE STACK TECNOLÓGICO (src/components/TechStackSection.jsx)
  'src/components/TechStackSection.jsx': `import React, { useState } from 'react';
import { TECH_STACK } from '../data/arquenexData';

export default function TechStackSection() {
  const [stackFilter, setStackFilter] = useState('Todos');

  const filteredTech =
    stackFilter === 'Todos'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === stackFilter);

  return (
    <section id="tecnologias" className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00F0FF] mb-2">
            Estándares Internacionales
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Nuestro Ecosistema Tecnológico
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {['Todos', 'Frontend', 'Backend', 'Cloud & Datos'].map((cat) => (
            <button
              key={cat}
              onClick={() => setStackFilter(cat)}
              className={\`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer \${
                stackFilter === cat
                  ? 'bg-[#0066FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.5)]'
                  : 'bg-[#111827] text-slate-400 border border-slate-800 hover:text-white'
              }\`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredTech.map((tech, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-[#111827]/70 border border-slate-800/90 hover:border-[#00F0FF]/50 transition group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-[#00F0FF] bg-[#0066FF]/15 px-2.5 py-0.5 rounded border border-[#00F0FF]/20">
                {tech.tag}
              </span>
              <span className="text-[11px] text-slate-500">{tech.category}</span>
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-[#00F0FF] transition">
              {tech.name}
            </h3>
            <p className="text-xs text-slate-400 mt-1">{tech.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
`,

  // 11. COMPONENTE CONTACTO & FORMULARIO WHATSAPP (src/components/ContactSection.jsx)
  'src/components/ContactSection.jsx': `import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, CheckCircle2, ExternalLink, X, Send } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/arquenexData';

export default function ContactSection({
  formData,
  setFormData,
  formSubmitted,
  setFormSubmitted,
  formError,
  handleFormSubmit,
  buildWhatsAppUrl
}) {
  return (
    <section id="contacto" className="relative z-10 py-24 bg-gradient-to-b from-[#0E1420] to-[#0B0F17] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/15 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-bold uppercase tracking-wider">
              Consultoría Técnica sin Costo
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Inicie hoy la modernización tecnológica de su empresa o proyecto.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Agende una reunión ejecutiva de 20 minutos con nuestros arquitectos de software para analizar su requerimiento y entregarle una hoja de ruta técnica y presupuesto formal.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={\`https://wa.me/\${WHATSAPP_NUMBER}?text=\${encodeURIComponent('Hola Arquenex Systems, deseo información para desarrollar un sistema a medida.')}\`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-[#00F0FF]/40 hover:border-[#00F0FF] transition group"
              >
                <Phone className="w-6 h-6 text-[#00F0FF] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <div className="text-xs text-[#00F0FF] font-semibold uppercase tracking-wider">
                    WhatsApp Dirección Técnica (Atención Inmediata)
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5 flex items-center gap-2">
                    <span>+51 900 430 554</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#00F0FF]" />
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-slate-800">
                <Mail className="w-6 h-6 text-[#00F0FF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Correo Corporativo Directo</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    contacto@arquenexsystems.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-slate-800">
                <MapPin className="w-6 h-6 text-[#00F0FF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Sede Operativa & Alcance</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    Ayacucho, Perú | Cobertura Nacional e Internacional
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-slate-800">
                <ShieldCheck className="w-6 h-6 text-[#00F0FF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Garantía de Confidencialidad (NDA)</div>
                  <div className="text-sm text-slate-300">
                    Toda su información operativa e ideas de negocio están protegidas bajo acuerdo de confidencialidad desde el primer contacto.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            id="formulario-cotizacion"
            className="lg:col-span-7 bg-[#111827] border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl scroll-mt-24"
          >
            {formSubmitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">
                  ¡Requerimiento Enviado a WhatsApp Corporativo!
                </h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm leading-relaxed">
                  Gracias, <strong className="text-white">{formData.name}</strong>. Hemos abierto WhatsApp hacia nuestra Dirección Técnica (<strong className="text-[#00F0FF]">+51 900 430 554</strong>) con el resumen estructurado de su proyecto.
                </p>
                {formData.projectSummary && (
                  <div className="p-4 rounded-xl bg-[#0B0F17] border border-slate-800 text-xs font-mono text-[#00F0FF] max-w-lg mx-auto">
                    {formData.projectSummary}
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-xs font-bold text-white transition flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Reabrir Mensaje en WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition cursor-pointer"
                  >
                    Editar o enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <h3 className="text-xl font-bold text-white">
                    Agendar Diagnóstico & Solicitar Cotización
                  </h3>
                  <span className="text-xs font-mono text-[#00F0FF] bg-[#0066FF]/15 px-2.5 py-1 rounded border border-[#00F0FF]/30">
                    WhatsApp Directo: +51 900 430 554
                  </span>
                </div>

                {formData.projectSummary && (
                  <div className="p-3.5 rounded-xl bg-[#0066FF]/15 border border-[#00F0FF]/40 text-xs text-slate-200 flex items-start justify-between gap-2">
                    <div>
                      <span className="font-bold text-[#00F0FF] block mb-0.5">
                        Configuración del Simulador Adjunta:
                      </span>
                      {formData.projectSummary}
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, projectSummary: '' })}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {formError && (
                  <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Nombre Completo o Representante *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Juan Pérez / Ing. Carlos Mendoza"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Empresa, Negocio o Persona Natural
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Persona Natural / Mi Negocio S.A.C."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Correo Personal o Corporativo *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="tunombre@gmail.com / contacto@empresa.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Teléfono / WhatsApp (Personal o Empresa)
                    </label>
                    <input
                      type="tel"
                      placeholder="Ej. +51 999 888 777 (Personal o Corporativo)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    Detalles del Proyecto, Idea o Necesidad (Personal o Empresarial)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Cuéntenos qué sistema, app o página web necesita crear (para su proyecto personal, emprendimiento o empresa)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00C2FF] hover:from-[#0052CC] hover:to-[#00F0FF] shadow-[0_0_25px_rgba(0,102,255,0.45)] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Requerimiento a Dirección Técnica (WhatsApp)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
`,

  // 12. COMPONENTE FOOTER (src/components/Footer.jsx)
  'src/components/Footer.jsx': `import React from 'react';
import { Phone } from 'lucide-react';
import ArquenexLogo from './ArquenexLogo';
import { WHATSAPP_NUMBER } from '../data/arquenexData';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#070A0F] border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <ArquenexLogo />

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a
            href={\`https://wa.me/\${WHATSAPP_NUMBER}\`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00F0FF] transition flex items-center gap-1.5 font-medium text-slate-300"
          >
            <Phone className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>+51 900 430 554</span>
          </a>
          <span>contacto@arquenexsystems.com</span>
          <span>Ayacucho, Perú</span>
        </div>

        <p className="text-xs text-slate-400 text-center md:text-right">
          © {new Date().getFullYear()} <strong>Arquenex Systems</strong>. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
`,

  // 13. ORQUESTADOR PRINCIPAL DE LA APLICACIÓN (src/App.jsx)
  'src/App.jsx': `import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SolutionsSection from './components/SolutionsSection';
import EstimatorSection from './components/EstimatorSection';
import MethodologySection from './components/MethodologySection';
import TechStackSection from './components/TechStackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import {
  WHATSAPP_NUMBER,
  PROJECT_TYPES,
  MODULES_LIST,
  SCALE_OPTIONS
} from './data/arquenexData';

export default function App() {
  const [projectType, setProjectType] = useState('web');
  const [selectedModules, setSelectedModules] = useState(['auth', 'dashboard']);
  const [userScale, setUserScale] = useState('medium');

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectSummary: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const toggleModule = (modId) => {
    setSelectedModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  // Cálculo dinámico con tope máximo estricto de 7 semanas
  const currentTypeObj = PROJECT_TYPES.find((t) => t.id === projectType) || PROJECT_TYPES[0];
  const currentScaleObj = SCALE_OPTIONS.find((s) => s.id === userScale) || SCALE_OPTIONS[1];
  const modulesWeeks = selectedModules.reduce((acc, modId) => {
    const found = MODULES_LIST.find((m) => m.id === modId);
    return acc + (found ? found.weeks : 0);
  }, 0);

  const rawWeeks = Math.ceil(currentTypeObj.weeks + modulesWeeks + currentScaleObj.extraWeeks);
  const minEstimatedWeeks = Math.min(6, Math.max(2, rawWeeks - 1));
  const maxEstimatedWeeks = Math.min(7, Math.max(3, rawWeeks));
  const timeRangeLabel =
    minEstimatedWeeks === maxEstimatedWeeks || (maxEstimatedWeeks === 7 && rawWeeks >= 7)
      ? \`\${minEstimatedWeeks} a 7\`
      : \`\${minEstimatedWeeks} a \${maxEstimatedWeeks}\`;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Al presionar "Solicitar Cotización Formal de este Diseño", lleva al formulario
  const handleSendBlueprintToForm = () => {
    const moduleNames = selectedModules
      .map((id) => MODULES_LIST.find((m) => m.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const summaryText = \`Solución: \${currentTypeObj.name} | Escala: \${currentScaleObj.name} (\${currentScaleObj.infra}) | Módulos: \${moduleNames || 'Núcleo Base'} | Entrega Ágil: \${timeRangeLabel} semanas (Máx. 7 sem).\`;

    setFormData((prev) => ({
      ...prev,
      projectSummary: summaryText
    }));
    setFormSubmitted(false);

    const formElement = document.getElementById('formulario-cotizacion');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      scrollToSection('contacto');
    }
  };

  // Construye la URL hacia WhatsApp +51 900430554 con todos los datos llenados + requerimiento
  const buildWhatsAppUrl = () => {
    const moduleNames = selectedModules
      .map((id) => MODULES_LIST.find((m) => m.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const blueprintInfo =
      formData.projectSummary ||
      \`Solución: \${currentTypeObj.name} | Escala: \${currentScaleObj.name} (\${currentScaleObj.infra}) | Módulos: \${moduleNames || 'Núcleo Base'} | Entrega Ágil: \${timeRangeLabel} semanas (Máx. 7 sem).\`;

    const whatsappText = [
      \`Hola *Arquenex Systems*, envío mis datos y requerimiento técnico para solicitar una cotización formal:\`,
      \`\`,
      \`*1. DATOS DEL CLIENTE:*\`,
      \`• *Nombre / Representante:* \${formData.name.trim() || 'No especificado'}\`,
      \`• *Modalidad (Empresa o Persona Natural):* \${formData.company.trim() || 'Persona Natural / Independiente'}\`,
      \`• *Correo de Contacto:* \${formData.email.trim() || 'No especificado'}\`,
      \`• *Teléfono / WhatsApp:* \${formData.phone.trim() || 'No especificado'}\`,
      \`\`,
      \`*2. CONFIGURACIÓN DEL SIMULADOR ADJUNTA:*\`,
      \`\${blueprintInfo}\`,
      \`\`,
      \`*3. DETALLES DEL PROYECTO O NECESIDAD:*\`,
      \`\${formData.message.trim() || 'Solicito agendar diagnóstico técnico y cotización formal de este diseño.'}\`
    ].join('\\n');

    return \`https://api.whatsapp.com/send?phone=\${WHATSAPP_NUMBER}&text=\${encodeURIComponent(whatsappText)}\`;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setFormError('Por favor complete su Nombre y Correo Electrónico antes de enviar a WhatsApp.');
      return;
    }
    setFormError('');
    const waUrl = buildWhatsAppUrl();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans selection:bg-[#0066FF] selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-[140px]" />
      </div>

      <Navbar scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <SolutionsSection scrollToSection={scrollToSection} />
      <EstimatorSection
        projectType={projectType}
        setProjectType={setProjectType}
        selectedModules={selectedModules}
        toggleModule={toggleModule}
        userScale={userScale}
        setUserScale={setUserScale}
        currentTypeObj={currentTypeObj}
        currentScaleObj={currentScaleObj}
        timeRangeLabel={timeRangeLabel}
        onSelectBlueprint={handleSendBlueprintToForm}
      />
      <MethodologySection />
      <TechStackSection />
      <ContactSection
        formData={formData}
        setFormData={setFormData}
        formSubmitted={formSubmitted}
        setFormSubmitted={setFormSubmitted}
        formError={formError}
        handleFormSubmit={handleFormSubmit}
        buildWhatsAppUrl={buildWhatsAppUrl}
      />
      <Footer />
    </div>
  );
}
`
};

// ============================================================================
// EJECUCIÓN DEL GENERADOR Y COMANDOS GIT
// ============================================================================
console.log('🚀 Creando estructura modular de Arquenex Systems para Vercel...');

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
  console.log(`✅ Módulo creado: ${filePath}`);
}

try {
  console.log('\n📦 Inicializando Git y subiendo a GitHub...');
  execSync('git init', { stdio: 'inherit' });
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat: Arquitectura modular Arquenex Systems lista para Vercel"', { stdio: 'inherit' });
  execSync('git branch -M main', { stdio: 'inherit' });

  try {
    execSync('git remote remove origin', { stdio: 'ignore' });
  } catch (e) {
    // Si no existía origin previo, continúa normalmente
  }

  execSync(`git remote add origin ${REPO_URL}`, { stdio: 'inherit' });
  execSync('git push -u origin main', { stdio: 'inherit' });

  console.log('\n🎉 ¡PROYECTO SUBIDO EXITOSAMENTE A GITHUB!');
  console.log(`🔗 Repositorio: ${REPO_URL}`);
  console.log('🌐 Ahora solo entra a https://vercel.com/new e importa el repositorio "Arquenex-Systems".');
} catch (error) {
  console.error('\n⚠️ Los archivos modulares ya fueron creados, pero ocurrió un detalle al hacer push automático (verifica haber iniciado sesión en Git).');
  console.log('Puedes ejecutar manualmente:');
  console.log(`  git remote add origin ${REPO_URL}`);
  console.log('  git branch -M main');
  console.log('  git push -u origin main');
}