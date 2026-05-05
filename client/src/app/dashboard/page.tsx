import React from 'react';
import { Mail, CheckCircle, XCircle, Clock, BarChart3 } from 'lucide-react';

const stats = [
  { name: 'Total Correos', value: '12,450', icon: Mail, color: 'text-primary' },
  { name: 'Entregados', value: '12,210', icon: CheckCircle, color: 'text-accent' },
  { name: 'Fallidos', value: '240', icon: XCircle, color: 'text-destructive' },
  { name: 'Pendientes', value: '12', icon: Clock, color: 'text-muted-foreground' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bienvenido de nuevo, Desarrollador</h1>
        <p className="text-muted-foreground mt-2">Esto es lo que está pasando con tus servicios de correo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6 glass rounded-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">{stat.name}</span>
              <stat.icon className={`${stat.color} w-5 h-5`} />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass rounded-2xl p-6 h-64 flex flex-col items-center justify-center text-muted-foreground">
          <BarChart3 className="w-12 h-12 mb-4 opacity-20" />
          <p>Gráfico de Actividad (Datos en tiempo real próximamente)</p>
        </div>
        
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Registros Recientes</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="font-medium">Plantilla de Bienvenida</p>
                  <p className="text-xs text-muted-foreground">para: usuario@ejemplo.com</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span className="text-sm">Enviado</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
