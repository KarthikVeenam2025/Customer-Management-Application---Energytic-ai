import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/api';
import AddressForm from '../components/AddressForm';
import AddressList from '../components/AddressList';
import './styles/main.css';

export default function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    api.get(`/customers/${id}`).then(res => setCustomer(res.data));
  }, [id]);

  if (!customer) return <p className="loading">Loading...</p>;

  return (
    <div className="details-page">
      {/* CUSTOMER CARD */}
      <div className="customer-card">
        <h2 className="customer-name">
          {customer.first_name} {customer.last_name}
        </h2>

        <div className="customer-info">
          <p><strong>Phone:</strong> {customer.phone}</p>
          <p><strong>City:</strong> {customer.city}</p>
          <p><strong>State:</strong> {customer.state}</p>
          <p><strong>Pin Code:</strong> {customer.pincode}</p>
        </div>
      </div>

      {/* ADDRESS SECTION */}
      <div className="address-section">
        <h3>Addresses</h3>

        <AddressForm customerId={id} />
        <AddressList customerId={id} />
      </div>
    </div>
  );
}
