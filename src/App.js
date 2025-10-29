import './App.css';
import Create from './Create';
import Edit from './Edit';
import View from './View';
import Table from './Table';
import { BrowserRouter, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <div className="App">
    
      <BrowserRouter>
        <Routes>
           <Route path='/createEmployee' element={<Create />}></Route>
           <Route path='/editEmployee/:employeeid' element={< Edit/>}></Route>
           <Route path='/viewEmployee/:employeeid' element={<View/>}></Route>
           <Route path='/employeetable' element={<Table/>}></Route>
        </Routes>
      </BrowserRouter>
        
    </div>
  );
}

export default App;
