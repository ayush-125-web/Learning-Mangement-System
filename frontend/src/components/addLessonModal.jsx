
import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { COURSE_ADD_LESSON } from "../../graphQL/mutation/courseAddLesson";
import "../style/addLessonModal.css"

const AddLessonModal = ({
    courseId,
    onClose,
    onCreated
}) => {

    const [lessons, setLessons] = useState([
        {
            id: Date.now(),
            lesson_number: 1,
            lesson_title: ""
        }
    ]);

    const [addLesson, { loading }] = useMutation(COURSE_ADD_LESSON);

    const handleChange = (id, e) => {
        const { name, value } = e.target;

        setLessons(prev =>
            prev.map(lesson =>
                lesson.id === id
                    ? { ...lesson, [name]: value }
                    : lesson
            )
        );
    };

    const handleAddLesson = () => {
        setLessons(prev => [
            ...prev,
            {
                id: Date.now() + prev.length,
                lesson_number: prev.length + 1,
                lesson_title: ""
            }
        ]);
    };

    const handleRemoveLesson = (id) => {
        setLessons(prev =>
            prev
                .filter(lesson => lesson.id !== id)
                .map((lesson, index) => ({
                    ...lesson,
                    lesson_number: index + 1
                }))
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validLessons = lessons.map(lesson => ({
            lesson_number: Number(lesson.lesson_number),
            lesson_title: lesson.lesson_title.trim()
        }));

        console.log(courseId)
        console.log(validLessons)

        

        try {
                await addLesson({
                    variables: {
                        courseId:courseId,
                        lessons:validLessons
                    }
                });
        
            await onCreated?.();
            onClose();

        } catch (error) {
            console.error("Lesson creation failed:", error);
        }
    };

    return (
        <div className="lesson-modal-overlay" onClick={onClose}>
            <div
                className="lesson-modal"
                onClick={e => e.stopPropagation()}
            >
                <div className="lesson-modal-header">
                    <div>
                        <h2>Add Lessons</h2>
                        <p>Add lessons to your course.</p>
                    </div>

                    <button
                        type="button"
                        className="lesson-close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="lesson-list">
                        {lessons.map((lesson, index) => (
                            <div className="lesson-input-card" key={lesson.id}>

                                <div className="lesson-input-heading">
                                    <h3>Lesson {index + 1}</h3>

                                    {lessons.length > 1 && (
                                        <button
                                            type="button"
                                            className="remove-lesson-btn"
                                            onClick={() =>
                                                handleRemoveLesson(lesson.id)
                                            }
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>

                                <div className="lesson-form-fields">

                                    <div>
                                        <label>Lesson Number</label>
                                        <input
                                            type="number"
                                            name="lesson_number"
                                            min="1"
                                            value={lesson.lesson_number}
                                            onChange={e =>
                                                handleChange(lesson.id, e)
                                            }
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label>Lesson Title</label>
                                        <input
                                            type="text"
                                            name="lesson_title"
                                            placeholder="e.g. Introduction to History"
                                            value={lesson.lesson_title}
                                            onChange={e =>
                                                handleChange(lesson.id, e)
                                            }
                                            required
                                        />
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="add-another-lesson-btn"
                        onClick={handleAddLesson}
                    >
                        + Add Another Lesson
                    </button>

                    <div className="lesson-modal-actions">
                        <button
                            type="button"
                            className="cancel-lesson-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-lessons-btn"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Lessons"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddLessonModal;
