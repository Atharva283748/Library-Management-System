const express = require("express")
const { getMembers, addMember, searchMember, updateMember, deleteMember, addMemberForm } = require("../controllers/memberContoller.js")

MemberRouter = express.Router()

MemberRouter.get("/get",getMembers)
MemberRouter.post("/addForm",addMemberForm)
MemberRouter.post("/add",addMember)
MemberRouter.get("/search",searchMember)
MemberRouter.patch("/update/:id",updateMember)
MemberRouter.delete("/delete/:id",deleteMember)

module.exports = MemberRouter