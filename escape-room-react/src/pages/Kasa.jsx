import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Vault, KeyRound, Trophy, RotateCcw } from 'lucide-react';
import OdaLayout from '../components/OdaLayout';
import { useOyun } from '../context/OyunContext';
import { kartBul } from '../utils/deste52';
import { soundEngine } from '../utils/soundEngine';

export default function Kasa() {
  const navigate = useNavigate();
  const { bulunanKart, setBulunanKart, setKasaTamam } = useOyun();

  const [sifrePaneliAcik, setSifrePaneliAcik] = useState(false);
  const [kartGirdisi, setKartGirdisi] = useState('');
  const [hataMesaji, setHataMesaji] = useState('');

  const handleKasaTikla = () => {
    soundEngine.carkSesi();
    if (!bulunanKart) {
      setSifrePaneliAcik(true);
    }
  };

  const handleKartSifreGonder = (e) => {
    e.preventDefault();
    const eslesenKart = kartBul(kartGirdisi);

    if (!eslesenKart) {
      soundEngine.hataSesi();
      setHataMesaji('Geçersiz şifre! 52 iskambil kartından birini girin.');
      return;
    }

    soundEngine.kapiAcilmaSesi();
    setHataMesaji('');
    setBulunanKart(eslesenKart);
    setKasaTamam(true);
    setSifrePaneliAcik(false);
  };

  const handleOzetEkraninaGit = () => {
    soundEngine.finalSesi();
    navigate('/final');
  };

  return (
    <OdaLayout
      odaEtiketi="FİNAL KASASI // 52 İSKAMBİL KARTI"
      baslik="KASA – SEÇİLEN KARTI ÇIKAR"
      reactKonusu="Controlled Password Input, State & Koşullu Kart Görseli"
    >
      <div className="panel-kutu" style={{ gap: '1.5rem' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '1.5rem'
          }}
        >
          <button
            type="button"
            onClick={handleKasaTikla}
            style={{
              cursor: bulunanKart ? 'default' : 'pointer',
              width: '100%',
              maxWidth: '460px',
              padding: '2rem',
              borderRadius: '16px',
              background: bulunanKart
                ? 'radial-gradient(circle, rgba(0, 230, 118, 0.16) 0%, #070d18 80%)'
                : 'radial-gradient(circle, rgba(0, 240, 255, 0.14) 0%, #070d18 80%)',
              border: `3px solid ${
                bulunanKart ? 'var(--status-success)' : 'var(--accent-cyan)'
              }`,
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.85rem',
              boxShadow: bulunanKart
                ? '0 0 35px rgba(0, 230, 118, 0.25)'
                : '0 0 30px rgba(0, 240, 255, 0.2)'
            }}
          >
            <Vault
              size={64}
              color={bulunanKart ? 'var(--status-success)' : 'var(--accent-cyan)'}
            />
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
                fontWeight: 900,
                color: bulunanKart ? 'var(--status-success)' : 'var(--accent-cyan)'
              }}
            >
              {bulunanKart ? 'KASA AÇILDI – KART ÇIKTI' : 'KASAYA TIKLA VE ŞİFREYİ GİR'}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
                textAlign: 'center'
              }}
            >
              {bulunanKart
                ? `Kasadan çıkan kart: ${bulunanKart.etiket}`
                : 'Hocamızın seçtiği kartı şifre olarak girmek için kasaya tıklayın.'}
            </div>
          </button>

          {sifrePaneliAcik && !bulunanKart && (
            <form
              onSubmit={handleKartSifreGonder}
              style={{
                width: '100%',
                maxWidth: '460px',
                padding: '1.25rem',
                borderRadius: '12px',
                background: '#080d16',
                border: '1px solid var(--accent-cyan)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-cyan)',
                  fontWeight: 700
                }}
              >
                <KeyRound size={18} />
                <span>GİZLİ KASA ŞİFRESİ</span>
              </div>

              <input
                type="password"
                className="terminal-input"
                value={kartGirdisi}
                onChange={(e) => {
                  soundEngine.klavyeSesi();
                  setKartGirdisi(e.target.value);
                  if (hataMesaji) setHataMesaji('');
                }}
                placeholder="••••••••"
                autoComplete="off"
                autoFocus
              />

              {hataMesaji && (
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    color: '#ff5252'
                  }}
                >
                  {hataMesaji}
                </div>
              )}

              <button type="submit" className="btn btn-basari">
                <span>KASAYI AÇ</span>
              </button>
            </form>
          )}

          {bulunanKart && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.25rem'
              }}
            >
              <div
                style={{
                  width: '190px',
                  height: '270px',
                  borderRadius: '14px',
                  background: '#f8fafc',
                  color: bulunanKart.renk === 'kirmizi' ? '#dc2626' : '#0f172a',
                  border: '3px solid #cbd5e1',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
                  padding: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 800
                }}
              >
                <div style={{ textAlign: 'left', lineHeight: 1.05, fontSize: '1.2rem' }}>
                  <div>{bulunanKart.kod}</div>
                  <div>{bulunanKart.simge}</div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3.2rem', lineHeight: 1 }}>
                    {bulunanKart.simge}
                  </div>
                  <div style={{ fontSize: '1rem', marginTop: '0.4rem' }}>
                    {bulunanKart.etiket}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'right',
                    lineHeight: 1.05,
                    fontSize: '1.2rem',
                    transform: 'rotate(180deg)'
                  }}
                >
                  <div>{bulunanKart.kod}</div>
                  <div>{bulunanKart.simge}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-kucuk"
                  onClick={() => {
                    setBulunanKart(null);
                    setKartGirdisi('');
                    setSifrePaneliAcik(true);
                  }}
                >
                  <RotateCcw size={16} />
                  <span>TEKRAR GİR</span>
                </button>

                <button
                  type="button"
                  className="btn btn-basari"
                  onClick={handleOzetEkraninaGit}
                >
                  <Trophy size={18} />
                  <span>ÖZET EKRANINA GEÇ VE BİTİR</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="panel-kutu">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.95rem',
            lineHeight: 1.55
          }}
        >
          <div style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
            52 İSKAMBİL KARTI SİSTEMİ
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            4 takım (<strong>Maça ♠</strong>, <strong>Kupa ♥</strong>,{' '}
            <strong>Karo ♦</strong>, <strong>Sinek ♣</strong>) ve 13 değerden
            oluşan 52 kartın tamamı sistemde tanımlıdır.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            Şifre girişi maskelenmiş (<code>password</code>) alan üzerinden alınır;
            doğru kart yazıldığında kasa açılır ve kart görseli ekrana gelir.
          </p>
        </div>
      </div>
    </OdaLayout>
  );
}