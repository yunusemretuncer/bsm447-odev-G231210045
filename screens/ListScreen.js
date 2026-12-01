import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { son24Saatte } from '../utils/tarih';

const API_URL = 'https://api.orhanaydogdu.com.tr/deprem/kandilli/live?limit=100';

export default function ListScreen({ navigation }) {
  const [depremler, setDepremler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    const veriCek = async () => {
      try {
        const res = await fetch(API_URL);
        const json = await res.json();
        const filtreli = json.result.filter((d) => son24Saatte(d.date_time));
        setDepremler(filtreli);

        // geçici kontrol, sonra silinecek
        console.log('Gelen:', json.result.length, 'Son 24 saat:', filtreli.length);
        console.log('En eski gelen kayıt:', json.result[json.result.length - 1]?.date_time);
      } catch (err) {
        console.log('Hata:', err);
      } finally {
        setYukleniyor(false);
      }
    };
    veriCek();
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={depremler}
      keyExtractor={(item) => item.earthquake_id}
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          onPress={() => navigation.navigate('Detay', { deprem: item })}
        >
          <Text style={styles.mag}>{item.mag.toFixed(1)}</Text>
          <View style={styles.info}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date_time}</Text>
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12, backgroundColor: '#fff' },
  mag: { fontSize: 22, fontWeight: 'bold', width: 48, textAlign: 'center' },
  info: { flex: 1 },
  title: { fontSize: 15, fontWeight: '600' },
  date: { fontSize: 12, color: 'gray', marginTop: 2 },
});