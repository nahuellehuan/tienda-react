const MENSAJES = {
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
  'auth/invalid-email': 'El email no es válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Probá más tarde.',
  'auth/network-request-failed': 'Error de conexión.',
  'auth/operation-not-allowed': 'Falta habilitar Email/Contraseña en Firebase.',
  'auth/sin-configurar': 'Firebase todavía no está configurado (ver README).',
};

export const mensajeAuth = (error) =>
  MENSAJES[error.code || error.message] || 'Ocurrió un error. Intentá de nuevo.';
