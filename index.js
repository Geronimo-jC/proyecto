const express = require("express");
const app = express();

const db = ["leon","jirafa","mono","pez"]


app.get("/animal/:index",(rec,res)=>{
    const index = rec.params.index;

    res.send(db.includes(index))    
})

app.get("/",(rec,res)=>{
    res.send(db)
})

app.post("/",(rec,res)=>{

})

app.listen(3000,()=>{
    console.log("Servidor escuchando en el puerto 3000");
})