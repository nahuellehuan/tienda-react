import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { firebaseConfigurado } from '../firebase/config';
import * as servicio from '../services/productosService';

const ProductosContext = createContext(null);

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  // 'firebase' = catálogo editable | 'local' = productos.json (solo lectura)
  const [origen, setOrigen] = useState('local');

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const remotos = firebaseConfigurado ? await servicio.obtenerProductosFirebase() : [];
      if (remotos.length > 0) {
        setProductos(remotos);
        setOrigen('firebase');
      } else {
        setProductos(await servicio.obtenerProductosLocales());
        setOrigen('local');
      }
    } catch (e) {
      console.error(e);
      setError('No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  // CRUD: cada operación actualiza Firebase y luego la lista en pantalla
  const agregar = async (datos) => {
    await servicio.crearProducto(datos);
    await cargarProductos();
  };

  const editar = async (id, datos) => {
    await servicio.actualizarProducto(id, datos);
    await cargarProductos();
  };

  const eliminar = async (id) => {
    await servicio.eliminarProducto(id);
    await cargarProductos();
  };

  const importar = async () => {
    await servicio.importarCatalogo();
    await cargarProductos();
  };

  return (
    <ProductosContext.Provider
      value={{ productos, cargando, error, origen, cargarProductos, agregar, editar, eliminar, importar }}
    >
      {children}
    </ProductosContext.Provider>
  );
}

export const useProductos = () => useContext(ProductosContext);
