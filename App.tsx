import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Timer } from './Componentes/Timer';
import { StyleSheet, Text, View } from 'react-native';


const colores = ["#b19835", "#a2d9ce", "#91b0e5"]

export default function App() {

  const [time, setTime]= useState(25*60);
  const [currentTime, setCurrentTime] = useState(0);

  const [isActive, setIsActive] = useState(false);
  const [isWorking, setIsWorking] = useState(false);

  return (
    <View style={styles.container}>

      <Text>Pomodoro</Text>

      <View>
        <Text>Pomodoro</Text>
        <Text>Descanso Largo </Text>
        <Text>Descanso Corto</Text>
      </View>

        {/* <Text style={styles.tiempo}>25:00</Text> */}
        <Timer time = {time} />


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
});
