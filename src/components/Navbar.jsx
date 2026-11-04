import React, { useState } from 'react';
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
