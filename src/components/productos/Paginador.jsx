import { Pagination } from 'react-bootstrap';

export default function Paginador({ paginaActual, totalPaginas, onCambio }) {
  if (totalPaginas <= 1) return null;

  return (
    <Pagination className="justify-content-center flex-wrap mt-4">
      <Pagination.Prev disabled={paginaActual === 1} onClick={() => onCambio(paginaActual - 1)} />
      {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((numero) => (
        <Pagination.Item key={numero} active={numero === paginaActual} onClick={() => onCambio(numero)}>
          {numero}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={paginaActual === totalPaginas} onClick={() => onCambio(paginaActual + 1)} />
    </Pagination>
  );
}
