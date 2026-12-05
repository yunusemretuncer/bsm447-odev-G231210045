import { Alert } from 'react-native';

// Kullanıcı "Çıkar" derse onOnay çalışır; "Vazgeç" derse hiçbir şey olmaz, kayıt kalır.
export const cikarmaOnayi = (onOnay) => {
  Alert.alert(
    'Emin misiniz?',
    'Bu deprem kaydedilenlerden çıkarılacak.',
    [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkar', style: 'destructive', onPress: onOnay },
    ]
  );
};