import { Spinner } from 'react-bootstrap';

export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="text-center py-5" role="status">
      <Spinner animation="border" variant="primary" />
      <p className="mt-2">{texto}</p>
    </div>
  );
}
