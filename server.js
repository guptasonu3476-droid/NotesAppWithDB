import express from "express";
import mongoose from "mongoose";
import noteModel from "./models/note.model.js";

const app = express();
app.use(express.json());

async function connectToDB() {
    await mongoose.connect("mongodb://localhost:27017/notesDB");
    console.log("connect to DB");
};

connectToDB();


app.post("/api/notes", async (req, res) => {
    const {title, description} = req.body;
    await noteModel.create({title, description, createdAt: new Date()})
    res.status(201).json({message: "Notes created successfully"});
});


app.get("/api/notes", async (req, res) => {
    const notes = await noteModel.find()
    res.status(200).json({
        message: "notes retrive successfully",
        data: notes
    })
})


app.delete("/api/notes/:id", async (req, res) => {
    const {id} = req.params;
    await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        message: "note deleted successfully"
    });
});


app.patch("/api/notes/:id", async (req, res) => {
    const {id} = req.params;
    const {description} = req.body;

    await noteModel.findByIdAndUpdate(id, {description});
    req.status(200).json({
        message: "note updated successfully"
    });
});


app.listen(3003, () => {
    console.log("sever is running on port 3003");
});

