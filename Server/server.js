import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from './config/db.js';
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT =4000;
const app =express();


//Middlewears
app.use(cors());
app.use(express.json({ limit: "1mb" }));
//DB
connectDB();

//Routes



app.get('/',(req,res)=>{
    res.send("API working ");
});

app.listen(PORT,()=>{
    console.log(`Server started on http://localhost:${PORT}`);
});
