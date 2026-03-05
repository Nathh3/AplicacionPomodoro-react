import { View, Text, StyleSheet, Touchable, TouchableOpacity } from "react-native";

const opciones = ["Pomodoro", "Descanso Corto", "Descanso Largo", "Personalizado"]

interface Props {
    setTime: React.Dispatch <React.SetStateAction<number>>;
    currentTime : number;
    setCurrentTime : React.Dispatch <React.SetStateAction<number>>;
}
export const Header= ({setTime, currentTime, setCurrentTime}: Props) =>  {

    function handlePress(index:number):void{
        if(index === 3){
            setCurrentTime(index);
        }
        else{
            const newTime = (index === 0 ? 25 : (index === 1 ? 5 : 15));
            setCurrentTime(index);
            setTime(newTime * 60);
        }
    }
    return(
        <View style={styles.container}>
            <View style={styles.containerBotones}>
                {
                    opciones.map((item,index) =>(
                        <TouchableOpacity key={index}
                        onPress={()=> handlePress(index)}
                        style ={[
                            styles.itemStyle,
                            currentTime !== index && {borderColor: "transparent"}
                        ]}
                        >
                            <Text style={{fontWeight:"bold"}}>{item}</Text>
                        </TouchableOpacity>

                    ))       
                }

            </View>
        </View>

    ); 
}

const styles = StyleSheet.create({
container: {
    flexDirection : "column",
    alignItems: 'center',
    marginTop: 10,
    marginVertical: 20,
},  
containerBotones: {
    flexDirection : "column",
    justifyContent: "space-between",
    width: "100%"
},
itemStyle: {
    borderWidth:3,
    padding: 5,
    flex: 1,
    marginHorizontal: 5,
    borderRadius:15,
    alignItems: "center",
    borderColor:"white"
}
});