import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { kacZamanOnce } from '../utils/tarih';
import { buyuklukRengi } from '../utils/renk';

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
});