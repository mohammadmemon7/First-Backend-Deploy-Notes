const express = require('express');
const noteModel = require('./models/notes.model');
const cors = require('cors');
const path = require('path');
const app=express()

app.use(cors())
app.use(express.json())
app.use(express.static("./public"))
//Create Note API POST 
app.post("/api/notes",async(req,res)=>{
    const {title,desc}=req.body
    let note=await noteModel.create({
        title,desc
    })
    res.status(201).json({
        msg:"Note Created",
        note
    })
})

//To get Notes API GET
app.get("/api/notes",async(req,res)=>{
    let notes =await noteModel.find()
    res.status(200).json({
        msg:"Fetched Successfully",
        notes
    })
})


//To delete notes DELETE API
app.delete("/api/notes/:id",async(req,res)=>{
    const id =req.params.id
    // console.log(id);

    await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        msg:"Note Deleted"
    })
})


//TO update Notes PATCH API
app.patch("/api/notes/:id",async(req,res)=>{
    let id=req.params.id
    let {desc}=req.body
    await noteModel.findByIdAndUpdate(id,{
        desc
    })
    res.status(200).json({
        msg:"Note Updated"
    })
})

console.log(__dirname);
// app.use('*name',(req,res)=>{
//     res.sendFile(path.join(__dirname,"..","/public/index.html"))
// })
module.exports=app