const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const userRoutes = require("./routes/userRoutes");
const connectDb = require("./config/db");
dotenv.config();

const app = express();

connectDb();

app.use(cors("*"));
app.use(express.json());



app.get("/test",async(req,res)=>{
    res.send("Hello World");
})

app.use("/api/user",userRoutes)


const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log("Server Running on "+ PORT);
})