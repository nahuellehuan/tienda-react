import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import styled from 'styled-components';
import { FaArrowRight } from 'react-icons/fa';
import Seo from '../components/ui/Seo';

const Portada = styled.section`
  background: linear-gradient(135deg, #4338ca, #7c3aed);
  color: #fff;
  border-radius: 1rem;
  padding: 4rem 1.5rem;
  text-align: center;
`;

export default function Home() {
  return (
    <>
      <Seo titulo="Inicio" descripcion="TecnoNova: tienda online de tecnología y accesorios." />
      <Portada>
        <h1 className="display-5 fw-bold">Bienvenido a TecnoNova</h1>
        <p className="lead">Tecnología y accesorios para estudiar, trabajar y jugar.</p>
        <Button as={Link} to="/productos" variant="light" size="lg">
          Ver productos <FaArrowRight aria-hidden="true" />
        </Button>
      </Portada>
    </>
  );
}
