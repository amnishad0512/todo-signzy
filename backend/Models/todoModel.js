import mongoose from "mongoose";

const todoSchema = mongoose.Schema({
    name: {
        type: String,
        required: false
    },
    mobile: {
        type: Number,
        required: false
    },
    email: {
        type: String,
        required: false
    },
    pan: {
        type: String,
        required: false
    },
    aadhaar: {
        type: Number,
        required: false
    },
    cardType: {
        type: String,
        required: false
    },
    employmentType: {
        type: String,
        required: false
    },
    monthlyIncome: {
        type: Number,
        required: false
    }
})

const todoModel = mongoose.model('todo', todoSchema)
export default todoModel;