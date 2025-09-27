import express, { json } from 'express';
import connectDB from './DB/connectDB.js';
import TodoModel from './Models/todoModel.js';
import cors from 'cors'
const app = express()
app.use(express.json())
app.use(cors())
connectDB()



app.get('/', async (req, res) => {
    const data = await TodoModel.find({});
    res.json(data)

})

app.delete('/:id', async (req, res) => {
    const {id} = req.params
    const data = await TodoModel.deleteOne({_id:id});
    res.json({message:"Deleted successfully"})

})

app.post("/", async (req, res) => {
    console.log(req.body)
    const paylaod = await new TodoModel(req.body)
    await paylaod.save()

    res.json({ message: "Added successfully" })
})

app.listen(3000)