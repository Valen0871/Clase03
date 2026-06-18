import { Text, View } from 'react-native';

export default function Saludo() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text>Hola desde otra pantalla 👋</Text>
    </View>
  );
}