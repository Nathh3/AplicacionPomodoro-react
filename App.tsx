import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Timer } from './Componentes/Timer';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Header } from './Componentes/Header';


const colores = ["#6b2e88", "#a2d9ce", "#106377"]

export default function App() {

  const [time, setTime] = useState(25 * 60);
  const [currentTime, setCurrentTime] = useState(0);

  const [isActive, setIsActive] = useState(false);
  const [isWorking, setIsWorking] = useState(false);

  return (
    <View style={[
      styles.container,
      { backgroundColor: colores[currentTime] }
    ]}>

      <Text style={styles.titulo}>Pomodoro</Text>

      {/* <View>
        <Text>Pomodoro</Text>
        <Text>Descanso Largo </Text>
        <Text>Descanso Corto</Text>
      </View> */}
      <Header
        setTime={setTime}
        currentTime={currentTime}
        setCurrentTime={setCurrentTime}

      />

      {/* <Text style={styles.tiempo}>25:00</Text> */}
      <Timer time={time} />

      <TouchableOpacity onPress={()=> setIsActive(!isActive)}
        style ={styles.boton}>
          <Text style={styles.textBoton}>{isActive ? "STOP" :  "START"}</Text>
        <Text>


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
  }
});
