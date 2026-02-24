import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ApplyToBeDonor.css";

const ApplyToBeDonor = () => {
  const [formData, setFormData] = useState({ bloodType: "", age: "", location: "", contact: "", lastDonation: "" });
  const [submitted, setSubmitted] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/auth/getUserDetails", { withCredentials: true });
        setUser(response.data);
        setFormData(prev => ({ ...prev, contact: response.data.mobile || response.data.email || "" }));
      } catch (error) {
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!user) return navigate("/login");

    try {
      const response = await axios.post("http://localhost:3001/api/auth/applyDonor", {
        userId: user._id,
        name: user.name,
        email: user.email,
        ...formData,
        applicationDate: new Date().toISOString()
      }, { withCredentials: true, headers: { "Content-Type": "application/json" } });

      if (response.status === 201) {
        setFormData({ bloodType: "", age: "", location: "", contact: "", lastDonation: "" });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to submit application");
    }
  };

  if (isLoading) return <div>Loading your information...</div>;
  if (!user) return <div>You must login to apply.</div>;

  return (
    <div className="apply-donor-container">
      <h2>Apply to Become a Blood Donor</h2>
      {submitted && <div className="success-message">Application submitted successfully!</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" value={user.name} disabled />
        <select name="bloodType" value={formData.bloodType} onChange={handleChange} required>
          <option value="">Select Blood Type</option>
          <option value="A+">A+</option><option value="A-">A-</option>
          <option value="B+">B+</option><option value="B-">B-</option>
          <option value="AB+">AB+</option><option value="AB-">AB-</option>
          <option value="O+">O+</option><option value="O-">O-</option>
        </select>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />
        <input type="text" name="location" value={formData.location} onChange={handleChange} required />
        <input type="text" name="contact" value={formData.contact} onChange={handleChange} required />
        <input type="date" name="lastDonation" value={formData.lastDonation} onChange={handleChange} />
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
};

export default ApplyToBeDonor;
