const express = require('express');
const mysql=require('./db')
const bcrypt=require('bcrypt');


const app=express();



app.use(express.json());
app.use(express.static('public'));

//register page

app.post('/register',async(req,res)=>{
    const{name,email,password}=req.body;
    console.log(req.body);
    const hash=await bcrypt.hash(password,10);
    console.log(hash);
    let sql='INSERT INTO users(name,email,password) VALUES(?,?,?)';
    mysql.query(sql,[name,email,hash],(err,result)=>{
        if(err){
            console.log(err);
            res.status(500).json({message:'error in registration'});
        }else{
            res.status(200).json({message:'registration successful'});
        }
    })
})

app.post('/login',(req,res)=>{
    const {email,password}=req.body;
    console.log(req.body);
    let sql='SELECT * FROM users WHERE email=?';
    mysql.query(sql,[email],async(err,result)=>{
        if(err){
            console.log(err);       
        res.status(500).json({message:'error in login'});
        }else
        {
            if(result.length>0){
                const user=result[0];
                const isMatch=await bcrypt.compare(password,user.password);
                if(isMatch){
                    res.status(200).json({message:'login successful'});
                }
              else{
                    res.status(401).json({message:'invalid password'});
                }
            }
        }
    }) 
})


app.listen(3000,()=>{
    console.log('server running on port 3000');
})    