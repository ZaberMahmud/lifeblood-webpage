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
      hours: "9:00 AM - 6:00 PM (Sat-Thu)"
    },
    {
      id: 3,
      name: "City Hospital Blood Donation Center",
      address: "789 Care Road, Dhaka 1212",
      contact: "+880 1122 334455",
      location: "https://maps.google.com/maps?q=23.8150,90.4255",
      hours: "24/7 Emergency Services"
    },
    {
      id: 4,
      name: "National Blood Service",
      address: "101 Life Boulevard, Dhaka 1216",
      contact: "+880 5566 778899",
      location: "https://maps.google.com/maps?q=23.8050,90.4000",
      hours: "8:30 AM - 5:30 PM (Sun-Wed)"
    }
  ];

  return (
    <div className="donation-centers-container">
      <div className="centers-header">
        <h1><FaMapMarkerAlt /> Blood Donation Centers in Dhaka</h1>
        <p className="subtitle">Find the nearest blood donation center to save lives</p>
      </div>

      <div className="centers-grid">
        {centers.map(center => (
          <div key={center.id} className="center-card">
            <div className="card-header">
              <h3>{center.name}</h3>
              <div className="blood-drop-icon"></div>
            </div>
            
            <div className="card-body">
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <span>{center.address}</span>
              </div>
              
              <div className="info-item">
                <FaPhone className="info-icon" />
                <span>{center.contact}</span>
              </div>
              
              <div className="info-item">
                <span className="hours-label">Hours:</span>
                <span>{center.hours}</span>
              </div>
            </div>
            
            <div className="card-footer">
              <a 
                href={center.location} 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-button"
              >
                <FaMap /> View on Map
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationCenters;