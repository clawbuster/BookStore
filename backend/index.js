import express from "express";
import mongoose from "mongoose";
import {PORT, MongoDBURL} from "./config.js";
import cors from "cors";
import bookRoutes from "./routes/booksRoute.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());

// app.use(cors({
//     origin:"http://localhost:5555",
//     methods:['POST', 'GET', 'DELETE', 'PUT'],
//     allowedHeaders:['Content-Type']
// }))

app.get("/", (req, res)=>{
    console.log(req);
    res.status(234).send("BookStore Home Page!");
})

app.use("/books", bookRoutes);


mongoose.connect(MongoDBURL)
.then(()=>{
    console.log("MongoDB connected");
    app.listen(PORT, ()=>{console.log(`App is running on Port: ${PORT}`)});
})
.catch((error)=>{
    console.log(error);
})
