import { Helmet } from 'react-helmet-async';

export default function Seo({ titulo, descripcion }) {
  return (
    <Helmet>
      <title>{`${titulo} | TecnoNova`}</title>
      <meta name="description" content={descripcion} />
      <meta property="og:title" content={`${titulo} | TecnoNova`} />
      <meta property="og:description" content={descripcion} />
    </Helmet>
  );
}
