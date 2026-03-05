import { View, Text, StyleSheet } from "react-native";

interface Props {
    time: number;
}

export const Timer = ({ time }: Props) => {
    const minutos = Math.floor(time / 60);
    const segundos = time % 60;
    const minutosTexto = minutos.toString().padStart(2, '0');
    const segundosTexto = segundos.toString().padStart(2, '0');

    return (
        <View style={styles.container}>
            <Text style={styles.time}>
                {minutosTexto}:{segundosTexto}
            </Text>
        </View>
    );
};


const styles = StyleSheet.create({
container: {
    
    backgroundColor: '#020202',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
    marginBottom: 20,
    borderRadius: 50,
},  
time: {
    fontSize: 60,
    fontWeight: "bold",
    color: 'rgba(26, 116, 158, 0.75)',
    textAlign: "center"
}
});