import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AvailableDonors.css";

const AvailableDonors = () => {
  const [donors, setDonors] = useState([]);
  const [filterBloodType, setFilterBloodType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/auth/getDonors");
        setDonors(response.data);
      } catch (error) {
        console.error("Failed to fetch donors:", error);
      }
    };
    fetchDonors();
  }, []);

  const filteredDonors = donors
    .filter(d => (filterBloodType ? d.bloodType === filterBloodType : true) &&
                 (d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  d.location.toLowerCase().includes(searchQuery.toLowerCase())))
    .sort((a,b) => sortBy==="newest"? new Date(b.applicationDate)-new Date(a.applicationDate):
                        sortBy==="oldest"? new Date(a.applicationDate)-new Date(b.applicationDate):
                        a.name.localeCompare(b.name));

  return (
    <div className="available-donors-container">
      <h1>Available Blood Donors</h1>
      <input placeholder="Search..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} />
      <select value={filterBloodType} onChange={e=>setFilterBloodType(e.target.value)}>
        <option value="">All Blood Types</option>
        <option value="A+">A+</option><option value="A-">A-</option>
        <option value="B+">B+</option><option value="B-">B-</option>
        <option value="AB+">AB+</option><option value="AB-">AB-</option>
        <option value="O+">O+</option><option value="O-">O-</option>
      </select>
      {filteredDonors.length===0 ? <p>No donors found</p> :
        <div className="donors-grid">
          {filteredDonors.map(donor=>(
            <div key={donor._id} className="donor-card">
              <h3>{donor.name}</h3>
              <p>Blood Type: {donor.bloodType}</p>
              <p>Location: {donor.location}</p>
              <p>Age: {donor.age}</p>
              <p>Contact: {donor.contact}</p>
              <p>Last Donation: {donor.lastDonation || "N/A"}</p>
              <p>Applied on: {new Date(donor.applicationDate).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      }
    </div>
  );
};

export default AvailableDonors;
