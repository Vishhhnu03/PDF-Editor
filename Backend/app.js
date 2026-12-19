const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pdfRoute = require("./Routes/pdfRoute")


const app = express()


app.use(cors());
app.use(express.json());

app.use("/api/pdf",pdfRoute);


app.get("/",(req,res)=>{
    res.send("Pdf editor Backend is Running!")
})




const PORT = process.env.PORT || 5600;


app.listen(PORT,()=>{
    console.log(`Server is Running on ${PORT}`);
});