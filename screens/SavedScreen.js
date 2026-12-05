import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DepremSatiri from '../components/DepremSatiri';
import { kayitlariGetir, cikar } from '../utils/kayit';
import { cikarmaOnayi } from '../utils/onay';

export default function SavedScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeler bir kez açılıp hafızada kalır; useEffect sadece ilk açılışta çalışır.
  // useFocusEffect ise ekrana her dönüldüğünde çalışır, böylece Detay'da yapılan değişiklik görünür.
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );
  const sil = (id) => {
    cikarmaOnayi(async () => {
      await cikar(id);
      setKayitlar((onceki) => onceki.filter((d) => d.earthquake_id !== id));
    });
  };

  if (kayitlar.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.bos}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => item.earthquake_id}
      renderItem={({ item }) => (
        <View style={styles.satir}>
          <View style={styles.satirIcerik}>
            <DepremSatiri
              deprem={item}
              onPress={() => navigation.navigate('Detay', { deprem: item })}
            />
          </View>
          <Pressable style={styles.silButon} onPress={() => sil(item.earthquake_id)}>
            <Text style={styles.silYazi}>✕</Text>
          </Pressable>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bos: { color: 'gray', fontSize: 16 },
  satir: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff' },
  satirIcerik: { flex: 1 },
  silButon: { paddingHorizontal: 18, paddingVertical: 12 },
  silYazi: { fontSize: 20, color: '#d32f2f' },
});