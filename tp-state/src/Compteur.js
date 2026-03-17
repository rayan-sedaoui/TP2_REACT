import { useState } from 'react';

function Compteur() {
 const [nombreClics, setNombreClics] = useState(0);

 function ajouterUn() {
    setNombreClics(nombreClics + 1);
  }

  return (
    <div style={{ margin: '20px', padding: '10px', border: '2px dashed blue' }}>
      <p>👉 <strong>Score actuel :</strong> {nombreClics}</p>

      <button onClick={ajouterUn} style={{ padding: '5px 10px', cursor: 'pointer' }}>
        + Ajouter 1
      </button>
    </div>
  );
}

export default Compteur;