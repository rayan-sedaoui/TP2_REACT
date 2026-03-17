import { useState, useEffect } from 'react';

function CompteurTitre() {
  const [interactions, setInteractions] = useState(0);

  useEffect(() => {
    document.title = `Score actuel : ${interactions}`;
  }, [interactions]);

  return (
    <div style={{ margin: '20px', padding: '10px', border: '2px solid brown' }}>
      <p>Vous avez cliqué {interactions} fois sur ce bouton spécial.</p>
      <button
        onClick={() => setInteractions(interactions + 1)}
        style={{ padding: '5px 10px', cursor: 'pointer' }}
      >
        Changer le titre de l'onglet
      </button>
    </div>
  );
}

export default CompteurTitre;