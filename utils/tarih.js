// API tarihi "2026-12-01 13:42:11" biçiminde ve İstanbul saatinde geliyor.
// Android'deki JS motoru (Hermes) boşluklu bu biçimi güvenilir parse etmiyor,
// bu yüzden ISO biçimine çevirip saat dilimini açıkça ekliyoruz.
export const tarihCevir = (s) => new Date(s.replace(' ', 'T') + '+03:00');

const GUN_MS = 24 * 60 * 60 * 1000;

export const son24Saatte = (s) => Date.now() - tarihCevir(s).getTime() <= GUN_MS;