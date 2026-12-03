import { gql } from "@apollo/client";

export const GET_MY_ENROLLED_COURSES=gql`
query GETMYENROLLEDCOURSES{
    get_my_enrolled_courses{
        courses{
            course_id
            course_title
            lessons{
                lesson_number
                lesson_title
            }
            teacher{
                user_name
            }
        }
        lesson_completed{
            lesson_number
            lesson_title
            course{
                course_id
            }
        }
        courses_completed{
            course_id
            course_title
        }
    }
}
`