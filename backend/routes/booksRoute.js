import express from "express";
import { Book } from "../BookModel.js";

const Router = express.Router();


//create
Router.post("/", async (req, res)=>{
    try {
        if(!req.body.title||!req.body.author||!req.body.publishYear){
            return res.status(400).send("Please fill all the fields");
        }

        const newBook = {
            title: req.body.title,
            author: req.body.author,
            publishYear: req.body.publishYear
        }

        const book = await Book.create(newBook);
        return res.status(201).send(book);
        
    } catch (error) {
        res.status(500).send("wtf");
        console.log(error);
    }
})

//read
Router.get("/", async (req, res)=>{
    try{
        const books = await Book.find({});
        return res.status(201).json({
            BooksCount: books.length,
            data: books
        });

    }catch(error){
        console.log(error);
        res.status(404).send("Books not found");
    }
})

//readById
Router.get("/:id", async(req, res)=>{
    try {
        const {id} = req.params;
        const book = await Book.findById(id);
        return res.status(200).json(book)
    } catch(error){
        console.log(error);
        res.status(404).send("Book not found");
    }
})

//update
Router.put("/:id", async (req, res)=>{
    try{

        if(!req.body.title||!req.body.author||!req.body.publishYear){
            return res.status(400).send("Enter all fields");
        }

        const {id} = req.params;
        const updatedBook = await Book.findByIdAndUpdate(id, req.body);

        if(!updatedBook){
            res.status(500).send("Couldn't update");
        }

        return res.status(200).send("Updated successfully!");

    } catch(error){
        console.log(error);
        res.status(404).send("Book not found");
    }
})

//delete
Router.delete("/:id", async (req, res)=>{
    try{
        const {id} = req.params;
        const rem = await Book.findByIdAndDelete(id);
        if(!rem){
            return res.status(500).send("couldn't delete");
        }
        return res.status(200).send("Deleted!");

    }catch(error){
        console.log(error);
        res.status(404).send("Not found");
    }
})

export default Router;