import { Link } from 'react-router-dom';
import { Button, Card } from 'react-bootstrap';
import styled from 'styled-components';
import { FaEye } from 'react-icons/fa';
import { formatearPrecio, usarImagenPorDefecto } from '../../utils/formato';

const Tarjeta = styled(Card)`
  height: 100%;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 24px rgba(30, 27, 75, 0.18);
  }

  img {
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }
`;

export default function Item({ id, nombre, precio, imagen, categoria }) {
  return (
    <Tarjeta>
      <Card.Img variant="top" src={imagen || '/img/sin-imagen.svg'} alt={nombre} onError={usarImagenPorDefecto} />
      <Card.Body className="d-flex flex-column">
        <small className="text-muted text-capitalize">{categoria}</small>
        <Card.Title as="h2" className="h6">{nombre}</Card.Title>
        <p className="fw-bold fs-5">{formatearPrecio(precio)}</p>
        <Button as={Link} to={`/producto/${id}`} className="mt-auto">
          <FaEye aria-hidden="true" /> Ver detalle
        </Button>
      </Card.Body>
    </Tarjeta>
  );
}
