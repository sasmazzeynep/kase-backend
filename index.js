import express from "express"
import cors from "cors"

const app = express()
const PORT = 5001

app.use(cors())
app.use(express.json())

let projects = [
{
name:"Harmantepe Apartmanı",
description:"Modern mimari proje",
image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
}
]

app.get("/",(req,res)=>{
res.send("Kaşe İnşaat API")
})

app.get("/projects",(req,res)=>{
res.json(projects)
})

app.post("/projects",(req,res)=>{
projects.push(req.body)
res.json({message:"eklendi"})
})

app.listen(PORT,()=>{
console.log("Server çalışıyor",PORT)
})
