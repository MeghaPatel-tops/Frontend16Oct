import { getProduct } from "./product.js";

console.log("script loaded");

document.getElementById('btn').addEventListener(("click"),async()=>{
    const product =await getProduct()
    console.log(product);

    localStorage.setItem('username',"Megha")
    
})

let username = localStorage.getItem('username')
console.log(username);

localStorage.removeItem('username')

