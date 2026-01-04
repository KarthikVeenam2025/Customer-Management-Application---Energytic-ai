import { useState } from 'react';
import api from '../api/api';
import './styles/mainc.css';

export default function AddressForm({ customerId }) {
  const [addr, setAddr] = useState({});

  const submit = async () => {
    await api.post(`/addresses/${customerId}`, addr);
    alert('Address Added');
  };

  return (
    <div className="address-form-card">
      <h4 className="address-title">Add Address</h4>

      <input
        placeholder="Address Line"
        onChange={e => setAddr({ ...addr, address_line: e.target.value })}
      />
      <input
        placeholder="City"
        onChange={e => setAddr({ ...addr, city: e.target.value })}
      />
      <input
        placeholder="State"
        onChange={e => setAddr({ ...addr, state: e.target.value })}
      />
      <input
        placeholder="Pin Code"
        onChange={e => setAddr({ ...addr, pincode: e.target.value })}
      />

      <button onClick={submit}>Add Address</button>
    </div>
  );
}
