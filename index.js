let globalproducts = [];

const container = document.getElementById('container');

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(products => {

displayproduct(products);
globalproducts = products ;
})
    .catch((err) =>{
        console.log("error" , err);
        
        container.innerHTML = "<p>data is not load</p>"
    })

    
            // <h1   style="font-weight: 600;    padding-top: 10px;  margin-bottom: 10px;  font-size: 16px; text-align: center; height: 50px;   " class="title">${product.title}</h1>

            // <p style="  font-size: large;  padding-top: 30px;   text-align: center;  color: green; font-weight: bold;">price: $${product.price}</p>


function displayproduct(products){

    container.innerHTML = " ";

    const cardHtml = products.map(product =>{

        return  `
        <div class="card" style="border: 1px solid #ccc; padding: 30px; margin: 35px; border-radius: 8px; width: 25%;display: inline-block; vertical-align: top;">
            <img src="${product.image}" alt="product image" style="width: 100%; height: 150px; object-fit: contain;">
            <h1 style="font-weight: 600; padding-top: 10px; margin-bottom: 10px; font-size: 16px; text-align: center; min-height: 50px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" class="title">${product.title}</h1>
            <p style="font-size: large; padding-top: 12px; text-align: center; color: green; font-weight: bold;">price: $${product.price}</p>
            <button class="btnn" style="  width:50%; height: 35px; margin:20px auto 0 auto; align-items: center; color: aliceblue; font-size: small;  background-color: rgb(63, 151, 252); display: block; border: none; border-radius: 8px;">Add to Cart</button>
        </div>
        `

    }).join(' '); 

    container.innerHTML = cardHtml ;

}




















// /////////////    filtering process start //////////////////////



let input = document.getElementById("input");


input.addEventListener("input",(e)=>{
let test = e.target.value;

test = test.toLowerCase();

let result = globalproducts.filter((product) =>{
    return  product.title.toLowerCase().includes(test);

} )

if(result.length === 0){
    container.innerHTML = `<h3 class='text-center head mt-3 mb-5'>No Products Found! Try searching something else.</h3>`;
}else{
    displayproduct(result);

}
})








////////////////////////////   category process start //////////////////////



let category = document.querySelectorAll('.dropdown-item');
 
category.forEach(link =>{
  link.addEventListener('click' , (e) =>{
 let select = e.target.innerText.toLowerCase();

if(select === "all products"){
displayproduct(globalproducts);

}else if( select === "price: low to high"){
let lowtohigh = [...globalproducts];
lowtohigh.sort((a ,b)=> a.price - b.price)
displayproduct(lowtohigh);

}else if( select === "price: high to low"){

let hightolow = [...globalproducts];
 hightolow.sort((a ,b)=> b.price - a.price)
displayproduct( hightolow);

}else{
    let filter = globalproducts.filter((product) =>{
    return   product.category.toLowerCase()  === select;

} )
    displayproduct(filter);

}
})
}
)


// /////////////////////// end //////////////////////////


