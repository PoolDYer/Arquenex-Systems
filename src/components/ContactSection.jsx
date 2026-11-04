import React from 'react';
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
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Arquenex Systems, deseo información para desarrollar un sistema a medida.')}`}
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
