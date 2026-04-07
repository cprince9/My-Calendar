# 📅 Interactive Wall Calendar (React)

## 🚀 Live Demo

👉 https://your-project.vercel.app
*(Add your deployed Vercel link here)*

---

## 📌 Project Overview

This project is a **modern, interactive wall calendar component** built using React, inspired by a real-world wall calendar design.

It combines a **visually appealing layout (hero image + structured calendar)** with **interactive features like date range selection and notes**, making it both functional and user-friendly.

The project demonstrates strong frontend engineering skills including **component architecture, state management, and responsive design**.

---

## ✨ Features

### 📅 Wall Calendar Aesthetic

* Clean UI inspired by physical wall calendars
* Dedicated **hero image section** (`CalendarHero.js`)
* Balanced layout between calendar grid and notes panel

---

### 🎯 Date Range Selection

* Select **start and end date** directly from calendar
* Highlights:

  * Start date
  * End date
  * Intermediate dates
* Handled through centralized logic using a custom hook

---

### 📝 Notes System

* Add and manage notes through **SidePanel & SavedNotes components**
* Organized UI for better usability
* Notes persist across sessions

---

### 💾 Persistent Data (localStorage)

* Stores:

  * Selected date range
  * Notes
* Ensures data remains after refresh

---

### 📱 Fully Responsive Design

* Desktop → structured multi-section layout
* Mobile → stacked layout for better usability
* Smooth interaction across devices

---

## 🧠 Architecture & Code Design

This project follows a **modular and scalable architecture**:

### 🔹 Components

* `CalendarGrid.js` → Handles calendar rendering
* `CalendarHero.js` → Displays hero image and month info
* `SidePanel.js` → Input and interaction area
* `SavedNotes.js` → Displays stored notes

---

### 🔹 Custom Hook

* `useCalendarApp.js`

  * Centralized state management
  * Handles selection logic and notes
  * Keeps components clean and reusable

---

### 🔹 Utilities

* `dateUtils.js` → Date calculations and helpers

---

### 🔹 Constants

* `calendarData.js` → Static data and configuration

---

### 🔹 Styling

* `calendarStyles.js` → Centralized styling

---

## 📂 Project Structure

```bash id="bsl42k"
src/
 ├── components/
 │    ├── CalendarGrid.js
 │    ├── CalendarHero.js
 │    ├── SavedNotes.js
 │    ├── SidePanel.js
 │
 ├── constants/
 │    └── calendarData.js
 │
 ├── hooks/
 │    └── useCalendarApp.js
 │
 ├── styles/
 │    └── calendarStyles.js
 │
 ├── utils/
 │    └── dateUtils.js
 │
 ├── App.js
 ├── index.js
 └── index.css
```

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **State Management:** React Hooks
* **Styling:** Custom CSS / JS styles
* **Storage:** localStorage
* **Deployment:** Vercel

---

## ⚙️ How to Run Locally

### 1️⃣ Clone the repository

```bash id="wbnntb"
git clone https://github.com/cprince9/My-Calendar.git
```

### 2️⃣ Navigate to project folder

```bash id="pgxf6i"
cd My-Calendar
```

### 3️⃣ Install dependencies

```bash id="h75vca"
npm install
```

### 4️⃣ Start development server

```bash id="n1u8sp"
npm start
```

👉 Open:
http://localhost:3000

---

## 🏗️ Build for Production

```bash id="t9zv6x"
npm run build
```

---

## 🎥 Demo Video

👉 Add your video link here (Loom / YouTube)

**Suggested Demo Flow:**

* Select a date range
* Add notes
* Refresh page (show persistence)
* Show responsive design (mobile view)

---

## 🎯 Why This Project is Strong

* Demonstrates **clean architecture (components + hooks + utils)**
* Implements **interactive UI with real-world use case**
* Focuses on **user experience and usability**
* Uses **persistent storage without backend**
* Fully responsive and production-ready

---

## 🚀 Future Improvements

* 🌙 Dark mode
* 📅 Month navigation
* 📌 Notes per individual date
* 🎉 Holiday highlighting
* 🎥 Calendar flip animations

---

## 🙌 Acknowledgement

Built as part of a **Frontend Engineering Challenge**, focusing on UI/UX, responsiveness, and interaction design.

---

## 📬 Contact

Feel free to connect for feedback or collaboration!
