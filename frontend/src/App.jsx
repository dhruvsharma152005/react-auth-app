import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";

const App = () => {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main">
          <div className="page-container">
            <Routes>
              <Route
                path="/"
                element={
                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Welcome</h2>
                      <p className="card-subtitle">
                        Please Login
                      </p>
                    </div>
                    <div className="dashboard-body">
                      <p className="text-muted">
                        Use the links in the navbar to{" "}
                        <span className="text-link">Register</span> or{" "}
                        <span className="text-link">Login</span>.
                      </p>
                    </div>
                  </div>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
