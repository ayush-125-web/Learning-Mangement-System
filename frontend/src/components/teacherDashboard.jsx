import "../style/teacherDashboard.css";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_ME } from "../../graphQL/query/getme.js";
import { GET_COURSES } from "../../graphQL/query/getcourse.js";
import CreateCourseModal from "./createCourseForm.jsx";
import { useState } from "react";
import AddLessonModal from "./addLessonModal.jsx";
import CourseDetailsModal from "./courseDetailModal.jsx";
import { LOG_OUT } from "../../graphQL/mutation/logout.js";
import {useNavigate} from 'react-router-dom'
import { useApolloClient } from "@apollo/client/react";


function TeacherDashboard() {
  const [showPopUp,setShowPopUp]=useState(false)
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const navigate=useNavigate()
  const client=useApolloClient()


  const {
  data:userData,
  loading:userLoading,
  refetch:refetchUser,
  error:userError
  }=useQuery(GET_ME)

  const {
  data:courseData,
  loading:courseLoading,
  refetch:refetchCourses,
  error:courseError
  }=useQuery(GET_COURSES)

  const [
    useLogOut,
    {data,loading}
  ]=useMutation(LOG_OUT)


  const name=userData.me.user_name
  const courses=courseData?.teacher_courses??[]

  const selectedCourse = courses.find(
    course => course.course_id === selectedCourseId
  );

  const handleLogOut=async()=>{
    await useLogOut()
    await client.clearStore();
    navigate('/login')
  }
  
  
  return (
    <div className="dashboard">

      {/* Header */}
      <header className="dashboard-header">
        <div className="brand">
          LMS <span></span>
        </div>

        <div className="navbar-right">
          <div className="teacher-info">
            <div className="teacher-avatar">
              {userLoading ? "..." : name.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="teacher-name">
                {userLoading ? "..." : name}
              </p>
              <p className="teacher-role">Teacher</p>
            </div>
          <button className="logout-btn" onClick={handleLogOut}>
            Logout
          </button>
        </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">

        <div className="dashboard-heading">
          <div>
            <p className="welcome-text">Welcome back!</p>
            <h1>Your Dashboard</h1>
            <p className="dashboard-subtitle">
              Manage your courses and track your teaching activity.
            </p>
          </div>

          <button
            className="add-course-btn"
            onClick={() => setShowPopUp(true)}
          >
            <span>+</span> Add New Course
          </button>
        </div>

        {/* Courses Section */}
        <section className="courses-section">
          <div className="section-heading">
            <div>
              <h2>My Courses</h2>
              <p>All the courses created by you.</p>
            </div>

            <span className="course-count">
              {courses.length} Courses
            </span>
          </div>

          {courseLoading && (
            <p className="status-message">Loading your courses...</p>
          )}

          {courseError && (
            <p className="error-message">
              Failed to load courses: {courseError.message}
            </p>
          )}

          {!courseLoading && !courseError && courses.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📚</div>
              <h3>No courses yet</h3>
              <p>
                You haven't created any courses. Start by adding your
                first course.
              </p>
              <button
                className="add-course-btn"
                onClick={()=>setShowPopUp(true)}

              >
                + Create Your First Course
              </button>
            </div>
          )}
          {showPopUp && (
            <CreateCourseModal
              onClose={() => setShowPopUp(false)}
              onCreated={async () => {
              await Promise.all([
                refetchUser(),
                refetchCourses()
              ]);
            }}
            />
          )}

          {!courseLoading && !courseError && courses.length > 0 && (
            <div className="courses-grid">
              {courses.map((course) => (
                <article className="course-card" key={course.course_id}
                onClick={() => setSelectedCourseId(course.course_id)}>
                  <div className="course-card-top">
                    <span className="course-status">Published</span>
                  </div>

                  <h3>{course.course_title}</h3>

                  <div className="course-card-footer">
                    <span>Created by you</span>
                  </div>
                </article>
              ))}
            </div>
          )}
          {/* Course Details Modal */}
          {selectedCourse && !showLessonModal && (
              <CourseDetailsModal
                  course={selectedCourse}
                  onClose={() => setSelectedCourseId(null)}
                  onAddLesson={() => setShowLessonModal(true)}
              />
          )}

          {/* Add Lesson Modal */}
          {showLessonModal && selectedCourse && (
              <AddLessonModal
                  courseId={selectedCourse.course_id}
                  onClose={() => setShowLessonModal(false)}
                  onCreated={refetchCourses}
              />
          )}
        </section>
      </main>
    </div>
  );
}

export default TeacherDashboard;
