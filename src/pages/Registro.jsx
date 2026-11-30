import FormularioAuth from '../components/ui/FormularioAuth';
import Seo from '../components/ui/Seo';

export default function Registro() {
  return (
    <>
      <Seo titulo="Registro" descripcion="Creá tu cuenta en TecnoNova." />
      <FormularioAuth key="registro" esRegistro />
    </>
  );
}
