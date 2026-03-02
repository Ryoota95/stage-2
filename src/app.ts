import  express  from "express";
import router from "./route/product";
import order from "./route/order"

const app = express()
const POST = 3000

app.use(express.json())
app.use("/api/v1", router)
app.use("/api/v2", order)

app.listen(POST, ()=>{
    console.log("server is running")
})