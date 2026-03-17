import { useState } from 'react';

function TexteDynamique() {
  const [etape, setEtape] = useState(0);

  const phrases = [
    "En attente de clic...",
    "Premier appui détecté",
    "Deuxième appui",
    "Troisième appui !"
  ];

  return (
    <div style={{ margin: '20px', padding: '10px', border: '2px solid teal' }}>
      <p>🔤 <strong>Message :</strong> {phrases[etape] || `Appui numéro ${etape}`}</p>
      <button
        onClick={() => setEtape(etape + 1)}
        style={{ padding: '5px 10px', cursor: 'pointer' }}
      >
        Passer au texte suivant
      </button>
    </div>
  );
}

export default TexteDynamique;