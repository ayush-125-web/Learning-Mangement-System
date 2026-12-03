import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_ME } from "../../graphQL/query/getme";

const PublicRoute = () => {
  const { data, loading, error } = useQuery(GET_ME,{
     fetchPolicy: "network-only",
  });

  //console.log(data)

  if (loading) {
    return <div>Checking Your session...</div>;
  }

  if (error) {
    return <div>Unable to verify session.Please try sometime later.</div>;
  }

  
  const user = data?.me;
  //console.log(user)

   if (!user) {
    return <Outlet />;
  }


  // Already logged in: redirect according to role
  if (user) {
    if (user.user_role === "TEACHER") {
      return <Navigate to="/teacher/dashboard" replace />;
    }
    else if (user.user_role === "STUDENT") {
      return <Navigate to="/student/dashboard" replace />;
    }
    else{
        return <div>You are not allowed to acess this role</div>
    }
  }
  return <div>Unauthorized role</div>;
};

export default PublicRoute;