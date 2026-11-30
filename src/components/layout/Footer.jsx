import { Card, Col, Container, Row } from 'react-bootstrap';
import styled from 'styled-components';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaUserCircle } from 'react-icons/fa';

const Pie = styled.footer`
  background: #1e1b4b;
  color: #e0e7ff;
  padding: 2.5rem 0 1rem;
`;

// Datos de integrantes
const equipo = [
  { nombre: 'Nahuel', rol: 'Dirección' },
  { nombre: 'Elizabeth', rol: 'Ventas' },
  { nombre: 'Martin', rol: 'Soporte técnico' },
];

export default function Footer() {
  return (
    <Pie>
      <Container>
        <Row className="gy-4">
          <Col lg={4}>
            <h2 className="h5">TecnoNova</h2>
            <p>Tienda de tecnología y accesorios. Proyecto educativo con datos ficticios.</p>
            <p className="mb-1"><FaMapMarkerAlt aria-hidden="true" /> Buenos Aires, Argentina</p>
            <p className="mb-1"><FaPhone aria-hidden="true" /> (011) 0000-0000</p>
            <p className="mb-1"><FaEnvelope aria-hidden="true" /> contacto@tecnonova.example</p>
          </Col>
          <Col lg={8}>
            <h2 className="h5">Nuestro equipo</h2>
            <Row xs={1} sm={3} className="g-3">
              {equipo.map((persona) => (
                <Col key={persona.nombre}>
                  <Card className="text-center h-100">
                    <Card.Body>
                      <FaUserCircle size={48} aria-hidden="true" />
                      <Card.Title as="h3" className="h6 mt-2">{persona.nombre}</Card.Title>
                      <Card.Text className="text-muted">{persona.rol}</Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
        <hr />
        <p className="text-center small mb-0">© {new Date().getFullYear()} TecnoNova</p>
      </Container>
    </Pie>
  );
}
