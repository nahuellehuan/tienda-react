import { Link } from 'react-router-dom';
import { Container, Navbar } from 'react-bootstrap';
import styled from 'styled-components';
import { FaBolt } from 'react-icons/fa';
import NavBar from './NavBar';

const Barra = styled.header`
  background: #1e1b4b;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

export default function Header() {
  return (
    <Barra>
      <Navbar variant="dark" expand="lg" collapseOnSelect>
        <Container>
          <Navbar.Brand as={Link} to="/">
            <FaBolt aria-hidden="true" /> TecnoNova
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="menu-principal" aria-label="Abrir menú" />
          <Navbar.Collapse id="menu-principal">
            <NavBar />
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </Barra>
  );
}
