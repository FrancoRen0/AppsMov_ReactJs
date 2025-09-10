import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Perfil() {
  const [nombre, setNombre] = useState("Franco Reno");
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState("");

  const guardarNombre = () => {
    if (nuevoNombre.trim() !== "") {
      setNombre(nuevoNombre);
    }
    setNuevoNombre("");
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* Nombre actual */}
      <Text style={styles.text}>Nombre: {nombre}</Text>

      {/* Botón cambiar nombre */}
      <Pressable style={styles.button} onPress={() => setModalVisible(true)}>
        <Text>Cambiar nombre</Text>
      </Pressable>

      {/* Modal simple hecho a mano */}
      {modalVisible && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.text}>Ingrese nuevo nombre:</Text>
            <TextInput
              style={styles.input}
              value={nuevoNombre}
              onChangeText={setNuevoNombre}
              placeholder="Nuevo nombre"
            />
            <Pressable style={styles.button} onPress={guardarNombre}>
              <Text>Guardar</Text>
            </Pressable>
            <Pressable
              style={[styles.button, { marginTop: 5 }]}
              onPress={() => setModalVisible(false)}
            >
              <Text>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 10 },
  button: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 5,
  },
  input: {
    borderWidth: 1,
    width: 200,
    padding: 8,
    marginBottom: 10,
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 8,
    width: 250,
    alignItems: "center",
  },
});
