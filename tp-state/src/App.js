import Compteur from './Compteur';
import MessageBouton from './MessageBouton';
import FormulaireNom from './FormulaireNom';
import CompteurEffet from './CompteurEffet';
import TexteDynamique from './TexteDynamique';
import FormulaireInscription from './FormulaireInscription';
import CompteurTitre from './CompteurTitre';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>🛠️ TP2 : États et Interactions React</h1>

      <h2>Partie 1 : Composants de base</h2>
      <Compteur />
      <MessageBouton />
      <FormulaireNom />
      <CompteurEffet />

      <hr style={{ margin: '30px 0', border: '2px solid black' }} />

      <h2>Partie 2 : Exercices Pratiques</h2>
      <TexteDynamique />
      <FormulaireInscription />
      <CompteurTitre />
    </div>
  );
}

export default App;