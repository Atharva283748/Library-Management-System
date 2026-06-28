const express = require("express")
const { getBooks, addBook, searchBook, updateBook, deleteBook, addBookForm, updateBookForm } = require("../controllers/bookController.js")

bookRouter = express.Router()

bookRouter.get("/get",getBooks)
bookRouter.get("/addform",addBookForm)
bookRouter.post("/add",addBook)
bookRouter.get("/search",searchBook)
bookRouter.get("/updateform/:id",updateBookForm)
bookRouter.patch("/update/:id",updateBook)
bookRouter.delete("/delete/:id",deleteBook)

module.exports = bookRouter