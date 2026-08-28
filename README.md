# SkillSync 🚀

SkillSync is a full-stack skill assessment and learning platform that helps users test their knowledge, track skill progress, and follow personalized learning roadmaps.

Users can take quizzes across different domains, receive instant results, monitor their performance, and manage their account through a secure authentication system.

---

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected backend routes
- Secure password hashing using bcrypt
- Change password functionality
- Logout functionality

### 🧠 Skill Assessment
- Quiz-based skill assessment
- Multiple quiz domains:
  - Coding
  - Design
  - Communication
- Randomly selected questions
- Timed quizzes
- Multiple-choice questions
- Automatic score calculation
- Instant quiz results

### 📊 Progress Tracking
- Track skill-wise progress
- Store quiz attempts
- View quiz history
- View highest score
- View average score
- Track total questions attempted
- Track total quiz time

### 🗺️ Learning Roadmap
- Select a learning category
- Select a specific skill
- Generate a learning roadmap
- Browse skills by category

### 📄 PDF Analyzer
- PDF analysis functionality
- Dedicated PDF Analyzer interface

### ⚙️ Account Settings
- Update profile name
- View account information
- Change password
- Secure logout

### 🎨 User Interface
- Responsive web interface
- Dashboard
- Navigation sidebar
- Interactive quiz interface
- Progress tracking
- Settings interface
- Roadmap interface

---

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API
- LocalStorage

### Backend

- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

### Database

- MongoDB
- Mongoose

---

## 📁 Project Structure

```text
SkillSync/
│
├── client/
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── dashboard.js
│   │   ├── quiz.js
│   │   ├── quiz-result.js
│   │   ├── roadmap.js
│   │   └── settings.js
│   │
│   ├── pages/
│   │   ├── dashboard.html
│   │   ├── login.html
│   │   ├── pdf-analyzer.html
│   │   ├── quiz.html
│   │   ├── quiz-result.html
│   │   ├── quiz-selection.html
│   │   ├── register.html
│   │   ├── roadmap.html
│   │   └── settings.html
│   │
│   └── index.html
│
├── server/
│   │
│   ├── config/
│   │
│   ├── controllers/
│   │
│   ├── data/
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │
│   ├── .env
│   ├── db.js
│   └── server.js
│
├── .gitignore
├── package.json
└── README.md
