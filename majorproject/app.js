const express = require("express");
const app= express();
const mongoose=require("mongoose");

async function main(){await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust")}
main().then(console.log("succs"));
app.get("/",(req,res)=>{res.send("hi ")});
app.listen(8080,()=>{console.log("server riunning in 8080 port");});