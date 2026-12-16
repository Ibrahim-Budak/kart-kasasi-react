import React from 'react';

export default function OdaLayout({
  odaEtiketi,
  baslik,
  reactKonusu,
  children
}) {
  return (
    <main className="oda-konteyner anim-giris">
      <div className="oda-baslik-alani">
        <div>
          <div className="oda-ust-etiket">{odaEtiketi}</div>
          <h1 className="oda-baslik">{baslik}</h1>
        </div>
        {reactKonusu && (
          <div className="react-kavram-rozet">
            REACT KONUSU: <strong>{reactKonusu}</strong>
          </div>
        )}
      </div>
      <div className="oda-icerik-grid">{children}</div>
    </main>
  );
}