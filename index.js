const container = document.getElementById('container');

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(products => {


    const cardHtml = products.map( product =>{
return `

<div style="border: 1px solid #ccc; padding: 30px; margin: 10px; border-radius: 8px; width: 30%;display: inline-block; vertical-align: top;">
<img src="${product.image}" alt="product image" style="width: 100%; height: 150px; object-fit: contain;">
<h3  style="font-size: 16px; height: 40px; overflow: hidden;">${product.title}</h3>
<p style="color: green; font-weight: bold;">price: $${product.price}</p>

</div>
`;


}).join(' ');

container.innerHTML = cardHtml ;


})
    .catch((err) =>{
        console.log("error" , err);
        
        container.innerHTML = "<p>data is not load</p>"
    })

    










// function displayproduct(products){

// container.innerHTML = " ";

// products.forEach(product =>{

// let card = document.createElement('div');
// card.classList.add('cards');

// card.innerHTML = 
// `
// <img src="${product.image}" alt="${product.title}">
//             <h3>${product.title.slice(0, 30)}...</h3>
//             <p class="price">$${product.price}</p>
//                         <p class="rating">Rating:${product.rating.rate}</p>

//             <button class="btn">Add to Cart</button>
     

// `;

// container.innerHTML = 
// })



// }