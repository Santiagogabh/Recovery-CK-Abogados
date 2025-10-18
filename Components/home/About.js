import React from "react";
import { Award, Users, Shield, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const teamMembers = [
    {
      name: "Dr. Carlos Alberto Mendoza",
      position: "Socio Director",
      credentials: "Especialista en Derecho Comercial - Universidad Javeriana",
      experience: "15 años liderando procesos de recuperación de cartera",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Dra. María Elena Vargas",
      position: "Directora Jurídica",
      credentials: "Magíster en Derecho Financiero - Universidad de los Andes",
      experience: "12 años especializándose en negociación y cobranza empresarial",
      image: "https://images.unsplash.com/photo-1494790108755-2616b6d2c9a8?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Dr. Andrés Felipe Ruiz",
      position: "Abogado Senior",
      credentials: "Especialista en Derecho Civil - Universidad Nacional",
      experience: "10 años en litigio y procesos de cobranza judicial",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
    }
  ];

  const credentials = [
    {
      icon: Award,
      title: "Certificaciones",
      items: [
        "Colegio de Abogados de Bogotá",
        "Asociación Colombiana de Derecho Comercial",
        "Certificación ISO 9001 en Procesos Legales"
      ]
    },
    {
      icon: Users,
      title: "Experiencia",
      items: [
        "200+ empresas atendidas exitosamente",
        "15 años especializados en recuperación",
        "Equipo multidisciplinario de 12 profesionales"
      ]
    },
    {
      icon: Shield,
      title: "Respaldo Legal",
      items: [
        "Póliza de responsabilidad profesional",
        "Cumplimiento normativo actualizado",
        "0 sanciones disciplinarias"
      ]
    }
  ];

  return (
    <section className="bg-gradient-to-br from-slate-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-800 mb-6">
            Respaldados por la Experiencia y la Excelencia
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Más de 15 años especializándonos únicamente en recuperación de cartera. 
            Nuestro equipo combina expertise legal con visión empresarial.
          </p>
        </motion.div>

        {/* Credentials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {credentials.map((cred, index) => {
            const Icon = cred.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl mr-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{cred.title}</h3>
                </div>
                <ul className="space-y-3">
                  {cred.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <TrendingUp className="w-4 h-4 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Team Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-slate-800 text-center mb-12">
            Nuestro Equipo de Expertos
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-slate-800 mb-2">{member.name}</h4>
                  <p className="text-amber-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-sm text-slate-600 mb-3">{member.credentials}</p>
                  <p className="text-sm text-slate-700 italic">{member.experience}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Story */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-12 text-white"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Nuestra Historia</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Recovery Services nació en 2009 de la necesidad de brindar a las empresas colombianas 
                una alternativa profesional y efectiva para recuperar su cartera vencida sin dañar 
                las relaciones comerciales.
              </p>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Durante estos 15 años, hemos perfeccionado nuestra metodología combinando expertise 
                legal, tecnología avanzada y un enfoque humano que preserva la reputación de 
                nuestros clientes.
              </p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">2009</div>
                  <div className="text-sm text-slate-400">Fundación</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">200+</div>
                  <div className="text-sm text-slate-400">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">5.000M</div>
                  <div className="text-sm text-slate-400">Recuperados</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop"
                alt="Oficinas Recovery Services"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}