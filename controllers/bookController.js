const { name } = require("ejs")
const {bookModel} = require("../models/bookModel.js")

const getBooks = async (req,res) => {
    try {
        console.log(req.query.name)
        const name = req.query.name
        let books;
        if(name){
            books = await bookModel.find({ title: req.query.name })
            console.log(books)
            res.render("book-dashboard",{books})
        }else{
            books = await bookModel.find()
            res.render("book-dashboard",{books})
        }
    } catch (error) {
        console.log(error);
    }
    
}

// const searchBook = async(req,res)=>{
//     try {
//         const books = await bookModel.find({name:req.body.name})
//         res.render("bookSearch",books)
//     } catch (error) {
//         console.log(error);
//     }
// }

const addBook = async(req,res)=>{
    try {
        await bookModel.create({
            title:req.body.title, 
            author:req.body.author, 
            category:req.body.category, 
            isbn:req.body.isbn, 
            publicationYear:req.body.year, 
            quantity:req.body.quantity, 
            availableCopies:req.body.copies
        })
        res.redirect("http://localhost:3000/book/get")
    } catch (error) {
        console.log(error);
    }
}

const deleteBook = async (req,res) => {
    try {
        await bookModel.findByIdAndDelete(req.params.id)
        res.redirect("http://localhost:3000/book/get")
    } catch (error) {
        console.log(error);
    }
}

const updateBook = async(req,res) =>{
    try {
        await bookModel.findByIdAndUpdate(req.body.params,req.body)
        res.redirect("http://localhost:3000/book/get")
    } catch (error) {
        console.log(error);
    }
}

const addBookForm = (req,res)=>{
    res.render("add-book")
}

const updateBookForm = async(req,res)=>{
    try {
        const book = await bookModel.findById(req.params.id)
        res.render("update-book",{book})
    } catch (error) {
        console.log(error);
    }
}

module.exports = {getBooks,searchBook,addBook,deleteBook,updateBook,addBookForm, updateBookForm}