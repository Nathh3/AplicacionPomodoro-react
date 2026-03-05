import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { Timer } from './Componentes/Timer';
import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { Header } from './Componentes/Header';

const colores = ["#6b2e88", "#a2d9ce", "#106377", "#f58d8d"]

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [tiempoRestante, setTiempoRestante] = useState(25 * 60);
  const [currentTime, setCurrentTime] = useState(0);
  const [estaCorriendo, setEstaCorriendo] = useState(false);
  
  // Estado para el tiempo personalizado
  const [tiempoPersonalizado, setTiempoPersonalizado] = useState("");

  useEffect(() => {
    setTiempoRestante(time);
    setEstaCorriendo(false);
  }, [time]);

  useEffect(() => {
    let intervalo: NodeJS.Timeout;

    if (estaCorriendo && tiempoRestante > 0) {
      intervalo = setInterval(() => {
        setTiempoRestante((segundos) => segundos - 1);
      }, 1000);
    }

    if (tiempoRestante === 0) {
      setEstaCorriendo(false);
    }

    return () => {
      if (intervalo) {
        clearInterval(intervalo);
      }
    };
  }, [estaCorriendo, tiempoRestante]);

  return (
    <View style={[
      styles.container,
      { backgroundColor: colores[currentTime] }
    ]}>

      <Text style={styles.titulo}>Pomodoro</Text>
      
      <Header
        setTime={setTime}
        currentTime={currentTime}
        setCurrentTime={setCurrentTime}
      />

      {/* Input para tiempo personalizado */}
      {currentTime === 3 && (
        <View style={styles.containerInput}>
          <Text style={styles.labelInput}>Minutos:</Text>
          <TextInput
            style={styles.input}
            value={tiempoPersonalizado}
            onChangeText={(texto) => {
              setTiempoPersonalizado(texto);
              const minutos = parseInt(texto);
              if (minutos >= 1 && minutos <= 99) {
                setTime(minutos * 60);
              }
            }}
            keyboardType="numeric"
            placeholder="30"
            placeholderTextColor="#999"
            maxLength={2}
          />
        </View>
      )}

      <Timer time={tiempoRestante} />

      <TouchableOpacity 
        onPress={() => setEstaCorriendo(!estaCorriendo)}
        style={styles.boton}
      >
        <Text style={styles.textBoton}>
          {estaCorriendo ? "PAUSAR" : "INICIAR"}
        </Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8d7188',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tiempo: {
    fontSize: 60,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#226d9e'
  },
  titulo: {
    fontSize: 60,
    fontWeight: 'black'
  },
  boton: {
    marginTop : 20,
    backgroundColor :"#3d095200",
    alignContent: "center",
  },
  textBoton:{
    color: "rgba(44, 15, 27, 0.6)",
    fontSize: 20, 
    fontWeight: "bold"
  },
  containerInput: {
    marginVertical: 15,
    alignItems: 'center',
  },
  labelInput: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    width: 120,
    textAlign: 'center',
    color: '#000',
  }
});
