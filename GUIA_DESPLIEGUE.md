# 🚀 Guía de Despliegue: Paso a Paso (Sin Enredos)

Para que tu proyecto EmailFlow funcione en la nube, seguiremos la estrategia de **Un Solo Repositorio**. Es más fácil de gestionar y mantener.

## 1. Organización en GitHub
Crea **UN SOLO** repositorio en GitHub llamado `emailflow-project`.

### ¿Qué archivos subir?
Debes subir la carpeta raíz que contiene todo. Tu estructura en GitHub se verá así:
```text
emailflow-project/
├── client/          <-- (Aquí vive la Web/Frontend)
├── server/          <-- (Aquí vive la API/Backend)
├── README.md
└── EmailFlow-SDK.md
```

### ⚠️ ¡IMPORTANTE! Qué NO subir
Nunca subas estos archivos por seguridad y espacio:
1.  **`.env`**: Tus claves de Supabase y Redis. (Estas se ponen a mano en Vercel/Render).
2.  **`node_modules/`**: Son carpetas muy pesadas que GitHub no necesita.

*Nota: He creado archivos `.gitignore` en ambas carpetas para que GitHub ignore esto automáticamente.*

---

## 2. Paso a Paso con GitHub Desktop (Forma Visual)
1. Abre **GitHub Desktop**.
2. Dale a **"File" -> "Add Local Repository"** y selecciona tu carpeta principal `Email`.
3. Si te pregunta si quieres crear un repositorio, dile que sí.
4. Escribe un mensaje de "Summary" como "Primer subida".
5. Dale al botón azul **"Commit to main"**.
6. Finalmente, dale a **"Publish repository"** y asegúrate de que esté en público o privado según prefieras.

---

## 3. Publicar en Vercel (La Web)
1. Entra en [Vercel.com](https://vercel.com).
2. Dale a **"Add New" -> "Project"**.
3. Importa tu repositorio de GitHub.
4. **CONFIGURACIÓN CRUCIAL**: 
   - Donde dice **"Root Directory"**, dale a "Edit" y selecciona la carpeta `client`.
   - Abre la pestaña **"Environment Variables"** y pega tus claves de Supabase (las que empiezan por `NEXT_PUBLIC_`).
5. Dale a **"Deploy"**.

---

## 4. Publicar en Render (El Servidor)
1. Entra en [Render.com](https://render.com).
2. Dale a **"New" -> "Web Service"**.
3. Selecciona tu repositorio de GitHub.
4. **CONFIGURACIÓN CRUCIAL**:
   - Donde dice **"Root Directory"**, escribe `server`.
   - En **"Environment Variables"**, pega tus claves: `SUPABASE_URL`, `SUPABASE_KEY` y `REDIS_URL`.
5. Dale a **"Create Web Service"**.

---

## ✅ ¡Listo!
Ahora tendrás dos URLs:
1. Una de Vercel para que la gente entre a tu web.
2. Una de Render que es la que el SDK usará para enviar los correos.

**¿Quieres que cree los archivos `.gitignore` ahora mismo para asegurar que no subas nada sensible por error?**
