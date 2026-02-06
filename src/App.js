import './App.css';
import List from './components/list';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import ListDetails from './components/ListDetails';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<List/>} />
        <Route path='/ListDetails/:index' element={<ListDetails />}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
