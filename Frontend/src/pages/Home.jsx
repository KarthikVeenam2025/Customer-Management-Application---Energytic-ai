import { useNavigate } from 'react-router-dom';
import './styles/main.css';
import logo from './images/logo.jpeg';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <img src={logo} alt="Logo" className="home-logo" />

      <h1 className="heading">Customer Management System</h1>

      <button onClick={() => navigate('/customers')}>
        View Customers
      </button>

      <button onClick={() => navigate('/create')}>
        Create Customer
      </button>

      <button onClick={() => navigate('/customer/1')}>
        Customer Details (Sample)
      </button>
    </div>
  );
}
