import  express  from "express";
import  Postroute from "./route/post"
import Supplierroute from "./route/supplier"
import Authroute from "./route/auth"
import Products from "./route/product";


const app = express()
const POST = 3000

app.use(express.json())
app.use("/api/v1", Postroute)
app.use("/api/v2", Supplierroute)
app.use("/api/v3", Authroute)
app.use("/api/v4", Products)
app.use((err: any, req: any, res: any, next: any) => {
    console.log(err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

app.listen(POST, ()=>{
    console.log("server is running")
})