# Uso del SDK de EmailFlow

Para enviar correos electrónicos desde tu frontend usando EmailFlow, puedes seguir este patrón:

## Instalación

```bash
npm install emailflow-js
```

## Uso Básico

```javascript
import emailflow from 'emailflow-js';

const enviarCorreo = async () => {
  try {
    const response = await emailflow.send(
      'tu_id_de_servicio',
      'tu_id_de_plantilla',
      {
        nombre_destinatario: 'Nombre del Destinatario',
        nombre_remitente: 'Tu Nombre',
        mensaje: '¡Hola desde EmailFlow!',
        responder_a: 'usuario@ejemplo.com'
      },
      'tu_clave_publica'
    );
    
    console.log('¡ÉXITO!', response.status, response.text);
  } catch (error) {
    console.log('FALLÓ...', error);
  }
};
```

## Implementación con Fetch (Sin SDK)

Si no deseas usar el SDK, puedes usar una simple petición POST:

```javascript
fetch('https://api.emailflow.com/api/v1/send', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    service_id: 'tu_id_de_servicio',
    template_id: 'tu_id_de_plantilla',
    public_key: 'tu_clave_publica',
    template_params: {
      nombre: 'Juan Pérez',
      mensaje: 'Hola mundo'
    }
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));
```
