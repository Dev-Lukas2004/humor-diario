// _layout.tsx (na raiz do frontend)
import { Slot, Redirect } from "expo-router";

// aqui futuramente você pega o estado do usuário (ex: contexto, zustand, asyncStorage)
const isLoggedIn = false;

export default function RootLayout() {
  if (!isLoggedIn) {
    return <Redirect href="/auth/login" />;
  }

  return <Slot />;
}
