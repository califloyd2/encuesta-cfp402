# Trabajo práctico: automatización con IA

## Proyecto: CFP N.º 402 de Luján

### 1. Proyecto seleccionado

El **Centro de Formación Profesional N.º 402 de Luján**, una institución pública de educación técnico profesional que dicta cursos cortos orientados al trabajo: refrigeración, informática, electricidad, carpintería, textil, marketing y venta digital, entre otros.

Para este trabajo se tomó el proyecto real y se construyó una encuesta web llamada **"¿Qué querés estudiar en 2027?"**, pensada para que las personas de la zona se anoten en la lista de interesados y, al mismo tiempo, le permitan al CFP saber qué cursos y qué horarios tiene más demanda para el año siguiente.

La encuesta tiene cuatro pasos: nombre y localidad, cursos de interés, horario preferido y cómo se enteró del CFP, y por último correo, WhatsApp opcional y consentimiento para recibir información. Está publicada en GitHub Pages y se puede completar desde el celular:

**Encuesta:** https://califloyd2.github.io/encuesta-cfp402/

Las respuestas se guardan automáticamente en una planilla de Google Sheets:

**Planilla de respuestas:** https://docs.google.com/spreadsheets/d/1URdMotQdJAwsQGwSnWJee9FBRDMZ720PCXcKuIxMcDc/edit?usp=sharing

### 2. Necesidad detectada

La encuesta resuelve la captación, pero dejaba abierto el paso siguiente: **la respuesta al interesado**. El formulario promete avisar cuando se abra la inscripción 2027, y sin automatización eso obliga a que alguien entre a la planilla, lea cada fila y escriba los correos a mano. Esa tarea no escala, se demora y hace que el interés se enfríe.

La necesidad concreta es una **campaña de email marketing de respuesta inmediata**: que cada persona que completa la encuesta reciba en el momento un correo de agradecimiento, personalizado con los cursos que eligió, y que quede registro de que el envío se hizo. Así el CFP sostiene el contacto sin sumar trabajo administrativo y puede usar los datos para definir la oferta 2027.

El circuito quedó armado así:

1. La persona completa la encuesta.
2. El formulario envía los datos a una Web App de Google Apps Script.
3. El script guarda la fila en la planilla y marca el estado.
4. El script manda el correo de agradecimiento con los cursos y el turno elegidos.
5. La planilla registra "Mail enviado: sí".

En una segunda etapa se podría sumar un **chatbot de Instagram** para responder las consultas frecuentes (horarios, requisitos, sede) y derivar a una persona cuando haga falta. En esta entrega se priorizó el correo automático, que es el que resuelve el problema inmediato.

### 3. Herramienta elegida

Se eligió **Google Apps Script con Gmail** como herramienta de automatización y **Gemini** como herramienta de IA asociada, todo dentro de la misma cuenta de Google donde vive la planilla.

Apps Script es el motor: recibe el envío del formulario mediante la función `doPost()`, interpreta los datos, escribe en Google Sheets y dispara el correo con `MailApp.sendEmail()`. Gmail es el canal de salida y Gemini es la IA que, en la versión final, redacta el texto de cada correo. Todo funciona sin servidor propio, sin costo y sin que el alumno tenga que instalar nada.

**Por qué esta herramienta:**

- Ya estaba disponible en la cuenta institucional, no hubo que contratar ni configurar un servicio nuevo.
- Se integra directamente con la planilla, que es donde quedan las respuestas.
- Los datos y los envíos quedan en la cuenta del CFP, sin depender de un proveedor externo.
- Permite empezar con una plantilla simple y, más adelante, sumar IA generativa sin cambiar la arquitectura.

Sobre el componente de IA: la versión implementada arma el correo con una **plantilla dinámica** que toma el nombre, los cursos y el turno de cada respuesta. El paso siguiente es conectar la **API de Gemini** desde el mismo Apps Script para que redacte el texto con un tono más natural y adaptado a cada persona. La automatización ya funciona sin eso; Gemini mejora la personalización, no la reemplaza.

**Alternativas que se evaluaron:**

- **Mailchimp:** potente para campañas, pero pensado para listas grandes y con costos a partir de cierto volumen. Para una encuesta de una expo es sobredimensionado.
- **ManyChat:** muy bueno para un chatbot de Instagram, pero no resuelve el correo ni el registro en la planilla.
- **Google Forms:** tiene notificación automática, pero obliga a abandonar el diseño y los pasos personalizados que ya se habían construido.

### 4. Beneficios y desafíos

**Beneficios**

- **Respuesta inmediata:** el correo sale en el momento, incluso fuera del horario del CFP.
- **Cero trabajo manual:** nadie tiene que copiar correos de la planilla.
- **Trazabilidad:** cada fila indica si el mail se envió, así se detectan fallas.
- **Mejor experiencia:** la persona siente que su respuesta fue recibida y recibe información de los cursos que eligió.
- **Datos para decidir:** la planilla muestra qué cursos y turnos tienen más interés, información que antes no existía.
- **Bajo costo y escalable:** funciona con las herramientas que el CFP ya tiene y se puede repetir en cada inscripción.

**Desafíos**

- **Configuración inicial:** hay que crear la planilla, autorizar el script, publicarlo como Web App y conectar la URL. Son pasos técnicos que requieren acompañamiento.
- **Identidad del remitente:** el correo sale desde la cuenta que autoriza el script. Si no es la cuenta institucional, conviene aclararlo o usar un `replyTo` correcto.
- **Cuota y spam:** una cuenta común tiene un límite diario de envíos y los primeros correos pueden caer en spam. Hay que cuidar el asunto, el contenido y la frecuencia.
- **Contenido actualizado:** la automatización no piensa por sí sola. Si cambian los cursos, los horarios o la sede, hay que actualizar el texto para no prometer algo que no se cumple.
- **Privacidad:** se reciben correos y teléfonos. El consentimiento tiene que ser claro y la planilla no debería quedar abierta a cualquiera sin necesidad.
- **Mantenimiento:** si se modifica el código, hay que volver a implementar una nueva versión de la Web App; guardar no alcanza.

**Conclusión**

La encuesta ya captaba el interés, pero el circuito quedaba abierto. Con Apps Script y Gmail se cerró sin costo y sin agregar complejidad: el dato entra, se guarda y la persona recibe respuesta en el momento. El desafío principal no es técnico sino de gestión: mantener la información actualizada, cuidar la privacidad y sostener el envío dentro de los límites de la cuenta. La IA generativa aparece como una mejora posible para personalizar los correos, pero el valor principal está en haber automatizado un proceso que antes dependía de trabajo manual.

---

### Anexos

- **Encuesta:** https://califloyd2.github.io/encuesta-cfp402/
- **Planilla de respuestas:** https://docs.google.com/spreadsheets/d/1URdMotQdJAwsQGwSnWJee9FBRDMZ720PCXcKuIxMcDc/edit?usp=sharing
- **Código del proyecto:** https://github.com/califloyd2/encuesta-cfp402
