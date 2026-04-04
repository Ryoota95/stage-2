import express from "express";
import  Postroute from "./Routes/post"
import  userroute from "./Routes/user" 
import  transactionroute from "./Routes/transaction"
import authRoute from "./Routes/auth";


const app = express();
const POST = 3000;
app.use(express.json())

app.use((err: any, req: any, res: any, next: any) => {
    console.log(err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});
    

app.use("/api/post", Postroute)
app.use("/api/user", userroute)
app.use("/api/v1", transactionroute)
app.use("/auth", authRoute);

app.listen(POST, ()=>{
    console.log("server is running")
})