import { useState } from 'react';

function FormulaireNom() {
  const [identifiant, setIdentifiant] = useState('');

  function gererSaisie(evenement) {
    setIdentifiant(evenement.target.value);
  }

  function validerFormulaire(evenement) {
    evenement.preventDefault();
    alert(`Bienvenue, l'utilisateur enregistré est : ${identifiant}`);
  }

  return (
    <form onSubmit={validerFormulaire} style={{ margin: '20px', padding: '10px', border: '2px solid orange' }}>
      <label style={{ marginRight: '10px' }}>
        👤 Votre Pseudo :
        <input
          type="text"
          value={identifiant}
          onChange={gererSaisie}
          style={{ marginLeft: '10px', padding: '5px' }}
        />
      </label>
      <button type="submit" style={{ padding: '5px 10px', cursor: 'pointer' }}>
        Enregistrer
      </button>
    </form>
  );
}

export default FormulaireNom;