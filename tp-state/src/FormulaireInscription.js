import { useState } from 'react';

function FormulaireInscription() {
  const [prenomSaisi, setPrenomSaisi] = useState('');
  const [courriel, setCourriel] = useState('');

  function envoyerDonnees(e) {
    e.preventDefault();
    alert(`Nouveau membre enregistré :\n➡️ Prénom : ${prenomSaisi}\n➡️ Adresse Mail : ${courriel}`);
  }

  return (
    <form onSubmit={envoyerDonnees} style={{ margin: '20px', padding: '10px', border: '2px solid pink' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Prénom :
          <input type="text" value={prenomSaisi} onChange={(e) => setPrenomSaisi(e.target.value)} style={{ marginLeft: '10px' }} />
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Adresse Mail :
          <input type="email" value={courriel} onChange={(e) => setCourriel(e.target.value)} style={{ marginLeft: '10px' }} />
        </label>
      </div>
      <button type="submit" style={{ padding: '5px 10px', cursor: 'pointer' }}>Créer mon compte</button>
    </form>
  );
}

export default FormulaireInscription;