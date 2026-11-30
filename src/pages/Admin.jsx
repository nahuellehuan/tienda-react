import { useState } from 'react';
import { Alert, Button, Card, Table } from 'react-bootstrap';
import { FaEdit, FaTrash, FaUpload } from 'react-icons/fa';
import { useProductos } from '../context/ProductosContext';
import FormularioProducto from '../components/productos/FormularioProducto';
import ModalConfirmacion from '../components/productos/ModalConfirmacion';
import Cargando from '../components/ui/Cargando';
import MensajeError from '../components/ui/MensajeError';
import Seo from '../components/ui/Seo';
import { formatearPrecio } from '../utils/formato';

export default function Admin() {
  const { productos, cargando, error, origen, cargarProductos, agregar, editar, eliminar, importar } = useProductos();
  const [enEdicion, setEnEdicion] = useState(null);
  const [aEliminar, setAEliminar] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [procesando, setProcesando] = useState(false);

  // Ejecuta una operación contra Firebase y muestra el resultado
  const ejecutar = async (operacion, mensajeOk) => {
    setAviso(null);
    setProcesando(true);
    try {
      await operacion();
      setAviso({ tipo: 'success', texto: mensajeOk });
      return true;
    } catch (e) {
      console.error(e);
      setAviso({ tipo: 'danger', texto: 'No se pudo completar la operación. Revisá la conexión y los permisos de Firebase.' });
      return false;
    } finally {
      setProcesando(false);
    }
  };

  const guardar = async (datos) => {
    const ok = await ejecutar(
      () => (enEdicion ? editar(enEdicion.id, datos) : agregar(datos)),
      enEdicion ? 'Producto actualizado.' : 'Producto agregado.'
    );
    if (ok) setEnEdicion(null);
    return ok;
  };

  const confirmarEliminacion = async () => {
    await ejecutar(() => eliminar(aEliminar.id), 'Producto eliminado.');
    if (enEdicion?.id === aEliminar.id) setEnEdicion(null);
    setAEliminar(null);
  };

  const comenzarEdicion = (producto) => {
    setEnEdicion(producto);
    setAviso(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Con el catálogo local solo se puede importar (no editar)
  const soloLectura = origen === 'local';

  return (
    <>
      <Seo titulo="Gestión de productos" descripcion="Panel privado para administrar el catálogo." />
      <h1 className="h2 mb-3">Gestión de productos</h1>

      {aviso && (
        <Alert variant={aviso.tipo} dismissible onClose={() => setAviso(null)}>{aviso.texto}</Alert>
      )}
      {error && <MensajeError mensaje={error} onReintentar={cargarProductos} />}

      {!cargando && !error && soloLectura && (
        <Alert variant="warning">
          La base de datos está vacía y se muestra productos.json.{' '}
          <Button size="sm" disabled={procesando} onClick={() => ejecutar(importar, 'Catálogo importado a Firebase.')}>
            <FaUpload aria-hidden="true" /> Importar catálogo a Firebase
          </Button>
        </Alert>
      )}

      <Card body className="mb-4 shadow-sm">
        <h2 className="h5">{enEdicion ? `Editar: ${enEdicion.nombre}` : 'Nuevo producto'}</h2>
        <FormularioProducto
          key={enEdicion?.id || 'nuevo'}
          producto={enEdicion}
          onGuardar={guardar}
          onCancelar={() => setEnEdicion(null)}
        />
      </Card>

      {cargando ? (
        <Cargando texto="Actualizando productos..." />
      ) : (
        <Table responsive striped className="align-middle bg-white">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td className="text-capitalize">{p.categoria}</td>
                <td>{formatearPrecio(p.precio)}</td>
                <td>{p.stock}</td>
                <td className="text-nowrap">
                  <Button size="sm" variant="outline-primary" className="me-2" aria-label={`Editar ${p.nombre}`} disabled={soloLectura} onClick={() => comenzarEdicion(p)}>
                    <FaEdit />
                  </Button>
                  <Button size="sm" variant="outline-danger" aria-label={`Eliminar ${p.nombre}`} disabled={soloLectura} onClick={() => setAEliminar(p)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <ModalConfirmacion
        producto={aEliminar}
        procesando={procesando}
        onConfirmar={confirmarEliminacion}
        onCerrar={() => setAEliminar(null)}
      />
    </>
  );
}
