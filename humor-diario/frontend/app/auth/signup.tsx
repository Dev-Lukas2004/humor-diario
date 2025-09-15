import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    try {
      await axios.post('http://localhost:3000/auth/signup', { name, email, password });
      alert('Cadastro realizado! Faça login.');
      router.push('/auth/login');
    } catch (err) {
      console.error(err);
      alert('Erro ao cadastrar');
    }
  };

  return (
    <View style={{ flex:1, justifyContent:'center', padding:16 }}>
      <Text>Nome</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Nome" style={{ borderWidth:1, marginBottom:12, padding:8 }} />
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={{ borderWidth:1, marginBottom:12, padding:8 }} />
      <Text>Senha</Text>
      <TextInput value={password} onChangeText={setPassword} placeholder="Senha" secureTextEntry style={{ borderWidth:1, marginBottom:12, padding:8 }} />
      <Button title="Cadastrar" onPress={handleSignup} />
      <Text style={{ marginTop:16 }} onPress={() => router.push('/auth/login')}>
        Já tem conta? Faça login
      </Text>
    </View>
  );
}
