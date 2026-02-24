import { useState, useEffect } from 'react';
import { FaTint, FaSave, FaArrowLeft, FaWeight, FaRulerVertical } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Profile.css';

const UpdateProfile = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    mobile: '',
    bloodType: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: ''
    },
    healthInfo: {
      weight: '',
      height: '',
      hasDonatedBefore: false
    }
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/users/profile', {
          withCredentials: true
        });
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle nested objects (address and healthInfo)
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setUser(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setUser(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setUser(prev => ({
      ...prev,
      healthInfo: {
        ...prev.healthInfo,
        [name]: checked
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        'http://localhost:3001/api/users/profile',
        user,
        { withCredentials: true }
      );
      navigate('/profile');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) return <div className="loading">Loading profile data...</div>;

  return (
    <div className="update-profile-container">
      <Link to="/profile" className="back-btn">
        <FaArrowLeft /> Back to Profile
      </Link>

      <h1>Update Profile</h1>

      <form onSubmit={handleSubmit} className="profile-form">
        <h2>Basic Information</h2>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            required
            disabled
          />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            value={user.mobile}
            onChange={handleChange}
            required
            pattern="[0-9]{10}"
          />
        </div>

        <div className="form-group">
          <label>Blood Type</label>
          <div className="blood-type-select">
            <FaTint />
            <select
              name="bloodType"
              value={user.bloodType}
              onChange={handleChange}
              required
            >
              <option value="">Select your blood type</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
        </div>

        <h2>Address Information</h2>
        <div className="form-group">
          <label>Street Address</label>
          <input
            type="text"
            name="address.street"
            value={user.address.street}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="address.city"
              value={user.address.city}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              name="address.state"
              value={user.address.state}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Postal Code</label>
            <input
              type="text"
              name="address.postalCode"
              value={user.address.postalCode}
              onChange={handleChange}
            />
          </div>
        </div>

        <h2>Health Information</h2>
        <div className="form-row">
          <div className="form-group">
            <label><FaWeight /> Weight (kg)</label>
            <input
              type="number"
              name="healthInfo.weight"
              value={user.healthInfo.weight}
              onChange={handleChange}
              min="30"
              max="200"
            />
          </div>
          <div className="form-group">
            <label><FaRulerVertical /> Height (cm)</label>
            <input
              type="number"
              name="healthInfo.height"
              value={user.healthInfo.height}
              onChange={handleChange}
              min="100"
              max="250"
            />
          </div>
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="hasDonatedBefore"
            name="hasDonatedBefore"
            checked={user.healthInfo.hasDonatedBefore}
            onChange={handleCheckboxChange}
          />
          <label htmlFor="hasDonatedBefore">I have donated blood before</label>
        </div>

        <button type="submit" className="save-btn">
          <FaSave /> Save Changes
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;