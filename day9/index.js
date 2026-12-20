const express = require('express');
const app = express();


// CRUD operaatins create , read , update , delete

//database :array of objects;

app.use(express.json());

const foodmenu = [
    {id:1, name:"pizza", category:"non-veg", price:200},
    {id:2, name:"burger", category:"non-veg", price:150},
    {id:3, name:"pasta", category:"veg", price:180},
    {id:4, name:"salad", category:"veg", price:120},
    {id:5, name:"tacos", category:"non-veg", price:160},
    {id:6, name:"pasta", category:"veg", price:180},
    {id:7, name:"dosa", category:"veg", price:100},
    {id:8, name:"idly", category:"veg", price:80},
    {id:9, name:"egg roll", category:"non-veg", price:120},
    {id:10, name:"sandwich", category:"non-veg", price:140}
]

const cart = [];

app.use('/admin',(req, res,next)=>{
    const {user} =req.query;
    if(user === "admin"){
        next();
    } else {
        res.status(401).send("Unauthorized");
    }
})

app.get('/menu',(req,res)=>{
    res.send(foodmenu);
    console.log("menu sent");
})

app.post('/admin/additem',(req,res)=>{
    const {name, category, price} = req.body;
    const newItem = {id: foodmenu.length + 1, name, category, price};
    foodmenu.push(newItem);
    res.status(201).send(newItem);
})

app.put('/admin/updateitem/:id',(req,res)=>{
    const {id} = req.params;
    const {name, category, price} = req.body;
    const itemIndex = foodmenu.findIndex(item => item.id === parseInt(id));
    if(itemIndex !== -1){
        foodmenu[itemIndex] = {...foodmenu[itemIndex], name, category, price};
        res.send("Item updated successfully");
    } else {
        res.status(404).send("Item not found");
    }
})

app.delete('/admin/deleteitem/:id',(req,res)=>{
    const {id} = req.params;
    const itemIndex = foodmenu.findIndex(item => item.id === parseInt(id));
    if(itemIndex !== -1){
        foodmenu.splice(itemIndex, 1);
        res.send("Item deleted successfully");
    } else {
        res.status(404).send("Item not found");
    }
})

app.post('/user/:id',(req,res) =>{
    const id = parseInt(req.params.id);

    const iteam = foodmenu.find(iteam => iteam.id === id);

    if(iteam){
        cart.push(iteam);
        res.status(200).send("item added to cart");
    } else {
        res.status(404).send("Item not found");
    }
})

app.delete('/user/:id',(req,res)=>{

    const id = parseInt(req.params.id);
    const iteamindex = cart.findIndex(iteam =>iteam.id=== id);

    if(iteamindex !== -1){
        cart.splice(iteamindex,1);
        res.status(200).send("iteam removed from cart");
    }else{
        res.status(404).send("iteam not found in cart")
    }

})

app.get('/user' ,(req,res) =>{
    if(cart.length == 0){
        res.status(404).send("cart is empty");
    }else{
        res.status(200).send(cart);
    }
})

app.listen(3000,()=>{
    console.log("server running on port 3000");
})