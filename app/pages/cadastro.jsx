import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  function cadastrar() {
    if (!nome || !email || !senha || !confirmarSenha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return;
    }

    Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
    navigation.navigate('Login');
  }

  return (
    <View style={estilos.container}>
      <Text style={estilos.logo}>💿 BeatFlow</Text>

      <Text style={estilos.subtitulo}>
        Crie sua conta e monte sua coleção
      </Text>

      <TextInput
        style={estilos.input}
        placeholder="Nome"
        placeholderTextColor="#999"
        value={nome}
        onChangeText={setNome}
      />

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

      <TextInput
        style={estilos.input}
        placeholder="Confirmar Senha"
        placeholderTextColor="#999"
        secureTextEntry
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
      />

      <TouchableOpacity
        style={estilos.botao}
        onPress={cadastrar}
      >
        <Text style={estilos.botaoTexto}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={estilos.link}>
          Já possui conta? Entrar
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
    marginBottom: 35,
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