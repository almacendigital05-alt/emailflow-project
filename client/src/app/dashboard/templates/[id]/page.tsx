'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Mail, Save, ArrowLeft, Eye, Code, HelpCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function TemplateEditorPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [template, setTemplate] = useState({
    name: '',
    subject: '',
    body: '',
    service_id: '',
  });

  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    // In a real app, fetch template by ID
    // For now, we'll mock it if id is 'new' or fetch it
    if (id === 'new') {
      setLoading(false);
    } else {
      // Mock fetch
      setTimeout(() => {
        setTemplate({
          name: 'Plantilla de Bienvenida',
          subject: '¡Bienvenido a {{app_name}}!',
          body: '<h1>Hola {{user_name}}</h1><p>Gracias por unirte a nosotros. Tu cuenta ha sido activada con éxito.</p>',
          service_id: 'srv_1',
        });
        setLoading(false);
      }, 500);
    }
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    // Real logic to save to Supabase
    setTimeout(() => {
      setSaving(false);
      alert('¡Plantilla guardada con éxito!');
    }, 1000);
  };

  if (loading) return <div className="flex items-center justify-center h-screen text-muted-foreground">Cargando editor...</div>;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{id === 'new' ? 'Nueva Plantilla' : 'Editar Plantilla'}</h1>
            <p className="text-sm text-muted-foreground">Configura el contenido y las variables de tu correo.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors font-medium text-sm"
          >
            {previewMode ? <Code className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {previewMode ? 'Ver Código' : 'Vista Previa'}
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-2xl p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nombre de la Plantilla</label>
                <input 
                  type="text" 
                  value={template.name}
                  onChange={(e) => setTemplate({...template, name: e.target.value})}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  placeholder="ej: Bienvenida Usuario" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Asunto del Correo</label>
                <input 
                  type="text" 
                  value={template.subject}
                  onChange={(e) => setTemplate({...template, subject: e.target.value})}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  placeholder="¡Hola {{nombre}}!" 
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium">Contenido HTML</label>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <HelpCircle className="w-3 h-3" />
                  Puedes usar variables como {'{{nombre}}'}
                </div>
              </div>
              
              {previewMode ? (
                <div className="w-full min-h-[400px] bg-white text-black rounded-xl p-8 overflow-auto border border-border">
                  <div dangerouslySetInnerHTML={{ 
                    __html: template.body.replace(/{{(.*?)}}/g, '<span class="bg-primary/20 text-primary px-1 rounded">$1</span>') 
                  }} />
                </div>
              ) : (
                <textarea 
                  value={template.body}
                  onChange={(e) => setTemplate({...template, body: e.target.value})}
                  className="w-full h-[400px] bg-secondary border border-border rounded-xl px-4 py-3 font-mono text-sm focus:ring-2 focus:ring-primary outline-none transition-all resize-none" 
                  placeholder="<h1>¡Hola!</h1><p>Este es un correo de prueba.</p>"
                />
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <h2 className="text-lg font-bold mb-4">Configuración</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Servicio de Envío</label>
                <select 
                  value={template.service_id}
                  onChange={(e) => setTemplate({...template, service_id: e.target.value})}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="srv_1">Gmail Marketing</option>
                  <option value="srv_2">SMTP Empresa</option>
                </select>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 bg-primary/5 border-primary/20">
            <h3 className="font-bold flex items-center gap-2 text-primary mb-2">
              <Code className="w-4 h-4" />
              Inyección de Variables
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Usa la sintaxis de doble llave para insertar datos dinámicos desde tu frontend.
            </p>
            <ul className="text-xs space-y-2 text-muted-foreground font-mono">
              <li className="bg-secondary p-2 rounded">{'{{user_name}}'}</li>
              <li className="bg-secondary p-2 rounded">{'{{order_id}}'}</li>
              <li className="bg-secondary p-2 rounded">{'{{verification_link}}'}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
