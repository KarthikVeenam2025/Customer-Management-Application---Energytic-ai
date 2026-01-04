import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import CustomerList from './pages/CustomerList';
import CreateCustomer from './pages/CreateCustomer';
import CustomerDetails from './pages/CustomerDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/create" element={<CreateCustomer />} />
        <Route path="/customer/:id" element={<CustomerDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
