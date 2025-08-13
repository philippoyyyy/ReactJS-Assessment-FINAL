import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import "./Card.scss";

function Card({ refreshKey = 0, onEdit }) {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    fetch('http://localhost:3001/contacts')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (!isCancelled) setContacts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!isCancelled) setError(err.message);
      });

    return () => {
      isCancelled = true;
    };
  }, [refreshKey]);

  const handleDelete = async (contact) => {
    if (!contact || !contact.id) return;
    try {
      const res = await fetch(`http://localhost:3001/contacts/${encodeURIComponent(contact.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete contact');
      setContacts((prev) => prev.filter((c) => c.id !== contact.id));
    } catch (err) {
      setError(err.message || 'Failed to delete contact');
    }
  };

  const renderContactCard = (contact) => {
    return (
      <div key={contact.id} className="customer-card">
        <div className="card-header">
          <Link to={`/customer_info/${contact.id}`} className="customer-name">{contact.name}</Link>
          <div className="action-buttons">
            <button
              className="btn-action edit-btn"
              onClick={() => onEdit && onEdit(contact)}
              title="Edit"
            >
              <span className="material-symbols-outlined">edit</span>
            </button>
            <button
              className="btn-action delete-btn"
              onClick={() => handleDelete(contact)}
              title="Delete"
            >
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>
        <div className="card-body">
          <span className="customer-email">{contact.email}</span>
          <span className="customer-phone">{contact.contactNumber}</span>
        </div>
      </div>
    );
  };

  // if (error) {
  //   return <div style={{ color: 'red' }}>Error: {error}</div>;
  // }

  return (
    <div className="card-grid-container">
      {contacts.map(renderContactCard)}
    </div>
  );
}

export default Card;
