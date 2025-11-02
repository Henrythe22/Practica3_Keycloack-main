// Este archivo intenta leer variables de entorno para facilitar que quien
// clone el repositorio pueda configurar su Keycloak sin modificar código.
// Rellena `.env` usando `.env.example` y no subas tu `.env` al repo.

function getEnv(key: string, fallback = ''): string {
  try {
    // process.env suele estar disponible en la mayoría de bundlers (web/node).
    // En Expo/React Native en ocasiones necesitas configurar variables con
    // otras herramientas; este helper intenta acceder a process.env si existe.
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return String((process as any).env[key]);
    }
  } catch (e) {
    // Ignorar errores de acceso a process
  }
  return fallback;
}

export const Keycloak = {
  host: getEnv('KEYCLOAK_HOST', 'http://localhost:8081'),
  realm: getEnv('KEYCLOAK_REALM', 'test-realm'),
  clientId: getEnv('KEYCLOAK_CLIENT_ID', 'react-client'),

  get tokenEndpoint() {
    return `${this.host}/realms/${this.realm}/protocol/openid-connect/token`;
  },

  get userinfoEndpoint() {
    return `${this.host}/realms/${this.realm}/protocol/openid-connect/userinfo`;
  },

  // Endpoint sugerido para registro. Atención: Keycloak por defecto no expone
  // un endpoint público de "crear usuario" — esto suele requerir el Admin REST API
  // (necesita token de administrador) o un proxy/backend que haga la creación.
  get registrationEndpoint() {
    return `${this.host}/admin/realms/${this.realm}/users`;
  },

  // Para desarrollo local solamente: define KEYCLOAK_ADMIN_TOKEN en tu `.env`
  // si vas a permitir llamadas directas al Admin REST desde el frontend.
  // Recomendado: implementar un proxy seguro en el backend y no exponer tokens.
  adminToken: getEnv('KEYCLOAK_ADMIN_TOKEN', ''),
};

// Nota: en Expo/React Native puede que necesites otra estrategia para inyectar
// variables de entorno (app.config.js, expo-constants o eas). `.env.example`
// sirve como plantilla para quienes clonen el repositorio.
