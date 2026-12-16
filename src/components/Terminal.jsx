import React, { useState, useEffect, useCallback } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function Terminal({
  sorular = [],
  aktifSoruIndex,
  setAktifSoruIndex,
  hariciGonderim,
  sifreCozuldu,
  onTumSorularDogru
}) {
  const [girdi, setGirdi] = useState('');
  const [loglar, setLoglar] = useState(() => [
    '> SİSTEM TERMİNALİ BAŞLATILDI...',
    sorular[0]
      ? `> [SORU 1/${sorular.length}] ${sorular[0].soru}`
      : '> CEVABI YAZIN.'
  ]);
  const [hataVar, setHataVar] = useState(false);

  const aktifSoru = sorular[aktifSoruIndex];

  const cevabiKontrolEt = useCallback(
    (hamMetin) => {
      if (sifreCozuldu || !aktifSoru) return;

      const temizGirdi = String(hamMetin || '').trim().toUpperCase();
      if (!temizGirdi) {
        soundEngine.hataSesi();
        setHataVar(true);
        setLoglar((prev) => [...prev, '! HATA: Boş cevap gönderilemez.']);
        return;
      }

      if (temizGirdi === aktifSoru.dogruCevap.toUpperCase()) {
        const sonrakiIndex = aktifSoruIndex + 1;
        setGirdi('');
        setHataVar(false);

        if (sonrakiIndex < sorular.length) {
          soundEngine.dogruSesi();
          setAktifSoruIndex(sonrakiIndex);
          setLoglar((prev) => [
            ...prev,
            `> CEVAP (${aktifSoruIndex + 1}/${sorular.length}): "${temizGirdi}"`,
            `✓ SORU ${aktifSoruIndex + 1} DOĞRU! Sıradaki soruya geçiliyor...`,
            `> [SORU ${sonrakiIndex + 1}/${sorular.length}] ${sorular[sonrakiIndex].soru}`
          ]);
        } else {
          soundEngine.kapiAcilmaSesi();
          setLoglar((prev) => [
            ...prev,
            `> CEVAP (${aktifSoruIndex + 1}/${sorular.length}): "${temizGirdi}"`,
            '✓ TÜM SORULAR DOĞRU YANITLANDI! 5 saniye sonra 3. odaya geçiliyor...'
          ]);
          onTumSorularDogru();
        }
      } else {
        soundEngine.hataSesi();
        setHataVar(true);
        setLoglar((prev) => [
          ...prev,
          `> CEVAP (${aktifSoruIndex + 1}/${sorular.length}): "${temizGirdi}"`,
          `✗ YANLIŞ CEVAP: Soru ${aktifSoruIndex + 1}/${sorular.length} için tekrar deneyin.`
        ]);
      }
    },
    [aktifSoru, aktifSoruIndex, onTumSorularDogru, setAktifSoruIndex, sifreCozuldu, sorular]
  );

  useEffect(() => {
    if (hariciGonderim && hariciGonderim.metin) {
      cevabiKontrolEt(hariciGonderim.metin);
    }
  }, [hariciGonderim]);

  const handleSubmit = (e) => {
    e.preventDefault();
    cevabiKontrolEt(girdi);
  };

  return (
    <div className="terminal-pencere">
      <div className="terminal-ust">
        <div className="terminal-noktalar">
          <span />
          <span />
          <span />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <TerminalIcon size={15} />
          <span>
            root@kasa-yolu:~/terminal (Soru{' '}
            {sifreCozuldu ? sorular.length : Math.min(aktifSoruIndex + 1, sorular.length)}/
            {sorular.length})
          </span>
        </div>
        <span>UTF-8</span>
      </div>

      <div className="terminal-govde">
        {!sifreCozuldu && aktifSoru && (
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '8px',
              background: 'rgba(0, 168, 255, 0.1)',
              border: '1px solid var(--accent-cyan)',
              color: 'var(--accent-cyan)',
              fontSize: '0.98rem',
              lineHeight: 1.45
            }}
          >
            <strong>AKTİF SORU ({aktifSoruIndex + 1}/{sorular.length}):</strong>{' '}
            {aktifSoru.soru}
          </div>
        )}

        <div className="terminal-loglar">
          {loglar.map((satir, idx) => (
            <div
              key={`log-${idx}`}
              style={{
                color: satir.startsWith('✓')
                  ? 'var(--status-success)'
                  : satir.startsWith('✗') || satir.startsWith('!')
                  ? '#ff5252'
                  : satir.startsWith('> [SORU')
                  ? 'var(--accent-cyan)'
                  : '#cbd5e1'
              }}
            >
              {satir}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="terminal-form">
          <input
            type="text"
            className="terminal-input"
            value={girdi}
            onChange={(e) => {
              soundEngine.klavyeSesi();
              setGirdi(e.target.value);
              if (hataVar) setHataVar(false);
            }}
            placeholder={
              sifreCozuldu
                ? 'Tüm sorular tamamlandı'
                : `${aktifSoruIndex + 1}. sorunun cevabını yazın...`
            }
            disabled={sifreCozuldu}
            autoFocus
          />
          <button
            type="submit"
            className="btn btn-basari"
            disabled={sifreCozuldu}
          >
            GÖNDER
          </button>
        </form>
      </div>
    </div>
  );
}