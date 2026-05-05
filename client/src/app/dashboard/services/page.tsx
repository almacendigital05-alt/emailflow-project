'use client';

import React, { useState } from 'react';
import { ShieldCheck, Plus, Settings2, Trash2 } from 'lucide-react';

const mockServices = [
  { id: 'srv_1', name: 'Gmail Marketing', provider: 'gmail', status: 'conectado' },
  { id: 'srv_2', name: 'SMTP Empresa', provider: 'smtp', status: 'conectado' },
];

export default function ServicesPage() {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Servicios de Correo</h1>
          <p className="text-muted-foreground mt-2">Gestiona tus proveedores de correo y credenciales.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Añadir Servicio
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockServices.map((service) => (
          <div key={service.id} className="glass rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{service.name}</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">{service.provider}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Settings2 className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors group">
                  <Trash2 className="w-5 h-5 text-muted-foreground group-hover:text-destructive" />
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">ID de Servicio</span>
                <code className="bg-secondary px-2 py-1 rounded">{service.id}</code>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estado</span>
                <span className="text-accent flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Activo
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass rounded-2xl p-8 w-full max-w-lg animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Añadir Nuevo Servicio</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nombre del Servicio</label>
                <input type="text" className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" placeholder="ej: Correo de Soporte" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Proveedor</label>
                <select className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none">
                  <option value="smtp">SMTP Personalizado</option>
                  <option value="gmail">Gmail OAuth</option>
                  <option value="sendgrid">SendGrid</option>
                </select>
              </div>
              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => setIsAdding(false)} className="flex-1 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">Crear Servicio</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
