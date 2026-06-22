const user =
localStorage.getItem(
    "loggedInUser"
);

if(user){

    document.getElementById(
        "welcomeMessage"
    ).innerText =
    "Welcome, " + user;

}

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

displayCart();

function addToCart(name,price){

cart.push({
    name:name,
    price:price
});

saveCart();

displayCart();

showToast(name + " added to cart");

}

function removeItem(index){

cart.splice(index,1);

saveCart();

displayCart();

}

function displayCart(){

let cartList =
document.getElementById("cart");

cartList.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

    total += item.price;

    let li =
    document.createElement("li");

    li.className = "cart-item";

    li.innerHTML =
    item.name +
    " - ₹" +
    item.price +
    ` <button
    class="remove-btn"
    onclick="removeItem(${index})">
    Remove
    </button>`;

    cartList.appendChild(li);

});

document.getElementById(
"cartCount"
).innerText =
cart.length;

document.getElementById(
"totalPrice"
).innerText =
"Total: ₹" + total;

}

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}
function logout(){

    localStorage.removeItem(
        "loggedInUser"
    );

    window.location.href =
    "login.html";

}

function toggleTheme(){

document.body.classList
.toggle("dark");

}

function showToast(message){

let toast =
document.getElementById("toast");

toast.innerText =
message;

toast.style.display =
"block";

setTimeout(()=>{

    toast.style.display =
    "none";

},2000);

}

document
.getElementById("searchBox")
.addEventListener(
"keyup",
function(){

let value =
this.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

let product =
card.querySelector("h2")
.innerText
.toLowerCase();

card.style.display =
product.includes(value)
? "block"
: "none";

});

});

function filterProducts(category){

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

    if(category === "all"){
        card.style.display =
        "block";
        return;
    }

    let product =
    card.querySelector("h2")
    .innerText
    .toLowerCase();

    if(category === "laptop"){

        card.style.display =
        product.includes("laptop")
        ? "block"
        : "none";

    }

    else if(category === "phone"){

        card.style.display =
        product.includes("phone")
        ? "block"
        : "none";

    }

    else if(category === "accessory"){

        let accessories =
        [
        "headphones",
        "smart watch",
        "keyboard",
        "mouse",
        "speaker"
        ];

        card.style.display =
        accessories.includes(product)
        ? "block"
        : "none";
    }

});

}
async function placeOrder() {

    if(cart.length === 0){

        alert("Cart is Empty");

        return;

    }
let customerName = prompt("Enter Your Name");
if(!customerName){
    alert("Name is Required");
    return;
}
    try{

        const response = await fetch(
        "http://localhost:5000/orders",
        {
            method: "POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                customerName: customerName,
                items:cart
            })
        });

        const data =
        await response.json();

       showToast("Order Saved successfully");
       cart=[];
       saveCart();
       displayCart();


    }

    catch(error){

        console.log(error);
        alert("Failed to Place Order");

    }

}