import React from "react";
import { Zap, Shield, TrendingUp, Users, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: "Recuperación Rápida",
      description: "Metodología comprobada que acelera la recuperación de su cartera vencida en promedio 60% más rápido que métodos tradicionales.",
      stats: "60 días promedio",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Shield,
      title: "100% Legal y Seguro",
      description: "Todos nuestros procesos están respaldados por el marco legal colombiano. Protegemos su reputación y la de sus clientes.",
      stats: "0 demandas perdidas",
      color: "from-green-500 to-green-600"
    },
    {
      icon: TrendingUp,
      title: "Máximo Retorno",
      description: "Recuperamos en promedio el 87% de la cartera vencida, maximizando su retorno de inversión sin comprometer relaciones.",
      stats: "87% recuperación",
      color: "from-amber-500 to-amber-600"
    },
    {
      icon: Users,
      title: "Preserva Relaciones",
      description: "Nuestro enfoque diplomático mantiene intactas las relaciones comerciales con sus clientes durante el proceso de recuperación.",
      stats: "95% clientes satisfechos",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Clock,
      title: "Liquidez Inmediata",
      description: "Convertimos sus cuentas por cobrar en flujo de efectivo real, mejorando su posición financiera y capacidad operativa.",
      stats: "Liquidez garantizada",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Award,
      title: "Experiencia Comprobada",
      description: "15 años especializados únicamente en recuperación de cartera. Más de 5.000 millones recuperados para nuestros clientes.",
      stats: "15 años experiencia",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-800 mb-6">
            ¿Por Qué Elegir Recovery Services?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Transformamos el dolor de cabeza de la cartera vencida en resultados tangibles 
            que impactan directamente la rentabilidad de su empresa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${benefit.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {benefit.description}
                </p>
                
                <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${benefit.color} bg-opacity-10 text-sm font-semibold`}>
                  <span className={`bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}>
                    {benefit.stats}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              ¿Listo para Recuperar su Cartera Vencida?
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              No permita que las cuentas por cobrar sigan afectando su flujo de caja. 
              Programe una consulta gratuita hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
              >
                Consulta Gratuita
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-slate-800 font-semibold px-8 py-4 rounded-xl text-lg transition-all"
              >
                Ver Casos de Éxito
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}