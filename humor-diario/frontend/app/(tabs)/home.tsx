import React from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Usaremos para os ícones

export default function HomeScreen() {
  const userName = "Usuário"; // Você pode substituir por um nome dinâmico do seu estado

  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ThinkLy</Text>
        <View style={styles.profileContainer}>
          <Image 
            source={require('../../assets/profile.png')} // SUBSTITUA pelo caminho do seu avatar
            style={styles.avatar}
          />
          <View>
            <Text style={styles.greeting}>Olá</Text>
            <Text style={styles.userName}>{`{${userName}}`}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* SEÇÃO DE INSIGHTS */}
        <Text style={styles.sectionTitle}>Últimos Insights</Text>

        <TouchableOpacity style={styles.card}>
          <View>
            <Text style={styles.cardTitle}>Produtividade</Text>
            <Text style={styles.cardDate}>Data: 10:30 - 12/08/25</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <View>
            <Text style={styles.cardTitle}>Tecnologia</Text>
            <Text style={styles.cardDate}>Data: 06:23 - 12/08/25</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={24} color="#333" />
        </TouchableOpacity>
      </ScrollView>
              {/* SEÇÃO DE CHAT */}
        <View style={styles.chatContainer}>
          <Text style={styles.chatTitle}>Chat</Text>
          <View style={styles.separator} />
          <Text style={styles.chatSubtitle}>{'Tenha um novo insights a\nqualquer momento'}</Text>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Escreva um tema"
              style={styles.textInput}
              placeholderTextColor="#404040"
            />
            <TouchableOpacity style={styles.sendButton }>
              <Ionicons name="paper-plane-outline" size={24} color="#000000ff" />
            </TouchableOpacity>
          </View>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7', // Um cinza bem claro
  },
  // Cabeçalho
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Conteúdo principal
  scrollContent: {
    padding: 20,
    paddingBottom: 350,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  // Card de Insight
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardDate: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
chatContainer: {
  position: 'absolute', // Para fixar na tela
  bottom: 25,          // Distância do fundo da tela
  left: 20,             // Margem lateral
  right: 20,            // Margem lateral
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: 17,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.01,
  shadowRadius: 1,
  elevation: 3,
},
  chatTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
    separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#DDDCDB',
    alignSelf: 'center', 
    marginVertical: 15,
  },
  chatSubtitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    borderRadius: 30,
    paddingHorizontal: 15,
    borderWidth: 1,   
    borderColor: '#B3B3B3'
  },
  textInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#ffffffff',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});