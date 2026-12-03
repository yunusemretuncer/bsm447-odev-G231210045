// API tarihi "2026-12-01 13:42:11" biçiminde ve İstanbul saatinde geliyor.
// Android'deki JS motoru (Hermes) boşluklu bu biçimi güvenilir parse etmiyor,
// bu yüzden ISO biçimine çevirip saat dilimini açıkça ekliyoruz.
// API tarihi "2026-12-01 13:42:11" biçiminde ve İstanbul saatinde geliyor.
export const tarihCevir = (s) => new Date(s.replace(' ', 'T') + '+03:00');

const GUN_MS = 24 * 60 * 60 * 1000;

export const son24Saatte = (s) => Date.now() - tarihCevir(s).getTime() <= GUN_MS;

export const kacZamanOnce = (s) => {
  const dk = Math.floor((Date.now() - tarihCevir(s).getTime()) / 60000);
  if (dk < 1) return 'az önce';
  if (dk < 60) return `${dk} dk önce`;
  const sa = Math.floor(dk / 60);
  if (sa < 24) return `${sa} sa önce`;
  return `${Math.floor(sa / 24)} gün önce`;
};