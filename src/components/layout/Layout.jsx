import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import styled from 'styled-components';
import Header from './Header';
import Footer from './Footer';

const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Contenido = styled.main`
  flex: 1;
  padding: 2rem 0;
`;

export default function Layout() {
  return (
    <Pagina>
      <Header />
      <Contenido>
        <Container>
          <Outlet />
        </Container>
      </Contenido>
      <Footer />
    </Pagina>
  );
}
