import React from 'react';
import { Lock, Unlock, RotateCcw, RotateCw, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function DisliMekanigi({
  disliler,
  onDondur,
  tumHizali
}) {
  const handleDondur = (id, delta) => {
    soundEngine.carkSesi();
    onDondur(id, delta);
  };

  return (
    <div className="disli-oda-grid">
      {/* Sol: İç İçe Geçen 3 Dişli Görseli */}
      <div className={`disli-sahne ${tumHizali ? 'senkron' : ''}`}>
        <div className="ic-ice-disliler">
          {disliler.map((d) => {
            const hizali = d.kilitAcik && d.aci === d.hedefAci;
            return (
              <div
                key={d.id}
                className={`disli-halka ${d.katmanSinif} ${
                  !d.kilitAcik ? 'kilitli' : hizali ? 'hizali' : 'acik'
                }`}
                style={{
                  transform: `rotate(${d.aci}deg)`
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '4px',
                    background: '#080d16',
                    color: hizali
                      ? 'var(--status-success)'
                      : d.kilitAcik
                      ? 'var(--accent-cyan)'
                      : '#ff6b6b'
                  }}
                >
                  D{d.sira}: {d.aci}°/{d.hedefAci}°
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.95rem',
            textAlign: 'center',
            color: tumHizali ? 'var(--status-success)' : 'var(--text-secondary)'
          }}
        >
          {tumHizali
            ? '✓ TÜM DİŞLİLER HİZALANDI – FİNAL ODASI KİLİDİ AÇIK'
            : 'Soruları yanıtlayarak dişli kilitlerini aç ve her dişliyi hedef açıya (°) getir.'}
        </div>
      </div>

      {/* Sağ: 3 Dişlinin Hareket Kontrolleri */}
      <div className="disli-kart-listesi">
        {disliler.map((d) => {
          const hizali = d.kilitAcik && d.aci === d.hedefAci;
          return (
            <div
              key={d.id}
              className={`disli-kontrol-kart ${hizali ? 'hizali' : ''}`}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem'
                }}
              >
                <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
                  {d.baslik}
                </span>

                {!d.kilitAcik ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      color: '#ff6b6b',
                      fontWeight: 700
                    }}
                  >
                    <Lock size={14} /> KİLİTLİ
                  </span>
                ) : hizali ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      color: 'var(--status-success)',
                      fontWeight: 700
                    }}
                  >
                    <CheckCircle2 size={14} /> HİZALI ({d.aci}°)
                  </span>
                ) : (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      color: 'var(--accent-cyan)',
                      fontWeight: 700
                    }}
                  >
                    <Unlock size={14} /> AÇIK ({d.aci}° → Hedef: {d.hedefAci}°)
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-kucuk"
                  style={{ flex: 1 }}
                  disabled={!d.kilitAcik}
                  onClick={() => handleDondur(d.id, -90)}
                >
                  <RotateCcw size={15} />
                  <span>-90°</span>
                </button>
                <button
                  type="button"
                  className="btn btn-kucuk"
                  style={{ flex: 1 }}
                  disabled={!d.kilitAcik}
                  onClick={() => handleDondur(d.id, 90)}
                >
                  <RotateCw size={15} />
                  <span>+90°</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}