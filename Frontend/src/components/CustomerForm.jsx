import { useState } from 'react';
import api from '../api/api';
import './styles/mainc.css';

export default function CustomerForm() {
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');

  const submit = async () => {
    if (!form.phone || form.phone.length !== 10) {
      alert('Phone must be 10 digits');
      return;
    }
    await api.post('/customers', form);
    setMsg('Customer Created Successfully');
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">Create Customer</h2>

        <input
          placeholder="First Name"
          onChange={e => setForm({ ...form, first_name: e.target.value })}
        />
        <input
          placeholder="Last Name"
          onChange={e => setForm({ ...form, last_name: e.target.value })}
        />
        <input
          placeholder="Phone Number"
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <input
          placeholder="City"
          onChange={e => setForm({ ...form, city: e.target.value })}
        />
        <input
          placeholder="State"
          onChange={e => setForm({ ...form, state: e.target.value })}
        />
        <input
          placeholder="Pin Code"
          onChange={e => setForm({ ...form, pincode: e.target.value })}
        />

        <button onClick={submit}>Save Customer</button>

        {msg && <p className="success-msg">{msg}</p>}
      </div>
    </div>
  );
}
