import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {
  const [pes, setPes] = useState("");
  const [alt, setAlt] = useState("");
  const [res, setRes] = useState("");

  function calciMC() {
    const imc = parseFloat(pes) / ( parseFloat(alt) * parseFloat(alt));

    if (imc < 18.5) {
      setRes("Abaixo do peso ideal");
    } else if (imc < 25) {
      setRes("Peso normal");
    } else if (imc < 30) {
      setRes("Acima do peso ideal");
    } else {
      setRes("Obesidade");
    }
  }
  
  return(
      <View style={styles.container}>
        <Text style={styles.titulo}>Calcular IMC</Text>
        <TextInput
        placeholder="Digite sua altura"
        value={alt}
        onChangeText={setAlt}
        style={styles.input}
        />
        <TextInput
        placeholder="Digite seu peso"
        value={pes}
        onChangeText={setPes}
        style={styles.input}
        />
        <TouchableOpacity style={styles.botao}  onPress={calciMC}>
            <Text>Calcular</Text>
        </TouchableOpacity>
        <Text style={styles.resultado}>{res}</Text>

      </View>
    )
      
}

const styles = StyleSheet.create({
        container: {
          flex: 1,
          justifyContent: "center", // centraliza vertical
          alignItems: "center", // centraliza horizontal
          padding: 20,
          backgroundColor: "#9c84eb",
        },

        titulo: {
          fontSize: 24,
          marginBottom: 20,
          fontWeight: "bold",
          color: "#2e15e5",
        },

        input: {
          width: "100%",
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 8,
          marginBottom: 10,
          borderWidth: 1,
          borderColor: "#3f4ba6",
        },

        botao: {
          width: "100%",
          backgroundColor: "#7166ea",
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
          marginTop: 10,
        },

        textoBotao: {
          color: "#fff",
          fontWeight: "bold",
        },

        resultado: {
          marginTop: 20,
          fontSize: 18,
        }
});     
