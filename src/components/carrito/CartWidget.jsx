import { Link } from 'react-router-dom';
import { Badge, Nav } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCarrito } from '../../context/CarritoContext';

export default function CartWidget() {
  const { cantidadTotal } = useCarrito();

  return (
    <Nav.Link
      as={Link}
      to="/carrito"
      eventKey="/carrito"
      aria-label={`Carrito: ${cantidadTotal} productos`}
    >
      <FaShoppingCart size={20} aria-hidden="true" />{' '}
      <Badge bg="warning" text="dark" pill>{cantidadTotal}</Badge>
    </Nav.Link>
  );
}
