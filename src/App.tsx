import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AddTransaction from './pages/AddTransaction';
import TransactionList from './pages/TransactionList';
import Statistics from './pages/Statistics';
import { TransactionProvider } from './context/TransactionContext';
import { BudgetProvider } from './context/BudgetContext';

function App() {
  return (
    <TransactionProvider>
      <BudgetProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<AddTransaction />} />
              <Route path="/list" element={<TransactionList />} />
              <Route path="/stats" element={<Statistics />} />
            </Routes>
          </Layout>
        </Router>
      </BudgetProvider>
    </TransactionProvider>
  );
}

export default App;