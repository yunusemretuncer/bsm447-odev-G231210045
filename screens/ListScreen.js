import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) {
  const ornek = { earthquake_id: 'test1', title: 'ÖRNEK - SAKARYA', mag: 3.1 };

  return (
    <View style={styles.container}>
      <Text>Liste ekranı (veri 3. günde gelecek)</Text>
      <Button
        title="Örnek detayı aç"
        onPress={() => navigation.navigate('Detay', { deprem: ornek })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});