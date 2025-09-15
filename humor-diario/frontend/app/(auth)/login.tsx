// frontend/auth/login.tsx
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons'; // ADICIONADO: Importação do ícone

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // ADICIONADO: Estado para controlar a visibilidade da senha
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const handleLogin = () => {
    if (email === "teste@teste.com" && password === "123456") {
      router.push("/home");
    } else {
      Alert.alert("Erro", "Email ou senha incorretos");
    }
  };

  // ADICIONADO: Função para alternar a visibilidade
  const toggleSecureEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#fff",
      }}
    >
      {/* Logo */}
      <Image
        source={require("../../assets/IconLogin.png")}
        style={{ width: 170, height: 170, marginBottom: 0, transform: [{scaleX: -1}] }}
        resizeMode="contain"
      />

      {/* Nome da aplicação */}
      <Text style={{ fontSize: 50, fontWeight: "bold", marginBottom: 60, marginTop: -15 }}>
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
          fontSize: 17,
        }}
      />

      {/* ATUALIZADO: Campo de senha com o ícone */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        borderBottomWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
      }}>
        <TextInput
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secureTextEntry} // Agora é controlado pelo estado
          style={{
            flex: 1,
            padding: 10,
            fontSize: 17,
          }}
        />
        <TouchableOpacity onPress={toggleSecureEntry} style={{ padding: 10 }}>
          <Ionicons 
            name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'} 
            size={24} 
            color="gray" 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          width: "100%",
          backgroundColor: "#000",
          paddingVertical: 10,
          borderRadius: 8,
          alignItems: "center",
          marginBottom: 15,
          marginTop: 1,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
          Login
        </Text>
      </TouchableOpacity>

      {/* TEXTO DE CADASTRO CORRIGIDO */}
      <View style={{ width: '100%', flexDirection: 'row', marginTop: -10 }}>
        <Text style={{ fontSize: 16 }}>
          Não possui conta?{" "}
          <Text
            style={{ 
              color: "#007bff", 
              fontWeight: 'bold',
              textDecorationLine: 'underline' 
            }}
            onPress={() => router.push("/signup")}
          >
            Criar conta →
          </Text>
        </Text>
      </View>
    </View>
  );
}