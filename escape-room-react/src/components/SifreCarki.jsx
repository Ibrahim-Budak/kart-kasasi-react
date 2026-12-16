import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function SifreCarki({
  index,
  mevcutDeger,
  hedefDeger,
  artisMiktari,
  onDegerDegistir,
  kilitAcik
}) {
  const dogruMu = mevcutDeger === hedefDeger;

  const artir = () => {
    if (kilitAcik) return;
    soundEngine.carkSesi();
    const yeniDeger = (mevcutDeger + artisMiktari) % 10;
    onDegerDegistir(index, yeniDeger);
  };

  const azalt = () => {
    if (kilitAcik) return;
    soundEngine.carkSesi();
    const yeniDeger = (((mevcutDeger - artisMiktari) % 10) + 10) % 10;
    onDegerDegistir(index, yeniDeger);
  };

  return (
    <div className={`sifre-carki-kart ${dogruMu ? 'dogru' : ''}`}>
      <div className="cark-etiket">ÇARK #{index + 1}</div>
      <div className="cark-ekran">{mevcutDeger}</div>
      <div className="cark-butonlar">
        <button
          type="button"
          onClick={artir}
          disabled={kilitAcik}
          aria-label={`Çark ${index + 1} Artır`}
        >
          <ChevronUp size={24} />
        </button>
        <button
          type="button"
          onClick={azalt}
          disabled={kilitAcik}
          aria-label={`Çark ${index + 1} Azalt`}
        >
          <ChevronDown size={24} />
        </button>
      </div>
      <div className="cark-artis-bilgi">Adım: ±{artisMiktari}</div>
    </div>
  );
}