import React from 'react';
import { HelpCircle } from 'lucide-react';

export default function IpucuListesi({ baslik = 'ODA SORULARI (3 SORU)', ipuclari }) {
  return (
    <div>
      <h3
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--accent-cyan)',
          fontSize: '1.15rem'
        }}
      >
        <HelpCircle size={20} />
        <span>{baslik}</span>
      </h3>

      <ul className="ipucu-listesi">
        {ipuclari.map((ipucu) => (
          <li key={ipucu.id} className="ipucu-madde">
            {ipucu.metin}
          </li>
        ))}
      </ul>
    </div>
  );
}