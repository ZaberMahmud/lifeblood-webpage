import { useState } from 'react';
import { FaTint, FaSave, FaArrowLeft } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import './Profile.css';

const UpdateProfile = () => {
  const [user, setUser] = useState({
    name: 'Kabir',
    email: 'kabir@gmail.com',
    mobile: '0192412345',
    bloodType: 'O+'
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your update logic here
    console.log('Updated user:', user);
    navigate('/profile');
  };

  return (
    <div className="update-profile-container">
      <Link to="/profile" className="back-btn">
        <FaArrowLeft /> Back to Profile
      </Link>

      <h1>Update Profile</h1>

      <form onSubmit={handleSubmit} className="profile-form">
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
          />
        </div>

        <div className="form-group">
          <label>Blood Type</label>
          <select
            name="bloodType"
            value={user.bloodType}
            onChange={handleChange}
            required
          >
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

        <button type="submit" className="save-btn">
          <FaSave /> Save Changes
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;