const express=require('express');
const cors=require('cors');
const { log } = require('console');
const app=express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ;

app.listen(PORT,()=>{
    console.log(`Logistics server running on port ${PORT}`);
    
});
