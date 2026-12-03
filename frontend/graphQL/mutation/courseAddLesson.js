import { gql } from "@apollo/client";

export const COURSE_ADD_LESSON=gql`
  mutation COURSEADDLESSON($courseId:String!,$lessons:[LessonInput!]!){
    course_add_lesson(courseId:$courseId,lessons:$lessons){
        course_id
        course_title
    }
  }
`