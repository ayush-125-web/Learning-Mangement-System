import { gql } from "@apollo/client";

export const GET_COURSES=gql`
query GETCOURSES{
    teacher_courses{
        course_id
        course_title
        lessons{
            lesson_number
            lesson_title
        }
        students{
            user_name
            user_email
        }
    }
}
`