const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
const express=require("express");
var cors = require ("cors");
const app=express();
require("dotenv").config()
const port=process.env.port
const mongoose=require("mongoose");

const {createAccount, login}=require("./controllers/user")
app.use(cors());
app.use(express.json());

app.post("/signin", createAccount);
app.post("/login",login);

mongoose.connect(process.env.mongo_url)
.then(()=>{
    console.log("connected")
    app.listen(port,()=>{
    console.log(`server is running port number ${port}`);
})
})
.catch((e)=>{
    console.log("not conneted",e)
})