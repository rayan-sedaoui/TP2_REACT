import { useState, useEffect } from 'react';

function CompteurEffet() {
  const [valeurTracee, setValeurTracee] = useState(0);

  useEffect(() => {
    console.log(`[Tracking] La nouvelle valeur est passée à : ${valeurTracee}`);
  }, [valeurTracee]);

  return (
    <div style={{ margin: '20px', padding: '10px', border: '2px solid purple' }}>
      <button
        onClick={() => setValeurTracee(valeurTracee + 1)}
        style={{ padding: '5px 10px', cursor: 'pointer' }}
      >
        Ajouter au traceur (Actuel : {valeurTracee})
      </button>
    </div>
  );
}

export default CompteurEffet;