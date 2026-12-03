import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
    lesson_number: {
        type:Number,
        required:true
    },
    lesson_title: {
        type:String,
        required:true
    },
    course: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'
    }
})


const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;