import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap';
import { FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { mensajeAuth } from '../../utils/erroresAuth';

// Formulario compartido por Login y Registro
export default function FormularioAuth({ esRegistro = false }) {
  const { registrar, iniciarSesion } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [datos, setDatos] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const titulo = esRegistro ? 'Crear cuenta' : 'Iniciar sesión';
  const Icono = esRegistro ? FaUserPlus : FaSignInAlt;
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    if (esRegistro && !datos.nombre.trim()) return setError('El nombre es obligatorio.');
    if (!datos.email.trim()) return setError('El email es obligatorio.');
    if (datos.password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres.');

    setEnviando(true);
    try {
      if (esRegistro) await registrar(datos.nombre.trim(), datos.email.trim(), datos.password);
      else await iniciarSesion(datos.email.trim(), datos.password);
      navigate(location.state?.desde || '/perfil', { replace: true });
    } catch (err) {
      setError(mensajeAuth(err));
      setEnviando(false);
    }
  };

  const campo = (nombre, etiqueta, tipo, autoComplete) => (
    <Form.Group className="mb-3" controlId={nombre}>
      <Form.Label>{etiqueta}</Form.Label>
      <Form.Control type={tipo} name={nombre} value={datos[nombre]} onChange={cambiar} autoComplete={autoComplete} />
    </Form.Group>
  );

  return (
    <Row className="justify-content-center">
      <Col sm={10} md={7} lg={5}>
        <Card body className="shadow-sm">
          <h1 className="h3 mb-3">{titulo}</h1>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form noValidate onSubmit={enviar}>
            {esRegistro && campo('nombre', 'Nombre', 'text', 'name')}
            {campo('email', 'Email', 'email', 'email')}
            {campo('password', 'Contraseña', 'password', esRegistro ? 'new-password' : 'current-password')}
            <Button type="submit" className="w-100" disabled={enviando}>
              {enviando ? <Spinner size="sm" animation="border" /> : <Icono aria-hidden="true" />} {titulo}
            </Button>
          </Form>
          <p className="mt-3 mb-0 text-center">
            {esRegistro ? '¿Ya tenés cuenta? ' : '¿No tenés cuenta? '}
            <Link to={esRegistro ? '/login' : '/registro'} state={location.state}>
              {esRegistro ? 'Ingresá' : 'Registrate'}
            </Link>
          </p>
        </Card>
      </Col>
    </Row>
  );
}
