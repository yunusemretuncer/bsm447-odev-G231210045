import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

// AsyncStorage sadece metin saklar: diziyi JSON metnine çevirip yazıyoruz, okurken geri çeviriyoruz.
export const kayitlariGetir = async () => {
  const json = await AsyncStorage.getItem(ANAHTAR);
  return json ? JSON.parse(json) : [];
};

const kayitlariYaz = (liste) => AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));

export const kayitliMi = async (id) => {
  const liste = await kayitlariGetir();
  return liste.some((d) => d.earthquake_id === id);
};

export const kaydet = async (deprem) => {
  const liste = await kayitlariGetir();
  if (liste.some((d) => d.earthquake_id === deprem.earthquake_id)) return; // aynı kayıt iki kez eklenmesin
  await kayitlariYaz([deprem, ...liste]); // yeni kayıt en üste
};

export const cikar = async (id) => {
  const liste = await kayitlariGetir();
  await kayitlariYaz(liste.filter((d) => d.earthquake_id !== id));
};