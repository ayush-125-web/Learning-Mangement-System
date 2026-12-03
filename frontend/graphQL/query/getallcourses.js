import { gql } from "@apollo/client";

export const GET_ALL_COURSES=gql`
query GETALLCOURSES{
    avail_courses{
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
}
`