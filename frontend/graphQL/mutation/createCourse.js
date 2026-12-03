import { gql } from "@apollo/client";

export const CREATE_COURSE=gql`
 mutation CREATECOURSE($courseInput:CourseInput){
    add_course(courseInput:$courseInput){
        course_id
        course_title
        lessons{
            lesson_number
            lesson_title
        }
    }
 }
`