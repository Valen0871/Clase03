import { View, Text, Image, Button } from 'react-native';

export default function Card({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <View
      style={{
        borderWidth: 1,
        padding: 15,
        margin: 10,
        borderRadius: 10,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          marginBottom: 10,
        }}
      >
        {titulo}
      </Text>

      <Image
        source={{
          uri: 'https://reactnative.dev/img/tiny_logo.png',
        }}
        style={{
          width: 50,
          height: 50,
          marginBottom: 10,
        }}
      />

      <Text>{children}</Text>

      <Button
        title="Ver más"
        onPress={() => alert('Botón presionado')}
      />
    </View>
  );
}