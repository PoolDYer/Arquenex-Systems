import React, { useState } from 'react';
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
      ? `${minEstimatedWeeks} a 7`
      : `${minEstimatedWeeks} a ${maxEstimatedWeeks}`;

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

    const summaryText = `Solución: ${currentTypeObj.name} | Escala: ${currentScaleObj.name} (${currentScaleObj.infra}) | Módulos: ${moduleNames || 'Núcleo Base'} | Entrega Ágil: ${timeRangeLabel} semanas (Máx. 7 sem).`;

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
      `Solución: ${currentTypeObj.name} | Escala: ${currentScaleObj.name} (${currentScaleObj.infra}) | Módulos: ${moduleNames || 'Núcleo Base'} | Entrega Ágil: ${timeRangeLabel} semanas (Máx. 7 sem).`;

    const whatsappText = [
      `Hola *Arquenex Systems*, envío mis datos y requerimiento técnico para solicitar una cotización formal:`,
      ``,
      `*1. DATOS DEL CLIENTE:*`,
      `• *Nombre / Representante:* ${formData.name.trim() || 'No especificado'}`,
      `• *Modalidad (Empresa o Persona Natural):* ${formData.company.trim() || 'Persona Natural / Independiente'}`,
      `• *Correo de Contacto:* ${formData.email.trim() || 'No especificado'}`,
      `• *Teléfono / WhatsApp:* ${formData.phone.trim() || 'No especificado'}`,
      ``,
      `*2. CONFIGURACIÓN DEL SIMULADOR ADJUNTA:*`,
      `${blueprintInfo}`,
      ``,
      `*3. DETALLES DEL PROYECTO O NECESIDAD:*`,
      `${formData.message.trim() || 'Solicito agendar diagnóstico técnico y cotización formal de este diseño.'}`
    ].join('\n');

    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(whatsappText)}`;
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
