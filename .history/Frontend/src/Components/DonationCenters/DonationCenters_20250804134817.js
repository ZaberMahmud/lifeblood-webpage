import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaMap, FaClock, FaPlusCircle } from 'react-icons/fa';
import './DonationCenters.css';

const DonationCenters = () => {
  const centers = [
    {
      id: 1,
      name: "Dhaka Central Blood Bank",
      address: "123 Medical Street, Dhaka 1000",
      contact: "+880 1234 567890",
      location: "https://maps.app.goo.gl/y9m7v8RUvZ2uq2fT9",
      hours: "8:00 AM - 8:00 PM (Daily)"
    },
    {
      id: 2,
      name: "Red Crescent Blood Center",
      address: "456 Health Avenue, Dhaka 1205",
      contact: "+880 9876 543210",
      location: "https://maps.app.goo.gl/xDW84XpGgsH7C8r28",
      hours: "9:00 AM - 5:00 PM (Sat-Thu)"
    },
    {
      id: 3,
      name: "City Hospital Blood Service",
      address: "789 Care Road, Dhaka 1212",
      contact: "+880 1122 334455",
      location: "https://maps.app.goo.gl/Gv4sTZu1RhoK6btT8",
      hours: "24/7 Emergency Services"
    },
    {
      id: 4,
      name: "Quantum Blood Bank",
      address: "95 Kazi Nazrul Islam Ave, Dhaka 1000",
      contact: "+880 1713 000222",
      location: "https://maps.app.goo.gl/9XoPevLxfxBZMV7g9",
      hours: "9:00 AM - 9:00 PM (Daily)"
    },
    {
      id: 5,
      name: "Sandhani Blood Bank - DMCH",
      address: "Dhaka Medical College Hospital",
      contact: "+880 1711 002211",
      location: "https://maps.app.goo.gl/4sQu7uw7VmK4CQnx9",
      hours: "8:00 AM - 4:00 PM (Sat-Thu)"
    },
    {
      id: 6,
      name: "Bangladesh Red Crescent",
      address: "684-686 Boro Moghbazar, Dhaka",
      contact: "+880 1711 223344",
      location: "https://maps.app.goo.gl/Px6XsP2W8rcr62Kv6",
      hours: "9:00 AM - 5:00 PM (Sun-Thu)"
    },
    {
      id: 7,
      name: "Labaid Blood Bank",
      address: "26 Green Rd, Dhanmondi, Dhaka",
      contact: "+880 1714 556677",
      location: "https://maps.app.goo.gl/cb2B3yo1hDfPfS7y6",
      hours: "24/7 Emergency Services"
    },
    {
      id: 8,
      name: "Popular Blood Bank",
      address: "House 16, Road 2, Dhanmondi",
      contact: "+880 1933 445566",
      location: "https://maps.app.goo.gl/EEBoeD7Umk7kGUV97",
      hours: "9:00 AM - 10:00 PM (Daily)"
    }
  ];

  return (
    <div className="donation-centers-container">
      <div className="centers-hero">
        <h1><FaMapMarkerAlt /> Blood Donation Centers</h1>
        <p>Find the nearest blood bank in Dhaka to donate or receive blood</p>
      </div>

      <div className="search-filter">
        <input type="text" placeholder="Search by location..." />
        <select>
          <option>All Areas</option>
          <option>Dhanmondi</option>
          <option>Mohammadpur</option>
          <option>Mirpur</option>
          <option>Uttara</option>
        </select>
      </div>

      <div className="centers-grid">
        {centers.map(center => (
          <div key={center.id} className="center-card">
            <div className="card-badge">Verified</div>
            <div className="card-header">
              <h3>{center.name}</h3>
              <div className="blood-type-badge">O+</div>
            </div>
            
            <div className="card-body">
              <div className="info-item">
                <FaMapMarkerAlt className="icon" />
                <span>{center.address}</span>
              </div>
              
              <div className="info-item">
                <FaPhone className="icon" />
                <span>{center.contact}</span>
              </div>
              
              <div className="info-item">
                <FaClock className="icon" />
                <span>{center.hours}</span>
              </div>
            </div>
            
            <div className="card-footer">
              <a href={center.location} target="_blank" rel="noopener noreferrer" className="map-btn">
                <FaMap /> Directions
              </a>
              <button className="call-btn">
                <FaPhone /> Call Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="floating-action-btn">
        <FaPlusCircle />
      </div>
    </div>
  );
};

export default DonationCenters;