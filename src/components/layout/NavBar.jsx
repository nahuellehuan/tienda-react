import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Nav } from 'react-bootstrap';
import { FaBoxOpen, FaHome, FaSignInAlt, FaSignOutAlt, FaTools, FaUser } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import CartWidget from '../carrito/CartWidget';

export default function NavBar() {
  const { usuario, cerrarSesion } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const salir = async () => {
    await cerrarSesion();
    navigate('/');
  };

  const enlace = (ruta, Icono, texto) => (
    <Nav.Link as={Link} to={ruta} eventKey={ruta} active={pathname === ruta}>
      <Icono aria-hidden="true" /> {texto}
    </Nav.Link>
  );

  return (
    <Nav className="w-100 align-items-lg-center gap-lg-2">
      {enlace('/', FaHome, 'Inicio')}
      {enlace('/productos', FaBoxOpen, 'Productos')}
      {usuario && enlace('/admin', FaTools, 'Gestión')}
      <div className="ms-lg-auto d-flex flex-column flex-lg-row align-items-lg-center gap-lg-2">
        {usuario ? (
          <>
            {enlace('/perfil', FaUser, usuario.nombre || 'Mi perfil')}
            <Button variant="outline-light" size="sm" onClick={salir} className="align-self-start">
              <FaSignOutAlt aria-hidden="true" /> Salir
            </Button>
          </>
        ) : (
          enlace('/login', FaSignInAlt, 'Ingresar')
        )}
        <CartWidget />
      </div>
    </Nav>
  );
}
