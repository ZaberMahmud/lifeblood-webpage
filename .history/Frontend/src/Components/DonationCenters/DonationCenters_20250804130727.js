import React, { useState, useEffect } from 'react';
import './DonationCenters.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const DonationCenters = () => {
  const [centers, setCenters] = useState([
    {
      id: 1,
      name: "Dhaka Central Blood Bank",
      location: [23.8103, 90.4125],
      address: "123 Medical Street, Dhaka 1000",
      contact: "+880 1234 567890"
    },
    {
      id: 2,
      name: "Red Crescent Blood Center",
      location: [23.7984, 90.4150],
      address: "456 Health Avenue, Dhaka 1205",
      contact: "+880 9876 543210"
    },
    {
      id: 3,
      name: "City Hospital Blood Donation Center",
      location: [23.8150, 90.4255],
      address: "789 Care Road, Dhaka 1212",
      contact: "+880 1122 334455"
    },
    {
      id: 4,
      name: "National Blood Service",
      location: [23.8050, 90.4000],
      address: "101 Life Boulevard, Dhaka 1216",
      contact: "+880 5566 778899"
    }
  ]);

  const [mapCenter] = useState([23.8103, 90.4125]); // Dhaka coordinates
  const [zoomLevel] = useState(13);

  return (
    <div className="donation-centers-container">
      <h1>Blood Donation Centers in Dhaka</h1>
      <div className="map-container">
        <MapContainer center={mapCenter} zoom={zoomLevel} scrollWheelZoom={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {centers.map(center => (
            <Marker key={center.id} position={center.location}>
              <Popup>
                <div className="popup-content">
                  <h3>{center.name}</h3>
                  <p>{center.address}</p>
                  <p>Contact: {center.contact}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      
      <div className="centers-list">
        <h2>List of Centers</h2>
        <ul>
          {centers.map(center => (
            <li key={center.id}>
              <h3>{center.name}</h3>
              <p><strong>Address:</strong> {center.address}</p>
              <p><strong>Contact:</strong> {center.contact}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonationCenters;