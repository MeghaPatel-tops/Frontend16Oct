    const products = [
    {
        id: 1,
        pname: "Laptop",
        price: 55000,
        qty: 10,
        category: "Electronics"
    },
    {
        id: 2,
        pname: "Mobile",
        price: 15000,
        qty: 25,
        category: "Electronics"
    },
    {
        id: 3,
        pname: "T-Shirt",
        price: 500,
        qty: 50,
        category: "Clothing"
    },
    {
        id: 4,
        pname: "Jeans",
        price: 1200,
        qty: 30,
        category: "Clothing"
    },
    {
        id: 5,
        pname: "Shoes",
        price: 2000,
        qty: 20,
        category: "Footwear"
    },
    {
        id: 6,
        pname: "Watch",
        price: 3000,
        qty: 15,
        category: "Accessories"
    },
    {
        id: 7,
        pname: "Headphones",
        price: 1800,
        qty: 40,
        category: "Electronics"
    },
    {
        id: 8,
        pname: "Backpack",
        price: 900,
        qty: 35,
        category: "Accessories"
    },
    {
        id: 9,
        pname: "Rice",
        price: 600,
        qty: 100,
        category: "Grocery"
    },
    {
        id: 10,
        pname: "Chocolate",
        price: 100,
        qty: 80,
        category: "Grocery"
    }
];

let CatArray = ['Clothing','Footwear','Electronics','Accessories','Grocery']
function printCategory(){
    str=`<button class="btn btn-primary" onclick="filterProduct('all')">All</button>`
    CatArray.forEach((item)=>{
        str+=`  <button class="btn btn-primary" onclick="filterProduct('${item}')">${item}</button>`
    })
    document.getElementById('catdata').innerHTML=str
}
function printData(products){
    let str = "";
    products.forEach((item,i)=>{
          str+=`
             <tr>
                        <td>${i+1}</td>
                        <td>${item.pname}</td>
                        <td>${item.price}</td>
                        <td>${item.qty}</td>
                        <td><span class="badge rounded-pill bg-danger">${item.category}</span></td>
                    </tr>    
          `
    })
    document.getElementById('prodata').innerHTML=str
    
   
}

document.getElementById('txt1').addEventListener('keyup',function(event){
    let serachStr = event.target.value.toLowerCase();
    console.log(serachStr);
    
        let findArray = products.filter((index)=>{
            return index.pname.toLowerCase().includes(serachStr)
        })
    printData(findArray)
})

 function filterProduct(catname){
   let filterArray=[];
    if(catname=='all'){
          filterArray=products;
    }
    else{
          filterArray = products.filter((index)=>{
         if(index.category==catname){
            return index
         }
    })
    
    }
    printData(filterArray)
    
}

window.onload= ()=>{
    printCategory()
    printData(products)
}