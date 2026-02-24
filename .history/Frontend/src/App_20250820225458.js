import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import UserDetails from './Components/Auth/UserDetails';
// In App.js
// In App.js - CORRECT IMPORTS:
import Profile from './Components/Profile/Profile';
import UpdateProfile from './Components/Profile/UpdateProfile';
import EligibilityQuiz from './Components/Eligibility/EligibilityQuiz';
import FAQEducation from './Components/Education/FAQEducation';
import BloodCompatibilityGuide from './Components/BloodCompatibilityGuide/BloodCompatibilityGuide';
import DonationCenters from './Components/DonationCenters/DonationCenters';
import PostDonationTips from './Components/PostDonationTips/PostDonationTips';
import Feedback from './Components/Feedback/Feedback';
import ApplyToBeDonor from './Components/ApplyToBeDonor/ApplyToBeDonor';
import AvailableDonors from './Components/AvailableDonors/AvailableDonors';


function App() {
  // Removed unused handleFilter function since it's not being used in any routes
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/userDetails" element={<UserDetails />} />
          {/* Add more routes here if needed */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/update-profile" element={<UpdateProfile />} />
          <Route path="/eligibility-quiz" element={<EligibilityQuiz />} />
          <Route path="/education" element={<FAQEducation />} />
          <Route path="/blood-compatibility" element={<BloodCompatibilityGuide />} />
          <Route path="/donation-centers" element={<DonationCenters />} />
          <Route path="/post-donation-tips" element={<PostDonationTips />} /> 
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/apply-donor" element={<ApplyToBeDonor />} />
          <Route path="/available-donors" element={<AvailableDonors />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;