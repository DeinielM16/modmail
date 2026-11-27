/**
 * Google Apps Script que recibe el formulario y guarda cada registro como una fila (lead)
 * en la hoja "Promotores" de tu Google Sheet.
 */
const SHEET_NAME = "Promotores";
const HEADERS = ["Fecha", "Nombre y Apellido", "Celular", "Correo", "Ciudad", "Universidad",
                 "Código de promotor", "Tipo de promotor", "Aceptó condiciones", "Estado", "Notas"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    const p = e.parameter;
    const codigo = (p.codigo || "").toUpperCase();
    // Marca códigos repetidos para que lo veas de inmediato
    const existentes = sh.getLastRow() > 1
      ? sh.getRange(2, 7, sh.getLastRow() - 1, 1).getValues().flat() : [];
    const estado = existentes.indexOf(codigo) >= 0 ? "CÓDIGO REPETIDO" : "Nuevo";
    sh.getRange(sh.getLastRow() + 1, 3).setNumberFormat("@");   // celular como texto (conserva el +)
    sh.appendRow([new Date(), p.nombre, p.celular, p.correo, p.ciudad, p.universidad,
                  codigo, p.tipo || "", p.acepto_condiciones || "", estado, ""]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
