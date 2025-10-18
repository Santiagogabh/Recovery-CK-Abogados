import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lead } from "@/entities/Lead";
import { Download, FileText, CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LeadMagnet() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await Lead.create({
        ...formData,
        fuente: "lead_magnet",
        tipo_servicio: "recuperacion_cartera",
        descargo_guia: true
      });
      setShowSuccess(true);
      setFormData({ nombre: "", email: "", telefono: "", empresa: "" });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
        setShowPopup(false);
      }, 5000);
    } catch (error) {
      console.error("Error al enviar formulario:", error);
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Show popup on scroll (you can trigger this differently)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000); // Show after 10 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Main Lead Magnet Section */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center bg-amber-200 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <FileText className="w-4 h-4 mr-2" />
                  Recurso Gratuito
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                  Guía Gratuita: 7 Errores que Hacen Perder Dinero al Cobrar Cartera
                </h2>
                
                <p className="text-lg text-slate-700 mb-8">
                  Descarga nuestra guía completa y aprende las estrategias que usan las empresas más exitosas para recuperar su cartera vencida sin dañar las relaciones comerciales.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-700">Los 7 errores más costosos en cobranza</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-700">Estrategias de negociación efectivas</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-700">Marco legal para proteger sus intereses</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-700">Plantillas y herramientas descargables</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              {showSuccess ? (
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">¡Descarga Exitosa!</h3>
                  <p className="text-slate-600 mb-6">
                    La guía ha sido enviada a tu email. También recibirás consejos semanales sobre recuperación de cartera.
                  </p>
                  <Button 
                    onClick={() => setShowSuccess(false)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Descargar Otra Guía
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">
                      Descarga Gratuita
                    </h3>
                    <p className="text-slate-600">
                      Solo necesitamos algunos datos para enviarte la guía
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="lead_nombre" className="text-slate-700 font-medium">
                        Nombre Completo *
                      </Label>
                      <Input
                        id="lead_nombre"
                        type="text"
                        value={formData.nombre}
                        onChange={(e) => handleInputChange("nombre", e.target.value)}
                        required
                        className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                        placeholder="Ingrese su nombre completo"
                      />
                    </div>

                    <div>
                      <Label htmlFor="lead_email" className="text-slate-700 font-medium">
                        Email Corporativo *
                      </Label>
                      <Input
                        id="lead_email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                        placeholder="su.email@empresa.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="lead_telefono" className="text-slate-700 font-medium">
                        Teléfono *
                      </Label>
                      <Input
                        id="lead_telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={(e) => handleInputChange("telefono", e.target.value)}
                        required
                        className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                        placeholder="+57 300 123 4567"
                      />
                    </div>

                    <div>
                      <Label htmlFor="lead_empresa" className="text-slate-700 font-medium">
                        Empresa
                      </Label>
                      <Input
                        id="lead_empresa"
                        type="text"
                        value={formData.empresa}
                        onChange={(e) => handleInputChange("empresa", e.target.value)}
                        className="mt-1 border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                        placeholder="Nombre de su empresa"
                      />
                    </div>

                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold py-3 text-lg"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      {isSubmitting ? "Enviando..." : "Descargar Guía Gratuita"}
                    </Button>

                    <p className="text-xs text-slate-500 text-center">
                      * No spam. Solo contenido de valor sobre recuperación de cartera
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Exit-Intent Popup */}
      <AnimatePresence>
        {showPopup && !showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full relative"
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center">
                <FileText className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  ¡Espera! No te vayas sin tu guía gratuita
                </h3>
                <p className="text-slate-600 mb-6">
                  Descarga los 7 errores más costosos en recuperación de cartera y mejora tu flujo de caja hoy mismo.
                </p>
                <Button 
                  onClick={() => {
                    setShowPopup(false);
                    document.getElementById('lead_nombre')?.focus();
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
                >
                  Descargar Ahora
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}