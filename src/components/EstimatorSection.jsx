import React from 'react';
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

      <div className="text-center mb-10">
        <a className="inline-flex rounded-xl bg-blue-600 text-white font-semibold px-6 py-3" href="/cotizar">Solicitar cotización personalizada →</a>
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
                  className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                    projectType === type.id
                      ? 'bg-[#0066FF]/20 border-[#00F0FF] text-white shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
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
                    className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                      isChecked
                        ? 'bg-[#0066FF]/15 border-[#00F0FF]/80 text-white'
                        : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border ${
                        isChecked
                          ? 'bg-[#00F0FF] border-[#00F0FF] text-slate-950'
                          : 'border-slate-600'
                      }`}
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
                  className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                    userScale === sc.id
                      ? 'bg-[#0066FF]/20 border-[#00F0FF] text-white'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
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
