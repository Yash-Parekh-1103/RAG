import express from "express"
import { queryWithRAG } from "./pdf/app.js";

const app = express();

app.use(express.json())

app.listen(8080,async () => {
    console.log("app is listening");
    
})

app.get("/",async(req,res)=> {

    res.send("hyy")
})

app.post("/chat",async (req,res) => {

   const  {query} = req.body

   const result = await queryWithRAG(query)
    
    res.json({"msg":result})
})