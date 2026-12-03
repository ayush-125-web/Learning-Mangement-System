import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_ME } from "../../graphQL/query/getme.js";

const ProtectedRoute = ({ roleAllowed }) => {
  const { data, loading, error } = useQuery(GET_ME);

  if (loading) {
    return <div>Checking Your Credentials ..........</div>;
  }


  const user = data?.me;

  // User is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roleAllowed!==user.user_role) {
    return <Navigate to="/student/dasboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;