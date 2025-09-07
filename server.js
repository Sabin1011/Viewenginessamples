const express = require("express");
const app = express();

app.set("view engine","ejs");
app.use(express.static("public"));

app.get("/users",(req, res)=>{
    const users = [
        {name:"sabinson", email:"sabinson199@gmail.com"},
        {name:"ram", email:"123@gmail.com"},
        {name:"kanjan", email:"linkam@gmail.com"}
    ];
    res.render("users",{users})
})

app.get("/cards",(req, res)=>{
    const items =[
        {name:"headphone", price:200},
        {name:"phone", price:2000},
        {name:"ipad", price:350},
    ]
    res.render("cards",{items});
})


app.get("/dropdown",(req, res)=>{
    const cities = ["Uk","Paris"];
    res.render("dropdown",{cities});
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`server running on http://localhost:${PORT}`))