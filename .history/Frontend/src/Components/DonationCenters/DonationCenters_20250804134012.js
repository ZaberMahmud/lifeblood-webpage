import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaMap, FaClock } from 'react-icons/fa';
import './DonationCenters.css';

const DonationCenters = () => {
  // Sample data for Dhaka blood donation centers
  const centers = [
    {
      id: 1,
      name: "Dhaka Central Blood Bank",
      address: "123 Medical Street, Dhaka 1000",
      contact: "+880 1234 567890",
      location: "https://goo.gl/maps/ABC123",
      hours: "8:00 AM - 8:00 PM (Daily)"
    },
    {
      id: 2,
      name: "Red Crescent Blood Center",
      address: "456 Health Avenue, Dhaka 1205",
      contact: "+880 9876 543210",
      location: "https://maps.app.goo.gl/6sLzNneiFeqZQUjQ9", 
      hours: "9:00 AM - 5:00 PM (Sat-Thu)"
    },
    {
      id: 3,
      name: "City Hospital Blood Service",
      address: "789 Care Road, Dhaka 1212",
      contact: "+880 1122 334455",
      location: "https://maps.app.goo.gl/q5zFnP8xKUe5sDMY7",
      hours: "24/7 Emergency Services"
    }
  ];

  return (
    <div className="donation-centers-page">
      <header className="centers-header">
        <h1><FaMapMarkerAlt className="header-icon" /> Blood Donation Centers</h1>
        <p className="subtitle">Find nearest blood banks in Dhaka</p>
      </header>

      <div className="centers-container">
        {centers.map(center => (
          <div key={center.id} className="center-card">
            <div className="card-header">
              <h2>{center.name}</h2>
              <div className="blood-drop"></div>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <FaMapMarkerAlt className="icon" />
                <span>{center.address}</span>
              </div>
              
              <div className="info-row">
                <FaPhone className="icon" />
                <span>{center.contact}</span>
              </div>
              
              <div className="info-row">
                <FaClock className="icon" />
                <span>{center.hours}</span>
              </div>
            </div>
            
            <div className="card-footer">
              <a 
                href={center.location} 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-link"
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