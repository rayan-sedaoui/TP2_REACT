import { useState } from 'react';

function MessageBouton() {
  const [texteAlerte, setTexteAlerte] = useState('En attente de votre action...');

  function declencherAlerte() {
    setTexteAlerte('Action confirmée avec succès ! ✅');
  }

  return (
    <div style={{ margin: '20px', padding: '10px', border: '2px dotted green' }}>
      <p>🔔 <strong>Statut :</strong> {texteAlerte}</p>

      <button onClick={declencherAlerte} style={{ padding: '5px 10px', cursor: 'pointer' }}>
        Valider l'action
      </button>
    </div>
  );
}

export default MessageBouton;