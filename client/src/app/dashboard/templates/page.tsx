'use client';

import Link from 'next/link';
import { Mail, Plus, Edit2, Copy, Trash2, Eye } from 'lucide-react';

const mockTemplates = [
  { id: 'tmp_1', name: 'Correo de Bienvenida', subject: '¡Bienvenido a nuestra plataforma!', service: 'Gmail Marketing' },
  { id: 'tmp_2', name: 'Restablecer Contraseña', subject: 'Restablece tu contraseña', service: 'SMTP Empresa' },
];

export default function TemplatesPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Plantillas de Correo</h1>
          <p className="text-muted-foreground mt-2">Diseña y gestiona el contenido de tus correos con variables dinámicas.</p>
        </div>
        <Link 
          href="/dashboard/templates/new"
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Crear Plantilla
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTemplates.map((template) => (
          <div key={template.id} className="glass rounded-2xl p-6 group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Mail className="text-primary w-5 h-5" />
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold">{template.name}</h3>
            <p className="text-sm text-muted-foreground mb-4 truncate">{template.subject}</p>
            
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">ID de Plantilla</span>
                <code className="bg-secondary px-1.5 py-0.5 rounded">{template.id}</code>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Servicio Vinculado</span>
                <span className="text-foreground font-medium">{template.service}</span>
              </div>
            </div>

            <Link 
              href={`/dashboard/templates/${template.id}`}
              className="w-full mt-6 flex items-center justify-center gap-2 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              Previsualizar y Editar
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
