import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Tarjeta = ({ numero, cliente }) => {
  const [colorLetras, setColorLetras] = useState("black");
  const [colorFondo, setColorFondo] = useState("white");

  const cambiarColor = () => {
    setColorFondo(colorFondo === "green" ? "white" : "green");
    setColorLetras(colorLetras === "yellow" ? "black" : "yellow");
  };

  return (
    <Pressable
      style={[styles.tarjeta, { backgroundColor: colorFondo }]}
      onPress={cambiarColor}
    >
      <Text style={{ color: colorLetras }}>
        Numero: {numero} / Cliente: {cliente}
      </Text>
    </Pressable>
  );
};

export default function Tarjetas() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tus tarjetas:</Text>
      <Tarjeta numero={321456} cliente="Franco" />
      <Tarjeta numero={809128} cliente="María" />
      <Tarjeta numero={141677} cliente="Federico" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  tarjeta: { padding: 10, margin: 5, borderWidth: 1, borderRadius: 6 },
});