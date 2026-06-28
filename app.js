const express = require("express")
const methodOverride = require("method-override")
const { connectDB } = require("./db.js")
const bookRouter  = require("./routes/bookRoute.js")
const memberRouter = require("./routes/memberRoute.js")
const { render } = require("ejs")

const app = express()

app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(methodOverride("_method"))

app.get("/",(req,res)=>{
    res.render("home")
})

app.use("/book",bookRouter)
app.use("/member",memberRouter)

connectDB()

app.listen(3000,()=>{
    console.log("Running");
})





