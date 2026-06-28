const mongoose = require("mongoose")

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    }, 
    author:{
        type:String,
        required:true
    }, 
    category:{
        type:String,
        required:true,
        enum:["Fiction","Non-Fiction"]
    }, 
    isbn:{
        type:String,
        required:true,
    }, 
    publicationYear:{
        type:Number,
        required:true,
    }, 
    quantity:{
        type:Number,
        min:0,
        required:true,
    }, 
    availableCopies:{
        type:Number,
        min:0,
        required:true,
    }
})

const bookModel = mongoose.model("book",bookSchema);

module.exports = {bookModel}