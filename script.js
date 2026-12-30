// Registration Validation

function validateRegistration() {

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

    let valid = true;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";

    if (name === "") {
        document.getElementById("nameError").innerHTML =
            "Name is required";
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Enter valid email";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerHTML =
            "Password must contain at least 6 characters";
        valid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("confirmError").innerHTML =
            "Passwords do not match";
        valid = false;
    }

    if (valid) {

        let user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful!");

        window.location.href = "index.html";
    }

    return false;
}


// Login Validation

function validateLogin() {

    let email =
        document.getElementById("loginEmail").value.trim();

    let password =
        document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user"));

    document.getElementById("loginEmailError").innerHTML = "";
    document.getElementById("loginPasswordError").innerHTML = "";

    let valid = true;

    if (email === "") {

        document.getElementById("loginEmailError").innerHTML =
            "Email is required";

        valid = false;
    }

    if (password === "") {

        document.getElementById("loginPasswordError").innerHTML =
            "Password is required";

        valid = false;
    }

    if (valid) {

        if (user && user.email === email &&
            user.password === password) {

            alert("Login Successful!");

            localStorage.setItem("loggedIn", "true");

            window.location.href = "catalog.html";

        } else {

            alert("Invalid Email or Password!");

        }
    }

    return false;
}


// Add to Cart

function addToCart(name, price) {

    if (localStorage.getItem("loggedIn") !== "true") {

        alert("Please Login First!");

        window.location.href = "index.html";

        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added to Cart!");
}


// Display Cart

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = document.getElementById("cartItems");

    if (!items) return;

    let total = 0;

    items.innerHTML = "";

    cart.forEach(function(product, index) {

        items.innerHTML += `
            <p>
                ${product.name} - ₹${product.price}

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;

        total += product.price;

    });

    document.getElementById("total").innerHTML =
        "Total Amount: ₹" + total;
}


// Remove Product

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Checkout Validation

function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Your Cart is Empty!");

        return;
    }

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    displayCart();
}


// Logout

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";
}


// Automatically Display Cart

if (window.location.pathname.endsWith("cart.html")) {

    displayCart();
}
