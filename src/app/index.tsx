import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const [activo, setActivo] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.cajaRoja} />

      <Pressable
        style={[
          styles.cajaCentral,
          activo ? styles.cajaVerde : styles.cajaAzul,
        ]}
        onPress={() => setActivo(!activo)}
      />

      <View style={styles.cajaAmarilla} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  cajaRoja: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
  },

  cajaCentral: {
    width: 100,
    height: 100,
  },

  cajaAzul: {
    backgroundColor: 'blue',
  },

  cajaVerde: {
    backgroundColor: 'green',
  },

  cajaAmarilla: {
    width: 100,
    height: 100,
    backgroundColor: 'yellow',
  },
});