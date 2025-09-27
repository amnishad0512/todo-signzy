import mongoose from "mongoose";

const connectDB = () => {

    try {
        mongoose.connect("mongodb+srv://root:WrPXvpte4xf2Tibd@todo.ifuzsvz.mongodb.net/?retryWrites=true&w=majority&dbName=test")
        console.info("DB connected successfully")
    } catch (error) {
        console.error("getting error while connect to the DB please check these error:", error)
    }

}

export default connectDB;