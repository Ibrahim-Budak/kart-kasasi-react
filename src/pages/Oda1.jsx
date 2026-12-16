import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock, ArrowRight, HelpCircle } from 'lucide-react';
import OdaLayout from '../components/OdaLayout';
import SifreCarki from '../components/SifreCarki';
import CanliOylamaPaneli from '../components/CanliOylamaPaneli';
import { useOyun, HEDEF_CARKLAR } from '../context/OyunContext';
import { ODA_SORU_HAVUZU } from '../utils/soruHavuzu';
import { soundEngine } from '../utils/soundEngine';

const CARK_AYARLARI = [
  { id: 'cark-1', hedef: 4, artis: 1 },
  { id: 'cark-2', hedef: 3, artis: 1 },
  { id: 'cark-3', hedef: 5, artis: 1 }
];

export default function Oda1() {
  const navigate = useNavigate();
  const {
    carkDegerleri,
    setCarkDegerleri,
    oda1Tamam,
    setOda1Tamam,
    ipucuEkle
  } = useOyun();

  const sorular = ODA_SORU_HAVUZU.oda1;

  useEffect(() => {
    sorular.forEach((s) =>
      ipucuEkle({ id: s.id, oda: `Oda 1 - Soru ${s.soruNo}`, metin: s.soru })
    );
  }, []);

  // Henüz doğru rakama getirilmemiş ilk çarkın sorusu aktif olur
  const aktifCarkIdx = carkDegerleri.findIndex(
    (deger, idx) => deger !== HEDEF_CARKLAR[idx]
  );
  const aktifSoru = aktifCarkIdx !== -1 ? sorular[aktifCarkIdx] : null;

  const sifreDogruMu = carkDegerleri.every(
    (deger, index) => deger === HEDEF_CARKLAR[index]
  );

  useEffect(() => {
    if (sifreDogruMu && !oda1Tamam) {
      setOda1Tamam(true);
      soundEngine.kapiAcilmaSesi();
    }
  }, [sifreDogruMu, oda1Tamam, setOda1Tamam]);

  const handleCarkDegistir = (index, yeniDeger) => {
    setCarkDegerleri((prev) => {
      const kopya = [...prev];
      kopya[index] = yeniDeger;
      return kopya;
    });
  };

  return (
    <OdaLayout
      odaEtiketi="ODA 01 / 04 // CEVAPLARIN HARF SAYILARI"
      baslik="ODA 1 – ÇARKLARIN ŞİFRESİ"
      reactKonusu="Component, Props, useState, map(), Conditional Rendering"
    >
      <div className={`panel-kutu metal-kapi-cerceve ${oda1Tamam ? 'acildi' : ''}`}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              color: oda1Tamam ? 'var(--status-success)' : 'var(--accent-cyan)',
              fontWeight: 700
            }}
          >
            {oda1Tamam
              ? 'DURUM: 1. ODA KİLİDİ AÇILDI ✓'
              : 'DURUM: KASA YOLU – 1. KİLİT'}
          </span>
          {oda1Tamam ? (
            <Unlock size={28} color="var(--status-success)" />
          ) : (
            <Lock size={28} color="var(--accent-blue)" />
          )}
        </div>

        <div className="carklar-satiri">
          {CARK_AYARLARI.map((ayar, idx) => (
            <SifreCarki
              key={ayar.id}
              index={idx}
              mevcutDeger={carkDegerleri[idx]}
              hedefDeger={ayar.hedef}
              artisMiktari={ayar.artis}
              onDegerDegistir={handleCarkDegistir}
              kilitAcik={oda1Tamam}
            />
          ))}
        </div>

        {aktifSoru && !oda1Tamam && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem',
              padding: '1rem',
              borderRadius: '10px',
              background: 'rgba(8, 13, 22, 0.85)',
              border: '1px solid var(--border-glow)',
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-cyan)',
              fontWeight: 700,
              fontSize: '0.95rem',
              lineHeight: 1.5
            }}
          >
            <HelpCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              Soru {aktifSoru.soruNo}/3: {aktifSoru.soru}
            </span>
          </div>
        )}

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem' }}>
            {oda1Tamam ? (
              <span style={{ color: 'var(--status-success)', fontWeight: 700 }}>
                DOĞRULANDI: Tüm çarklar doğru konuma geldi!
              </span>
            ) : (
              <span style={{ color: 'var(--text-secondary)' }}>
                Çarklar: {carkDegerleri.join(' - ')} (Her kelimedeki harf sayısını çarka girin)
              </span>
            )}
          </div>

          {oda1Tamam && (
            <button
              type="button"
              className="btn btn-basari"
              onClick={() => navigate('/oda-2')}
            >
              <span>ODA 2&apos;YE GEÇ</span>
              <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="panel-kutu" style={{ justifyContent: 'center' }}>

        <CanliOylamaPaneli
          aktifSoru={aktifSoru}
          tamamlandi={oda1Tamam}
        />
      </div>
    </OdaLayout>
  );
}