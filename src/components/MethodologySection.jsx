import React, { useState } from 'react';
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
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#111827] border-[#00F0FF] shadow-[0_0_30px_rgba(0,240,255,0.15)]'
                    : 'bg-[#0B0F17]/80 border-slate-800 hover:border-slate-700'
                }`}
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
