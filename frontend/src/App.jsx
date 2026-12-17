
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import AddLead from "./pages/AddLead";
import LeadDetails from "./pages/LeadDetails";
import Contact from "./pages/Contact";
import Settings from "./pages/Settings";
import SetupAdmin from "./pages/SetupAdmin";

const AdminLayout = ({ children }) => (
  <ProtectedRoute>
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  </ProtectedRoute>
);

const AppRoutes = () => {
  const { admin } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={admin ? <Navigate to="/" /> : <Login />}
      />

      <Route path="/contact" element={<Contact />} />
      <Route path="/setup" element={<SetupAdmin />} />



      <Route
        path="/"
        element={<AdminLayout><Dashboard /></AdminLayout>}
      />

      <Route
        path="/leads"
        element={<AdminLayout><Leads /></AdminLayout>}
      />

      <Route
        path="/add-lead"
        element={<AdminLayout><AddLead /></AdminLayout>}
      />

      <Route
        path="/leads/:id"
        element={<AdminLayout><LeadDetails /></AdminLayout>}
      />

      <Route
        path="/settings"
        element={<AdminLayout><Settings /></AdminLayout>}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
