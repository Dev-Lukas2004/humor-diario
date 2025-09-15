import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// A exportação padrão é ESSENCIAL!
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela Inicial de Teste</Text>
      
      {/* O componente <Link> é a forma de navegar entre telas. */}
      {/* O href="/profile" aponta para o arquivo `app/profile.tsx`. */}
      <Link href="/profile" style={styles.link}>
        Ir para o Perfil
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  link: {
    fontSize: 18,
    color: 'blue',
  },
});