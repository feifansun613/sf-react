import { HashRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import TransactionList from './pages/TransactionList';
import TransactionDetail from './pages/TransactionDetail';
import './styles/global.css';

function App() {
  return (
    <HashRouter>
      <div className="app">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/list" element={<TransactionList />} />
          <Route path="/detail/:id" element={<TransactionDetail />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App
