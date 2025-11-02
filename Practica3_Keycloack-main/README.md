# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

# ufg-keycloak (Expo + Keycloak)

Proyecto de ejemplo que integra una app Expo/React Native con Keycloak para autenticación. Incluye pantalla de login, perfil y un formulario de registro (demo). Este README explica cómo configurar variables sensibles con `.env`, cómo ejecutar la app y dónde colocar capturas de pantalla.

## Requisitos

- Node.js (recomendado LTS)
- npm (o yarn)
- Expo CLI (se usa `npx expo` en los ejemplos)
- Un servidor Keycloak (local o remoto) con un realm y un cliente configurado

## Instalación y ejecución

1. Instala dependencias:

```powershell
npm install
```

2. Crea un `.env` a partir del `.env.example` y rellena los valores:

```powershell
copy .env.example .env
# Edita .env con tus valores KEYCLOAK_*
```

3. Inicia la app:

```powershell
npm start
```

En la salida verás URLs para abrir en Expo Go, en emulador o en web.

## Configuración de Keycloak (resumen)

- Crea un Realm (p. ej. `ventas-realm`).
- Crea un cliente (p. ej. `react-client`) en `Client settings`:
  - Access Type: public (o confidential según tu flujo)
  - Valid Redirect URIs / Web Origins: agrega las URLs de desarrollo (p. ej. `http://localhost:19006`, `http://localhost:8081`, o la que muestre Expo web).
- En `Client Scopes` / `Mappers` añade los atributos que quieras exponer (p. ej. `phoneNumber`, `direccion`) si necesitas que aparezcan en `userinfo`.

Notas importantes:
- Para pruebas en web debes añadir el origen dev en **Web Origins** para evitar errores CORS.
- La app actual usa llamadas directas a endpoints OpenID Connect y (para registro) al Admin REST API en modo de desarrollo. NO expongas tokens de administrador en el frontend en producción.

## Variables de entorno

Rellena `.env` con los siguientes valores (usa `.env.example` como plantilla):

- KEYCLOAK_HOST (ej. `http://localhost:8081`)
- KEYCLOAK_REALM (ej. `ventas-realm`)
- KEYCLOAK_CLIENT_ID (ej. `react-client`)
- KEYCLOAK_ADMIN_TOKEN (opcional, SOLO para pruebas locales; mejor usar un proxy)

No subas `.env` al repositorio. `.env.example` está incluido como plantilla.

## Registro seguro (recomendado)

En lugar de usar `KEYCLOAK_ADMIN_TOKEN` en el frontend, crea un pequeño servicio backend que:

1. Solicite un token Admin usando `client_credentials` (credenciales seguras).
2. Exponga un endpoint `/api/register` que la app frontend pueda llamar.
3. El backend realiza la llamada al Admin REST y gestiona errores/validación.

## Capturas

![Alt Formulario de Registro](assets/images/fm-register.png)

![Alt Formulario de Login](assets/images/fm-login.png)

![Alt Consulta de Usuarios](assets/images/get-user.png)

---
