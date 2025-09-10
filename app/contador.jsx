import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Contador() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Contador: {count}</Text>
      <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
        <Text>Incrementar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, marginBottom: 10 },
  button: { padding: 10, borderWidth: 1, borderRadius: 6 },
});
