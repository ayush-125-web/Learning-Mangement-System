import { gql } from "@apollo/client";

export const ENROLL_IN_COURSE=gql`
mutation ENROLLINCOURSE($courseId:String!){
    enroll_in_course(courseId:$courseId){
        course_id
    }
}
`

