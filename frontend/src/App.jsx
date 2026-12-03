import Login from "./components/login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./components/signup";
import Landing from "./components/landing";
import TeacherDashboard from "./components/teacherDashboard";
import ProtectedRoute from "./components/protectedRoute";
import StudentDashBoard from "./components/studentDashboard";
import PublicRoute from "./components/publicRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing/>}></Route>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>
          <Route element={<ProtectedRoute roleAllowed={"TEACHER"}/>}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard/>}></Route>
          </Route>
          <Route element={<ProtectedRoute roleAllowed={"STUDENT"}/>}>
             <Route path="/student/dashboard" element={<StudentDashBoard/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
