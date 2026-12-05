import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { kacZamanOnce } from '../utils/tarih';
import { buyuklukRengi } from '../utils/renk';
import { kayitliMi, kaydet, cikar } from '../utils/kayit';
import { cikarmaOnayi } from '../utils/onay';
// Etiket solda, değer sağda: tekrar eden satır yapısı için küçük bir bileşen
function Satir({ etiket, deger }) {
  return (
    <View style={styles.satir}>
      <Text style={styles.etiket}>{etiket}</Text>
      <Text style={styles.deger}>{deger}</Text>
    </View>
  );
}

export default function DetailScreen({ route }) {
  const { deprem } = route.params;

  // GeoJSON sırası [boylam, enlem]. Diziyi ters okumamak için isimli değişkenlere açıyoruz.
  const [boylam, enlem] = deprem.geojson?.coordinates ?? [];
  const enYakinSehir = deprem.location_properties?.closestCity?.name ?? 'Bilinmiyor';

  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca bu deprem daha önce kaydedilmiş mi diye bak
  useEffect(() => {
    kayitliMi(deprem.earthquake_id).then(setKayitli);
  }, [deprem.earthquake_id]);

  const degistir = async () => {
    if (kayitli) {
      cikarmaOnayi(async () => {
        await cikar(deprem.earthquake_id);
        setKayitli(false);
      });
    } else {
      await kaydet(deprem);
      setKayitli(true);
    }
  };

  return (
    
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.badge, { backgroundColor: buyuklukRengi(deprem.mag) }]}>
        <Text style={styles.mag}>{deprem.mag.toFixed(1)}</Text>
      </View>

      <Text style={styles.title}>{deprem.title}</Text>
      <Text style={styles.zaman}>{kacZamanOnce(deprem.date_time)}</Text>

      <View style={styles.kart}>
        <Satir etiket="Tarih" deger={deprem.date_time} />
        <Satir etiket="Derinlik" deger={`${deprem.depth} km`} />
        <Satir etiket="En yakın şehir" deger={enYakinSehir} />
        <Satir etiket="Enlem" deger={enlem != null ? enlem.toFixed(4) : '-'} />
        <Satir etiket="Boylam" deger={boylam != null ? boylam.toFixed(4) : '-'} />
      </View>
      <Pressable
        style={[styles.buton, kayitli && styles.butonKayitli]}
        onPress={degistir}
      >
        <Text style={styles.butonYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center', gap: 8 },
  badge: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center' },
  mag: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  zaman: { color: 'gray' },
  kart: { alignSelf: 'stretch', backgroundColor: '#fff', borderRadius: 12, padding: 8, marginTop: 12 },
  satir: {
    flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd',
  },
  etiket: { color: 'gray' },
  deger: { fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  buton: { alignSelf: 'stretch', backgroundColor: '#1976d2', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 16 },
  butonKayitli: { backgroundColor: '#757575' },
  butonYazi: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});