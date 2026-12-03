// Konu kartındaki kural: < 3 yeşil, 3–3,9 turuncu, ≥ 4 kırmızı
export const buyuklukRengi = (mag) => {
  if (mag >= 4) return '#d32f2f';
  if (mag >= 3) return '#f57c00';
  return '#388e3c';
};