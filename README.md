# 👁️ Project Drishti – Frontend Dashboard
### AI-Powered Crowd Monitoring & Emergency Response Interface

---

## 📖 Overview
The **Project Drishti Frontend** is a real-time, interactive dashboard designed to support safety operations at large public events. It visualizes live crowd analytics, AI-based detections, anomalies, and emergency response data in a centralized command interface.

This frontend communicates with AI-powered backend services to display **crowd density, people count, anomaly alerts, predictive trends, and emergency routing**, enabling authorities to take proactive and informed decisions.

---

## 🎯 Key Objectives
- Visualize real-time crowd monitoring using live video feeds
- Display AI-driven analytics such as people count and crowd density
- Highlight anomalies and potential safety risks
- Support emergency response through live maps and hospital search
- Provide AI-generated situational summaries for commanders

---

## 🖥️ Features

### 🎥 Live Crowd Monitoring
- Displays live camera feed
- AI-detected individuals are shown with bounding boxes
- Real-time updates for crowd movement and density

### 📊 Real-Time Analytics Dashboard
- Current People Count
- Anomalies Detected
- Crowd Density Score
- Live crowd trend graph

### 🧠 AI-Powered Situational Summary
- “Generate Summary” button
- Uses Gemini-based AI (via backend)
- Produces concise, actionable security briefings

### 🗺️ Emergency Map & Response
- Live emergency map view
- “Use My Location” for GPS-based positioning
- “Search Nearest Hospitals” using Google Maps API
- Supports faster emergency response coordination

---

## 🛠️ Tech Stack

### 🔹 Frontend
- **React.js**
- JavaScript (ES6+)
- CSS

### 🔹 Visualization
- Charts for live crowd data
- Interactive map components

### 🔹 Cloud & Deployment
- Firebase Hosting
- Firebase configuration files included

---



frontend/
│
├── public/ # Static assets
├── src/
│ ├── components/ # Reusable UI components
│ │ ├── CameraFeed.jsx
│ │ ├── ChartCard.jsx
│ │ ├── Dashboard.jsx
│ │ ├── MapView.jsx
│ │ ├── Navbar.jsx
│ │ └── SummaryCard.jsx
│ │
│ ├── App.jsx # Main application component
│ ├── config.js # App configuration
│ ├── index.js # Entry point
│ └── index.css # Global styles
│
├── build/ # Production build
├── firebase.json # Firebase hosting config
├── .firebaserc # Firebase project settings
├── package.json # Dependencies
└── README.md # Project documentation

## 📂 Project Structure



## ▶️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/project-drishti.git
2️⃣ Navigate to frontend folder
bash
Copy code
cd project-drishti/frontend
3️⃣ Install dependencies
bash
Copy code
npm install
▶️ Run the Application
bash
Copy code
npm start
The application will run on:

arduino
Copy code
http://localhost:3000
🚀 Deployment (Firebase)
bash
Copy code
npm run build
firebase deploy
