import { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import './styles/main.css';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [filter, setFilter] = useState({});

  const load = async () => {
    const res = await api.get('/customers', { params: filter });
    setCustomers(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="customer-page">
      <h2 className="page-title">Customers</h2>

      {/* FILTER SECTION */}
      <div className="filter-container">
        <input
          placeholder="City"
          onChange={e => setFilter({ ...filter, city: e.target.value })}
        />
        <input
          placeholder="State"
          onChange={e => setFilter({ ...filter, state: e.target.value })}
        />
        <input
          placeholder="Pin Code"
          onChange={e => setFilter({ ...filter, pincode: e.target.value })}
        />
        <button onClick={load}>Search</button>
        <button className="clear-btn" onClick={() => { setFilter({}); load(); }}>
          Clear
        </button>
      </div>

      {/* CUSTOMER LIST */}
      <ul className="customer-list">
        {customers.length === 0 && (
          <p className="no-data">No customers found</p>
        )}

        {customers.map(c => (
          <li key={c.id} className="customer-card">
            <Link to={`/customer/${c.id}`} className="customer-link">
              <strong>{c.first_name} {c.last_name}</strong>
              <span>{c.city}, {c.state}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}