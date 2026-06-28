const {memberModel} = require("../models/memberModel.js");

const getMembers = async (req,res) => {
    try {
        const name = req.query.name
        let members;
        if(name){
            members = await memberModel.find({name: req.query.name})
            res.render("member-dashboard",{members})
        }else{
            members = await memberModel.find()
            res.render("member-dashboard",{members})
        }
        
    } catch (error) {
        console.log(error);
    }
}

// const searchMember = async(req,res)=>{
//     try {
//         const members = await memberModel.find({name:req.body.name})
//         res.render("memberSearch",{members})
//     } catch (error) {
//         console.log(error);
//     }
// }

const addMember = async(req,res)=>{
    try {
        await memberModel.create({
            name:req.body.name, 
            email:req.body.email, 
            mobile:req.body.mobile, 
            address:req.body.address, 
            membershipDate:Date.now()
        })
        res.redirect("http://localhost:3000/member/get")
    } catch (error) {
        console.log(error);
    }
}

const deleteMember = async (req,res) => {
    try {
        await memberModel.findByIdAndDelete(req.params.id)
        res.redirect("http://localhost:3000/member/get")
    } catch (error) {
        console.log(error);
    }
}

const updateMember = async(req,res) =>{
    try {
        await memberModel.findByIdAndUpdate(req.body.params,req.body)
        res.redirect("http://localhost:3000/member/get")
    } catch (error) {
        console.log(error);
    }
}

const addMemberForm = (req,res)=>{
    res.render("add-member")
}

module.exports = {getMembers,searchMember, addMember, deleteMember, updateMember, addMemberForm}




