import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, CheckCircle2, Lock, Vault, Send } from 'lucide-react';
import OdaLayout from '../components/OdaLayout';
import IpucuListesi from '../components/IpucuListesi';
import CanliOylamaPaneli from '../components/CanliOylamaPaneli';
import { useOyun } from '../context/OyunContext';
import { ODA_SORU_HAVUZU } from '../utils/soruHavuzu';
import { soundEngine } from '../utils/soundEngine';

const MODUL_META = [
  { modulAdi: 'MODÜL 01', konu: 'Bileşen Tasarımı' },
  { modulAdi: 'MODÜL 02', konu: 'Liste Render' },
  { modulAdi: 'MODÜL 03', konu: 'Yönlendirme' },
  { modulAdi: 'MODÜL 04', konu: 'Vite Geliştirme' }
];

function norm(str) {
  return String(str || '')
    .toUpperCase()
    .replace(/İ/g, 'I')
    .replace(/İ/g, 'I')
    .replace(/Ş/g, 'S')
    .replace(/Ğ/g, 'G')
    .replace(/Ü/g, 'U')
    .replace(/Ö/g, 'O')
    .replace(/Ç/g, 'C')
    .trim();
}

export default function Oda4() {
  const navigate = useNavigate();
  const { setOda4Tamam, ipucuEkle } = useOyun();

  const sorular = ODA_SORU_HAVUZU.oda4;

  const [aktifModulIdx, setAktifModulIdx] = useState(0);
  const [aktifModuller, setAktifModuller] = useState([false, false, false, false]);
  const [cevap, setCevap] = useState('');
  const [mesaj, setMesaj] = useState(
    '4 modülü aktifleştirmek için sırayla soruları yanıtlayın.'
  );
  const [hata, setHata] = useState(false);

  useEffect(() => {
    sorular.forEach((s) =>
      ipucuEkle({ id: s.id, oda: `Oda 4 - Modül ${s.soruNo}`, metin: s.soru })
    );
  }, []);

  const tumModullerAktif = aktifModuller.every(Boolean);

  useEffect(() => {
    if (tumModullerAktif) {
      setOda4Tamam(true);
      soundEngine.kapiAcilmaSesi();
    }
  }, [tumModullerAktif, setOda4Tamam]);

  const modulCevabiniIsle = (hamCevap) => {
    if (tumModullerAktif) return;

    const temiz = norm(hamCevap);
    if (!temiz) {
      soundEngine.hataSesi();
      setHata(true);
      setMesaj('Lütfen bir cevap girin.');
      return;
    }

    const hedefSoru = sorular[aktifModulIdx];
    const hedefMeta = MODUL_META[aktifModulIdx];

    if (norm(hedefSoru.dogruCevap) === temiz) {
      soundEngine.dogruSesi();
      setHata(false);
      setCevap('');

      const yeniDurum = [...aktifModuller];
      yeniDurum[aktifModulIdx] = true;
      setAktifModuller(yeniDurum);

      const siradakiPasif = yeniDurum.findIndex((durum) => !durum);
      if (siradakiPasif !== -1) {
        setAktifModulIdx(siradakiPasif);
        setMesaj(
          `✓ ${hedefMeta.modulAdi} AKTİF! Şimdi ${siradakiPasif + 1}. modülün sorusuna geçildi.`
        );
      } else {
        setMesaj('✓ 4 MODÜL DE AKTİF! Kasa erişimi açıldı.');
      }
    } else {
      soundEngine.hataSesi();
      setHata(true);
      setMesaj(
        `✗ "${hamCevap}" ${hedefMeta.modulAdi} için doğru değil. Tekrar deneyin.`
      );
    }
  };

  const handleCevapSubmit = (e) => {
    e.preventDefault();
    modulCevabiniIsle(cevap);
  };

  return (
    <OdaLayout
      odaEtiketi="ODA 04 / 04 // 4 MODÜL & 4 SORU"
      baslik="ODA 4 – MODÜL KÖPRÜSÜ"
      reactKonusu="Modülerlik, Koşullu Render, Router & Vite HMR"
    >
      <div className="panel-kutu" style={{ gap: '1.25rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '0.85rem'
          }}
        >
          {MODUL_META.map((mod, idx) => {
            const aktif = aktifModuller[idx];
            const secili = !tumModullerAktif && aktifModulIdx === idx;
            return (
              <div
                key={mod.modulAdi}
                onClick={() => {
                  if (!tumModullerAktif) {
                    setAktifModulIdx(idx);
                    setHata(false);
                  }
                }}
                style={{
                  cursor: tumModullerAktif ? 'default' : 'pointer',
                  padding: '1rem',
                  borderRadius: '10px',
                  background: aktif
                    ? 'rgba(0, 230, 118, 0.12)'
                    : secili
                    ? 'rgba(0, 240, 255, 0.12)'
                    : 'rgba(8, 13, 22, 0.8)',
                  border: `2px solid ${
                    aktif
                      ? 'var(--status-success)'
                      : secili
                      ? 'var(--accent-cyan)'
                      : 'rgba(255,255,255,0.12)'
                  }`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: aktif ? 'var(--status-success)' : 'var(--accent-cyan)'
                  }}
                >
                  <span>{mod.modulAdi}</span>
                  {aktif ? (
                    <CheckCircle2 size={16} color="var(--status-success)" />
                  ) : (
                    <Lock size={15} color="#94a3b8" />
                  )}
                </div>

                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                  {mod.konu}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: aktif ? 'var(--status-success)' : '#ffab00'
                  }}
                >
                  DURUM: {aktif ? 'AKTİF' : 'PASİF'}
                </div>
              </div>
            );
          })}
        </div>

        {!tumModullerAktif && (
          <form
            onSubmit={handleCevapSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
              padding: '1rem',
              borderRadius: '10px',
              background: 'rgba(8, 13, 22, 0.85)',
              border: '1px solid var(--border-glow)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent-cyan)',
                fontWeight: 700,
                fontSize: '0.95rem'
              }}
            >
              <Cpu size={17} />
              <span>
                {MODUL_META[aktifModulIdx].modulAdi}: {sorular[aktifModulIdx].soru}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                className="terminal-input"
                value={cevap}
                onChange={(e) => {
                  soundEngine.klavyeSesi();
                  setCevap(e.target.value);
                  if (hata) setHata(false);
                }}
                placeholder={`${aktifModulIdx + 1}. modülün cevabını yazın...`}
              />
              <button type="submit" className="btn btn-basari">
                <Send size={17} />
                <span>MODÜLÜ AKTİFLEŞTİR</span>
              </button>
            </div>
          </form>
        )}

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.92rem',
            color: hata
              ? '#ff5252'
              : tumModullerAktif
              ? 'var(--status-success)'
              : 'var(--text-secondary)'
          }}
        >
          {mesaj}
        </div>

        {tumModullerAktif && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              paddingTop: '1rem'
            }}
          >
            <button
              type="button"
              className="btn btn-basari"
              onClick={() => navigate('/hazine-kasasi')}
            >
              <Vault size={20} />
              <span>KASAYA ULAŞ</span>
            </button>
          </div>
        )}
      </div>

      <div className="panel-kutu">
        <IpucuListesi
          baslik="ODA 4 MODÜL SORULARI"
          ipuclari={sorular.map((s) => ({
            id: s.id,
            metin: `Modül 0${s.soruNo}: ${s.soru}`
          }))}
        />

        <CanliOylamaPaneli
          aktifSoru={tumModullerAktif ? null : sorular[aktifModulIdx]}
          tamamlandi={tumModullerAktif}
          onSureBittiSecim={modulCevabiniIsle}
        />
      </div>
    </OdaLayout>
  );
}