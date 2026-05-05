import React from 'react';
import Link from 'next/link';
import { Mail, Zap, Shield, Layout, ArrowRight, Code } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Mail className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">EmailFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Características</Link>
          <Link href="#docs" className="hover:text-primary transition-colors">Documentación</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Precios</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Iniciar Sesión</Link>
          <Link href="/signup" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-semibold hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
            Empezar Gratis
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-24 text-center space-y-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-fade-in">
          <Zap className="w-4 h-4" />
          Ahora con Soporte OAuth 2.0
        </div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] animate-fade-in">
          Envía correos desde el <span className="gradient-text">frontend</span> sin servidores.
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in delay-100">
          Seguro, escalable y fácil de integrar. EmailFlow se encarga del backend, tú te enfocas en construir experiencias increíbles.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 animate-fade-in delay-200">
          <Link href="/signup" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all hover:scale-105 active:scale-95">
            Empieza a Enviar Ahora
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="https://github.com" className="w-full sm:w-auto bg-secondary text-foreground px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-secondary/80 transition-all border border-border">
            <Code className="w-5 h-5" />
            Ver en GitHub
          </Link>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-32">
          {[
            { 
              title: "Cero Config de Servidor", 
              desc: "Sin necesidad de configurar rutas de backend o gestionar variables de entorno sensibles en tu frontend.",
              icon: Zap,
              color: "bg-orange-500/10 text-orange-500"
            },
            { 
              title: "Seguro por Diseño", 
              desc: "Lista blanca de dominios, límites de velocidad y aislamiento de claves privadas aseguran tu servidor de correo.",
              icon: Shield,
              color: "bg-blue-500/10 text-blue-500"
            },
            { 
              title: "Editor de Plantillas", 
              desc: "Crea hermosas plantillas HTML con variables dinámicas y previsualízalas en tiempo real.",
              icon: Layout,
              color: "bg-green-500/10 text-green-500"
            }
          ].map((feature, i) => (
            <div key={i} className="glass p-8 rounded-3xl text-left space-y-4 hover:border-primary/20 transition-all duration-300">
              <div className={`w-12 h-12 ${feature.color} rounded-2xl flex items-center justify-center`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-32 py-12 text-center text-muted-foreground text-sm">
        <p>© 2026 EmailFlow. Construido para desarrolladores por desarrolladores.</p>
      </footer>
    </div>
  );
}
