import React, { useState, useEffect } from 'react';
import './AvailableDonors.css';

const AvailableDonors = () => {
  const [donors, setDonors] = useState([]);
  const [filterBloodType, setFilterBloodType] = useState('');

  useEffect(() => {
    // Load donors from localStorage on component mount
    const storedDonors = JSON.parse(localStorage.getItem('availableDonors')) || [];
    setDonors(storedDonors);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this donor?')) {
      const updatedDonors = donors.filter(donor => donor.id !== id);
      setDonors(updatedDonors);
      localStorage.setItem('availableDonors', JSON.stringify(updatedDonors));
    }
  };

  const filteredDonors = filterBloodType 
    ? donors.filter(donor => donor.bloodType === filterBloodType)
    : donors;

  return (
    <div className="available-donors-container">
      <h2>Available Blood Donors</h2>
      
      <div className="filters">
        <label htmlFor="bloodTypeFilter">Filter by Blood Type:</label>
        <select
          id="bloodTypeFilter"
          value={filterBloodType}
          onChange={(e) => setFilterBloodType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
      </div>
      
      {filteredDonors.length === 0 ? (
        <p className="no-donors">No donors available.</p>
      ) : (
        <div className="donors-list">
          {filteredDonors.map(donor => (
            <div key={donor.id} className="donor-card">
              <div className="donor-info">
                <h3>{donor.name}</h3>
                <p><strong>Blood Type:</strong> {donor.bloodType}</p>
                <p><strong>Age:</strong> {donor.age}</p>
                <p><strong>Location:</strong> {donor.location}</p>
                <p><strong>Contact:</strong> {donor.contact}</p>
                {donor.lastDonation && (
                  <p><strong>Last Donation:</strong> {donor.lastDonation}</p>
                )}
                <p><strong>Applied on:</strong> {donor.applicationDate}</p>
              </div>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(donor.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableDonors;