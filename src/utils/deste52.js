export const TAKIMLAR = [
  { id: 'maca', ad: 'Maça', simge: '♠', renk: 'koyu' },
  { id: 'kupa', ad: 'Kupa', simge: '♥', renk: 'kirmizi' },
  { id: 'karo', ad: 'Karo', simge: '♦', renk: 'kirmizi' },
  { id: 'sinek', ad: 'Sinek', simge: '♣', renk: 'koyu' }
];

export const DEGERLER = [
  { kod: 'A', ad: 'As', alternatifler: ['A', 'AS', 'ACE', '1', 'BIR'] },
  { kod: '2', ad: '2', alternatifler: ['2', 'IKI'] },
  { kod: '3', ad: '3', alternatifler: ['3', 'UC'] },
  { kod: '4', ad: '4', alternatifler: ['4', 'DORT'] },
  { kod: '5', ad: '5', alternatifler: ['5', 'BES'] },
  { kod: '6', ad: '6', alternatifler: ['6', 'ALTI'] },
  { kod: '7', ad: '7', alternatifler: ['7', 'YEDI'] },
  { kod: '8', ad: '8', alternatifler: ['8', 'SEKIZ'] },
  { kod: '9', ad: '9', alternatifler: ['9', 'DOKUZ'] },
  { kod: '10', ad: '10', alternatifler: ['10', 'ON'] },
  { kod: 'J', ad: 'Vale', alternatifler: ['J', 'VALE', 'JACK', 'OGLAN'] },
  { kod: 'Q', ad: 'Kız', alternatifler: ['Q', 'KIZ', 'QUEEN', 'DAME', 'DAMA'] },
  { kod: 'K', ad: 'Papaz', alternatifler: ['K', 'PAPAZ', 'KING', 'RUA'] }
];

function turkceNormalize(metin) {
  return String(metin || '')
    .toUpperCase()
    .replace(/İ/g, 'I')
    .replace(/İ/g, 'I')
    .replace(/Ş/g, 'S')
    .replace(/Ğ/g, 'G')
    .replace(/Ü/g, 'U')
    .replace(/Ö/g, 'O')
    .replace(/Ç/g, 'C')
    .replace(/[♠♥♦♣\-_/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const DESTE_52 = TAKIMLAR.flatMap((takim) =>
  DEGERLER.map((deger) => {
    const takimNorm = turkceNormalize(takim.ad);
    const degerNormlar = deger.alternatifler.map((a) => turkceNormalize(a));
    const anahtarlar = new Set([
      `${takimNorm} ${turkceNormalize(deger.kod)}`,
      `${takimNorm} ${turkceNormalize(deger.ad)}`,
      `${turkceNormalize(deger.kod)} ${takimNorm}`,
      `${turkceNormalize(deger.ad)} ${takimNorm}`,
      ...degerNormlar.flatMap((dn) => [`${takimNorm} ${dn}`, `${dn} ${takimNorm}`])
    ]);

    return {
      id: `${takim.id}-${deger.kod}`,
      takimAd: takim.ad,
      simge: takim.simge,
      renk: takim.renk,
      kod: deger.kod,
      degerAd: deger.ad,
      etiket: `${takim.ad} ${deger.ad}`,
      anahtarlar: Array.from(anahtarlar)
    };
  })
);

export function kartBul(girdi) {
  const norm = turkceNormalize(girdi);
  if (!norm) return null;
  return DESTE_52.find((kart) => kart.anahtarlar.includes(norm)) || null;
}