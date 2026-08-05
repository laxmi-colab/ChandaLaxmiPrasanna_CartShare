// Display User & Room Information

document.getElementById("receiptUser").innerText =
localStorage.getItem("username") || "Guest";

document.getElementById("receiptRoom").innerText =
localStorage.getItem("roomCode") || "----";

// Receipt Table

const receiptTable = document.getElementById("receiptTable");
const receiptTotal = document.getElementById("receiptTotal");

const cart = getCart();

let total = 0;

receiptTable.innerHTML = "";

cart.forEach((item, index) => {

    total += item.price;

    receiptTable.innerHTML += `

    <tr>

        <td>${item.name}</td>

        <td>₹${item.price}</td>

    </tr>

    `;

});

receiptTotal.innerText = total;

// Print Message

window.onbeforeprint = function () {

    console.log("Preparing receipt for printing...");

};

window.onafterprint = function () {

    console.log("Receipt printed successfully.");

};