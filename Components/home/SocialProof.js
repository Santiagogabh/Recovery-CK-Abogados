import React from "react";
import { Star, Building2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SocialProof() {
  const testimonials = [
    {
      name: "María González",
      position: "Directora Financiera",
      company: "Constructora del Valle",
      content: "Recuperaron $180M en solo 45 días. Su metodología es impecable y mantuvieron excelente relación con nuestros clientes.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b6d2c9a8?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Carlos Rodríguez",
      position: "CEO",
      company: "Distribuciones Norte",
      content: "Después de años intentando recuperar una cartera problemática, Recovery Services logró lo imposible. Profesionales excepcionales.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Ana Patricia Herrera",
      position: "Gerente Comercial",
      company: "Textiles Andinos",
      content: "Su enfoque legal y estratégico nos permitió recuperar el 85% de nuestra cartera vencida sin afectar relaciones comerciales.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const clientLogos = [
    { name: "Constructora del Valle", industry: "Construcción" },
    { name: "Distribuciones Norte", industry: "Comercio" },
    { name: "Textiles Andinos", industry: "Manufactura" },
    { name: "Inversiones Caribe", industry: "Financiero" },
    { name: "Agro Exportaciones", industry: "Agroindustria" },
    { name: "Tecnología Avanzada", industry: "Tecnología" }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-slate-600 text-lg mb-8">
            Empresas que confían en nosotros
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clientLogos.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center mb-2">
                  <Building2 className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-sm font-medium text-slate-800 text-center">{client.name}</p>
                <p className="text-xs text-slate-500">{client.industry}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Resultados que Hablan por Sí Solos
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Más de 200 empresas han recuperado su liquidez con nuestra metodología comprobada
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              
              <p className="text-slate-700 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <p className="font-semibold text-slate-800">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.position}</p>
                  <p className="text-sm text-amber-600 font-medium">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">+5.000M</div>
              <div className="text-slate-300">Millones Recuperados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">200+</div>
              <div className="text-slate-300">Empresas Atendidas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">87%</div>
              <div className="text-slate-300">Tasa de Recuperación</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">15</div>
              <div className="text-slate-300">Años de Experiencia</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}