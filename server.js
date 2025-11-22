
const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

let users = {};
let admin = { username: "mywebhosting", password: "password123" };

app.post('/api/create', (req,res)=>{
    const {username} = req.body;
    if(users[username]) return res.status(400).json({error:"User exists"});
    users[username]={balance:0};
    res.json({success:true});
});

app.post('/api/balance',(req,res)=>{
    const {username}=req.body;
    if(!users[username]) return res.status(400).json({error:"Not found"});
    res.json({balance:users[username].balance});
});

app.post('/api/send',(req,res)=>{
    const {from,to,amount}=req.body;
    if(amount>20) return res.status(400).json({error:"Max transaction 20"});
    if(!users[from]||!users[to]) return res.status(400).json({error:"User missing"});
    if(users[from].balance<amount) return res.status(400).json({error:"Insufficient"});
    users[from].balance -= amount;
    users[to].balance += amount;
    res.json({success:true});
});

app.post('/api/admin/login',(req,res)=>{
    const {username,password}=req.body;
    if(username===admin.username && password===admin.password) return res.json({success:true});
    res.status(403).json({error:"Invalid"});
});

app.post('/api/admin/setbalance',(req,res)=>{
    const {user,balance}=req.body;
    if(!users[user]) return res.status(400).json({error:"Missing"});
    users[user].balance=balance;
    res.json({success:true});
});

app.listen(3000,()=>console.log("MyBank backend running"));
