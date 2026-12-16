import React from 'react';
import { Lock, Unlock, ShieldCheck, ShieldX } from 'lucide-react';

export default function KasaKapisi({ yetki, onYetkiDegistir }) {
  const adminMi = yetki === 'Admin';

  return (
    <div className={`kasa-sahne ${adminMi ? 'acik' : 'anim-alarm'}`}>
      <div className="kasa-cember">
        {adminMi ? (
          <Unlock size={74} color="var(--status-success)" />
        ) : (
          <Lock size={74} color="#ff3d3d" />
        )}
      </div>

      {!adminMi ? (
        <>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.1rem',
              color: '#ff3d3d',
              letterSpacing: '2px'
            }}
          >
            ERİŞİM REDDEDİLDİ
          </h2>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.3rem',
              color: 'var(--status-warning)',
              fontWeight: 700
            }}
          >
            MEVCUT YETKİ: MİSAFİR
          </div>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            Bu kasa yalnızca <strong>ADMIN</strong> yetkisiyle açılabilir.
          </p>
        </>
      ) : (
        <>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.1rem',
              color: 'var(--status-success)',
              letterSpacing: '2px'
            }}
          >
            KASA KİLİDİ AÇILDI
          </h2>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.3rem',
              color: 'var(--status-success)',
              fontWeight: 700
            }}
          >
            MEVCUT YETKİ: ADMIN
          </div>
          <p style={{ fontSize: '1.1rem', color: '#cbd5e1' }}>
            Context Provider üzerindeki yetki güncellemesi tüm alt bileşenlere anında iletildi.
          </p>
        </>
      )}

      <button
        type="button"
        className={`btn ${adminMi ? 'btn-basari' : 'btn-tehlike'}`}
        onClick={onYetkiDegistir}
        style={{ fontSize: '1.15rem', padding: '0.9rem 1.8rem' }}
      >
        {adminMi ? <ShieldCheck size={22} /> : <ShieldX size={22} />}
        <span>Yetki: {yetki}</span>
      </button>
    </div>
  );
}