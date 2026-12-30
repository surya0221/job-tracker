# Job Application & Interview Tracker (MERN Stack)

A full-stack web application built with **MongoDB, Express.js, React.js, and Node.js** to track job applications, internship drives, interview dates, stipends/CTC, and application statuses in one place.

## Features
- **Full CRUD:** Add, edit, view, and delete job applications persisted in MongoDB Atlas.
- **Server-side Search & Filter:** Filter applications by status (`Applied`, `Shortlisted`, `Interview`, `Offer`, `Rejected`) and search by company name via Express query parameters.
- **Summary Dashboard:** Live count of displayed applications, shortlisted roles, and interviews.
- **Validation & Error Handling:** Frontend form checks plus Mongoose schema validation and centralized Express error-handling middleware (`400` for validation/invalid IDs, `404` for missing records).

## Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB Atlas, Mongoose
- **Testing & AI Tools:** Thunder Client, Frigga Code0 VS Code Extension

## Architecture
```text
job-tracker-mern/
├── backend/
│   ├── config/db.js          # MongoDB Atlas connection
│   ├── models/Application.js # Mongoose schema & validation
│   ├── controllers/appController.js
│   ├── routes/appRoutes.js
│   ├── middleware/errorHandler.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   └── src/
│       ├── components/       # AppForm.jsx, AppList.jsx
│       ├── services/api.js   # Axios API wrapper
│       ├── App.jsx
│       └── App.css
└── README.md
