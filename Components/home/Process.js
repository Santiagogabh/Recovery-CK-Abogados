import React from "react";
import { Search, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Diagnóstico Gratuito",
      description: "Analizamos su cartera vencida sin costo. Identificamos el potencial de recuperación y las mejores estrategias para su caso específico.",
      details: [
        "Evaluación completa de su cartera",
        "Identificación de riesgos legales",
        "Propuesta de valor personalizada"
      ],
      duration: "24 horas",
      color: "from-blue-500 to-blue-600"
    },
    {
      number: "02",
      icon: FileText,
      title: "Estrategia Legal Personalizada",
      description: "Diseñamos un plan de acción específico para su empresa, considerando sus relaciones comerciales y objetivos financieros.",
      details: [
        "Plan de cobranza personalizado",
        "Cronograma de actividades",
        "Definición de estrategias de negociación"
      ],
      duration: "48 horas",
      color: "from-amber-500 to-amber-600"
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "Recuperación de Cartera",
      description: "Ejecutamos las estrategias definidas con seguimiento constante. Usted recibe reportes semanales y puede monitorear el progreso en tiempo real.",
      details: [
        "Ejecución de estrategias legales",
        "Negociación con deudores",
        "Reportes semanales de avance"
      ],
      duration: "30-90 días",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-800 mb-6">
            Nuestro Proceso en 3 Pasos
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Un método probado que transforma su cartera vencida en liquidez real, 
            sin comprometer sus relaciones comerciales
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-amber-200 to-green-200 transform -translate-y-1/2"></div>
          
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Step Card */}
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} text-white font-bold text-xl`}>
                        {step.number}
                      </div>
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${step.color} bg-opacity-10`}>
                        <Icon className={`w-6 h-6 bg-gradient-to-r ${step.color} bg-clip-text text-transparent`} />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-800 mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Details List */}
                    <ul className="space-y-3 mb-6">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Duration Badge */}
                    <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${step.color} bg-opacity-10 text-sm font-semibold`}>
                      <span className={`bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        Duración: {step.duration}
                      </span>
                    </div>
                  </div>

                  {/* Arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                      <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-slate-100">
                        <ArrowRight className="w-5 h-5 text-slate-600" />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl px-12 py-8 text-white">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-2">¿Listo para Comenzar?</h3>
              <p className="text-slate-300">Su diagnóstico gratuito está a un clic de distancia</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 py-4 rounded-xl text-lg whitespace-nowrap transition-colors"
            >
              Iniciar Diagnóstico
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}