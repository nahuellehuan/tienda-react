import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase/config';

const COLECCION = 'productos';

export async function obtenerProductosLocales() {
  const respuesta = await fetch('/data/productos.json');
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al leer productos.json`);
  return respuesta.json();
}

export async function obtenerProductosFirebase() {
  const snapshot = await getDocs(collection(db, COLECCION));
  return snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
}

export async function crearProducto(datos) {
  const referencia = await addDoc(collection(db, COLECCION), datos);
  return { ...datos, id: referencia.id };
}

export async function actualizarProducto(id, datos) {
  await updateDoc(doc(db, COLECCION, id), datos);
  return { ...datos, id };
}

export function eliminarProducto(id) {
  return deleteDoc(doc(db, COLECCION, id));
}

// Carga inicial: copia productos.json a Firestore conservando los ids
export async function importarCatalogo() {
  const productos = await obtenerProductosLocales();
  const lote = writeBatch(db);
  productos.forEach(({ id, ...datos }) => lote.set(doc(db, COLECCION, id), datos));
  await lote.commit();
}
