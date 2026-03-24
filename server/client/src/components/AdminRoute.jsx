import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const role = localStorage.getItem("role");

  // ✅ Allow only admin
  if (role === "admin") {
    return children;
  }

  // ❌ Block others
  return <Navigate to="/dashboard" />;
}

export default AdminRoute;