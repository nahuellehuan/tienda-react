import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { FaHome } from 'react-icons/fa';
import Seo from '../components/ui/Seo';

export default function NoEncontrado() {
  return (
    <div className="text-center py-5">
      <Seo titulo="Página no encontrada" descripcion="La página que buscás no existe." />
      <h1>404</h1>
      <p>La página que buscás no existe.</p>
      <Button as={Link} to="/">
        <FaHome aria-hidden="true" /> Volver al inicio
      </Button>
    </div>
  );
}
