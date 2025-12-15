if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready)
} else {
    ready()
}

// Eevent delegation
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('shop-item-button')) {
        console.log('button clicked vis delegation!');
    }

});

document.querySelector('.cart-items').addEventListener('click', function (e) {
    if (e.target.classList.contains('btn-danger')) {
        const cartRow = e.target.closest('.cart-row');
        cartRow.remove();
        updateCartTotal();
    }
});



function ready() {
    // Remove buttons
    var removeCartItemButtons = document.getElementsByClassName('btn-danger')
    for (var i = 0; i < removeCartItemButtons.length; i++) {
        removeCartItemButtons[i].addEventListener('click', removeCartItem)
    }

    // Quantity input
    var quantityInputs = document.getElementsByClassName('cart-quantity-input')
    for (var i = 0; i < quantityInputs.length; i++) {
        quantityInputs[i].addEventListener('change', quantityChanged)
    }

    // Add to cart buttons
    var addToCartButtons = document.getElementsByClassName('shop-item-button')
    for (var i = 0; i < addToCartButtons.length; i++) {
        addToCartButtons[i].addEventListener('click', addToCartClicked)
    }

    // Purchase button
    var purchaseButton = document.getElementsByClassName('btn-purchase')[0]
    if (purchaseButton) {
        purchaseButton.addEventListener('click', purchaseClicked)
    }
}

function purchaseClicked() {
    var cart = document.querySelector('.cart-items');
    var modalTitle = document.getElementById('statusModalTitle');
    var modalBody = document.getElementById('statusModalBody');
    var modal = new bootstrap.Modal(document.getElementById('statusModal'));

    if (!cart || cart.children.length === 0) {
        modalTitle.textContent = 'Cart Status';
        modalBody.textContent = 'Your cart is empty!';
    } else {
        modalTitle.textContent = 'Thank You!';
        modalBody.textContent = 'Your purchase was successful!';
        while (cart.firstChild) cart.removeChild(cart.firstChild);
        updateCartTotal();
    }

    modal.show();
}


function removeCartItem(event) {
    var buttonClicked = event.target
    buttonClicked.closest('.cart-row').remove()
    updateCartTotal()
}

function quantityChanged(event) {
    var input = event.target
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1
    }
    updateCartTotal()
}

function addToCartClicked(event) {
    var button = event.target
    var shopItem = button.closest('.shop-item')
    var title = shopItem.getElementsByClassName('shop-item-title')[0].innerText
    var price = shopItem.getElementsByClassName('shop-item-price')[0].innerText
    var imageSrc = shopItem.getElementsByClassName('shop-item-image')[0].src
    addItemToCart(title, price, imageSrc)
    updateCartTotal()
}

function addItemToCart(title, price, imageSrc) {
    var cartItems = document.getElementsByClassName('cart-items')[0]
    if (!cartItems) return

    // Check for duplicates
    var cartItemNames = cartItems.getElementsByClassName('cart-item-title')
    for (var i = 0; i < cartItemNames.length; i++) {
        if (cartItemNames[i].innerText === title) {
            alert('This item is already added to the cart')
            return
        }
    }

    // Create cart row
    var cartRow = document.createElement('div')
    cartRow.classList.add('cart-row')
    cartRow.innerHTML = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" width="100" height="100">
            <span class="cart-item-title">${title}</span>
        </div>
        <span class="cart-price cart-column">${price}</span>
        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="1">
            <button class="btn btn-danger" type="button">REMOVE</button>
        </div>
    `
    cartItems.append(cartRow)

    cartRow.getElementsByClassName('btn-danger')[0].addEventListener('click', removeCartItem)
    cartRow.getElementsByClassName('cart-quantity-input')[0].addEventListener('change', quantityChanged)

    alert(`${title} Has bee added to the  cart`)

    updateCartTotal()
}

function updateCartTotal() {
    var cartItems = document.getElementsByClassName('cart-items')[0]
    var cartRows = cartItems.getElementsByClassName('cart-row')
    var total = 0
    for (var i = 0; i < cartRows.length; i++) {
        var cartRow = cartRows[i]
        var priceElement = cartRow.getElementsByClassName('cart-price')[0]
        var quantityElement = cartRow.getElementsByClassName('cart-quantity-input')[0]
        var price = parseFloat(priceElement.innerText.replace('$', ''))
        var quantity = quantityElement.value
        total += price * quantity
    }
    total = Math.round(total * 100) / 100
    document.getElementsByClassName('cart-total-price')[0].innerText = '$' + total
}


document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();
        
        const tag = event.target.tagName.toLowerCase();

        if (tag === "input" || tag === "textarea")
        return;

        switch (key) {
            case "h":
                window.location.href = "/index.html";
                break;

            case "s":
                window.location.href = "/store.html";
                break;
            case "o":
                window.location.href = "/about.html";
                break;

            case "y":
                window.open("https://www.youtube.com", "_blank");
                break;
            case "f":
                window.open("https://www.facebook.com", "_blank");
                break;

            case "p":
                window.open("https://www.spotify.com", "_blank");
                break;
            default:
                break;
        }
    });

