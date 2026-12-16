import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Send } from 'lucide-react';
import OdaLayout from '../components/OdaLayout';
import DisliMekanigi from '../components/DisliMekanigi';
import IpucuListesi from '../components/IpucuListesi';
import CanliOylamaPaneli from '../components/CanliOylamaPaneli';
import { useYetki } from '../context/YetkiContext';
import { useOyun } from '../context/OyunContext';
import { ODA_SORU_HAVUZU } from '../utils/soruHavuzu';
import { soundEngine } from '../utils/soundEngine';

export default function Oda3() {
  const navigate = useNavigate();
  const { yetkiAyarla } = useYetki();
  const { setOda3Tamam, ipucuEkle } = useOyun();

  const sorular = ODA_SORU_HAVUZU.oda3;

  const [aktifSoruIdx, setAktifSoruIdx] = useState(0);
  const [sorularTamam, setSorularTamam] = useState(false);
  const [cevapGirdisi, setCevapGirdisi] = useState('');
  const [durumMesaji, setDurumMesaji] = useState(
    '1. soruyu yanıtlayarak 1. Dişlinin kilidini açın.'
  );
  const [hataDurumu, setHataDurumu] = useState(false);

  const [disliler, setDisliler] = useState([
    {
      id: 'disli-1',
      sira: 1,
      baslik: '1. Dış Dişli',
      katmanSinif: 'dis',
      kilitAcik: false,
      aci: 0,
      hedefAci: 90
    },
    {
      id: 'disli-2',
      sira: 2,
      baslik: '2. Orta Dişli',
      katmanSinif: 'orta',
      kilitAcik: false,
      aci: 0,
      hedefAci: 180
    },
    {
      id: 'disli-3',
      sira: 3,
      baslik: '3. İç Dişli',
      katmanSinif: 'ic',
      kilitAcik: false,
      aci: 0,
      hedefAci: 270
    }
  ]);

  useEffect(() => {
    sorular.forEach((s) =>
      ipucuEkle({ id: s.id, oda: `Oda 3 - Soru ${s.soruNo}`, metin: s.soru })
    );
  }, []);

  const aktifSoru = !sorularTamam ? sorular[aktifSoruIdx] : null;

  const cevabiIsle = (hamCevap) => {
    if (sorularTamam || !aktifSoru) return;
    const temiz = String(hamCevap || '').trim().toUpperCase();
    if (!temiz) {
      soundEngine.hataSesi();
      setHataDurumu(true);
      setDurumMesaji('Lütfen bir cevap yazın.');
      return;
    }

    if (temiz === aktifSoru.dogruCevap.toUpperCase()) {
      soundEngine.dogruSesi();
      setHataDurumu(false);
      setCevapGirdisi('');

      const hedefDisliId = `disli-${aktifSoru.soruNo}`;
      setDisliler((prev) =>
        prev.map((d) => (d.id === hedefDisliId ? { ...d, kilitAcik: true } : d))
      );

      if (aktifSoru.soruNo === 3) {
        yetkiAyarla('Admin');
      }

      if (aktifSoruIdx + 1 < sorular.length) {
        const sonraki = aktifSoruIdx + 1;
        setAktifSoruIdx(sonraki);
        setDurumMesaji(
          `✓ Soru ${aktifSoru.soruNo} doğru! ${aktifSoru.soruNo}. dişlinin kilidi açıldı.`
        );
      } else {
        setSorularTamam(true);
        setDurumMesaji(
          '✓ 3 sorunun tamamı doğru! 3 dişlinin de kilidi açıldı; dişlileri hizalayın.'
        );
      }
    } else {
      soundEngine.hataSesi();
      setHataDurumu(true);
      setDurumMesaji(
        `✗ Soru ${aktifSoru.soruNo} için "${temiz}" doğru değil. Tekrar deneyin.`
      );
    }
  };

  const handleCevapGonder = (e) => {
    e.preventDefault();
    cevabiIsle(cevapGirdisi);
  };

  const handleDisliDondur = (disliId, delta) => {
    setDisliler((prev) =>
      prev.map((d) => {
        if (d.id !== disliId || !d.kilitAcik) return d;
        const yeniAci = (((d.aci + delta) % 360) + 360) % 360;
        return { ...d, aci: yeniAci };
      })
    );
  };

  const tumHizali = disliler.every((d) => d.kilitAcik && d.aci === d.hedefAci);

  useEffect(() => {
    if (tumHizali) {
      setOda3Tamam(true);
      yetkiAyarla('Admin');
      soundEngine.kapiAcilmaSesi();
    }
  }, [tumHizali, setOda3Tamam, yetkiAyarla]);

  return (
    <OdaLayout
      odaEtiketi="ODA 03 / 04 // İÇ İÇE DİŞLİ MEKANİĞİ"
      baslik="ODA 3 – DİŞLİ KİLİDİ"
      reactKonusu="useContext, Client-Side Routing & Interactive State"
    >
      <div className="panel-kutu" style={{ gap: '1.25rem' }}>
        <form
          onSubmit={handleCevapGonder}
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
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-cyan)',
              fontSize: '0.95rem',
              fontWeight: 700
            }}
          >
            {aktifSoru
              ? `Soru ${aktifSoru.soruNo}/3: ${aktifSoru.soru}`
              : 'Tüm sorular (3/3) tamamlandı! Dişlileri hizalayın.'}
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="terminal-input"
              value={cevapGirdisi}
              onChange={(e) => {
                soundEngine.klavyeSesi();
                setCevapGirdisi(e.target.value);
                if (hataDurumu) setHataDurumu(false);
              }}
              placeholder={
                aktifSoru
                  ? `${aktifSoru.soruNo}. sorunun cevabını yazın...`
                  : '3 soru tamamlandı'
              }
              disabled={!aktifSoru}
            />
            <button
              type="submit"
              className="btn btn-basari"
              disabled={!aktifSoru}
            >
              <Send size={17} />
              <span>KİLİDİ AÇ</span>
            </button>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              color: hataDurumu ? '#ff5252' : 'var(--text-secondary)'
            }}
          >
            {durumMesaji}
          </div>
        </form>

        <DisliMekanigi
          disliler={disliler}
          onDondur={handleDisliDondur}
          tumHizali={tumHizali}
        />

        {tumHizali && (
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
              onClick={() => navigate('/oda-4')}
            >
              <span>ODA 4&apos;E GEÇ</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div className="panel-kutu">
        <IpucuListesi
          baslik="ODA 3 SORULARI"
          ipuclari={sorular.map((s) => ({ id: s.id, metin: `Soru ${s.soruNo}: ${s.soru}` }))}
        />

        <CanliOylamaPaneli
          aktifSoru={aktifSoru}
          tamamlandi={sorularTamam}
          onSureBittiSecim={cevabiIsle}
        />
      </div>
    </OdaLayout>
  );
}