const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateDeliverableFile(file) {
  if (!file) return { valid: false, error: 'Debe seleccionar un archivo.' };
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: 'Formato no permitido. Solo se aceptan PDF o DOCX.' };
  }
  if (file.size > MAX_SIZE_BYTES) {
    return { valid: false, error: 'El archivo excede el límite máximo de 10 MB.' };
  }
  return { valid: true, error: null };
}