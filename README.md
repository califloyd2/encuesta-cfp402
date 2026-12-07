# Encuesta CFP N.º 402 · Luján

Sitio de la encuesta **"¿Qué querés estudiar en 2027?"**, la lista de interesados del Centro de Formación Profesional N.º 402 de Luján.

**Demo:** https://califloyd2.github.io/encuesta-cfp402/

## Qué hace

Formulario de 4 pasos, pensado para el celular:

1. Nombre y localidad.
2. Cursos de interés (se puede elegir más de uno).
3. Horario preferido y cómo se enteró del CFP.
4. Correo, WhatsApp opcional y consentimiento.

Al terminar, los datos se envían por `POST` a una Web App de Google Apps Script, que los guarda en una planilla y manda el correo de agradecimiento.

## Estructura

```
.
├── index.html              # la encuesta completa (HTML + CSS + JS)
├── assets/
│   └── logo-cfp.png        # escudo del CFP 402
└── apps-script/
    ├── Codigo.gs           # guarda en Sheets y manda el correo
    └── PASO-A-PASO.md      # cómo crear la planilla y publicar la Web App
```

## Configuración

En `index.html`, dentro del bloque `CONFIGURACIÓN`:

```js
const SCRIPT_URL = ""; // pegar acá la URL /exec de la Web App
```

Mientras esté vacío, el formulario funciona en modo prueba: completa los pasos y muestra la pantalla final, pero no envía datos.

## Datos institucionales

- **CFP N.º 402 · Luján**
- Lavalle 416, Luján, Buenos Aires
- Instagram: [@cfp_402_lujan](https://www.instagram.com/cfp_402_lujan/)
- Facebook: [cfp402lujan](https://www.facebook.com/cfp402lujan)
- Correo: cfp402lujan@gmail.com

## Publicación

GitHub Pages desde la rama `main`, carpeta raíz.
