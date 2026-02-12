import React, { useState } from "react";
import "./App.css";

function App() {
  const [academicLevel, setAcademicLevel] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✨ Registration submitted successfully! Your enrollment form has been received. 💕");
  };

  const undergraduatePrograms = {
    "College of Engineering and Architecture": [
      "BS Architecture",
      "BS Chemical Engineering",
      "BS Civil Engineering",
      "BS Computer Engineering",
      "BS Electrical Engineering",
      "BS Electronics Engineering",
      "BS Industrial Engineering",
      "BS Mechanical Engineering"
    ],
    "College of Computer Studies": [
      "BS Computer Science",
      "BS Data Science and Analytics",
      "BS Entertainment and Multimedia Computing",
      "BS Information Technology"
    ],
    "College of Business Education": [
      "BS Accountancy",
      "BS Accounting Information System",
      "BS Business Administration - Financial Management",
      "BS Business Administration - Human Resource Management",
      "BS Business Administration - Logistics and Supply Chain Management",
      "BS Business Administration - Marketing Management"
    ],
    "College of Arts": [
      "Bachelor of Arts in English Language",
      "Bachelor of Arts in Political Science"
    ]
  };

  const graduatePrograms = {
    "Doctorate Degrees": [
      "Doctor in Information Technology",
      "Doctor of Engineering with Specialization in Computer Engineering",
      "Doctor of Philosophy in Computer Science"
    ],
    "Master's Degrees": [
      "Master in Information Systems",
      "Master in Information Technology",
      "Master in Logistics and Supply Chain Management",
      "Master of Engineering with Specialization in Civil Engineering",
      "Master of Engineering with Specialization in Computer Engineering",
      "Master of Engineering with Specialization in Electrical Engineering",
      "Master of Engineering with Specialization in Electronics Engineering",
      "Master of Engineering with Specialization in Industrial Engineering",
      "Master of Engineering with Specialization in Mechanical Engineering",
      "Master of Science in Computer Science"
    ]
  };

  const programs = academicLevel === "undergraduate" ? undergraduatePrograms : graduatePrograms;

  return (
    <div className="container">
      <header className="header">
        <h1>💕 ADEI University Digital Registrar 💕</h1>
        <h2>Student Enrollment Registration Form</h2>
      </header>

      <form onSubmit={handleSubmit}>
        {/* Personal Information Section */}
        <fieldset>
          <legend>💝 Personal Information</legend>

          <div className="grid-4">
            <div className="form-group">
              <label htmlFor="firstName">First Name *</label>
              <input type="text" id="firstName" placeholder="First Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="middleName">Middle Name *</label>
              <input type="text" id="middleName" placeholder="Middle Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name *</label>
              <input type="text" id="lastName" placeholder="Last Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="suffix">Suffix</label>
              <input type="text" id="suffix" placeholder="Jr., Sr., III" />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label htmlFor="dob">Date of Birth *</label>
              <input 
                type="date" 
                id="dob" 
                onKeyDown={(e) => e.preventDefault()} 
                max={new Date().toISOString().split('T')[0]}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="gender">Gender *</label>
              <select id="gender" required>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-binary</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="nationality">Nationality *</label>
              <select id="nationality" required>
                <option value="">Select Nationality</option>
                <option value="filipino">Filipino</option>
                <option value="american">American</option>
                <option value="chinese">Chinese</option>
                <option value="japanese">Japanese</option>
                <option value="korean">Korean</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="religion">Religion *</label>
            <input type="text" id="religion" placeholder="Religion" required />
          </div>
        </fieldset>

        {/* Contact Details Section */}
        <fieldset>
          <legend>📧 Contact Details</legend>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" placeholder="student@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number *</label>
              <input 
                type="tel" 
                id="mobile" 
                placeholder="+63 912 345 6789" 
                pattern="[+]?[0-9\s\-()]+"
                title="Please enter a valid phone number"
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="landline">Landline</label>
            <input 
              type="tel" 
              id="landline" 
              placeholder="(02) 1234-5678"
              pattern="[+]?[0-9\s\-()]+"
              title="Please enter a valid phone number"
            />
          </div>

          <h3>Complete Home Address</h3>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="street">Street *</label>
              <input type="text" id="street" placeholder="Street Address" required />
            </div>
            <div className="form-group">
              <label htmlFor="barangay">Barangay *</label>
              <input type="text" id="barangay" placeholder="Barangay" required />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input type="text" id="city" placeholder="City" required />
            </div>
            <div className="form-group">
              <label htmlFor="province">Province *</label>
              <input type="text" id="province" placeholder="Province" required />
            </div>
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code *</label>
              <input 
                type="text" 
                id="zipCode" 
                placeholder="1000" 
                pattern="[0-9]{4}"
                title="Please enter a 4-digit zip code"
                maxLength="4"
                required 
              />
            </div>
          </div>
        </fieldset>

        {/* Academic History Section */}
        <fieldset>
          <legend>🎓 Academic History</legend>

          <h3>Grade School</h3>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="gsName">School Name *</label>
              <input type="text" id="gsName" placeholder="Grade School Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="gsYear">Year Graduated *</label>
              <input type="number" id="gsYear" min="1900" max="2026" placeholder="2018" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="gsAddress">School Address *</label>
            <input type="text" id="gsAddress" placeholder="Grade School Address" required />
          </div>

          <h3>Junior High School</h3>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="jhsName">School Name *</label>
              <input type="text" id="jhsName" placeholder="Junior High School Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="jhsYear">Year Graduated *</label>
              <input type="number" id="jhsYear" min="1900" max="2026" placeholder="2022" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="jhsAddress">School Address *</label>
            <input type="text" id="jhsAddress" placeholder="Junior High School Address" required />
          </div>

          <h3>Senior High School</h3>
          <div className="grid-3">
            <div className="form-group">
              <label htmlFor="shsName">School Name *</label>
              <input type="text" id="shsName" placeholder="Senior High School Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="shsYear">Year Graduated *</label>
              <input type="number" id="shsYear" min="1900" max="2026" placeholder="2024" required />
            </div>
            <div className="form-group">
              <label htmlFor="gradeAvg">Grade Average *</label>
              <input type="number" id="gradeAvg" step="0.01" min="75" max="100" placeholder="95.50" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="shsAddress">School Address *</label>
            <input type="text" id="shsAddress" placeholder="Senior High School Address" required />
          </div>
        </fieldset>

        {/* Enrollment Choices Section */}
        <fieldset>
          <legend>📚 Enrollment Choices</legend>

          <div className="form-group">
            <label>Academic Level *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="level" 
                  value="undergraduate"
                  onChange={(e) => {
                    setAcademicLevel(e.target.value);
                    setDepartment("");
                  }}
                  required 
                />
                Undergraduate
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="level" 
                  value="graduate"
                  onChange={(e) => {
                    setAcademicLevel(e.target.value);
                    setDepartment("");
                  }}
                />
                Graduate
              </label>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Semester *</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="semester" value="1st" required />
                  1st Semester
                </label>
                <label className="radio-label">
                  <input type="radio" name="semester" value="2nd" />
                  2nd Semester
                </label>
                <label className="radio-label">
                  <input type="radio" name="semester" value="summer" />
                  Summer
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Campus *</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="campus" value="manila" required />
                  Manila
                </label>
                <label className="radio-label">
                  <input type="radio" name="campus" value="quezon-city" />
                  Quezon City
                </label>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="department">College Department *</label>
              <select 
                id="department" 
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
                disabled={!academicLevel}
              >
                <option value="">Select Department</option>
                {Object.keys(programs).map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="program">Degree Program *</label>
              <select id="program" required disabled={!department}>
                <option value="">Select Program</option>
                {department && programs[department]?.map((prog) => (
                  <option key={prog} value={prog}>{prog}</option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        <button type="submit" className="submit-btn">💌 Submit Registration 💌</button>
      </form>
    </div>
  );
}

export default App;
