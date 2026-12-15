# Deprem İzleyici

BSM447 Mobil Uygulama Geliştirme dönem ödevi. Kandilli Rasathanesi verisiyle Türkiye'de son 24 saatte olan depremleri listeleyen React Native + Expo uygulaması.

| | |
|---|---|
| **Öğrenci No** | G231210045 |
| **İsim Soyisim** | Yunus Emre Tuncer |
| **Konu** | K13 · Deprem İzleyici |
| **Varyant** | d · Son 24 saat |
| **Ek kural** | 4 · Silerken onay |
| **Kalıcı veri** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **API** | https://api.orhanaydogdu.com.tr/deprem/kandilli/live |

## Ekran görüntüleri

<p>
  <img src="docs/liste.png" width="250" alt="Liste ekranı" />
  <img src="docs/detay.png" width="250" alt="Detay ekranı" />
  <img src="docs/kaydedilenler.png" width="250" alt="Kaydedilenler ekranı" />
</p>

## Bağlantılar

- **APK:** [APK'yı indir](https://github.com/yunusemretuncer/bsm447-odev-G231210045/releases/download/v1.0.0/application-fd516eb7-af6e-43e9-98a7-367ac55979b1.apk)
- **Ekran kaydı (≤ 1 dk):** Docs dosyasında bulunuyor indirilerek izleniliyor ekran-kaydı

## Özellikler

- **Liste:** API'den çekilen depremler kodda son 24 saate göre süzülür. Arama büyük/küçük harfe ve Türkçe karakterlere duyarsızdır. Büyüklüğe göre renk (< 3 yeşil, 3–3,9 turuncu, ≥ 4 kırmızı) ve "12 dk önce" biçiminde zaman gösterilir.
- **Detay:** Derinlik, en yakın şehir ve koordinatlar. "Kaydet / Kaydedilenlerden çıkar" düğmesi. Kayıt `route.params` ile alınır.
- **Kaydedilenler:** Kayıtlar AsyncStorage'da tutulur, uygulama kapatılıp açılınca yerinde durur.
- **Ek kural 4:** Kaydedilenlerden çıkarırken "Emin misiniz?" sorulur; "Vazgeç" seçilirse kayıt kalır.
- Yükleniyor göstergesi, bağlantı hatasında mesaj ve "Tekrar dene" düğmesi.

## Proje yapısı

```
App.js                     Bottom Tab (Liste, Kaydedilenler) + Stack (Detay)
screens/ListScreen.js      Veri çekme, süzme, arama
screens/DetailScreen.js    Ayrıntılar, kaydet / çıkar
screens/SavedScreen.js     Kaydedilenler, silerken onay
components/DepremSatiri.js Liste satırı
utils/kayit.js             AsyncStorage işlemleri
utils/tarih.js             Tarih çevirme, son 24 saat, göreli zaman
utils/renk.js              Büyüklüğe göre renk
utils/metin.js             Arama için metin normalleştirme
utils/onay.js              Silme onay penceresi
```

## Çalıştırma

```bash
npm install
npx expo start
```

APK: `eas build -p android --profile preview`