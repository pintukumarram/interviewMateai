InterviewMate/
|
|
|
client/
│
├── public/
│   ├── favicon.ico
│   ├── logo192.png
│   ├── logo512.png
│   ├── robots.txt
│   └── manifest.json
│
├── src/
│   │
│   ├── app/
│   │   ├── App.jsx
│   │   ├── AppRoutes.jsx
│   │   ├── providers.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero.png
│   │   │   ├── login-bg.png
│   │   │   └── avatar.png
│   │   │
│   │   ├── icons/
│   │   ├── logo/
│   │   └── animations/
│   │
│   ├── common/
│   │   ├── components/
│   │   │   ├── Button/
│   │   │   │   └── Button.jsx
│   │   │   ├── Input/
│   │   │   │   └── Input.jsx
│   │   │   ├── Card/
│   │   │   │   └── Card.jsx
│   │   │   ├── Loader/
│   │   │   │   └── Loader.jsx
│   │   │   ├── Navbar/
│   │   │   │   └── Navbar.jsx
│   │   │   ├── Sidebar/
│   │   │   │   └── Sidebar.jsx
│   │   │   ├── Modal/
│   │   │   │   └── Modal.jsx
│   │   │   └── EmptyState/
│   │   │
│   │   ├── constants/
│   │   │   ├── api.js
│   │   │   ├── routes.js
│   │   │   └── interviewTypes.js
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useAxios.js
│   │   │   └── useTimer.js
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── axios.js
│   │   │
│   │   └── utils/
│   │       ├── helpers.js
│   │       ├── validators.js
│   │       └── formatDate.js
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── InterviewContext.jsx
│   │
│   ├── features/
│   │
│   │   ├── auth/
│   │   │   ├── pages/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   └── ForgotPassword.jsx
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── hooks/
│   │   │
│   │   ├── dashboard/
│   │   │   ├── pages/
│   │   │   │   └── Dashboard.jsx
│   │   │   ├── components/
│   │   │   └── services/
│   │   │
│   │   ├── resume/
│   │   │   ├── pages/
│   │   │   │   ├── UploadResume.jsx
│   │   │   │   └── ResumeDetails.jsx
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── hooks/
│   │   │
│   │   ├── interview/
│   │   │   ├── pages/
│   │   │   │   ├── InterviewSetup.jsx
│   │   │   │   ├── InterviewRoom.jsx
│   │   │   │   └── InterviewReport.jsx
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   └── utils/
│   │   │
│   │   ├── history/
│   │   │   ├── pages/
│   │   │   │   ├── History.jsx
│   │   │   │   └── HistoryDetails.jsx
│   │   │   ├── components/
│   │   │   └── services/
│   │   │
│   │   ├── profile/
│   │   │   ├── pages/
│   │   │   │   └── Profile.jsx
│   │   │   ├── components/
│   │   │   └── services/
│   │   │
│   │   └── analytics/
│   │       ├── pages/
│   │       ├── components/
│   │       └── services/
│   │
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   ├── DashboardLayout.jsx
│   │   └── AuthLayout.jsx
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── animations.css
│   │
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
|
|
|
|
server/
│
├── app/
│
│   ├── config/
│   │      config.py
│   │
│   ├── extensions/
│   │      database.py
│   │      jwt.py
│   │
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   │
│   └── __init__.py
│
├── uploads/
├── migrations/
│
├── .env
├── requirements.txt
└── run.py