// frontend/auth/login.tsx
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "teste@teste.com" && password === "123456") {
      router.push("/home");
    } else {
      Alert.alert("Erro", "Email ou senha incorretos");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#fff",
      }}
    >
      {/* Logo */}
      <Image
        source={require("../../assets/IconLogin.png")}
        style={{ width: 150, height: 150, marginBottom: 20 }}
        resizeMode="contain"
      />

      {/* Nome da aplicação */}
      <Text style={{ fontSize: 50, fontWeight: "bold", marginBottom: 40 }}>
        ThinkLy
      </Text>

      {/* Título da tela */}
      <Text style={{ fontSize: 35, fontWeight: "bold", marginBottom: 20 }}>
        Login
      </Text>

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        style={{
          width: "100%",
          borderBottomWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginBottom: 20,
        }}
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          width: "100%",
          borderBottomWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          width: "100%",
          backgroundColor: "#000",
          paddingVertical: 15,
          borderRadius: 8,
          alignItems: "center",
          marginBottom: 15,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
          Login
        </Text>
      </TouchableOpacity>

      <Text>
        Não possui conta?{" "}
        <Text
          style={{ color: "#007bff" }}
          onPress={() => router.push("/auth/signup")}
        >
          Criar conta →
        </Text>
      </Text>
    </View>
  );
}
