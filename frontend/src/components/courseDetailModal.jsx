
import "../style/courseDetailModal.css"

const CourseDetailsModal = ({
    course,
    onClose,
    onAddLesson
}) => {

    if (!course) return null;

    return (
        <div
            className="course-details-overlay"
            onClick={onClose}
        >
            <div
                className="course-details-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="course-details-header">

                    <div>
                        <p className="course-id">
                            Course ID: {course.course_id}
                        </p>

                        <h2>{course.course_title}</h2>
                    </div>

                    <button
                        className="details-close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>

                </div>

                <hr />

                {/* Lessons Section */}
                <div className="course-lessons-section">

                    <div className="lessons-heading">
                        <div>
                            <h3>Course Lessons</h3>
                            <p>
                                {course.lessons?.length || 0} lessons available
                            </p>
                        </div>

                        <button
                            className="details-add-lesson-btn"
                            onClick={onAddLesson}
                        >
                            + Add Lessons
                        </button>
                    </div>

                    {/* Lessons List */}
                    <div className="course-lessons-list">

                        {course.lessons?.length > 0 ? (

                            course.lessons.map((lesson) => (

                                <div
                                    className="course-lesson-item"
                                    key={lesson.lesson_number}
                                >

                                    <div className="lesson-number">
                                        {lesson.lesson_number}
                                    </div>

                                    <div className="lesson-info">
                                        <h4>{lesson.lesson_title}</h4>
                                        <p>
                                            Lesson {lesson.lesson_number}
                                        </p>
                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="no-lessons">
                                <h3>No lessons added yet</h3>
                                <p>
                                    Start building your course by adding lessons.
                                </p>
                            </div>

                        )}

                    </div>

                </div>

            </div>
        </div>
    );
};

export default CourseDetailsModal;
