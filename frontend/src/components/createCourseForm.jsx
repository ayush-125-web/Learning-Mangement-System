import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CREATE_COURSE } from "../../graphQL/mutation/createCourse";
import "../style/createCourseForm.css";

const CreateCourseModal = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    course_id: "",
    course_title: "",
  });

  const [createCourse, { loading, error }] = useMutation(CREATE_COURSE);

  const handleCourseChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData.course_id.trim())

    const courseInput={
      course_id: formData.course_id.trim(),
      course_title: formData.course_title.trim(),
    }

    try {
      const course=await createCourse({
        variables: {
          courseInput: courseInput
        },
      });
      console.log(course)

      await onCreated?.();
      onClose();
    } catch (err) {
      console.error("Course creation failed:", err);
    }
  };

  return (
    <div className="course-modal-overlay" onClick={onClose}>
      <div className="course-modal" onClick={(e) => e.stopPropagation()}>
        <div className="course-modal-header">
          <div>
            <span className="modal-eyebrow">EDUSPHERE</span>
            <h2>Create New Course</h2>
            <p>Start building your next learning experience.</p>
          </div>

          <button type="button" className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <h3 className="form-section-title">Course Details</h3>

          <div className="course-form-group">
            <label>Course ID</label>
            <input
              name="course_id"
              placeholder="e.g. CS101"
              value={formData.course_id}
              onChange={handleCourseChange}
              required
            />
          </div>

          <div className="course-form-group">
            <label>Course Title</label>
            <input
              name="course_title"
              placeholder="e.g. Introduction to React"
              value={formData.course_title}
              onChange={handleCourseChange}
              required
            />
          </div>

          {error && <p className="course-form-error">{error.message}</p>}

          <div className="course-modal-actions">
            <button
              type="button"
              className="course-cancel-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="course-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating..." : "+ Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourseModal;
