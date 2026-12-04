import { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DepremSatiri from '../components/DepremSatiri';
import { kayitlariGetir } from '../utils/kayit';

export default function SavedScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeler bir kez açılıp hafızada kalır; useEffect sadece ilk açılışta çalışır.
  // useFocusEffect ise ekrana her dönüldüğünde çalışır, böylece Detay'da yapılan değişiklik görünür.
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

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
        <DepremSatiri
          deprem={item}
          onPress={() => navigation.navigate('Detay', { deprem: item })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bos: { color: 'gray', fontSize: 16 },
});