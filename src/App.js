import './App.css';
import CCIndex from './components/32 Controlled Components/Index';
import OrderdList from './components/31 ReactFragment/OrderdList';
import UnorderdList from './components/31 ReactFragment/UnorderdList';

const names = ["Alice","Charie","David","Eve","Frank"]
const numbers = [1,2,3,4,5]

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <CCIndex/>
        
      </header>
    </div>
  );
}

export default App;
