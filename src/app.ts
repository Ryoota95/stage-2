import express from "express";
import  Postroute from "./Routes/post-route" 

const app = express();
const POST = 3000;
app.use(express.json())

app.use("/api/v1", Postroute)

app.listen(POST, ()=>{
    console.log("server is running")
})