import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [academicLevel, setAcademicLevel] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  // Form data state
  const [formData, setFormData] = useState({
    firstName: "", middleName: "", lastName: "", suffix: "",
    dob: "", gender: "", nationality: "", religion: "",
    email: "", mobile: "", landline: "",
    street: "", barangay: "", city: "", province: "", zipCode: "",
    gsName: "", gsYear: "", gsAddress: "",
    jhsName: "", jhsYear: "", jhsAddress: "",
    shsName: "", shsYear: "", gradeAvg: "", shsAddress: "",
    semester: "", campus: "", program: ""
  });

  // Check if form is valid
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const requiredFields = [
      'firstName', 'middleName', 'lastName', 'dob', 'gender', 'nationality', 
      'religion', 'email', 'mobile', 'street', 'barangay', 'city', 'province', 
      'zipCode', 'gsName', 'gsYear', 'gsAddress', 'jhsName', 'jhsYear', 
      'jhsAddress', 'shsName', 'shsYear', 'gradeAvg', 'shsAddress', 'semester', 
      'campus', 'program'
    ];
    
    const allFieldsFilled = requiredFields.every(field => formData[field]?.trim() !== "");
    const hasAcademicLevel = academicLevel !== "";
    const hasDepartment = department !== "";
    const noErrors = Object.keys(errors).length === 0;
    
    setIsFormValid(allFieldsFilled && hasAcademicLevel && hasDepartment && noErrors);
  }, [formData, academicLevel, department, errors]);

  const validateField = (name, value) => {
    let error = "";
    const trimmedValue = value.trim();
    
    switch(name) {
      case 'email':
        if (!trimmedValue) error = "This item requires input.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) 
          error = "Please enter a valid email address.";
        break;
      case 'mobile':
        if (!trimmedValue) error = "This item requires input.";
        else if (!/^[0-9+\s\-()]+$/.test(trimmedValue)) 
          error = "Numbers only. Special characters allowed: + - ( ) space";
        else if (trimmedValue.replace(/[^0-9]/g, '').length < 10) 
          error = "Please enter a valid phone number (at least 10 digits).";
        break;
      case 'landline':
        if (trimmedValue && !/^[0-9+\s\-()]+$/.test(trimmedValue)) 
          error = "Numbers only. Special characters allowed: + - ( ) space";
        break;
      case 'zipCode':
        if (!trimmedValue) error = "This item requires input.";
        else if (!/^[0-9]{4}$/.test(trimmedValue)) 
          error = "Numbers only. Must be exactly 4 digits.";
        break;
      case 'gsYear':
      case 'jhsYear':
      case 'shsYear':
        if (!trimmedValue) error = "This item requires input.";
        else if (!/^[0-9]+$/.test(trimmedValue)) error = "Numbers only.";
        else {
          const year = parseInt(trimmedValue);
          if (year < 1900 || year > 2026) error = "Year must be between 1900 and 2026.";
        }
        break;
      case 'gradeAvg':
        if (!trimmedValue) error = "This item requires input.";
        else if (!/^[0-9.]+$/.test(trimmedValue)) error = "Numbers only (decimals allowed).";
        else {
          const grade = parseFloat(trimmedValue);
          if (grade < 75 || grade > 100) error = "Grade must be between 75 and 100.";
        }
        break;
      case 'firstName': case 'middleName': case 'lastName': case 'religion':
      case 'street': case 'barangay': case 'city': case 'province':
      case 'gsName': case 'gsAddress': case 'jhsName': case 'jhsAddress':
      case 'shsName': case 'shsAddress': case 'dob': case 'gender': 
      case 'nationality': case 'program':
        if (!trimmedValue) error = "This item requires input.";
        break;
      default:
        break;
    }
    return error;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => {
        const newErrors = { ...prev };
        if (error) newErrors[name] = error;
        else delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const trimmedValue = value.trim();
    if (trimmedValue !== value) {
      setFormData(prev => ({ ...prev, [name]: trimmedValue }));
    }
    
    const error = validateField(name, trimmedValue);
    setErrors(prev => {
      const newErrors = { ...prev };
      if (error) newErrors[name] = error;
      else delete newErrors[name];
      return newErrors;
    });
  };

  const handleNumberInput = (e) => {
    const { name, value } = e.target;
    let filtered = value;
    
    if (['zipCode', 'gsYear', 'jhsYear', 'shsYear'].includes(name)) {
      filtered = value.replace(/[^0-9]/g, '');
    } else if (name === 'gradeAvg') {
      filtered = value.replace(/[^0-9.]/g, '');
      const parts = filtered.split('.');
      filtered = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : filtered;
    } else if (['mobile', 'landline'].includes(name)) {
      filtered = value.replace(/[^0-9+\s\-()]/g, '');
    }
    
    if (filtered !== value) {
      e.target.value = filtered;
    }
    setFormData(prev => ({ ...prev, [name]: filtered }));
    
    if (touched[name]) {
      const error = validateField(name, filtered);
      setErrors(prev => {
        const newErrors = { ...prev };
        if (error) newErrors[name] = error;
        else delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isFormValid) {
      alert("⚠️ Please fill in all required fields correctly before submitting.");
      return;
    }
    
    alert("✨ Registration submitted successfully! Your enrollment form has been received. 💕");
  };

  const undergraduatePrograms = {
    "College of Engineering and Architecture": [
      "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering",
      "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering",
      "BS Industrial Engineering", "BS Mechanical Engineering"
    ],
    "College of Computer Studies": [
      "BS Computer Science", "BS Data Science and Analytics",
      "BS Entertainment and Multimedia Computing", "BS Information Technology"
    ],
    "College of Business Education": [
      "BS Accountancy", "BS Accounting Information System",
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
      "Master in Information Systems", "Master in Information Technology",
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

  const FormField = ({ label, name, type = "text", placeholder, required = false, options, isNumber = false }) => (
    <div className="form-group">
      <label htmlFor={name}>{label} {required && '*'}</label>
      {type === "select" ? (
        <select
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          onBlur={handleBlur}
          className={errors[name] && touched[name] ? 'error' : ''}
          required={required}
        >
          <option value="">{placeholder}</option>
          {options?.map(opt => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          placeholder={placeholder}
          value={formData[name]}
          onChange={isNumber ? handleNumberInput : handleInputChange}
          onBlur={handleBlur}
          onKeyDown={type === "date" ? (e) => e.preventDefault() : undefined}
          max={type === "date" ? new Date().toISOString().split('T')[0] : undefined}
          className={errors[name] && touched[name] ? 'error' : ''}
          required={required}
        />
      )}
      {errors[name] && touched[name] && (
        <span className="error-message">{errors[name]}</span>
      )}
    </div>
  );

  return (
    <div className="container">
      <header className="header">
        <h1>💕 ADEI University Digital Registrar 💕</h1>
        <h2>Student Enrollment Registration Form</h2>
      </header>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>💝 Personal Information</legend>
          <div className="grid-4">
            <FormField label="First Name" name="firstName" placeholder="First Name" required />
            <FormField label="Middle Name" name="middleName" placeholder="Middle Name" required />
            <FormField label="Last Name" name="lastName" placeholder="Last Name" required />
            <FormField label="Suffix" name="suffix" placeholder="Jr., Sr., III" />
          </div>
          <div className="grid-3">
            <FormField label="Date of Birth" name="dob" type="date" required />
            <FormField label="Gender" name="gender" type="select" placeholder="Select Gender" required
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "non-binary", label: "Non-binary" }
              ]} />
            <FormField label="Nationality" name="nationality" type="select" placeholder="Select Nationality" required
              options={["Filipino", "American", "Chinese", "Japanese", "Korean", "Other"]} />
          </div>
          <FormField label="Religion" name="religion" placeholder="Religion" required />
        </fieldset>

        <fieldset>
          <legend>📧 Contact Details</legend>
          <div className="grid-2">
            <FormField label="Email Address" name="email" type="email" placeholder="student@example.com" required />
            <FormField label="Mobile Number" name="mobile" type="tel" placeholder="+63 912 345 6789" required isNumber />
          </div>
          <FormField label="Landline" name="landline" type="tel" placeholder="(02) 1234-5678" isNumber />
          <h3>Complete Home Address</h3>
          <div className="grid-2">
            <FormField label="Street" name="street" placeholder="Street Address" required />
            <FormField label="Barangay" name="barangay" placeholder="Barangay" required />
          </div>
          <div className="grid-3">
            <FormField label="City" name="city" placeholder="City" required />
            <FormField label="Province" name="province" placeholder="Province" required />
            <FormField label="Zip Code" name="zipCode" placeholder="1000" required isNumber />
          </div>
        </fieldset>

        <fieldset>
          <legend>🎓 Academic History</legend>
          <h3>Grade School</h3>
          <div className="grid-2">
            <FormField label="School Name" name="gsName" placeholder="Grade School Name" required />
            <FormField label="Year Graduated" name="gsYear" type="number" placeholder="2018" required isNumber />
          </div>
          <FormField label="School Address" name="gsAddress" placeholder="Grade School Address" required />

          <h3>Junior High School</h3>
          <div className="grid-2">
            <FormField label="School Name" name="jhsName" placeholder="Junior High School Name" required />
            <FormField label="Year Graduated" name="jhsYear" type="number" placeholder="2022" required isNumber />
          </div>
          <FormField label="School Address" name="jhsAddress" placeholder="Junior High School Address" required />

          <h3>Senior High School</h3>
          <div className="grid-3">
            <FormField label="School Name" name="shsName" placeholder="Senior High School Name" required />
            <FormField label="Year Graduated" name="shsYear" type="number" placeholder="2024" required isNumber />
            <FormField label="Grade Average" name="gradeAvg" type="number" placeholder="95.50" required isNumber />
          </div>
          <FormField label="School Address" name="shsAddress" placeholder="Senior High School Address" required />
        </fieldset>

        <fieldset>
          <legend>📚 Enrollment Choices</legend>
          <div className="form-group">
            <label>Academic Level *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="level" value="undergraduate"
                  onChange={(e) => { setAcademicLevel(e.target.value); setDepartment(""); }}
                  required />
                Undergraduate
              </label>
              <label className="radio-label">
                <input type="radio" name="level" value="graduate"
                  onChange={(e) => { setAcademicLevel(e.target.value); setDepartment(""); }} />
                Graduate
              </label>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Semester *</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="semester" value="1st" onChange={handleRadioChange} required />
                  1st Semester
                </label>
                <label className="radio-label">
                  <input type="radio" name="semester" value="2nd" onChange={handleRadioChange} />
                  2nd Semester
                </label>
                <label className="radio-label">
                  <input type="radio" name="semester" value="summer" onChange={handleRadioChange} />
                  Summer
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Campus *</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="campus" value="manila" onChange={handleRadioChange} required />
                  Manila
                </label>
                <label className="radio-label">
                  <input type="radio" name="campus" value="quezon-city" onChange={handleRadioChange} />
                  Quezon City
                </label>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="department">College Department *</label>
              <select id="department" value={department}
                onChange={(e) => { setDepartment(e.target.value); setFormData(prev => ({ ...prev, program: "" })); }}
                required disabled={!academicLevel}>
                <option value="">Select Department</option>
                {Object.keys(programs).map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <FormField label="Degree Program" name="program" type="select" placeholder="Select Program" required
              options={department && programs[department] ? programs[department] : []} />
          </div>
        </fieldset>

        <button type="submit" className="submit-btn" disabled={!isFormValid}>
          💌 Submit Registration 💌
        </button>
      </form>
    </div>
  );
}

export default App;
