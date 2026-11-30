import { Button, Modal } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';

export default function ModalConfirmacion({ producto, procesando, onConfirmar, onCerrar }) {
  return (
    <Modal show={Boolean(producto)} onHide={onCerrar} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirmar eliminación</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        ¿Seguro que querés eliminar <strong>{producto?.nombre}</strong>? Esta acción no se puede deshacer.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCerrar} disabled={procesando}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirmar} disabled={procesando}>
          <FaTrash aria-hidden="true" /> {procesando ? 'Eliminando...' : 'Eliminar'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
