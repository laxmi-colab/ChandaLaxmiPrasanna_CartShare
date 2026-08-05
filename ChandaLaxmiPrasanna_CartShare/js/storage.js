// -------- Local Storage Keys --------

const CART_KEY = "cartshare_cart";
const ACTIVITY_KEY = "cartshare_activity";

// -------- Cart Functions --------

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(item) {

    const cart = getCart();

    cart.push(item);

    saveCart(cart);

}

function removeFromCart(index) {

    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

}

// -------- Activity Functions --------

function getActivity() {
    return JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || [];
}

function saveActivity(activity) {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
}

function addActivity(message) {

    const activity = getActivity();

    activity.unshift({

        text: message,

        time: new Date().toLocaleTimeString()

    });

    saveActivity(activity);

}

// -------- Browser Tab Sync --------

window.addEventListener("storage", function (event) {

    if (
        event.key === CART_KEY ||
        event.key === ACTIVITY_KEY
    ) {

        if (typeof loadCart === "function") {
            loadCart();
        }

        if (typeof loadActivity === "function") {
            loadActivity();
        }

    }

});