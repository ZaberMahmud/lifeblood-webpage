import { useState } from 'react';
import { FaTint, FaArrowRight, FaInfoCircle } from 'react-icons/fa';
import './BloodCompatibilityGuide.css';

const BloodCompatibilityGuide = () => {
  const [selectedBloodType, setSelectedBloodType] = useState('');
  
  // Blood type compatibility data
  const compatibilityData = {
    'A+': {
      canDonateTo: ['A+', 'AB+'],
      canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
      description: 'A+ is one of the most common blood types.'
    },
    'A-': {
      canDonateTo: ['A+', 'A-', 'AB+', 'AB-'],
      canReceiveFrom: ['A-', 'O-'],
      description: 'A- can donate to both A and AB blood types.'
    },
    'B+': {
      canDonateTo: ['B+', 'AB+'],
      canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
      description: 'B+ is less common than A or O blood types.'
    },
    'B-': {
      canDonateTo: ['B+', 'B-', 'AB+', 'AB-'],
      canReceiveFrom: ['B-', 'O-'],
      description: 'B- is one of the rarest blood types.'
    },
    'AB+': {
      canDonateTo: ['AB+'],
      canReceiveFrom: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      description: 'AB+ is the universal recipient but can only donate to AB+.'
    },
    'AB-': {
      canDonateTo: ['AB+', 'AB-'],
      canReceiveFrom: ['A-', 'B-', 'AB-', 'O-'],
      description: 'AB- is the rarest blood type.'
    },
    'O+': {
      canDonateTo: ['A+', 'B+', 'AB+', 'O+'],
      canReceiveFrom: ['O+', 'O-'],
      description: 'O+ is the most common blood type and universal donor to positive types.'
    },
    'O-': {
      canDonateTo: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      canReceiveFrom: ['O-'],
      description: 'O- is the universal donor but can only receive from O-.'
    }
  };

  const handleBloodTypeSelect = (bloodType) => {
    setSelectedBloodType(bloodType);
  };

  return (
    <div className="compatibility-guide">
      <h2 className="guide-title">
        <FaTint className="blood-icon" /> Blood Type Compatibility Guide
      </h2>
      
      <div className="blood-type-selector">
        <p>Select your blood type:</p>
        <div className="blood-type-grid">
          {Object.keys(compatibilityData).map((bloodType) => (
            <button
              key={bloodType}
              className={`blood-type-btn ${selectedBloodType === bloodType ? 'active' : ''}`}
              onClick={() => handleBloodTypeSelect(bloodType)}
            >
              {bloodType}
            </button>
          ))}
        </div>
      </div>

      {selectedBloodType && (
        <div className="compatibility-results">
          <div className="compatibility-card donate">
            <h3>You can donate to:</h3>
            <div className="blood-types">
              {compatibilityData[selectedBloodType].canDonateTo.map((type) => (
                <span key={`donate-${type}`} className="blood-type-tag">
                  {type}
                </span>
              ))}
            </div>
            <div className="compatibility-description">
              <FaInfoCircle /> {compatibilityData[selectedBloodType].description}
            </div>
          </div>

          <div className="compatibility-arrow">
            <FaArrowRight />
          </div>

          <div className="compatibility-card receive">
            <h3>You can receive from:</h3>
            <div className="blood-types">
              {compatibilityData[selectedBloodType].canReceiveFrom.map((type) => (
                <span key={`receive-${type}`} className="blood-type-tag">
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="compatibility-info">
        <h3>Understanding Blood Type Compatibility</h3>
        <p>
          Blood type compatibility is crucial for safe blood transfusions. The compatibility is determined by the presence or absence of certain antigens on red blood cells and antibodies in the plasma.
        </p>
        <p>
          <strong>Universal Donor:</strong> O- can donate to any blood type.
          <br />
          <strong>Universal Recipient:</strong> AB+ can receive from any blood type.
        </p>
      </div>
    </div>
  );
};

export default BloodCompatibilityGuide;