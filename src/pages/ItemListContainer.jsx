import { useSearchParams } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import { useProductos } from '../context/ProductosContext';
import ItemList from '../components/productos/ItemList';
import BarraBusqueda from '../components/productos/BarraBusqueda';
import Paginador from '../components/productos/Paginador';
import Cargando from '../components/ui/Cargando';
import MensajeError from '../components/ui/MensajeError';
import Seo from '../components/ui/Seo';
import { normalizar } from '../utils/formato';

const POR_PAGINA = 8;

export default function ItemListContainer() {
  const { productos, cargando, error, cargarProductos } = useProductos();
  // Búsqueda y página viven en la URL: se conservan al volver desde el detalle
  const [parametros, setParametros] = useSearchParams();
  const busqueda = parametros.get('q') || '';

  const termino = normalizar(busqueda);
  const filtrados = productos.filter((p) =>
    normalizar(`${p.nombre} ${p.categoria}`).includes(termino)
  );

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const pagina = Math.min(Math.max(1, Number(parametros.get('pagina')) || 1), totalPaginas);
  const visibles = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const buscar = (texto) => setParametros(texto ? { q: texto } : {}, { replace: true });

  const cambiarPagina = (numero) => {
    setParametros({ ...(busqueda && { q: busqueda }), pagina: String(numero) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Seo titulo="Productos" descripcion="Catálogo de productos de tecnología de TecnoNova." />
      <h1 className="h2 mb-3">Productos</h1>

      {cargando && <Cargando texto="Cargando productos..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={cargarProductos} />}
      {!cargando && !error && (
        <>
          <BarraBusqueda valor={busqueda} onCambio={buscar} />
          {filtrados.length === 0 ? (
            <Alert variant="info">No encontramos productos para tu búsqueda.</Alert>
          ) : (
            <ItemList productos={visibles} />
          )}
          <Paginador paginaActual={pagina} totalPaginas={totalPaginas} onCambio={cambiarPagina} />
        </>
      )}
    </>
  );
}
