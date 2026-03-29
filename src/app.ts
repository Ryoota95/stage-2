import express from "express";
import  Postroute from "./Routes/post"
import  userroute from "./Routes/user" 

const app = express();
const POST = 3000;
app.use(express.json())

app.use("/api/post", Postroute)
app.use("/api/user", userroute)

app.listen(POST, ()=>{
    console.log("server is running")
})