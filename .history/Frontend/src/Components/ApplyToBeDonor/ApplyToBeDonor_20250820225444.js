import React, { useState } from 'react';
import './ApplyToBeDonor.css';

const ApplyToBeDonor = () => {
  const [formData, setFormData] = useState({
    name: '',
    bloodType: '',
    age: '',
    location: '',
    contact: '',
    lastDonation: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get existing donors from localStorage
    const existingDonors = JSON.parse(localStorage.getItem('availableDonors')) || [];
    
    // Add new donor with a unique ID
    const newDonor = {
      id: Date.now(), // Simple unique ID
      ...formData,
      applicationDate: new Date().toLocaleDateString()
    };
    
    // Save updated donors list
    localStorage.setItem('availableDonors', JSON.stringify([...existingDonors, newDonor]));
    
    // Reset form and show success message
    setFormData({
      name: '',
      bloodType: '',
      age: '',
      location: '',
      contact: '',
      lastDonation: ''
    });
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="apply-donor-container">
      <h2>Apply to Become a Blood Donor</h2>
      {submitted && <div className="success-message">Application submitted successfully!</div>}
      
      <form onSubmit={handleSubmit} className="donor-form">
        <div className="form-group">
          <label htmlFor="name">Full Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="bloodType">Blood Type:</label>
          <select
            id="bloodType"
            name="bloodType"
            value={formData.bloodType}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Type</option>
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
        
        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            min="18"
            max="65"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="contact">Contact Info:</label>
          <input
            type="text"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Phone or Email"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="lastDonation">Last Donation Date (if any):</label>
          <input
            type="date"
            id="lastDonation"
            name="lastDonation"
            value={formData.lastDonation}
            onChange={handleChange}
          />
        </div>
        
        <button type="submit" className="submit-btn">Submit Application</button>
      </form>
    </div>
  );
};

export default ApplyToBeDonor;