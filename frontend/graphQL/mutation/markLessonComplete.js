import { gql } from "@apollo/client";

export const MARK_LESSON_COMPLETED=gql`
mutation MARKLESSONCOMPLETED($courseId:String!,$lesson_number:Int!){
    mark_lesson_completed(courseId:$courseId,lesson_number:$lesson_number)
}
`