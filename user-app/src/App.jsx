import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { useEffect, useState } from "react";

import { AuthProvider } from "./context/AuthContext";
import { checkForUpdate } from "./services/updateChecker";

import Login from "./pages/Login";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

import DashboardLayout from "./components/layout/DashboardLayout";

import ManagerShell from "./components/manager/ManagerShell";
import EmployeeLayout from "./components/employee/EmployeeLayout";

// =========================================================
// MANAGER
// =========================================================

import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ManagerEmployees from "./pages/manager/Employees";
import ManagerTeams from "./pages/manager/Teams";
import ManagerPerformance from "./pages/manager/Performance";
import ManagerAttendance from "./pages/manager/Attendance";
import ManagerLeave from "./pages/manager/Leave";
import ManagerMyAttendance from "./pages/manager/MyAttendance";
import ManagerMyLeave from "./pages/manager/MyLeave";
import ManagerPayroll from "./pages/manager/Payroll";
import ManagerMyPayroll from "./pages/manager/MyPayroll";

import ManagerProfile from "./pages/manager/Profile";
import ManagerSettings from "./pages/manager/Settings";

// =========================================================
// HR
// =========================================================

import HRDashboard from "./pages/hr/HRDashboard";
import Employees from "./pages/hr/Employees";
import Attendance from "./pages/hr/Attendance";
import Leave from "./pages/hr/Leave";
import Recruitment from "./pages/hr/Recruitment";
import Payroll from "./pages/hr/Payroll";
import Reports from "./pages/hr/Reports";

// =========================================================
// EMPLOYEE
// =========================================================

import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeAttendance from "./pages/employee/Attendance";
import EmployeeLeave from "./pages/employee/Leave";
import EmployeePayroll from "./pages/employee/Payroll";
import EmployeeProfile from "./pages/employee/Profile";
import EmployeeSettings from "./pages/employee/Settings";

// =========================================================
// GLOBAL STYLES
// =========================================================

import "./App.css";

// =========================================================
// WORKSPACE
// =========================================================

function Workspace({ title }) {
  return (
    <div className="atlas-workspace">
      <div className="atlas-workspace-inner">
        <h1>{title}</h1>

        <p>Project Atlas workspace</p>
      </div>
    </div>
  );
}

// =========================================================
// UNAUTHORIZED
// =========================================================

function Unauthorized() {
  return (
    <div className="atlas-unauthorized">
      <div>
        <h1>Access Denied</h1>

        <p>
          You do not have permission to access this workspace.
        </p>
      </div>
    </div>
  );
}

// =========================================================
// HR / BILLING SHELL
// =========================================================

function ProtectedLayout({ children }) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}

// =========================================================
// EMPLOYEE SHELL
// =========================================================
//
// ALL EMPLOYEE PAGES USE THE SAME SHELL.
//
// EmployeeLayout contains:
//   - EmployeeSidebar
//   - Employee main content area
//
// This ensures the sidebar remains visible when navigating
// between Dashboard, Attendance, Leave, Payslips, Profile
// and Settings.
//

function EmployeeShell({ children }) {
  return (
    <EmployeeLayout>
      {children}
    </EmployeeLayout>
  );
}

// =========================================================
// UPDATE NOTIFICATION
// =========================================================


function UpdateNotification({ update, onClose }) {
  if (!update) return null;

  const handleUpdate = () => {
    window.open(update.apkUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background: "rgba(15, 23, 42, 0.55)",
        backdropFilter: "blur(5px)",
        zIndex: 99999,
        boxSizing: "border-box",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="atlas-update-title"
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "#ffffff",
          color: "#172033",
          borderRadius: "22px",
          padding: "26px",
          boxShadow: "0 25px 70px rgba(0,0,0,0.25)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              margin: "0 auto 16px",
              borderRadius: "20px",
              background: "#eef2ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
            }}
          >
            🚀
          </div>

          <div
            style={{
              color: "#4f46e5",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            UPDATE AVAILABLE
          </div>

          <h2
            id="atlas-update-title"
            style={{
              margin: "10px 0 8px",
              fontSize: "23px",
              fontWeight: 800,
            }}
          >
            New version available!
          </h2>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Update Project Atlas to enjoy the latest improvements.
          </p>
        </div>

        <div
          style={{
            marginTop: "22px",
            padding: "16px",
            borderRadius: "14px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ color: "#64748b", fontSize: "12px" }}>
            NEW VERSION
          </div>

          <div
            style={{
              marginTop: "5px",
              fontSize: "21px",
              fontWeight: 800,
            }}
          >
            Project Atlas v{update.version}
          </div>

          <p
            style={{
              margin: "10px 0 0",
              color: "#64748b",
              fontSize: "13px",
              lineHeight: 1.6,
            }}
          >
            {update.releaseNotes}
          </p>
        </div>

        <button
          type="button"
          onClick={handleUpdate}
          style={{
            width: "100%",
            marginTop: "22px",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#172033",
            color: "#ffffff",
            fontSize: "15px",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          DOWNLOAD UPDATE
        </button>

        <button
          type="button"
          onClick={onClose}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "12px",
            border: "none",
            background: "transparent",
            color: "#64748b",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Maybe later
        </button>

        <p
          style={{
            textAlign: "center",
            margin: "12px 0 0",
            color: "#94a3b8",
            fontSize: "11px",
          }}
        >
          Download and install the APK to complete the update.
        </p>
      </div>
    </div>
  );
}

// =========================================================
// APP
// =========================================================

function App() {
  const [availableUpdate, setAvailableUpdate] = useState(null);

  useEffect(() => {
    let mounted = true;

    checkForUpdate().then((update) => {
      if (mounted && update) {
        console.log("Atlas update available:", update);
        setAvailableUpdate(update);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <UpdateNotification
        update={availableUpdate}
        onClose={() => setAvailableUpdate(null)}
      />

      <BrowserRouter>
        <AuthProvider>

          <Routes>

            {/* ===================================================
                PUBLIC
            =================================================== */}

            <Route
              path="/"
              element={
                <Navigate
                  to="/login"
                  replace
                />
              }
            />

            <Route
              path="/login"
              element={
                <Login />
              }
            />

            <Route
              path="/unauthorized"
              element={
                <Unauthorized />
              }
            />

            {/* ===================================================
                PROTECTED
            =================================================== */}

            <Route
              element={
                <ProtectedRoute />
              }
            >

              {/* =================================================
                  MANAGER
              ================================================= */}

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["manager"]}
                  />
                }
              >

                <Route
                  path="/manager"
                  element={
                    <ManagerShell>
                      <ManagerDashboard />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/employees"
                  element={
                    <ManagerShell>
                      <ManagerEmployees />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/teams"
                  element={
                    <ManagerShell>
                      <ManagerTeams />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/performance"
                  element={
                    <ManagerShell>
                      <ManagerPerformance />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/attendance"
                  element={
                    <ManagerShell>
                      <ManagerAttendance />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/leave"
                  element={
                    <ManagerShell>
                      <ManagerLeave />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/payroll"
                  element={
                    <ManagerShell>
                      <ManagerPayroll />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/my-attendance"
                  element={
                    <ManagerShell>
                      <ManagerMyAttendance />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/my-leave"
                  element={
                    <ManagerShell>
                      <ManagerMyLeave />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/my-payroll"
                  element={
                    <ManagerShell>
                      <ManagerMyPayroll />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/profile"
                  element={
                    <ManagerShell>
                      <ManagerProfile />
                    </ManagerShell>
                  }
                />

                <Route
                  path="/manager/settings"
                  element={
                    <ManagerShell>
                      <ManagerSettings />
                    </ManagerShell>
                  }
                />

              </Route>

              {/* =================================================
                  BILLING
              ================================================= */}

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["billing"]}
                  />
                }
              >

                <Route
                  path="/billing"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Billing Software" />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/billing/invoices"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Invoices" />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/billing/customers"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Customers" />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/billing/payments"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Payments" />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/billing/expenses"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Expenses" />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/billing/reports"
                  element={
                    <ProtectedLayout>
                      <Workspace title="Billing Reports" />
                    </ProtectedLayout>
                  }
                />

              </Route>

              {/* =================================================
                  HR
              ================================================= */}

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["hr"]}
                  />
                }
              >

                <Route
                  path="/hr"
                  element={
                    <ProtectedLayout>
                      <HRDashboard />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/employees"
                  element={
                    <ProtectedLayout>
                      <Employees />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/attendance"
                  element={
                    <ProtectedLayout>
                      <Attendance />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/leave"
                  element={
                    <ProtectedLayout>
                      <Leave />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/recruitment"
                  element={
                    <ProtectedLayout>
                      <Recruitment />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/payroll"
                  element={
                    <ProtectedLayout>
                      <Payroll />
                    </ProtectedLayout>
                  }
                />

                <Route
                  path="/hr/reports"
                  element={
                    <ProtectedLayout>
                      <Reports />
                    </ProtectedLayout>
                  }
                />

              </Route>

              {/* =================================================
                  EMPLOYEE
              ================================================= */}

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["employee"]}
                  />
                }
              >

                {/* =================================================
                    DASHBOARD
                ================================================= */}

                <Route
                  path="/employee"
                  element={
                    <EmployeeShell>
                      <EmployeeDashboard />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    ATTENDANCE
                ================================================= */}

                <Route
                  path="/employee/attendance"
                  element={
                    <EmployeeShell>
                      <EmployeeAttendance />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    LEAVE
                ================================================= */}

                <Route
                  path="/employee/leave"
                  element={
                    <EmployeeShell>
                      <EmployeeLeave />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    TASKS
                ================================================= */}

                <Route
                  path="/employee/tasks"
                  element={
                    <EmployeeShell>
                      <Workspace title="Employee Tasks" />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    PAYSLIPS
                ================================================= */}

                <Route
                  path="/employee/payslips"
                  element={
                    <EmployeeShell>
                      <EmployeePayroll />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    PAYROLL
                ================================================= */}

                <Route
                  path="/employee/payroll"
                  element={
                    <EmployeeShell>
                      <EmployeePayroll />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    PROFILE
                ================================================= */}

                <Route
                  path="/employee/profile"
                  element={
                    <EmployeeShell>
                      <EmployeeProfile />
                    </EmployeeShell>
                  }
                />

                {/* =================================================
                    SETTINGS
                ================================================= */}

                <Route
                  path="/employee/settings"
                  element={
                    <EmployeeShell>
                      <EmployeeSettings />
                    </EmployeeShell>
                  }
                />

              </Route>

            </Route>

            {/* ===================================================
                UNKNOWN ROUTES
            =================================================== */}

            <Route
              path="*"
              element={
                <Navigate
                  to="/login"
                  replace
                />
              }
            />

          </Routes>

        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;