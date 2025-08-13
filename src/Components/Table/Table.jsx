import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Table.scss";

function Table({ refreshKey = 0, onEdit }) {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/contacts")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setContacts(data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [refreshKey]);

  const handleDelete = async (contact) => {
    if (!contact || !contact.id) return;
    try {
      const res = await fetch(`http://localhost:3001/contacts/${encodeURIComponent(contact.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete contact");
      setContacts((prev) => prev.filter((c) => c.id !== contact.id));
    } catch (err) {
      setError(err.message || "Failed to delete contact");
    }
  };

  return (
    <>
      <table className="contacts-table mt-5 ">
        <thead>
          <tr>
            <th scope="col" style={{ backgroundColor: '#460073', color: 'white', fontWeight: '500' }}>Name</th>
            <th scope="col" style={{ backgroundColor: '#460073', color: 'white', fontWeight: '500'}}>Contact Number</th>
            <th scope="col" style={{ backgroundColor: '#460073', color: 'white', fontWeight: '500' }}>Email Address</th>
            <th scope="col" style={{ backgroundColor: '#460073', color: 'white', fontWeight: '500' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td style={{ fontSize: '14px' }}>
                <Link to={`/customer_info/${contact.id}`} style={{ textDecoration: 'underline', color: 'black', fontSize: '16px' }}>
                  {contact.name}
                </Link>
              </td>
              <td>{contact.contactNumber}</td>
              <td>{contact.email}</td>
              <td className="action-buttons">
                <button className="btn-action" onClick={() => onEdit && onEdit(contact)}>
                  <span className='material-symbols-outlined'>
                    edit
                  </span>
                </button>
                <button className="btn-action" onClick={() => handleDelete(contact)}>
                  <span className='material-symbols-outlined'>
                    delete
                  </span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Table;