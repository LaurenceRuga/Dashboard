# 💕 ADEI University Digital Registrar - Enrollment Portal

A comprehensive student enrollment registration form with a beautiful Valentine's Day theme, built with React.

## 🌟 Features

### Complete Form Sections

1. **💝 Personal Information**
   - Name fields (First, Middle, Last, Suffix)
   - Date of Birth (calendar picker with click-only interaction)
   - Gender dropdown (Male, Female, Non-binary)
   - Nationality dropdown
   - Religion field

2. **📧 Contact Details**
   - Email address validation
   - Mobile number with pattern validation
   - Landline (optional)
   - Complete home address (Street, Barangay, City, Province, Zip Code)

3. **🎓 Academic History**
   - Grade School (Name, Year Graduated, Address)
   - Junior High School (Name, Year Graduated, Address)
   - Senior High School (Name, Year Graduated, Grade Average, Address)
   - Year constraints (1900-2026)

4. **📚 Enrollment Choices**
   - Academic Level (Radio: Undergraduate/Graduate)
   - Semester selection (Radio: 1st/2nd/Summer)
   - Campus selection (Radio: Manila/Quezon City)
   - Dynamic College Department dropdown
   - Dynamic Degree Program dropdown based on academic level

### Input Types Used
- `text` - Name fields, addresses, school names
- `email` - Email validation
- `tel` - Phone number fields with pattern validation
- `date` - Date of birth with keyboard input disabled
- `number` - Year graduated, grade average
- `radio` - Academic level, semester, campus
- `select` - Gender, nationality, department, program

### Degree Programs

**Undergraduate Programs:**
- College of Engineering and Architecture (8 programs)
- College of Computer Studies (4 programs)
- College of Business Education (6 programs)
- College of Arts (2 programs)

**Graduate Programs:**
- Doctorate Degrees (3 programs)
- Master's Degrees (10 programs)

## 🎨 Design Features

### Valentine's Theme
- Pink and red color palette (#ff6b9d, #d63447, #c06c84)
- Gradient backgrounds
- Heart emoji decorations
- Animated heartbeat effect on title
- Romantic, warm aesthetic

### CSS Grid Layout
- 4-column grid for name fields
- 3-column grid for personal info
- 2-column grid for contact details
- Responsive design that adapts to mobile (single column)

### Visual Feedback
- Focus states with pink border and shadow
- Smooth transitions and hover effects
- Transform animations on input focus
- Disabled state styling for dependent dropdowns

### Responsive Design
- Desktop: Multi-column grid layouts
- Tablet (≤768px): Single column layout
- Mobile (≤480px): Optimized padding and spacing

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

## 📋 Form Validation

- All required fields marked with asterisk (*)
- Email format validation
- Phone number pattern validation
- Date constraints (max: today's date)
- Zip code format (4 digits)
- Year range validation (1900-2026)
- Grade average range (75-100)
- Dependent dropdowns (program based on department and level)

## 🔧 Technical Implementation

### React Features
- Functional components with hooks
- State management with `useState`
- Conditional rendering for dynamic dropdowns
- Event handlers for form submission
- Controlled components

### Accessibility
- Proper label associations with `htmlFor`
- Semantic HTML structure
- Form validation feedback
- Keyboard navigation support

## 📦 Project Structure

```
enrollment-ui-design/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── App.js          # Main component with form logic
│   ├── App.css         # Valentine's theme styling
│   └── index.js        # React entry point
├── package.json
└── README.md
```

## 🎯 Deliverables Met

✅ Input Variety: Uses 7 different input types (text, email, tel, date, number, radio, select)  
✅ Visual Hierarchy: H1, H2, H3 headers distinguish sections  
✅ Validation Button: Clear "Submit Registration" button with Valentine's styling  
✅ Grid System: CSS Grid with responsive breakpoints  
✅ Focus States: Pink outline and shadow on active inputs  
✅ Date Constraints: Max date set to today, keyboard input disabled  

## 📝 Git Commit History

1. `feat: initial html structure and fieldsets with comprehensive form fields`
2. `style: implement css grid layout and focus states with Valentine's theme`
3. `fix: add date constraints and final validation with form submission handler`

## 💖 Design Philosophy

The Valentine's theme was chosen to make the formal enrollment process feel more welcoming and less intimidating. The pink and red color scheme, combined with heart emojis and smooth animations, creates a warm, friendly atmosphere while maintaining professional functionality.

## 🛠️ Technologies

- React 19.2.4
- CSS3 (Grid, Flexbox, Animations)
- HTML5 Form Validation
- Modern JavaScript (ES6+)

---

Made with 💕 for ADEI University
