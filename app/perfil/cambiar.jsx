import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function CambiarNombre() {
  const [nuevoNombre, setNuevoNombre] = useState("");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ingrese nuevo nombre:</Text>
      <TextInput
        style={styles.input}
        value={nuevoNombre}
        onChangeText={setNuevoNombre}
        placeholder="Nuevo nombre"
      />
      <Pressable
        style={styles.button}
        onPress={() => {
         
          router.back(); 
        }}
      >
        <Text>Guardar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 10 },
  input: { borderWidth: 1, width: 200, padding: 8, marginBottom: 15 },
  button: { padding: 10, borderWidth: 1, borderRadius: 6 },
});
