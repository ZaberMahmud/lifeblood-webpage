import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  FaUser, FaTint, FaSave, 
  FaArrowLeft, FaBirthdayCake, FaHome,
  FaPhone, FaEnvelope, FaGlobe,
  FaBriefcase, FaBook, FaHeart,
  FaRunning
} from 'react-icons/fa';
import './UpdateProfile.css';

const UpdateProfile = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    mobile: '',
    bloodType: '',
    age: '',
    gender: '',
    presentAddress: '',
    permanentAddress: '',
    occupation: '',
    education: '',
    interests: '',
    hobbies: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get('http://localhost:3001/api/auth/getUserDetails', {
          withCredentials: true,
        });
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch user details:', error);
        navigate('/login');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');

    try {
      const response = await axios.put('http://localhost:3001/api/auth/updateProfile', user, {
        withCredentials: true,
      });
      // Navigate back to profile with updated data
      navigate('/profile', { state: { updatedUser: response.data } });
    } catch (error) {
      console.error('Update failed:', error);
      setError('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="update-profile-loading">
        <div className="update-profile-loader"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="update-profile-container">
      <div className="update-profile-header">
        <button 
          className="back-button"
          onClick={() => navigate('/profile')}
        >
          <FaArrowLeft /> Back to Profile
        </button>
        <h1>Edit Profile</h1>
      </div>

      <form onSubmit={handleSubmit} className="update-profile-form">
        {error && <div className="update-error">{error}</div>}

        <div className="form-section">
          <h2><FaUser /> Basic Information</h2>
          <div className="form-grid">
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
              />
            </div>
            <div className="form-group">
              <label>Blood Type</label>
              <select
                name="bloodType"
                value={user.bloodType}
                onChange={handleChange}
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
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={user.age}
                onChange={handleChange}
                min="18"
                max="100"
              />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={user.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2><FaHome /> Address Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Present Address</label>
              <textarea
                name="presentAddress"
                value={user.presentAddress}
                onChange={handleChange}
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Permanent Address</label>
              <textarea
                name="permanentAddress"
                value={user.permanentAddress}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2><FaBriefcase /> Personal Details</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Occupation</label>
              <input
                type="text"
                name="occupation"
                value={user.occupation}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Education</label>
              <input
                type="text"
                name="education"
                value={user.education}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Interests</label>
              <input
                type="text"
                name="interests"
                value={user.interests}
                onChange={handleChange}
                placeholder="Separate with commas"
              />
            </div>
            <div className="form-group">
              <label>Hobbies</label>
              <input
                type="text"
                name="hobbies"
                value={user.hobbies}
                onChange={handleChange}
                placeholder="Separate with commas"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="save-button"
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : (
              <>
                <FaSave /> Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;