import React, { useState } from "react";
import "./App.css";

// Separate data for cleaner code
const PROGRAMS_DATA = {
  undergraduate: {
    "College of Engineering": ["BS Civil Engineering", "BS Computer Engineering", "BS Electrical Engineering"],
    "College of Computer Studies": ["BS Computer Science", "BS Information Technology"],
    "College of Business": ["BS Accountancy", "BS Marketing Management"]
  },
  graduate: {
    "Doctorate": ["Doctor in IT", "PhD in Computer Science"],
    "Masters": ["Master in IT", "Master of Engineering"]
  }
};

function App() {
  const [formData, setFormData] = useState({ academicLevel: "", department: "" });

  const handleNumericInput = (e) => {
    // BUG FIX 1: Reject characters in numeric fields
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // BUG FIX 2: Check validity before submitting
    if (e.target.checkValidity()) {
      alert("✨ Success! Your enrollment is secured. 💕");
    }
  };

  const programs = PROGRAMS_DATA[formData.academicLevel] || {};

  return (
    <div className="container">
      <header className="header">
        <h1>ADEI University</h1>
        <p>Digital Registrar & Student Enrollment</p>
      </header>

      <form onSubmit={handleSubmit} noValidate={false}>
        {/* PERSONAL SECTION */}
        <fieldset>
          <legend><span>💝</span> Personal Information</legend>
          <div className="grid">
            <div className="form-group">
              <label>First Name *</label>
              <input type="text" placeholder="Jane" required />
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input type="text" placeholder="Doe" required />
            </div>
          </div>
        </fieldset>

        {/* ACADEMIC HISTORY - WITH CRITICAL BUG FIXES */}
        <fieldset>
          <legend><span>🎓</span> Academic History</legend>
          <h3>Senior High School</h3>
          <div className="grid">
            <div className="form-group">
              <label>Year Graduated *</label>
              <input 
                type="text" 
                inputMode="numeric"
                placeholder="YYYY"
                required
                pattern="\d{4}" 
                onInput={handleNumericInput}
                title="Please enter a valid 4-digit year (e.g., 2024)"
              />
            </div>
            <div className="form-group">
              <label>Grade Average *</label>
              <input 
                type="number" 
                step="0.01" 
                min="75" 
                max="100" 
                placeholder="95.50" 
                required 
              />
            </div>
          </div>
        </fieldset>

        {/* ENROLLMENT CHOICES */}
        <fieldset>
          <legend><span>📚</span> Enrollment Choices</legend>
          <div className="form-group">
            <label>Academic Level *</label>
            <div className="grid" style={{gridTemplateColumns: '1fr 1fr'}}>
              <button 
                type="button"
                className={`radio-btn ${formData.academicLevel === 'undergraduate' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, academicLevel: 'undergraduate', department: ''})}
              >Undergraduate</button>
              <button 
                type="button"
                className={`radio-btn ${formData.academicLevel === 'graduate' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, academicLevel: 'graduate', department: ''})}
              >Graduate</button>
            </div>
          </div>

          <div className="grid">
            <div className="form-group">
              <label>College Department *</label>
              <select 
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                required
                disabled={!formData.academicLevel}
              >
                <option value="">Select Department</option>
                {Object.keys(programs).map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Degree Program *</label>
              <select required disabled={!formData.department}>
                <option value="">Select Program</option>
                {formData.department && programs[formData.department].map(prog => (
                  <option key={prog} value={prog}>{prog}</option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        <button type="submit" className="submit-btn">
          Submit Enrollment Application
        </button>
      </form>
    </div>
  );
}

export default App;