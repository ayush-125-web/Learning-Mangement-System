import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    course_id:{
        type:String,
        required:true
    },
    course_title: {
        type:String,
        required:true
    },
    lessons: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson'
    }],
    teacher:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    students:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }]
})

const Course=mongoose.model('Course',courseSchema)

export default Course