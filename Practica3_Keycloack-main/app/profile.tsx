// /app/profile.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const { name, email, direccion, telefono } = useLocalSearchParams();
  const router = useRouter();

  const handleLogout = () => {
    router.replace('login'); // Regresa a login y elimina historial
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Perfil de Usuario</Text>
        
        <View style={styles.card}>
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.value}>{name} 👋</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{email}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Dirección:</Text>
          <Text style={styles.value}>{direccion}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Teléfono:</Text>
          <Text style={styles.value}>{telefono}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Cerrar sesión" onPress={handleLogout} color="#d9534f" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  value: {
    fontSize: 18,
    color: '#333',
  },
  buttonContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
});