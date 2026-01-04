import { useEffect, useState } from 'react';
import api from '../api/api';
import './styles/mainc.css';

export default function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    api.get(`/addresses/${customerId}`).then(res => setAddresses(res.data));
  }, [customerId]);

  return (
    <div className="address-list-container">
      <h4 className="address-list-title">
        {addresses.length > 1 ? 'Multiple Addresses' : 'Single Address'}
      </h4>

      {addresses.length === 0 && (
        <p className="no-address">No addresses added yet</p>
      )}

      <ul className="address-list">
        {addresses.map(a => (
          <li key={a.id} className="address-item">
            <p className="address-line">{a.address_line}</p>
            <span className="address-meta">
              {a.city}, {a.state} - {a.pincode}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
