import React, { useState, useEffect } from 'react';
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
              onClick={() => window.location.assign('/cotizar')}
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
                className={`text-[11px] font-mono px-2.5 py-1 rounded border transition cursor-pointer flex items-center gap-1.5 ${
                  isSimulatingLoad
                    ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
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
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#0066FF]/25 to-[#00F0FF]/10 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                          : 'bg-[#0B0F17]/70 border-slate-800/90 hover:border-slate-700'
                      }`}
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
