import { useState } from 'react';
import './App.css';
import Product from './Product';
import PlayerList from './components-fifa/PlayerList';
import Button from 'react-bootstrap/Button';
import Player from './components-fifa/Player';

function App() {
const [state, setState] = useState(null)

  return (
    <div className="App">
      <h2>Click on the button for the corresponding checkpoint</h2>
        <Button onClick={() => setState('check1')} variant="outline-info" size="lg">
          Checkpoint 1 (basics)
        </Button> 
        <Button onClick={() => setState('check2')} variant="outline-info" size="lg">
          Checkpoint 2 (Football cards)
        </Button>

     {state === 'check1' ? <Product /> : null}
     {state === 'check2' ? <PlayerList/> : null}
    </div>
  );
}

export default App;
