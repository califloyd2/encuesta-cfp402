# Apps Script: planilla + correo de agradecimiento

La web ya está publicada. Falta el backend: una planilla nueva, el script que guarda cada respuesta y el correo automático.

## 1. Crear la planilla

1. Entrá a Google Drive con tu cuenta.
2. Creá una hoja de cálculo nueva: `Encuesta CFP 402 - respuestas`.
3. No escribas encabezados: los crea el script.

> La planilla se crea primero porque el script vive dentro de ella.

## 2. Abrir Apps Script

1. Con la planilla abierta: **Extensiones → Apps Script**.
2. Cambiá el nombre del proyecto a `Encuesta CFP 402`.

## 3. Pegar el código

1. Borrá lo que aparece en `Código.gs`.
2. Pegá el contenido de `apps-script/Codigo.gs`.
3. Revisá estas líneas:

```js
const SHEET_NAME = 'Respuestas';
const FROM_NAME  = 'CFP 402 Luján';
const REPLY_TO   = 'juanfelpeto@abc.gob.ar';
```

4. Guardá con `Ctrl+S`.

## 4. Autorizar y probar el correo

1. En `probarCorreo()` el correo ya está puesto: `juanfelpeto@abc.gob.ar`.
2. Elegí la función **probarCorreo** y tocá **Ejecutar**.
3. Google pide permisos:
   - **Revisar permisos** → elegí tu cuenta.
   - Si dice "Google no verificó esta aplicación": **Configuración avanzada → Ir a (no seguro)**. Es normal en scripts propios.
   - **Permitir**.
4. Revisá la bandeja de entrada y spam. Tiene que llegar el correo.

## 5. Publicar la Web App

1. **Implementar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Completá:
   - **Descripción:** `Encuesta CFP 402`
   - **Ejecutar como:** `Yo (tu correo)`
   - **Quién tiene acceso:** `Cualquier persona`
4. **Implementar** y copiar la URL que termina en `/exec`.

## 6. Conectar el formulario

En `index.html`, bloque `CONFIGURACIÓN`:

```js
const SCRIPT_URL = ""; // pegar acá la URL /exec
```

Pegá la URL entre las comillas. Después:

```bash
git add index.html
git commit -m "Conectar la encuesta con Apps Script"
git push
```

GitHub Pages tarda un minuto en actualizar.

## 7. Probar de punta a punta

1. Abrí `https://califloyd2.github.io/encuesta-cfp402/` en el celular o en una ventana de incógnito.
2. Completala con un correo real.
3. Verificá:
   - aparece una fila nueva en la planilla,
   - llega el correo de agradecimiento,
   - la columna "Mail enviado" dice `sí`.
4. Si falla, en Apps Script mirá **Ejecuciones** para ver el error.

## 8. Compartir con el CFP

En la planilla: **Compartir** y agregá la cuenta del CFP con permiso de **Editor** o **Lector**.

## Cosas a tener en cuenta

- **El remitente es tu cuenta.** El correo sale de `juanfelpeto@abc.gob.ar`, que es la cuenta que autoriza el script. El `replyTo` también apunta ahí.
- **Cuota:** una cuenta Gmail común manda unos 100 correos por día. Alcanza para la encuesta.
- **Spam:** los primeros envíos pueden caer en spam. Asunto simple y sin imágenes pesadas ayuda.
- **Si cambiás el código:** guardar no alcanza. **Implementar → Administrar implementaciones → lápiz → Nueva versión → Implementar**.
