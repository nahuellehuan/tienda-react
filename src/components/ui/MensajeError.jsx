import { Alert, Button } from 'react-bootstrap';
import { FaExclamationTriangle, FaRedo } from 'react-icons/fa';

export default function MensajeError({ mensaje, onReintentar }) {
  return (
    <Alert variant="danger">
      <FaExclamationTriangle aria-hidden="true" /> {mensaje}
      {onReintentar && (
        <Button variant="outline-danger" size="sm" className="ms-3" onClick={onReintentar}>
          <FaRedo aria-hidden="true" /> Reintentar
        </Button>
      )}
    </Alert>
  );
}
