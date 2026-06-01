import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TocandoMusica() {
  return (
    <View style={estilos.container}>

      <Text style={estilos.titulo}>🎵 Tocando Agora</Text>

      <View style={estilos.vinilContainer}>
        <View style={estilos.vinil}>
          <View style={estilos.centroVinil} />
        </View>
      </View>

      <Text style={estilos.musica}>Yellow</Text>
      <Text style={estilos.artista}>Coldplay</Text>

      <TouchableOpacity style={estilos.favorito}>
        <Ionicons name="heart" size={32} color="#D4AF37" />
      </TouchableOpacity>

      <View style={estilos.controles}>
        <Ionicons
          name="play-skip-back"
          size={40}
          color="#D4AF37"
        />

        <Ionicons
          name="play-circle"
          size={80}
          color="#D4AF37"
        />

        <Ionicons
          name="play-skip-forward"
          size={40}
          color="#D4AF37"
        />
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B1B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titulo: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  vinilContainer: {
    marginBottom: 30,
  },

  vinil: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#111',
    borderWidth: 4,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },

  centroVinil: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D4AF37',
  },

  musica: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
  },

  artista: {
    color: '#F5E6CA',
    fontSize: 18,
    marginTop: 8,
    marginBottom: 20,
  },

  favorito: {
    marginBottom: 25,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
});