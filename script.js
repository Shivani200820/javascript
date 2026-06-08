const foods = [
{
    id:1,
    name:"Burger",
    price:149,
    rating:4.5,
    description:"Cheesy Burger",
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
},

{
    id:2,
    name:"Pizza",
    price:299,
    rating:4.8,
    description:"Farmhouse Pizza",
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
},

{
    id:3,
    name:"Pasta",
    price:199,
    rating:4.4,
    description:"White Sauce Pasta",
    image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500"
},

{
    id:4,
    name:"Sandwich",
    price:99,
    rating:4.2,
    description:"Veg Sandwich",
    image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
}
];

let cart = [];

const foodContainer =
document.getElementById("food-container");

// Display Food Items
foods.forEach(food => {

foodContainer.innerHTML += `
<div class="card">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>${food.description}</p>

<p>₹${food.price}</p>

<p>⭐ ${food.rating}</p>

<button onclick="addToCart(${food.id})">
Add To Cart
</button>

</div>
`;

});

// Add To Cart
function addToCart(id){

const food =
foods.find(item => item.id === id);

const existing =
cart.find(item => item.id === id);

if(existing){
    existing.quantity++;
}
else{
    cart.push({
        ...food,
        quantity:1
    });
}

displayCart();
}

// Display Cart
function displayCart(){

const cartItems =
document.getElementById("cart-items");

cartItems.innerHTML = "";

let total = 0;

cart.forEach(item => {

total += item.price * item.quantity;

cartItems.innerHTML += `
<div class="cart-item">

<h3>${item.name}</h3>

<p>Price: ₹${item.price}</p>

<p>
<button onclick="decrease(${item.id})">-</button>

${item.quantity}

<button onclick="increase(${item.id})">+</button>
</p>

<p>
Subtotal:
₹${item.price * item.quantity}
</p>

</div>
`;

});

document.getElementById("total")
.innerText = `Total: ₹${total}`;

}

// Increase Quantity
function increase(id){

const item =
cart.find(food => food.id === id);

item.quantity++;

displayCart();

}

// Decrease Quantity
function decrease(id){

const item =
cart.find(food => food.id === id);

if(item.quantity > 1){
    item.quantity--;
}
else{
    cart =
    cart.filter(food => food.id !== id);
}

displayCart();

}

// Promise
function processOrder(){

return new Promise((resolve) => {

setTimeout(() => {

resolve("Order Confirmed");

},3000);

});

}

// Async Await
async function placeOrder(){

if(cart.length === 0){

alert("Cart is Empty");

return;

}

document.getElementById("status")
.innerText = "Processing Order...";

const result =
await processOrder();

const orderId =
Math.floor(
100000 + Math.random() * 900000
);

document.getElementById("status")
.innerHTML = `
${result}<br>
Order ID: ${orderId}
`;

cart = [];

displayCart();

}