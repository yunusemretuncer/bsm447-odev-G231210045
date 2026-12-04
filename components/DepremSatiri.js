import { View, Text, Pressable, StyleSheet } from 'react-native';
import { kacZamanOnce } from '../utils/tarih';
import { buyuklukRengi } from '../utils/renk';

export default function DepremSatiri({ deprem, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={[styles.badge, { backgroundColor: buyuklukRengi(deprem.mag) }]}>
        <Text style={styles.mag}>{deprem.mag.toFixed(1)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>{deprem.title}</Text>
        <Text style={styles.date}>{kacZamanOnce(deprem.date_time)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12, backgroundColor: '#fff' },
  badge: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  mag: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  info: { flex: 1 },
  title: { fontSize: 15, fontWeight: '600' },
  date: { fontSize: 12, color: 'gray', marginTop: 2 },
});