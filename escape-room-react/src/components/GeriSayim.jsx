import React, { useEffect } from 'react';
import { soundEngine } from '../utils/soundEngine';

export default function GeriSayim({
  aktif,
  kalanSaniye,
  setKalanSaniye,
  onTamamlandi
}) {
  useEffect(() => {
    if (!aktif) return;

    const timerId = setInterval(() => {
      setKalanSaniye((onceki) => {
        if (onceki <= 1) {
          clearInterval(timerId);
          onTamamlandi();
          return 0;
        }
        soundEngine.geriSayimSesi();
        return onceki - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [aktif, setKalanSaniye, onTamamlandi]);

  return (
    <div className="geri-sayim-kutu">
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-secondary)',
          marginBottom: '0.4rem'
        }}
      >
        {aktif
          ? 'GÜVENLİK PROTOKOLÜ DEVRE DIŞI BIRAKILIYOR...'
          : kalanSaniye === 0
          ? 'DURUM'
          : 'ZAMANLAYICI BEKLEMEDE'}
      </div>
      <div className="geri-sayim-rakam">
        {kalanSaniye > 0 ? kalanSaniye : 'KİLİT AÇILDI'}
      </div>
    </div>
  );
}