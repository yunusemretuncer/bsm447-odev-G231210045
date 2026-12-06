import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import DepremSatiri from '../components/DepremSatiri';
import { son24Saatte } from '../utils/tarih';
import { normalize } from '../utils/metin';

const API_URL = 'https://api.orhanaydogdu.com.tr/deprem/kandilli/live?limit=100';

export default function ListScreen({ navigation }) {
  const [depremler, setDepremler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  const veriCek = async () => {
    setYukleniyor(true);
    setHata(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Sunucu hatası: ${res.status}`);
      const json = await res.json();
      setDepremler(json.result.filter((d) => son24Saatte(d.date_time)));
    } catch (err) {
      setHata('Bağlantı yok ya da sunucuya ulaşılamadı.');
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    veriCek();
  }, []);

  const aranan = normalize(arama);
  const gosterilen = depremler.filter((d) => normalize(d.title).includes(aranan));

  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.bilgi}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.center}>
        <Text style={styles.hata}>{hata}</Text>
        <Pressable style={styles.buton} onPress={veriCek}>
          <Text style={styles.butonYazi}>Tekrar dene</Text>
        </Pressable>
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
          <DepremSatiri
            deprem={item}
            onPress={() => navigation.navigate('Detay', { deprem: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  bilgi: { color: 'gray' },
  hata: { color: '#d32f2f', fontSize: 16, textAlign: 'center' },
  buton: { backgroundColor: '#1976d2', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10 },
  butonYazi: { color: '#fff', fontWeight: 'bold' },
  input: {
    margin: 12, paddingHorizontal: 12, paddingVertical: 10,
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff',
  },
});