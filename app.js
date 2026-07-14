const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://Angel:Angel123@ac-r4qxi4l-shard-00-00.8gsvist.mongodb.net:27017,ac-r4qxi4l-shard-00-01.8gsvist.mongodb.net:27017,ac-r4qxi4l-shard-00-02.8gsvist.mongodb.net:27017/projectdb?ssl=true&replicaSet=atlas-13nu6s-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected")
})
.catch((error) => {
    console.log(error)
})

const Team = mongoose.model("teams", new mongoose.Schema(
{
    teamId: String,
    teamName: String,
    teamLeaderName: String,
    leaderEmail: String,
    leaderPhone: String,
    collegeName: String,
    numberOfMembers: Number,
    projectTitle: String,
    problemStatementTrack: String,
    technologyStack: String,
    mentorName: String,
    registrationDate: String,
    tableStationNumber: String
}
))

// Add Team
app.post("/add-team", async (req, res) => {
    await Team.create(req.body)
    res.json({ status: "success" })
})

// View All Teams
app.get("/view-team", async (req, res) => {
    const teams = await Team.find()
    res.json(teams)
})

app.listen(3000, () => {
    console.log("Server Started")
})