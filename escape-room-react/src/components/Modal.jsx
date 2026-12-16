import React from 'react';
import { X, Lightbulb } from 'lucide-react';
import { useOyun } from '../context/OyunContext';

export default function Modal() {
  const { ipucuModaliAcik, setIpucuModaliAcik, toplananIpuclari } = useOyun();

  if (!ipucuModaliAcik) return null;

  return (
    <div className="modal-arkaplan" onClick={() => setIpucuModaliAcik(false)}>
      <div className="modal-icerik" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: '1rem'
          }}
        >
          <h2
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontFamily: 'var(--font-display)',
              color: 'var(--accent-cyan)',
              fontSize: '1.35rem'
            }}
          >
            <Lightbulb size={22} />
            <span>TOPLANAN SİSTEM İPUÇLARI ({toplananIpuclari.length})</span>
          </h2>
          <button
            type="button"
            className="btn btn-kucuk"
            onClick={() => setIpucuModaliAcik(false)}
          >
            <X size={18} />
          </button>
        </div>

        {toplananIpuclari.length === 0 ? (
          <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
            Henüz toplanmış bir ipucu bulunmuyor. Oyunu başlattığınızda ipuçları burada listelenecektir.
          </p>
        ) : (
          <ul className="ipucu-listesi" style={{ marginTop: '1.25rem' }}>
            {toplananIpuclari.map((item) => (
              <li key={item.id} className="ipucu-madde">
                <strong style={{ color: 'var(--accent-cyan)' }}>
                  [{item.oda}]
                </strong>{' '}
                {item.metin}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}