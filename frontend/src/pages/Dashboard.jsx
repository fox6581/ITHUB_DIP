// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import AdminLayout from "../сomponents/layout/AdminLayout";
import UserDashboardContent from "../сomponents/dashboard/UserDashboardContent";
import AdminChangePassword from "../сomponents/dashboard/AdminChangePassword";
import UserManagement from "./UserManagement";
import CarManagement from "./CarManagement";
import TestDriveManagement from "./TestDriveManagement";
import DealsPage from "./DealsPage";
import PaymentsPage from "./PaymentsPage";
import AuditLogsPage from "./AuditLogsPage";
import RequestsPage from "./RequestsPage";

export default function Dashboard() {
  const { role } = useAuth();
  const [activeSection, setActiveSection] = useState("users");

  if (role === "admin" ) {
    return (
      <AdminLayout
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      >
        {activeSection === "users" && <UserManagement />}
        {activeSection === "cars" && <CarManagement />}
        {activeSection === "testdrives" && <TestDriveManagement />}
        {activeSection === "deals" && <DealsPage />}
        {activeSection === "payments" && <PaymentsPage />}
        {activeSection === "auditlogs" && <AuditLogsPage />}
        {activeSection === "account" && <AdminChangePassword />}
        {activeSection === "requestspage" && <RequestsPage />}
      </AdminLayout>
    );
  }
   if (role === "manager" ) {
    return (
      <AdminLayout
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      >
        {activeSection === "users" && <UserManagement />}
        {activeSection === "cars" && <CarManagement />}
        {activeSection === "testdrives" && <TestDriveManagement />}
        {activeSection === "deals" && <DealsPage />}
        {activeSection === "payments" && <PaymentsPage />}
        {activeSection === "requestspage" && <RequestsPage />}
      </AdminLayout>
    );
  }

  return <UserDashboardContent />;
}
