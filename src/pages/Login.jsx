import FormularioAuth from '../components/ui/FormularioAuth';
import Seo from '../components/ui/Seo';

export default function Login() {
  return (
    <>
      <Seo titulo="Iniciar sesión" descripcion="Ingresá a tu cuenta de TecnoNova." />
      <FormularioAuth key="login" />
    </>
  );
}
