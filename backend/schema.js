export const typeDefs = `#graphql
    type Lesson{
        lesson_number:Int!
        lesson_title:String!
        course:Course!
    }
    type Course{
        course_id:String!
        course_title:String!
        lessons:[Lesson!]
        teacher:User!
        students:[User!]
    }
    type User{
        id:ID!
        user_name:String!
        user_email:String!
        user_role:Role!
    }

    type EnrolledCourses{
        courses:[Course!]
        lesson_completed:[Lesson!]
        courses_completed:[Course!]
    }


    type Query{
        me:User
        teacher_courses:[Course!]
        student_course_enrolled(user_id:ID!):[Course!]
        avail_courses:[Course!]
        get_my_enrolled_courses:EnrolledCourses!
    }

    type Mutation{
        add_course(courseInput:CourseInput):Course!
        course_enroll(userId:ID!,courseId:ID!):[Course!]
        mark_lesson_completed(courseId:String!,lesson_number:Int!):Boolean!
        login(email:String!,password:String!):User!
        sign_up(userDetails:UserDetails):User!
        course_add_lesson(courseId:String!,lessons:[LessonInput!]!):Course!
        enroll_in_course(courseId:String!):Course!
        log_out:Boolean!
    }

    input CourseInput{
        course_id:String!
        course_title:String!
    }

    input LessonInput{
        lesson_number:Int!
        lesson_title:String!
    }

    input UserDetails{
        user_name:String!
        user_email:String!
        user_password:String!
        user_role:Role!
    }

    enum Role{
        TEACHER
        STUDENT
    }

`