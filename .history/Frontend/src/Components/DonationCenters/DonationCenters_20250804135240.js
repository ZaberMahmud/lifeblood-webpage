import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaMap } from 'react-icons/fa';
import './DonationCenters.css';

const DonationCenters = () => {
  const centers = [
    {
      id: 1,
      name: "Dhaka Central Blood Bank",
      address: "123 Medical Street, Dhaka 1000",
      contact: "+880 1234 567890",
      location: "https://maps.google.com/maps?q=23.8103,90.4125",
      hours: "8:00 AM - 8:00 PM (Daily)"
    },
    {
      id: 2,
      name: "Red Crescent Blood Center",
      address: "456 Health Avenue, Dhaka 1205",
      contact: "+880 9876 543210",
      location: "https://maps.google.com/maps?q=23.7984,90.4150",
      hours: "9:00 AM - 5:00 PM (Sat-Thu)"
    },
    {
      id: 3,
      name: "City Hospital Blood Service",
      address: "789 Care Road, Dhaka 1212",
      contact: "+880 1122 334455",
      location: "https://maps.google.com/maps?q=23.8150,90.4255",
      hours: "24/7 Emergency Services"
    }
  ];

  const handleLocationClick = (mapUrl) => {
    window.open(mapUrl, '_blank');
  };

  const handleCallClick = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="donation-centers-container">
      <h1>Blood Donation Centers</h1>
      <p className="subtitle">Find the nearest blood bank in Dhaka to donate or receive blood</p>
      
      <div className="centers-list">
        {centers.map(center => (
          <div key={center.id} className="center-card">
            <h2>{center.name}</h2>
            <div className="center-info">
              <p><FaMapMarkerAlt /> {center.address}</p>
              <p><FaPhone /> {center.contact}</p>
              <p>{center.hours}</p>
            </div>
            <div className="center-actions">
              <button 
                onClick={() => handleCallClick(center.contact)}
                className="action-btn call-btn"
              >
                <FaPhone /> Call Now
              </button>
              <button 
                onClick={() => handleLocationClick(center.location)}
                className="action-btn map-btn"
              >
                <FaMap /> Directions
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationCenters;