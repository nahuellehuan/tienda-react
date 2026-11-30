const formateador = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

export const formatearPrecio = (valor) => formateador.format(valor);

// Quita acentos y mayúsculas para que la búsqueda sea más flexible
export const normalizar = (texto = '') =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const usarImagenPorDefecto = (evento) => {
  evento.currentTarget.onerror = null;
  evento.currentTarget.src = '/img/sin-imagen.svg';
};
