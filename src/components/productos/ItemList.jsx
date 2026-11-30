import { Col, Row } from 'react-bootstrap';
import Item from './Item';

export default function ItemList({ productos }) {
  return (
    <Row xs={1} sm={2} md={3} xl={4} className="g-4">
      {productos.map((producto) => (
        <Col key={producto.id}>
          <Item {...producto} />
        </Col>
      ))}
    </Row>
  );
}
