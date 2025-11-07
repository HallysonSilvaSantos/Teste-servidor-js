const express  = require('express');
const app = express ();
const port  = 3000;

app.get("/", (req,res) =>{
    res.send("Servidor Trabalhando...")
});

app.listen(port, () =>{
console.log("Servidor em execução na porta ${port}: http://localhost:3000");
}

);



