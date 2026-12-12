import React from 'react';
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
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00F0FF] transition flex items-center gap-1.5 font-medium text-slate-300"
          >
            <Phone className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>+51 900 430 554</span>
          </a>
          <span>contacto@arquenexsystems.com</span>
          <span>Ayacucho, Perú</span>
          <a href="/privacidad-whatsapp" className="transition hover:text-[#00F0FF]">
            Privacidad de WhatsApp
          </a>
        </div>

        <p className="text-xs text-slate-400 text-center md:text-right">
          © {new Date().getFullYear()} <strong>Arquenex Systems</strong>. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
