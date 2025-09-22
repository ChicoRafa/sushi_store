const util = require("./util.js");
const sushiService = require("./sushi-service.js");
const order = [];
const MAX_ITEMS = 3;
const shoppingCart = document.getElementById("shoppingCart");
const clearCartBtn = document.getElementById("clearCartBtn");
const cartWarning = document.getElementById("cartWarning");

function newElement(element) {
    if (order.length < MAX_ITEMS) {
        const sushiId = element.currentTarget.getAttribute('data-id');
        const instanceId = element.currentTarget.getAttribute('data-instance');
        const sushiData = sushiService.getSushiById(sushiId);
        
        if (sushiData) {
            const uniqueItemId = `${sushiId}-${instanceId}`;
            const orderItem = {
                id: uniqueItemId,
                sushiId: sushiId,
                name: sushiData.name,
                image: sushiData.image,
                instance: instanceId
            };
            
            const cartItem = document.createElement("span");
            cartItem.innerHTML = `<img src="${sushiData.image}" alt="${sushiData.name}" width="75px">`;
            cartItem.style.cursor = "pointer";
            cartItem.addEventListener("click", () => removeElementById(uniqueItemId), false);
            
            shoppingCart.appendChild(cartItem);
            order.push(orderItem);
            util.log("[NEW] " + sushiData.name + " (Instance: " + instanceId + ")");
            
            // Show warning if cart is now full
            if (order.length >= MAX_ITEMS) {
                showWarning();
            }
        }
    } else {
        util.log("[SHOPPING CART] Max items reached");
        showWarning();
    }
}

function removeElementById(id) {
    const index = order.findIndex(item => item.id === id);
    if (index !== -1) {
        const removedItem = order[index];
        order.splice(index, 1);
        util.log("[REMOVE] " + removedItem.name + " (ID: " + id + ")");
        updateCartDisplay();
        
        // Hide warning if cart is no longer full
        if (order.length < MAX_ITEMS) {
            hideWarning();
        }
    }
}

function updateCartDisplay() {
    shoppingCart.innerHTML = "";
    for (let i = 0; i < order.length; i++) {
        const cartItem = document.createElement("span");
        cartItem.innerHTML = `<img src="${order[i].image}" alt="${order[i].name}" width="75px">`;
        cartItem.style.cursor = "pointer";
        cartItem.addEventListener("click", () => removeElementById(order[i].id), false);
        shoppingCart.appendChild(cartItem);
    }
}

function clearCart() {
    order.length = 0; // Clear the array
    shoppingCart.innerHTML = "";
    hideWarning();
    util.log("[CLEAR] Shopping cart cleared");
}

function showWarning() {
    if (cartWarning) {
        cartWarning.style.display = "block";
    }
}

function hideWarning() {
    if (cartWarning) {
        cartWarning.style.display = "none";
    }
}

// Initialize menu dynamically
document.addEventListener('DOMContentLoaded', function() {
    const menuContainer = document.getElementById("menu");
    if (menuContainer) {
        menuContainer.innerHTML = sushiService.generateMenuHTML();
        
        // Add event listeners to menu items
        const sushiItems = document.getElementsByClassName("sushi_item");
        for (let i = 0; i < sushiItems.length; i++) {
            sushiItems[i].addEventListener("click", newElement, false);
        }
    }
    
    // Add event listener to clear cart button
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", clearCart, false);
    }
});