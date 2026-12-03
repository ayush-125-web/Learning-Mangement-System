import Course from "./models/courses.js";
import Lesson from "./models/lessons.js";
import User from "./models/users.js";
import Enrollment from "./models/enrollments.js";
import { generateToken } from "./utiles/jwt.js";
import bcrypt from "bcryptjs";
import { setAuthCookie,clearAuthCookie } from "./utiles/cookie.js";

export const resolver = {
  Query: {
    me(_, __, { user }) {
      //console.log(user)
      return user;
    },
    async teacher_courses(_, __, { user }) {
      const createdCourse = await Course.find({
        teacher: user._id,
      }).populate("lessons");
      console.log(createdCourse);
      return createdCourse;
    },
    async avail_courses(_, __) {
      const courses = await Course.find()
        .populate("lessons")
        .populate("students")
        .populate("teacher");

      //console.log(courses)
      return courses;
    },
    async get_my_enrolled_courses(_, __, { user }) {
      const enrolledCourses = await Enrollment.findOne({
        student: user._id,
      })
        .populate({
          path: "courses",
          populate: [{ path: "lessons" }, { path: "teacher" }],
        })
        .populate({
            path:'lesson_completed',
            populate:[{path:'course'}]
        })
        .populate("courses_completed");

      console.log(enrolledCourses);

      return enrolledCourses;
    },
  },
  Mutation: {
    async login(_, { email, password }, { res }) {
      // console.log(email)
      // console.log(password)

      const user = await User.findOne({
        user_email: email,
      });

      //console.log(user)

      const isValidPassword = await bcrypt.compare(
        password,
        user.user_password,
      );

      if (!isValidPassword) throw new Error("Wrong Password Entered");

      const token = generateToken(user);
      setAuthCookie(res, token);
      return user;
    },
    async sign_up(_, { userDetails }, { res }) {
      const hashedPassword = await bcrypt.hash(userDetails.user_password, 12);
      const user = await User.create({
        user_name: userDetails.user_name,
        user_email: userDetails.user_email,
        user_password: hashedPassword,
        user_role: userDetails.user_role,
      });

      if (userDetails.user_role === "STUDENT") {
        await Enrollment.create({
          student: user._id,
        });
      }

      //console.log(user)
      const token = generateToken(user);
      //console.log(token)
      setAuthCookie(res, token);
      return user;
    },
    async add_course(_, { courseInput }, { user }) {
      console.log(courseInput);

      try {
        const course = await Course.create({
          course_id: courseInput.course_id,
          course_title: courseInput.course_title,
          teacher: user._id,
        });
        console.log(course);
        return course;
      } catch (err) {
        console.log(err);
      }
    },
    async enroll_in_course(_, { courseId }, { user }) {
      const course = await Course.findOne({
        course_id: courseId,
      });
      const id = course._id;
      const enrollStudent = await Enrollment.findOne({
        student: user._id,
      });

      if (enrollStudent) {
        enrollStudent.courses.push(id);
        await enrollStudent.save();
      }
      return course;
    },
    async course_add_lesson(_, { courseId, lessons }) {
      const course = await Course.findOne({
        course_id: courseId,
      });
      for (const lesson of lessons) {
        const newLesson = await Lesson.create({
          lesson_number: lesson.lesson_number,
          lesson_title: lesson.lesson_title,
          course:course._id,
        });

        course.lessons.push(newLesson._id);
      }

      await course.save();
      return course;
    },
    async mark_lesson_completed(_, { courseId, lesson_number }, { user }) {
      try {
        console.log(courseId)
        console.log(lesson_number)
        const course = await Course.findOne({
          course_id: courseId,
        });
        const lesson = await Lesson.findOne({
          lesson_number: lesson_number,
          course: course._id,
        });

        console.log(course);
        console.log(lesson);

        const enrolledStudent = await Enrollment.findOne({
          student: user._id,
        });
        enrolledStudent.lesson_completed.push(lesson._id);
        await enrolledStudent.save();
        return true
      } catch (err) {
        console.log(err);
      }
    },
    async log_out(_,__,{res}){

        try{
            clearAuthCookie(res)
            return true;   
        }
        catch(err){
            console.log(err)
        } 
    }
  },
};
