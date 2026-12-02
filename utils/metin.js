// Hem API başlığını hem aranan metni aynı biçime getirir:
// küçük harf + Türkçe karakterler ASCII karşılığına.
// Böylece "İstanbul", "istanbul", "ISTANBUL" hepsi eşleşir.
export const normalize = (s) =>
  s
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();