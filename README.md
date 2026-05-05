# EmailFlow - Plataforma SDK de Correo para Frontend

EmailFlow es una plataforma potente que permite a los desarrolladores enviar correos electrónicos directamente desde el frontend utilizando una API segura, sin exponer credenciales sensibles.

## Características

- **Gestión de Servicios**: Conecta Gmail, SMTP, SendGrid y más.
- **Editor de Plantillas**: Crea plantillas HTML dinámicas con inyección de variables.
- **Seguridad**: Aislamiento de clave pública, lista blanca de dominios y límite de velocidad (rate limiting).
- **Analíticas**: Rastrea correos enviados, entregados y fallidos en tiempo real.
- **SDK**: SDK de JavaScript fácil de usar para una integración rápida.

## Estructura del Proyecto

- `/server`: API de Node.js + Express.
- `/client`: Panel de control (Dashboard) de Next.js + Tailwind CSS.
- `EmailFlow-SDK.md`: Documentación para el SDK de frontend.

## Primeros Pasos

### 1. Requisitos Previos
- Node.js (v18+)
- Cuenta de Supabase (para base de datos y autenticación)
- Redis (para colas BullMQ - opcional en desarrollo)

### 2. Configuración del Backend
1. `cd server`
2. `npm install`
3. Crea un archivo `.env` basado en el plan de implementación.
4. `npm run dev`

### 3. Configuración del Frontend
1. `cd client`
2. `npm install`
3. Crea un archivo `.env.local` con las credenciales de Supabase.
4. `npm run dev`

### 4. Configuración de la Base de Datos
Usa el archivo `database_schema.sql` proporcionado en el Editor SQL de Supabase para crear las tablas y políticas necesarias.

## Nota de Seguridad
Mantén siempre tus **Claves Privadas** y **Contraseñas SMTP** seguras. Usa la **Clave Pública** proporcionada en el panel para todas las interacciones desde el frontend.
