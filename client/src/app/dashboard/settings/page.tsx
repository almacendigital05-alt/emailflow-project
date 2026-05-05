'use client';

import React, { useState } from 'react';
import { Shield, Globe, Key, Copy, Check, Plus, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  const [copied, setCopied] = useState(false);
  const publicKey = "user_pk_9823h4kjsdf9234";
  const [domains, setDomains] = useState(['localhost:3000', 'miapp.com']);
  const [newDomain, setNewDomain] = useState('');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publicKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDomain && !domains.includes(newDomain)) {
      setDomains([...domains, newDomain]);
      setNewDomain('');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configuración de la API</h1>
        <p className="text-muted-foreground mt-2">Configura la seguridad y el acceso para tu SDK de frontend.</p>
      </div>

      <section className="glass rounded-2xl p-8 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Key className="text-primary w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Clave Pública</h2>
            <p className="text-sm text-muted-foreground">Usa esta clave en tu código frontend con nuestro SDK.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 bg-secondary border border-border rounded-lg px-4 py-3 font-mono text-sm flex items-center">
            {publicKey}
          </div>
          <button 
            onClick={copyToClipboard}
            className="px-6 py-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors flex items-center gap-2 font-medium"
          >
            {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        <p className="text-xs text-destructive flex items-center gap-2">
          <Shield className="w-3 h-3" />
          Nunca compartas tus claves privadas o credenciales. Esta clave pública es segura para usar en el frontend.
        </p>
      </section>

      <section className="glass rounded-2xl p-8 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
            <Globe className="text-accent w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Lista Blanca de Dominios</h2>
            <p className="text-sm text-muted-foreground">Las peticiones solo se aceptarán desde estos dominios.</p>
          </div>
        </div>

        <div className="space-y-4">
          <form onSubmit={addDomain} className="flex gap-4">
            <input 
              type="text" 
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              className="flex-1 bg-secondary border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" 
              placeholder="ej: dominio.com" 
            />
            <button type="submit" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Añadir
            </button>
          </form>

          <div className="space-y-2">
            {domains.map((domain) => (
              <div key={domain} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl border border-border/50">
                <span className="font-medium">{domain}</span>
                <button 
                  onClick={() => setDomains(domains.filter(d => d !== domain))}
                  className="p-2 hover:bg-destructive/10 rounded-lg transition-colors group"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground group-hover:text-destructive" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
