import Slider from '@react-native-community/slider'

import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Logo from './assets/ChurrascometroApp.png'
import colorThemeDesign from './src/shared/colors'; import { useState } from 'react';
const color = new colorThemeDesign();


export default function App() {

  const [boxResult, setBoxResult] = useState(false)

  const [homem, setHomen] = useState(0)
  const [mulher, setMulher] = useState(0)
  const [result, setResult] = useState({ qtdCarne: 0, qtdLinguica: 0, qtdBebida: 0 })

  function calcular() {
    const carneQtd = (homem * 250.0 + mulher * 150.0) / 1000;
    const lingQtd = (homem * 400.0 + mulher * 300.0) / 1000;
    const bebidaQtd = (homem * 2 + mulher * 1.5);

    setResult({
      qtdCarne: carneQtd.toFixed(2),
      qtdLinguica: lingQtd.toFixed(2),
      qtdBebida: bebidaQtd.toFixed(2),
    })

    setBoxResult(true)
  }

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} />
      <Text style={styles.title}>Churrascômetro</Text>

      <Text style={styles.label}>Homens: {homem}</Text>
      <Slider
        style={styles.slider}
        minimumTrackTintColor={color.laranja}
        maximumTrackTintColor={color.vermelho}
        thumbTintColor={color.laranja}
        minimumValue={0}
        maximumValue={20}
        step={1}
        value={homem}
        onValueChange={(value) => setHomen(value)}
      />

      <Text style={styles.label}>Mulheres: {mulher}</Text>
      <Slider
        style={styles.slider}
        minimumTrackTintColor={color.laranja}
        maximumTrackTintColor={color.vermelho}
        thumbTintColor={color.laranja}
        minimumValue={0}
        maximumValue={20}
        step={1}
        value={mulher}
        onValueChange={(value) => setMulher(value)}
      />

      <Pressable
        style={styles.button}
        onPress={calcular}>
        <Text style={styles.buttonText}>Calcular</Text>
      </Pressable>

      {boxResult && (
        <View style={styles.boxResult}>
        <Text style={styles.result}>Carne: {result.qtdCarne}kg</Text>
        <Text style={styles.result}>Linguiça: {result.qtdLinguica}kg</Text>
        <Text style={styles.result}>Bebida: {result.qtdBebida}kg</Text>
      </View>
      )}

      <StatusBar style='auto' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.fundo,
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 8,
    shadowOffset: 3,
  },
  slider: {
    width: 200,
    height: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  },
  label: {
    fontSize: 18,
    marginTop: 10
  },
  button: {
    width: '50%',
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.amarelo,
    borderRadius: 6
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold'
  },
  boxResult: {
    width: '50%',
    marginTop: 30,
    padding: 15,
    alignItems: 'center',
    backgroundColor: color.cinza,
    borderRadius: 18
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 28
  }
});
