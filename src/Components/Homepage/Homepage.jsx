import React, { useRef, useState } from 'react';
import "./Homepage.scss";
import Table from '../Table/Table.jsx'
import Card from '../Card/Card.jsx'
import Modal from '../Modal/Modal.jsx'
import Snackbar from "../Snackbar/Snackbar.jsx";

function Homepage() {
  const [showTable, setShowTable] = useState(false);
  const [showCard, setShowCard] = useState(true); // Changed to true to show card by default
  const [activeButton, setActiveButton] = useState('grid'); // Track which button is active
  const [refreshKey, setRefreshKey] = useState(0);
  const modalRef = useRef(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleMenuClick = () => {
    setShowTable(true);
    setShowCard(false);
    setActiveButton('list'); // Set list button as active
  };

  const handleGridClick = () => {
    setShowCard(true);
    setShowTable(false);
    setActiveButton('grid'); // Set grid button as active
  };

  const handleEditContact = (contact) => {
    if (modalRef.current && typeof modalRef.current.openForEdit === 'function') {
      modalRef.current.openForEdit(contact);
    }
  };

  const handleAdded = () => {
    setRefreshKey((k) => k + 1);
    setSnackbarMessage("Successfully added a new contact!");
    setSnackbarOpen(true);
  };

  const handleEdited = () => {
    setRefreshKey((k) => k + 1);
    setSnackbarMessage("Changes saved.");
    setSnackbarOpen(true);
  };

  return (
    <div className='container mt-5'>
      <div className='header-row d-flex justify-content-between align-items-center mb-4'>
        <div>
          <h5 className='page-title fw-bold'>Contact Information</h5>
          <p className='mb-0'>
            Your list of contacts appear here. To add new contact, click on the <br />
            Add New Customer button.
          </p>
        </div>
        <div>
          <Modal ref={modalRef} onAdded={handleAdded} onEdited={handleEdited} />
        </div>
      </div>
      <div className='d-flex justify-content-end me-2 button-row'>
        <div className='buttonsHM mt-1 mb--2'>
          <button 
            className={`btn-grid ${activeButton === 'grid' ? 'active' : 'inactive'}`} 
            onClick={handleGridClick}
          >
            <span className="material-symbols-outlined">
              grid_view
            </span>
          </button>
          <button 
            className={`btn-menu ${activeButton === 'list' ? 'active' : 'inactive'}`} 
            onClick={handleMenuClick}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '21px' }}>
              menu
            </span>
          </button>
        </div>
      </div>
      {showCard && <Card refreshKey={refreshKey} onEdit={handleEditContact} />}
      {showTable && <Table refreshKey={refreshKey} onEdit={handleEditContact} />}
      <Snackbar
        isOpen={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </div>
    
  );
}

export default Homepage;
