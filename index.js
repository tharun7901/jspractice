const express=require('express');
const app=express();
const port=3000;
app.get('/twitter',(req,res)=>{res.send('hello tharun')})
app.listen(port,(req,res)=>{`serven listening on port ${port}`})
