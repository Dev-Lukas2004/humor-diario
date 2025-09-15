import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

export default function Signup() {
  const router = useRouter();
  // const [name, setName] = useState(''); // REMOVIDO: Estado do nome
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);
  const [isConfirmPasswordSecure, setIsConfirmPasswordSecure] = useState(true);

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }
    
    try {
      // ALTERADO: 'name' foi removido do objeto enviado
      await axios.post('http://192.168.1.13/auth/signup', { email, password });
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        router.push('/login');
      }, 2000);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível realizar o cadastro.');
    }
  };

  const modalStyles = {
    overlay: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', alignItems: 'center' },
    content: { backgroundColor: '#D1FAE5', borderRadius: 12, padding: 25, alignItems: 'center', elevation: 5, width: '80%' },
    text: { marginTop: 15, fontSize: 16, fontWeight: 'bold', color: '#065F46' },
  };

  return (
    <View style={{ flex: 1, justifyContent: "flex-start", alignItems: "center", padding: 20, backgroundColor: "#fff" }}>
      <Image source={require("../../assets/IconLogin.png")} style={{ width: 170, height: 170, marginBottom: 0, transform: [{scaleX: -1}] }} resizeMode="contain" />
      <Text style={{ fontSize: 50, fontWeight: "bold", marginBottom: 60, marginTop: -15 }}>ThinkLy</Text>
      <Text style={{ fontSize: 35, fontWeight: "bold", marginBottom: 10, marginTop: -20 }}>Crie sua conta</Text>

      {/* O campo de Nome foi removido do formulário */}

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ width: "100%", borderBottomWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 20, fontSize: 17 }}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 20 }}>
        <TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry={isPasswordSecure} style={{ flex: 1, padding: 10, fontSize: 17 }} />
        <TouchableOpacity onPress={() => setIsPasswordSecure(!isPasswordSecure)} style={{ padding: 10 }}>
          <Ionicons name={isPasswordSecure ? 'eye-off-outline' : 'eye-outline'} size={24} color="gray" />
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 20 }}>
        <TextInput placeholder="Confirmar senha" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={isConfirmPasswordSecure} style={{ flex: 1, padding: 10, fontSize: 17 }} />
        <TouchableOpacity onPress={() => setIsConfirmPasswordSecure(!isConfirmPasswordSecure)} style={{ padding: 10 }}>
          <Ionicons name={isConfirmPasswordSecure ? 'eye-off-outline' : 'eye-outline'} size={24} color="gray" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleSignup} style={{ width: "100%", backgroundColor: "#000", paddingVertical: 10, borderRadius: 8, alignItems: "center", marginBottom: 15 }}>
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>Criar conta</Text>
      </TouchableOpacity>

      <View style={{ width: '100%', flexDirection: 'row', marginTop: -10 }}>
        <Text style={{ fontSize: 16 }}>Já possui conta?{" "}</Text>
        <Text style={{ color: "#007bff", fontWeight: 'bold', textDecorationLine: 'underline' }} onPress={() => router.push("/login")}>
          Fazer login →
        </Text>
      </View>

      {showSuccessMessage && (
        <View style={modalStyles.overlay}>
          <View style={modalStyles.content}>
            <Ionicons name="checkmark-circle" size={48} color="#059669" />
            <Text style={modalStyles.text}>Conta registrada com sucesso!</Text>
          </View>
        </View>
      )}
    </View>
  );
}