import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../features/home/pages/Home";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import Dashboard from "../features/dashboard/pages/Dashboard";
import UploadResume from "../features/resume/pages/UploadResume";
import InterviewRoom from "../features/interview/pages/InterviewRoom";
import History from "../features/history/pages/History";
import Profile from "../features/profile/pages/Profile";

import InterviewSetup from "../features/interview/pages/InterviewSetup";

import ProtectedRoute from "../components/ProtectedRoute";
import ResumeAnalysis from "../features/resume/pages/ResumeAnalysis";
import InterviewPermission from "../features/interview/pages/InterviewPermission";
import InterviewResult from "../features/interview/pages/InterviewResult";

export default function AppRoutes() {

  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload-resume" element={<UploadResume />} />
        <Route
          path="/interview"
          element={<InterviewSetup />}
        />
        <Route
          path="/interview/:interviewId"
          element={<InterviewPermission />}
        />
        <Route
          path="/interview/:interviewId/room"
          element={<InterviewRoom />}
        />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/resume/:resumeId"
          element={<ResumeAnalysis />}
        />
        <Route

    path="/interview/result/:interviewId"

    element={<InterviewResult />}

/>
      </Route>

    </Routes>
  );
}