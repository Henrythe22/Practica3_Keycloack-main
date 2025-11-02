// /app/login.tsx
import { Keycloak } from '@/constants/keycloak';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        Keycloak.tokenEndpoint,
        new URLSearchParams({
          client_id: Keycloak.clientId,
          grant_type: 'password',
          scope: 'openid',
          username,
          password,
        }),
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        }
      );

      const { access_token } = res.data;
      const profile = await axios.get(Keycloak.userinfoEndpoint, {
        headers: { Authorization: `Bearer ${access_token}` },
      });

      // Extraer atributos comunes (soporte para userinfo y atributos mapeados)
      const attrs = profile.data.attributes || {};
      const telefono =
        profile.data.telefono ||
        profile.data.phone ||
        profile.data.phone_number ||
        profile.data.phoneNumber ||
        attrs.telefono ||
        attrs.phone ||
        attrs.phoneNumber ||
        null;
      const direccion =
        profile.data.direccion ||
        profile.data.address ||
        attrs.direccion ||
        attrs.address ||
        null;

      // Guardamos token y datos de usuario en memoria local (opcional: AsyncStorage)
      // Normalizamos valores a strings para pasarlos en la URL
      const qs = new URLSearchParams({
        name: profile.data.given_name ?? '',
        email: profile.data.email ?? '',
        direccion: direccion ?? '',
        telefono: telefono ?? '',
        token: access_token ?? '',
      }).toString();

      // DEBUG: imprimir params antes de navegar
      // eslint-disable-next-line no-console
      console.log('navegando a /profile con', Object.fromEntries(new URLSearchParams(qs)));

      // Usamos replace para evitar duplicar la pantalla en el historial
      router.replace(`/profile?${qs}`);
    } catch (err) {
      setError(err.message || 'Error desconocido');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: 'white' }}>

      <Text style={{ fontSize: 26, textAlign: 'center', marginBottom: 20 }}>
        Iniciar sesión
      </Text>

      <TextInput
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8 }}
      />

      <TouchableOpacity
        style={{ backgroundColor: '#2196F3', padding: 12, borderRadius: 8 }}
        onPress={handleLogin}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>
          ENTRAR
        </Text>
      </TouchableOpacity>

      {error ? <Text style={{ color: 'red', marginTop: 20 }}>{error}</Text> : null}
    </View>
  );
}

