import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import ClassesPage from "./pages/ClassesPage";
import MyBookingsPage from "./pages/MyBookingsPage";

import { AuthProvider } from "./context/AuthContext";

const AdminPanel = lazy(
  () => import("./pages/AdminPanel")
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<LoginPage />}
          />

          <Route
            path="/classes"
            element={
              <ProtectedRoute>
                <ClassesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <p>Loading Admin...</p>
                }
              >
                <AdminPanel />
              </Suspense>
            }
          />

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;