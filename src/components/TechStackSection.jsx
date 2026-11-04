import React, { useState } from 'react';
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
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                stackFilter === cat
                  ? 'bg-[#0066FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.5)]'
                  : 'bg-[#111827] text-slate-400 border border-slate-800 hover:text-white'
              }`}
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
