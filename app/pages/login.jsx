import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    navigation.navigate('Principal');
  }

  return (
    <View style={estilos.container}>
      <Text style={estilos.logo}>🎵 BeatFlow</Text>

      <Text style={estilos.subtitulo}>
        Sua coleção de vinis digitais
      </Text>

      <TextInput
        style={estilos.input}
        placeholder="E-mail"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={estilos.input}
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={estilos.botao}
        onPress={entrar}
      >
        <Text style={estilos.botaoTexto}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={estilos.link}>
          Não possui conta? Cadastre-se
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B1B',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#D4AF37',
    textAlign: 'center',
  },

  subtitulo: {
    color: '#F5E6CA',
    textAlign: 'center',
    marginBottom: 40,
    marginTop: 5,
  },

  input: {
    backgroundColor: '#2A2A2A',
    color: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },

  botao: {
    backgroundColor: '#D4AF37',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoTexto: {
    color: '#1B1B1B',
    fontWeight: 'bold',
    fontSize: 16,
  },

  link: {
    color: '#D4AF37',
    textAlign: 'center',
    marginTop: 20,
    fontWeight: 'bold',
  },
});