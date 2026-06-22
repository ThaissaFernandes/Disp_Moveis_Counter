import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity
} from 'react-native';

import styles from './styles/styles';

export default function App() {
  const [contador1, setContador1] = useState(0);
  const [contador2, setContador2] = useState(0);

  useEffect(() => {
    console.log(`Contador 1 atualizado: ${contador1}`);
  }, [contador1]);

  useEffect(() => {
    console.log(`Contador 2 atualizado: ${contador2}`);
  }, [contador2]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Contadores
      </Text>

      <Text style={styles.texto}>
        Contador 1: {contador1}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => setContador1(contador1 + 1)}
      >
        <Text style={styles.textoBotao}>
          Incrementar Contador 1
        </Text>
      </TouchableOpacity>

      <Text style={styles.texto}>
        Contador 2: {contador2}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => setContador2(contador2 + 1)}
      >
        <Text style={styles.textoBotao}>
          Incrementar Contador 2
        </Text>
      </TouchableOpacity>
    </View>
  );
}