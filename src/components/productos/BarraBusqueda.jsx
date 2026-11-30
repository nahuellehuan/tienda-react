import { Form, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

export default function BarraBusqueda({ valor, onCambio }) {
  return (
    <InputGroup className="mb-4">
      <InputGroup.Text><FaSearch aria-hidden="true" /></InputGroup.Text>
      <Form.Control
        type="search"
        placeholder="Buscar por nombre o categoría..."
        aria-label="Buscar productos"
        value={valor}
        onChange={(e) => onCambio(e.target.value)}
      />
    </InputGroup>
  );
}
