const products = [
    { name: "Milk", price: 50 },
    { name: "Bread", price: 40 },
    { name: "Rice", price: 600 },
    { name: "Eggs", price: 90 },
    { name: "Oil", price: 180 },
    { name: "Sugar", price: 55 },
    { name: "Tea Powder", price: 120 },
    { name: "Coffee", price: 250 }
];

// User Details

document.getElementById("userName").innerText =
localStorage.getItem("username") || "Guest";

document.getElementById("roomCode").innerText =
localStorage.getItem("roomCode") || "----";

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const activityLog = document.getElementById("activityLog");

// Display Products

products.forEach(product => {

    productList.innerHTML += `

    <div class="col-md-6 mb-3">

        <div class="item-card">

            <h5>${product.name}</h5>

            <p>₹${product.price}</p>

            <button
            class="btn btn-primary w-100"
            onclick="addProduct('${product.name}', ${product.price})">

            Add to Cart

            </button>

        </div>

    </div>

    `;

});

// Add Product

function addProduct(name, price){

    addToCart({
        name,
        price
    });

    addActivity(
        localStorage.getItem("username") +
        " added " +
        name
    );

    loadCart();

    loadActivity();

}

// Load Cart

function loadCart(){

    const cart = getCart();

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `

        <li class="list-group-item d-flex justify-content-between">

        ${item.name}

        ₹${item.price}

        <button
        class="btn btn-sm btn-danger"
        onclick="deleteItem(${index})">

        X

        </button>

        </li>

        `;

    });

    totalPrice.innerText = total;

}

// Remove Item

function deleteItem(index){

    const cart = getCart();

    const item = cart[index];

    removeFromCart(index);

    addActivity(
        localStorage.getItem("username") +
        " removed " +
        item.name
    );

    loadCart();

    loadActivity();

}

// Activity Log

function loadActivity(){

    const logs = getActivity();

    activityLog.innerHTML = "";

    logs.forEach(log=>{

        activityLog.innerHTML += `

        <li>

        ${log.time} -
        ${log.text}

        </li>

        `;

    });

}

loadCart();

loadActivity();