const express = require('express');
const app = express();

const msg = process.env.APP_MESSAGE || "Hello from backend!";
app.get('/api/message', (req,res)=> res.json({message: msg}));
app.listen(8080, ()=> console.log('backend listening on 8080'));
