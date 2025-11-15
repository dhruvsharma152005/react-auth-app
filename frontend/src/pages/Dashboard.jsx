import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMe } from "../features/auth/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      dispatch(fetchMe());
    }
  }, [dispatch, user]);

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Dashboard</h2>
        <p className="card-subtitle">
          This page is only visible for logged-in users.
        </p>
      </div>

      {loading && !user && (
        <div className="alert alert-info">Loading your profile...</div>
      )}

      {user && (
        <div className="dashboard-body">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p className="text-muted">
            Extend this area with more features: profile, settings, stats, etc.
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
