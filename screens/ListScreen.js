import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { son24Saatte, kacZamanOnce } from '../utils/tarih';
import { buyuklukRengi } from '../utils/renk';
import { normalize } from '../utils/metin';

const API_URL = 'https://api.orhanaydogdu.com.tr/deprem/kandilli/live?limit=100';

export default function ListScreen({ navigation }) {
  const [depremler, setDepremler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [arama, setArama] = useState('');

  useEffect(() => {
    const veriCek = async () => {
      try {
        const res = await fetch(API_URL);
        const json = await res.json();
        setDepremler(json.result.filter((d) => son24Saatte(d.date_time)));
      } catch (err) {
        console.log('Hata:', err);
      } finally {
        setYukleniyor(false);
      }
    };
    veriCek();
  }, []);

  // Asıl veri (depremler) bozulmaz; ekranda gösterilen her render'da süzülür.
  const aranan = normalize(arama);
  const gosterilen = depremler.filter((d) => normalize(d.title).includes(aranan));

  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Yer ara (ör. Balıkesir)"
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />
      <FlatList
        data={gosterilen}
        keyExtractor={(item) => item.earthquake_id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
        <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { deprem: item })}
          >
            <View style={[styles.badge, { backgroundColor: buyuklukRengi(item.mag) }]}>
              <Text style={styles.mag}>{item.mag.toFixed(1)}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{kacZamanOnce(item.date_time)}</Text>
            </View>
        </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  input: {
    margin: 12, paddingHorizontal: 12, paddingVertical: 10,
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff',
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12, backgroundColor: '#fff' },
  badge: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  mag: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  info: { flex: 1 },
  title: { fontSize: 15, fontWeight: '600' },
  date: { fontSize: 12, color: 'gray', marginTop: 2 },
});