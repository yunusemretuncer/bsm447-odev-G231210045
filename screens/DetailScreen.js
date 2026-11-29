import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { deprem } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{deprem.title}</Text>
      <Text>Büyüklük: {deprem.mag}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 20, fontWeight: 'bold' },
});