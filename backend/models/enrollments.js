import mongoose from "mongoose";

const enrollmentSchema=new mongoose.Schema({
    student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    courses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'
    }],
    lesson_completed:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson'
    }],
    courses_completed:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'
    }]
})

const Enrollment=mongoose.model('Enrollment',enrollmentSchema)
export default Enrollment