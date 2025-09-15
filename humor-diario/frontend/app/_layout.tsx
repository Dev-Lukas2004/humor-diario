import { Stack } from 'expo-router';
import React from 'react';

// A exportação padrão é ESSENCIAL!
export default function RootLayout() {
  return (
    // O Stack navigator é o container para todas as nossas telas.
    <Stack initialRouteName='auth/login'>
      {/* Cada <Stack.Screen> declara uma rota disponível. */}
      {/* O nome "name" corresponde ao nome do arquivo (sem a extensão). */}
      <Stack.Screen name="auth/login" options={{ title: 'Página de Login' }} />
      <Stack.Screen name="auth/signup" options={{ title: 'Página de Cadastro' }} />
      <Stack.Screen name="home" options={{ title: 'Pagina principal' }} />
    </Stack>
  );
}