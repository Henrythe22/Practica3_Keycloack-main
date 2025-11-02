import { Keycloak } from '@/constants/keycloak';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleRegister = async () => {
    setError('');
    setSuccess('');
    try {
      // Payload orientativo: si apuntas al Admin REST API deberás enviar el JSON
      // esperado por Keycloak (y autenticar con token admin). Si apuntes a un
      // proxy/custom endpoint, adapta el body según tu backend.
      const body = {
        username,
        email,
        enabled: true,
        attributes: {
          telefono,
          direccion,
        },
        credentials: [
          {
            type: 'password',
            value: password,
            temporary: false,
          },
        ],
      };

      const resp = await axios.post(Keycloak.registrationEndpoint, body, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${Keycloak.adminToken}`,
        },
      });

      // Muchos endpoints de creación de usuario devuelven 201 CREATED.
      if (resp.status === 201 || resp.status === 200) {
        setSuccess('Registro correcto. Serás redirigido a iniciar sesión.');
        setTimeout(() => router.replace('/login'), 1300);
      } else {
        setSuccess('Registro enviado. Verifica en el servidor.');
      }
    } catch (e) {
      // Mostrar mensaje de error simple y manejar 409 (conflicto: usuario/email ya existe)
      // eslint-disable-next-line no-console
      console.error(e?.response || e);
      const status = e?.response?.status;
      if (status === 409) {
        setError('Usuario o email ya existe. Intenta iniciar sesión o recuperar la cuenta.');
      } else if (status === 401 || status === 403) {
        setError('No autorizado para crear usuarios (token/admin inválido).');
      } else {
        setError(e?.response?.data?.error_description || e?.response?.data || e.message || 'Error al registrar');
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: 'white' }}>
      <Text style={{ fontSize: 26, textAlign: 'center', marginBottom: 20 }}>Registro</Text>

      <TextInput
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, width: '100%' }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, width: '100%' }}
      />

      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, width: '100%' }}
      />

      <TextInput
        placeholder="Teléfono (opcional)"
        value={telefono}
        onChangeText={setTelefono}
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, width: '100%' }}
      />

      <TextInput
        placeholder="Dirección (opcional)"
        value={direccion}
        onChangeText={setDireccion}
        style={{ borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8, width: '100%' }}
      />

      <TouchableOpacity
        style={{ backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, width: '100%' }}
        onPress={handleRegister}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>REGISTRAR</Text>
      </TouchableOpacity>

      {success ? <Text style={{ color: 'green', marginTop: 12 }}>{success}</Text> : null}
      {error ? <Text style={{ color: 'red', marginTop: 12 }}>{String(error)}</Text> : null}

      <TouchableOpacity style={{ marginTop: 16 }} onPress={() => router.push('/login')}>
        <Text style={{ color: '#2196F3' }}>¿Ya tienes cuenta? Inicia sesión</Text>
      </TouchableOpacity>
    </View>
  );
}
