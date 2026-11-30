import { Link } from 'react-router-dom';
import { Alert, Button, Table } from 'react-bootstrap';
import { FaBoxOpen, FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import { useCarrito } from '../context/CarritoContext';
import Seo from '../components/ui/Seo';
import { formatearPrecio } from '../utils/formato';

export default function Carrito() {
  const { carrito, cambiarCantidad, eliminarDelCarrito, vaciarCarrito, precioTotal } = useCarrito();

  return (
    <>
      <Seo titulo="Carrito" descripcion="Productos agregados a tu carrito de compras." />
      <h1 className="h2 mb-3">Tu carrito</h1>

      {carrito.length === 0 ? (
        <Alert variant="info">
          El carrito está vacío.{' '}
          <Alert.Link as={Link} to="/productos"><FaBoxOpen aria-hidden="true" /> Ver productos</Alert.Link>
        </Alert>
      ) : (
        <>
          <Table responsive hover className="align-middle bg-white">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>{formatearPrecio(item.precio)}</td>
                  <td className="text-nowrap">
                    <Button size="sm" variant="outline-secondary" aria-label={`Restar ${item.nombre}`} disabled={item.cantidad <= 1} onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}>
                      <FaMinus />
                    </Button>
                    <span className="mx-2">{item.cantidad}</span>
                    <Button size="sm" variant="outline-secondary" aria-label={`Sumar ${item.nombre}`} disabled={item.cantidad >= item.stock} onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}>
                      <FaPlus />
                    </Button>
                  </td>
                  <td>{formatearPrecio(item.precio * item.cantidad)}</td>
                  <td>
                    <Button size="sm" variant="outline-danger" aria-label={`Eliminar ${item.nombre}`} onClick={() => eliminarDelCarrito(item.id)}>
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <Button variant="outline-danger" onClick={vaciarCarrito}>
              <FaTrash aria-hidden="true" /> Vaciar carrito
            </Button>
            <p className="fs-4 fw-bold mb-0">Total: {formatearPrecio(precioTotal)}</p>
          </div>
        </>
      )}
    </>
  );
}
