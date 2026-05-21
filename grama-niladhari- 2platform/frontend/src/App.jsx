import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import CitizenRequestsPage from "./pages/citizen/CitizenRequestsPage.jsx";
import CitizenAppointmentsPage from "./pages/citizen/CitizenAppointmentsPage.jsx";
import CitizenMessagesPage from "./pages/citizen/CitizenMessagesPage.jsx";
import CitizenPaymentsPage from "./pages/citizen/CitizenPaymentsPage.jsx";
import NoticesPage from "./pages/notices/NoticesPage.jsx";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import AdminRequestsPage from "./pages/admin/AdminRequestsPage.jsx";
import AdminAppointmentsPage from "./pages/admin/AdminAppointmentsPage.jsx";
import AdminMessagesPage from "./pages/admin/AdminMessagesPage.jsx";
import AdminNoticesPage from "./pages/admin/AdminNoticesPage.jsx";
import ProtectedRoute from "./security/ProtectedRoute.jsx";
import AdminDailyNotesPage from "./pages/admin/AdminDailyNotesPage.jsx";
import AdminLandsPage from "./pages/admin/AdminLandsPage.jsx";
import AdminHouseholdsPage from "./pages/admin/AdminHouseholdsPage.jsx";
import AdminPublicInstitutionsPage from "./pages/admin/AdminPublicInstitutionsPage.jsx";
import AdminPaymentsPage from "./pages/admin/AdminPaymentsPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route element={<ProtectedRoute allowedRoles={["CITIZEN"]} />}>
          <Route path="/citizen/requests" element={<CitizenRequestsPage />} />
          <Route path="/citizen/appointments" element={<CitizenAppointmentsPage />} />
          <Route path="/citizen/messages" element={<CitizenMessagesPage />} />
          <Route path="/citizen/payments" element={<CitizenPaymentsPage />} />
          <Route path="/notices" element={<NoticesPage />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/requests" element={<AdminRequestsPage />} />
          <Route path="/admin/appointments" element={<AdminAppointmentsPage />} />
          <Route path="/admin/messages" element={<AdminMessagesPage />} />
          <Route path="/admin/notices" element={<AdminNoticesPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/daily-notes" element={<AdminDailyNotesPage />} />
          <Route path="/admin/households" element={<AdminHouseholdsPage />} />
          <Route path="/admin/lands" element={<AdminLandsPage />} />
          <Route path="/admin/public-institutions" element={<AdminPublicInstitutionsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
