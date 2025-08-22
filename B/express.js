import axios from "axios";
import express from  "express";
const app1=express();
app1.get("/api/products",async(request,response)=>{

    const fdata=await axios("https://fakestoreapi.com/products");
    const ofdata =fdata.data;
    response.send(ofdata);
});
const port=3000;
app1.listen(port,()=>{
    console.log(`Server is running on http://localhost:$(port)`);
});