import { Link } from 'react-router-dom';
import { Button, Card } from 'react-bootstrap';
import { FaTools, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/ui/Seo';

export default function Perfil() {
  const { usuario } = useAuth();

  return (
    <>
      <Seo titulo="Mi perfil" descripcion="Datos de tu cuenta en TecnoNova." />
      <Card body className="text-center shadow-sm">
        <FaUserCircle size={72} aria-hidden="true" />
        <h1 className="h3 mt-3">{usuario.nombre || 'Mi perfil'}</h1>
        <p>{usuario.email}</p>
        <Button as={Link} to="/admin">
          <FaTools aria-hidden="true" /> Gestionar productos
        </Button>
      </Card>
    </>
  );
}
