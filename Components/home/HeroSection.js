import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lead } from "@/entities/Lead";
import { CheckCircle, TrendingUp, Shield, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await Lead.create({
        ...formData,
        fuente: "hero_cta",
        tipo_servicio: "consulta_legal"
      });
      setShowSuccess(true);
      setFormData({ nombre: "", email: "", telefono: "" });
    } catch (error) {
      console.error("Error al enviar formulario:", error);
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (showSuccess) {
    return (
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">¡Consulta Programada!</h2>
            <p className="text-xl text-slate-300 mb-6">
              Nos pondremos en contacto contigo en las próximas 24 horas para programar tu consulta gratuita.
            </p>
            <Button 
              onClick={() => setShowSuccess(false)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
            >
              Agendar Otra Consulta
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-amber-500/10 to-transparent rounded-full transform translate-x-32 -translate-y-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-white">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Recuperamos su <span className="text-amber-400">cartera vencida</span> de forma rápida, legal y efectiva
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Transformamos sus cuentas por cobrar en liquidez sin dolores de cabeza. 
                Metodología comprobada con más de 5.000 millones recuperados.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold">+5.000M</div>
                  <div className="text-sm text-slate-400">Recuperados</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Shield className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-sm text-slate-400">Legal</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Clock className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold">60</div>
                  <div className="text-sm text-slate-400">Días Promedio</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                Consulta Gratuita
              </h3>
              <p className="text-slate-600">
                Analicemos su caso sin costo y sin compromiso
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="nombre" className="text-slate-700 font-medium">
                  Nombre Completo *
                </Label>
                <Input
                  id="nombre"
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  required
                  className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                  placeholder="Ingrese su nombre completo"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-slate-700 font-medium">
                  Email Corporativo *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                  placeholder="su.email@empresa.com"
                />
              </div>

              <div>
                <Label htmlFor="telefono" className="text-slate-700 font-medium">
                  Teléfono *
                </Label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  required
                  className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                  placeholder="+57 300 123 4567"
                />
              </div>

              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 text-lg transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? "Enviando..." : "Agendar Consulta Gratuita"}
              </Button>

              <p className="text-xs text-slate-500 text-center">
                * Nos comprometemos a proteger su información personal
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}