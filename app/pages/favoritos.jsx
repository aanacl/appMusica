import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { musicas } from '../dados/musicas';

export default function FavoritosScreen({ navigation }) {
  const favoritas = musicas.filter(item => item.favorito);

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>💿 Meus Favoritos</Text>

      <Text style={estilos.subtitulo}>
        Sua coleção especial de vinis
      </Text>

      <FlatList
        data={favoritas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={estilos.card}
            onPress={() => navigation.navigate('TocandoMusica')}
          >
            <Text style={estilos.nome}>
              ❤️ {item.titulo}
            </Text>

            <Text style={estilos.artista}>
              {item.artista}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B1B',
    padding: 20,
  },

  titulo: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },

  subtitulo: {
    color: '#F5E6CA',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },

  nome: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  artista: {
    color: '#F5E6CA',
    marginTop: 5,
    fontSize: 15,
  },
});