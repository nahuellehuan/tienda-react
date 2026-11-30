import { useState } from 'react';
import { Button, Col, Form, Row, Spinner } from 'react-bootstrap';
import { FaSave, FaTimes } from 'react-icons/fa';

const VACIO = { nombre: '', categoria: '', precio: '', stock: '', descripcion: '', imagen: '' };

function validar(datos) {
  const errores = {};
  if (!datos.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  if (!datos.categoria.trim()) errores.categoria = 'La categoría es obligatoria.';
  if (!(Number(datos.precio) > 0)) errores.precio = 'El precio debe ser mayor a 0.';
  if (datos.stock === '' || !Number.isInteger(Number(datos.stock)) || Number(datos.stock) < 0) {
    errores.stock = 'El stock debe ser un número entero, 0 o más.';
  }
  if (datos.descripcion.trim().length < 10) {
    errores.descripcion = 'La descripción debe tener al menos 10 caracteres.';
  }
  return errores;
}

export default function FormularioProducto({ producto, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState({ ...VACIO, ...producto });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setGuardando(true);
    const guardado = await onGuardar({
      nombre: datos.nombre.trim(),
      categoria: datos.categoria.trim().toLowerCase(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      descripcion: datos.descripcion.trim(),
      imagen: datos.imagen.trim() || '/img/sin-imagen.svg',
    });
    setGuardando(false);
    if (guardado && !producto) setDatos(VACIO);
  };

  const campo = (nombre, etiqueta, extra = {}, columnas = 6) => (
    <Col md={columnas}>
      <Form.Group controlId={nombre}>
        <Form.Label>{etiqueta}</Form.Label>
        <Form.Control
          name={nombre}
          value={datos[nombre]}
          onChange={cambiar}
          isInvalid={Boolean(errores[nombre])}
          {...extra}
        />
        <Form.Control.Feedback type="invalid">{errores[nombre]}</Form.Control.Feedback>
      </Form.Group>
    </Col>
  );

  return (
    <Form noValidate onSubmit={enviar}>
      <Row className="g-3">
        {campo('nombre', 'Nombre')}
        {campo('categoria', 'Categoría')}
        {campo('precio', 'Precio', { type: 'number', min: 0, step: 'any' })}
        {campo('stock', 'Stock', { type: 'number', min: 0, step: 1 })}
        {campo('descripcion', 'Descripción', { as: 'textarea', rows: 3 }, 12)}
        {campo('imagen', 'URL de la imagen (opcional)', {}, 12)}
      </Row>
      <div className="mt-3 d-flex gap-2">
        <Button type="submit" disabled={guardando}>
          {guardando ? <Spinner size="sm" animation="border" /> : <FaSave aria-hidden="true" />}{' '}
          {producto ? 'Guardar cambios' : 'Agregar producto'}
        </Button>
        {producto && (
          <Button variant="outline-secondary" onClick={onCancelar}>
            <FaTimes aria-hidden="true" /> Cancelar
          </Button>
        )}
      </div>
    </Form>
  );
}
