const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
require("dotenv").config();

const app = express(); // ✅ app FIRST

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method")); // ✅ after app
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected 🔥"))
  .catch(err => console.log(err));

app.get("/chats", async(req, res) => {
  let chats=await Chat.find();
  console.log(chats);
  res.render("index.ejs",{chats});
});


app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/chats",(req,res)=>{
  let {from,to,msg}=req.body;
  let newchat=new Chat({
    from:from,
    to:to,
    msg:msg,
    created:new Date()
   });
  newchat.save().then((res)=>{
	console.log(res);
}).catch((err)=>{
        console.log(err);
});
res.redirect("/chats");
});
app.get("/chats/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{chat});
});

app.patch("/chats/:id",async(req,res)=>{
   let {id}=req.params;
   let {msg}=req.body;
   let update=await Chat.findByIdAndUpdate(id,{msg});
   res.redirect("/chats");
});
   

app.get("/chats/:id/read",async(req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("read.ejs",{chat});
});


// Routes
app.get("/", (req, res) => {
  res.send("Server working 😎");
});

app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params;
//    let chat=await Chat.findById(id);
    await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});


// Server
app.listen(8080, () => {
  console.log("listening on port 8080");
});
