import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Phone, Mail, MessageCircle, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to={createPageUrl("Home")} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-600 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Recovery Services</h1>
                <p className="text-sm text-slate-600">Abogados</p>
              </div>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link 
                to={createPageUrl("Home")} 
                className={`text-slate-700 hover:text-slate-900 font-medium transition-colors ${
                  currentPageName === "Home" ? "text-slate-900 border-b-2 border-amber-500 pb-1" : ""
                }`}
              >
                Inicio
              </Link>
              <Link 
                to={createPageUrl("Blog")} 
                className={`text-slate-700 hover:text-slate-900 font-medium transition-colors ${
                  currentPageName === "Blog" ? "text-slate-900 border-b-2 border-amber-500 pb-1" : ""
                }`}
              >
                Blog
              </Link>
              <a href="tel:+573001234567" className="flex items-center gap-2 text-slate-700 hover:text-slate-900">
                <Phone className="w-4 h-4" />
                <span className="font-medium">300-123-4567</span>
              </a>
              <Button className="bg-slate-800 hover:bg-slate-900 text-white">
                Consulta Gratuita
              </Button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="icon">
                <Phone className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/573001234567?text=Hola,%20necesito%20información%20sobre%20recuperación%20de%20cartera"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Recovery Services</h3>
                  <p className="text-slate-400">Abogados</p>
                </div>
              </div>
              <p className="text-slate-400 mb-4">
                Especializados en recuperación de cartera vencida con resultados comprobados y metodología 100% legal.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>+57 300-123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-amber-500" />
                  <span>info@recoveryservices.com.co</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Recuperación de cartera vencida</li>
                <li>Cobranza jurídica</li>
                <li>Negociación de pagos</li>
                <li>Asesoría legal empresarial</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Recovery Services Abogados. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}