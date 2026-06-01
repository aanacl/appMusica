import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { musicas } from '../dados/musicas';

export default function HomeScreen({ navigation }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.logo}>🎵 BeatFlow</Text>

      <Text style={estilos.subtitulo}>
        Sua coleção de vinis digitais
      </Text>

      <View style={estilos.destaque}>
        <Text style={estilos.destaqueTitulo}>
          ⭐ Música do Dia
        </Text>

        <Text style={estilos.destaqueMusica}>
          Yellow
        </Text>

        <Text style={estilos.destaqueArtista}>
          Coldplay
        </Text>

        <TouchableOpacity
          style={estilos.botaoPlay}
          onPress={() => navigation.navigate('TocandoMusica')}
        >
          <Text style={estilos.botaoTexto}>
            Ouvir Agora
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={musicas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={estilos.card}
            onPress={() => navigation.navigate('TocandoMusica')}
          >
            <Text style={estilos.nome}>
              🎶 {item.titulo}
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

  logo: {
    color: '#D4AF37',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitulo: {
    color: '#F5E6CA',
    textAlign: 'center',
    marginBottom: 20,
  },

  destaque: {
    backgroundColor: '#2A2A2A',
    borderColor: '#D4AF37',
    borderWidth: 1,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  destaqueTitulo: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: 'bold',
  },

  destaqueMusica: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },

  destaqueArtista: {
    color: '#F5E6CA',
    marginBottom: 15,
  },

  botaoPlay: {
    backgroundColor: '#D4AF37',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  botaoTexto: {
    color: '#1B1B1B',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#2A2A2A',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  nome: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  artista: {
    color: '#F5E6CA',
    marginTop: 5,
  },
});