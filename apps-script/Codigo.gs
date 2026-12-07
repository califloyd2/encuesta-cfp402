/**
 * Encuesta "¿Qué querés estudiar en 2027?" · CFP N.º 402 de Luján
 *
 * Recibe el POST del formulario, guarda la respuesta en la planilla
 * y manda un correo de agradecimiento desde la cuenta que autoriza el script.
 *
 * Antes de publicar: ejecutar probarCorreo() con un correo propio.
 */

// ====== CONFIGURACIÓN ======
const SHEET_NAME = 'Respuestas';
const FROM_NAME  = 'CFP 402 Luján';
const REPLY_TO   = 'cfp402lujan@gmail.com';
const ASUNTO     = '¡Gracias por anotarte! · CFP 402 Luján';
// ===========================

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const { sh, row } = guardarRespuesta(d);

    let estado = 'no';
    try {
      enviarAgradecimiento(d);
      estado = 'sí';
    } catch (err) {
      console.error('Error al enviar el correo: ' + err);
      estado = 'error';
    }

    sh.getRange(row, 11).setValue(estado);
    return json({ ok: true, mail: estado });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: String(err) });
  }
}

// Sirve para abrir la URL en el navegador y ver que está viva
function doGet() {
  return json({ ok: true, mensaje: 'Web App de la encuesta funcionando' });
}

function guardarRespuesta(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);

  if (sh.getLastRow() === 0) {
    sh.appendRow([
      'Fecha', 'Nombre', 'Localidad', 'Cursos', 'Turno',
      'Cómo se enteró', 'Correo', 'WhatsApp', 'Consentimiento',
      'Origen', 'Mail enviado'
    ]);
    sh.getRange(1, 1, 1, 11).setFontWeight('bold');
    sh.setFrozenRows(1);
  }

  sh.appendRow([
    new Date(),
    d.nombre || '',
    d.localidad || '',
    d.cursos || '',
    d.turno || '',
    d.como_se_entero || '',
    d.email || '',
    d.whatsapp || '',
    d.consentimiento ? 'sí' : 'no',
    d.origen || '',
    'pendiente'
  ]);

  return { sh: sh, row: sh.getLastRow() };
}

function enviarAgradecimiento(d) {
  if (!d || !d.email) return;

  const nombre = (d.nombre || '').trim() || 'hola';
  const cursos = (d.cursos || '').trim();
  const turno = (d.turno || '').trim();

  const listaCursos = cursos
    ? cursos.split(',').map(c => c.trim()).filter(Boolean)
    : [];

  const texto =
    'Hola ' + nombre + ':\n\n' +
    'Gracias por anotarte en la lista de interesados del CFP 402 de Luján.\n\n' +
    (listaCursos.length ? 'Registramos tu interés en:\n' + listaCursos.map(c => '- ' + c).join('\n') + '\n\n' : '') +
    (turno ? 'Turno preferido: ' + turno + '\n\n' : '') +
    'Cuando se confirme la inscripción 2027 te vamos a escribir a este correo.\n\n' +
    'Sede: Lavalle 416, Luján, Buenos Aires.\n' +
    'Instagram: @cfp_402_lujan\n\n' +
    'Equipo del CFP N.º 402';

  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#222;line-height:1.55;max-width:560px">' +
      '<p>Hola ' + escapar(nombre) + ':</p>' +
      '<p>Gracias por anotarte en la lista de interesados del CFP 402 de Luján.</p>' +
      (listaCursos.length
        ? '<p style="margin-bottom:4px">Registramos tu interés en:</p><ul>' +
          listaCursos.map(c => '<li>' + escapar(c) + '</li>').join('') + '</ul>'
        : '') +
      (turno ? '<p>Turno preferido: <b>' + escapar(turno) + '</b></p>' : '') +
      '<p>Cuando se confirme la inscripción 2027 te vamos a escribir a este correo.</p>' +
      '<p style="margin-top:24px">Sede: Lavalle 416, Luján, Buenos Aires.<br>' +
      'Instagram: <a href="https://www.instagram.com/cfp_402_lujan/">@cfp_402_lujan</a></p>' +
      '<p>Equipo del CFP N.º 402</p>' +
    '</div>';

  MailApp.sendEmail({
    to: d.email,
    subject: ASUNTO,
    body: texto,
    htmlBody: html,
    name: FROM_NAME,
    replyTo: REPLY_TO
  });
}

function escapar(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function json(o) {
  return ContentService
    .createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}

// ====== PRUEBA ======
// Cambiar el correo por uno propio y ejecutar esta función desde el editor.
function probarCorreo() {
  enviarAgradecimiento({
    nombre: 'Prueba',
    email: 'PONER_UN_CORREO_DE_PRUEBA',
    cursos: 'Marketing y venta digital, Barbería y manicuría',
    turno: 'Tarde (13 a 17)'
  });
  Logger.log('Quedan ' + MailApp.getRemainingDailyQuota() + ' correos hoy');
}
