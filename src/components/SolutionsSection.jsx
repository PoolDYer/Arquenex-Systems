import React, { useState } from 'react';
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
                  className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                    active
                      ? 'bg-gradient-to-r from-[#0066FF]/20 to-[#111827] border-[#00F0FF] shadow-[0_0_25px_rgba(0,102,255,0.2)]'
                      : 'bg-[#111827]/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg shrink-0 ${
                      active
                        ? 'bg-gradient-to-br from-[#0066FF] to-[#00F0FF] text-slate-950'
                        : 'bg-slate-800 text-[#00F0FF]'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00F0FF]">
                        {sol.badge}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          active ? 'text-[#00F0FF] translate-x-1' : 'text-slate-600'
                        }`}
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
