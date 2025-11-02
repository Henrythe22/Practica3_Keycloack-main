import { Redirect } from 'expo-router';

// Redirige la raíz de la app a /login para que la pantalla de login sea la primera vista
export default function Index() {
  return <Redirect href="/login" />;
}
