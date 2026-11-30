import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Button, Col, Image, Row } from 'react-bootstrap';
import { FaArrowLeft, FaCartPlus, FaMinus, FaPlus } from 'react-icons/fa';
import { useProductos } from '../context/ProductosContext';
import { useCarrito } from '../context/CarritoContext';
import Cargando from '../components/ui/Cargando';
import MensajeError from '../components/ui/MensajeError';
import Seo from '../components/ui/Seo';
import { formatearPrecio, usarImagenPorDefecto } from '../utils/formato';

export default function ProductoDetalle() {
  const { id } = useParams();
  const { productos, cargando, error, cargarProductos } = useProductos();
  const { carrito, addToCart } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  if (cargando) return <Cargando />;
  if (error) return <MensajeError mensaje={error} onReintentar={cargarProductos} />;

  const producto = productos.find((p) => p.id === id);
  if (!producto) return <MensajeError mensaje="El producto no existe." />;

  const enCarrito = carrito.find((item) => item.id === producto.id)?.cantidad || 0;
  const disponible = Math.max(0, producto.stock - enCarrito);
  const elegida = Math.min(cantidad, Math.max(1, disponible));

  const agregar = () => {
    addToCart(producto, elegida);
    setCantidad(1);
    setAgregado(true);
  };

  return (
    <>
      <Seo titulo={producto.nombre} descripcion={producto.descripcion} />
      <Button as={Link} to="/productos" variant="link" className="px-0 mb-3">
        <FaArrowLeft aria-hidden="true" /> Volver al catálogo
      </Button>
      <Row className="g-4">
        <Col md={6}>
          <Image
            src={producto.imagen || '/img/sin-imagen.svg'}
            alt={producto.nombre}
            onError={usarImagenPorDefecto}
            fluid
            rounded
            className="w-100"
          />
        </Col>
        <Col md={6}>
          <h1 className="h2">{producto.nombre}</h1>
          <p className="text-muted text-capitalize">{producto.categoria}</p>
          <p>{producto.descripcion}</p>
          <p className="fs-3 fw-bold">{formatearPrecio(producto.precio)}</p>
          <p>Stock: {producto.stock} {enCarrito > 0 && `(tenés ${enCarrito} en el carrito)`}</p>

          <div className="d-flex align-items-center flex-wrap gap-3">
            <div className="d-flex align-items-center gap-2">
              <Button variant="outline-secondary" aria-label="Restar uno" disabled={elegida <= 1} onClick={() => setCantidad(elegida - 1)}>
                <FaMinus />
              </Button>
              <span className="fs-5">{elegida}</span>
              <Button variant="outline-secondary" aria-label="Sumar uno" disabled={elegida >= disponible} onClick={() => setCantidad(elegida + 1)}>
                <FaPlus />
              </Button>
            </div>
            <Button onClick={agregar} disabled={disponible === 0}>
              <FaCartPlus aria-hidden="true" /> {disponible === 0 ? 'Sin stock disponible' : 'Agregar al carrito'}
            </Button>
          </div>

          {agregado && (
            <Alert variant="success" className="mt-3">
              Producto agregado. <Alert.Link as={Link} to="/carrito">Ver carrito</Alert.Link>
            </Alert>
          )}
        </Col>
      </Row>
    </>
  );
}
