import { useQuery } from "@apollo/client/react";
import { GET_ALL_COURSES } from "../../graphQL/query/getallcourses.js";
import { GET_MY_ENROLLED_COURSES } from "../../graphQL/query/getmyenrolledcourses.js";
import "../style/studentDashboard.css";
import { useMutation } from "@apollo/client/react";
import { GET_ME } from "../../graphQL/query/getme.js";
import { ENROLL_IN_COURSE } from "../../graphQL/mutation/enrollInCourse.js";
import { useState } from "react";
import { MARK_LESSON_COMPLETED } from "../../graphQL/mutation/markLessonComplete.js";
import { LOG_OUT } from "../../graphQL/mutation/logout.js";
import { useNavigate } from "react-router-dom";
import { useApolloClient } from "@apollo/client/react";

function StudentDashboard() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedEnrollCourse, setSelectedEnrollCourse] = useState(null);
  const navigate=useNavigate()
  const client=useApolloClient()

  const [markLessonCompleted, { loading: markLessonLoad }] = useMutation(
    MARK_LESSON_COMPLETED,
  );

  const {
    data: coursesData,
    loading: coursesLoading,
    error: coursesError,
  } = useQuery(GET_ALL_COURSES);

  const {
    data: userData,
    loading: userLoading,
    refetch: refetchUser,
    error: userError,
  } = useQuery(GET_ME);

  const {
    data: enrolledData,
    loading: enrolledLoading,
    error: enrolledError,
  } = useQuery(GET_MY_ENROLLED_COURSES);

  const [enrollCourse, { loading, error }] = useMutation(ENROLL_IN_COURSE, {
    refetchQueries: [
      { query: GET_ALL_COURSES },
      { query: GET_MY_ENROLLED_COURSES },
    ],
    awaitRefetchQueries: true,
  });

  const [useLogOut,{loading:logOutLoading,error:logOutError}]=useMutation(LOG_OUT)

  //console.log(enrolledData)

  const allCourses = coursesData?.avail_courses || [];
  //console.log(allCourses);
  const enrolledCourses = enrolledData?.get_my_enrolled_courses?.courses || [];
  //console.log(enrolledCourses);

  const completed_lesson =
    enrolledData?.get_my_enrolled_courses?.lesson_completed;

  const availableCourses = allCourses.filter(
    (course) =>
      !enrolledCourses.some(
        (enrolled) => enrolled.course_id === course.course_id,
      ),
  );

  const user = userData.me;

  const handleEnroll = async (courseId) => {
    try {
      await enrollCourse({
        variables: {
          courseId,
        },
      });

      console.log("Successfully enrolled!");
    } catch (error) {
      console.log(error.message);
    }
  };

  if (coursesLoading || enrolledLoading) {
    return <div className="student-loading">Loading dashboard...</div>;
  }

  if (coursesError || enrolledError) {
    return (
      <div className="student-error">
        Something went wrong while loading courses.
      </div>
    );
  }

  const handleLogOut=async()=>{
    try{
      await useLogOut()
      await client.clearStore();
      navigate('/login')

    }catch(err){
      console.log(err)
    }
  }

  return (
    <>
      {/* Top Header */}
      <header className="main-header">
        <div className="header-logo">
          LMS <span></span>
        </div>

        <div className="navbar-right">
          <div className="header-profile">
            <div className="profile-avatar">
              {userLoading ? "..." : user.user_name.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <h3>{user.user_name}</h3>
              <p>{user.user_role}</p>
            </div>
          </div>

          <button className="logout-btn" onClick={handleLogOut}>
            Logout
          </button>
        </div>
      </header>

      {/* Student Dashboard */}
      <div className="student-dashboard">
        <div className="student-header">
          <div>
            <h1>Student Dashboard</h1>
            <p>Welcome back! Continue your learning journey.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="student-stats">
          <div className="student-stat-card">
            <div>
              <h2>{allCourses.length}</h2>
              <p>Courses Offered</p>
            </div>
          </div>

          <div className="student-stat-card">
            <div>
              <h2>{enrolledCourses.length}</h2>
              <p>Enrolled Courses</p>
            </div>
          </div>
        </div>

        {/* Course Sections */}
        <div className="student-course-sections">
          {/* All Courses */}
          <section className="student-course-section">
            <div className="section-header">
              <div>
                <h2>All Courses</h2>
                <p>Explore courses and start learning</p>
              </div>

              <span className="course-count">{availableCourses.length}</span>
            </div>

            <div className="student-course-list">
              {availableCourses.length === 0 ? (
                <div className="empty-courses">
                  <i className="fa-solid fa-book-open"></i>
                  <p>No new courses available.</p>
                </div>
              ) : (
                availableCourses.map((course) => (
                  <div
                    className="student-course-card"
                    key={course.course_id}
                    onClick={() => setSelectedCourse(course)}
                  >
                    <div className="course-card-content">
                      <h3>{course.course_title}</h3>

                      <p>{course.lessons?.length || 0} Lessons</p>

                      <p>
                        Offered By : {course.teacher?.user_name || "Instructor"}
                      </p>

                      <button
                        className="enroll-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEnroll(course.course_id);
                        }}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* My Learning */}
          <section className="student-course-section">
            <div className="section-header">
              <div>
                <h2>My Learning</h2>
                <p>Continue where you left off</p>
              </div>

              <span className="course-count enrolled-count">
                {enrolledCourses.length}
              </span>
            </div>

            <div className="student-course-list">
              {enrolledCourses.length === 0 ? (
                <div className="empty-courses">
                  <p>You haven't enrolled in any course yet.</p>
                </div>
              ) : (
                enrolledCourses.map((course) => {
                  const count = completed_lesson.filter(
                    (lesson) => lesson.course.course_id === course.course_id,
                  ).length;

                  console.log(count);
                  return (
                    <div className="student-course-card" key={course._id}>
                      <div className="course-card-content">
                        
                        {count===course.lessons.length ? <h3><s>{course.course_title}</s></h3>:
                        <h3>{course.course_title}</h3>}
            
                        <p>
                          {count}/{course.lessons.length} Lessons Completed
                        </p>
                        <p>
                          Created By :{" "}
                          {course.teacher?.user_name || "Instructor"}
                        </p>
                        <button
                          className="continue-btn"
                          onClick={() => setSelectedEnrollCourse(course)}
                        >
                          Continue Learning
                        </button>
                      </div>
                    </div>
                  );
                })
              )}

              {selectedCourse && (
                <div
                  className="course-modal-overlay"
                  onClick={() => setSelectedCourse(null)}
                >
                  <div
                    className="course-details-modal"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="modal-header">
                      <div>
                        <h2>{selectedCourse.course_title}</h2>
                        <p>Course ID: {selectedCourse.course_id}</p>
                      </div>

                      <button
                        className="modal-close-btn"
                        onClick={() => setSelectedCourse(null)}
                      >
                        &times;
                      </button>
                    </div>

                    <div className="modal-course-info">
                      <span>
                        <i className="fa-solid fa-book-open"></i>
                        {selectedCourse.lessons?.length || 0} Lessons
                      </span>

                      <span>
                        <i className="fa-solid fa-user"></i>
                        {selectedCourse.teacher?.user_name || "Instructor"}
                      </span>
                    </div>

                    <div className="modal-lessons-section">
                      <h3>Course Curriculum</h3>

                      {selectedCourse.lessons?.length > 0 ? (
                        selectedCourse.lessons.map((lesson, index) => (
                          <div
                            className="modal-lesson-card"
                            key={lesson._id || index}
                          >
                            <div className="lesson-number">
                              {lesson.lesson_number}
                            </div>

                            <div className="lesson-details">
                              <h4>{lesson.lesson_title}</h4>
                              <p>Lesson {lesson.lesson_number}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="empty-courses">
                          <i className="fa-solid fa-book-open"></i>
                          <p>No lessons added to this course yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {selectedEnrollCourse && (
                <div
                  className="course-modal-overlay"
                  onClick={() => setSelectedEnrollCourse(null)}
                >
                  <div
                    className="course-details-modal"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="modal-header">
                      <div>
                        <h2>{selectedEnrollCourse.course_title}</h2>
                        <p>Course ID: {selectedEnrollCourse.course_id}</p>
                      </div>

                      <button
                        className="modal-close-btn"
                        onClick={() => setSelectedEnrollCourse(null)}
                      >
                        &times;
                      </button>
                    </div>

                    <div className="modal-course-info">
                      <span>
                        <i className="fa-solid fa-book-open"></i>
                        {selectedEnrollCourse.lessons?.length || 0} Lessons
                      </span>

                      <span>
                        <i className="fa-solid fa-user"></i>
                        {selectedEnrollCourse.teacher?.user_name ||
                          "Instructor"}
                      </span>
                    </div>

                    <div className="modal-lessons-section">
                      <h3>Course Curriculum</h3>

                      {selectedEnrollCourse.lessons?.length > 0 ? (
                        selectedEnrollCourse.lessons.map((lesson, index) => {
                          const isCompleted = completed_lesson.some(
                            (l) =>
                              l?.course.course_id ===
                                selectedEnrollCourse.course_id &&
                              l?.lesson_number === lesson.lesson_number,
                          );
                          // console.log(completed_lesson);
                          // console.log(selectedEnrollCourse.course_id);
                          // console.log(lesson.lesson_number);

                          return (
                            <div
                              className="modal-lesson-card"
                              key={lesson._id || index}
                            >
                              <div className="lesson-number">
                                {lesson.lesson_number}
                              </div>

                              <div
                                className="lesson-details"
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  justifyContent: "space-between",
                                }}
                              >
                                <div>
                                  <h4>{lesson.lesson_title}</h4>
                                  <p>Lesson {lesson.lesson_number}</p>
                                </div>
                                <div>
                                  <button
                                    disabled={isCompleted}
                                    onClick={async () => {
                                      await markLessonCompleted({
                                        variables: {
                                          courseId:
                                            selectedEnrollCourse.course_id,
                                          lesson_number: Number(
                                            lesson.lesson_number,
                                          ),
                                        },
                                        refetchQueries: [
                                          { query: GET_MY_ENROLLED_COURSES },
                                        ],
                                        awaitRefetchQueries: true,
                                      });
                                    }}
                                    style={{
                                      background: isCompleted
                                        ? "#16a34a"
                                        : "white",
                                      color: isCompleted ? "white" : "black",
                                      border: "1px solid grey",
                                      padding: "8px",
                                      cursor: isCompleted
                                        ? "not-allowed"
                                        : "pointer",
                                    }}
                                  >
                                    {isCompleted ? "COMPLETED ✓" : "DONE"}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="empty-courses">
                          <i className="fa-solid fa-book-open"></i>
                          <p>No lessons added to this course yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default StudentDashboard;
