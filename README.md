# exercise-3
```markdown
# Shopping Cart Web Application with JavaScript Client-Side Validation

A responsive multi-page **Shopping Cart Web Application** built with **HTML5**, **CSS3** (Flexbox, CSS Grid, and media queries), and **vanilla JavaScript** featuring comprehensive **client-side form validation** and `localStorage` state management across **Registration**, **Login**, **Product Catalog**, and **Shopping Cart** pages.

---

## Features

- **Registration Validation (`register.html`)**: Validates non-empty name, email format via regular expression (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), minimum 6-character password length, and matching confirm password field with inline error messages.
- **Login Validation (`index.html`)**: Checks for empty email/password fields, displays inline error prompts, and authenticates credentials against the registered user stored in `localStorage`.
- **Protected Product Catalog (`catalog.html`)**: Displays products (`Laptop`, `Mobile`, `Headphones`) in a responsive CSS Grid and verifies that the user is logged in (`loggedIn === "true"`) before allowing items to be added to the cart.
- **Shopping Cart & Checkout Validation (`cart.html`)**: Automatically renders added items from `localStorage`, calculates the total amount in Rupees (`₹`), allows removing items, and prevents checkout if the cart is empty.
- **Responsive Design (`style.css`)**: Uses Flexbox navigation, `auto-fit`/`minmax()` CSS Grid, and `@media (max-width: 600px)` rules for mobile, tablet, and desktop screens.

---

## Validation Rules

| Condition | Message Displayed |
| :--- | :--- |
| Empty name | `Name is required` |
| Invalid email format | `Enter valid email` |
| Password shorter than 6 characters | `Password must contain at least 6 characters` |
| Password & Confirm Password mismatch | `Passwords do not match` |
| Empty login email / password | `Email is required` / `Password is required` |
| Incorrect login credentials | `Invalid Email or Password!` |
| Adding item while logged out | `Please Login First!` |
| Checkout with empty cart | `Your Cart is Empty!` |

---

## Tech Stack

- **HTML5** – Multi-page semantic structure and form controls
- **CSS3** – Flexbox, CSS Grid, error message styling (`.error`), and media queries (`style.css`)
- **JavaScript (ES6, RegExp & Web Storage API)** – Client-side validation, `localStorage` persistence, and DOM manipulation (`script.js`)

---

## Project Structure

```text
ShoppingCartValidation/
├── index.html      # Login page with validation
├── register.html   # User registration page with validation
├── catalog.html    # Product catalog page (login-protected cart actions)
├── cart.html       # Shopping cart & checkout validation page
├── style.css       # Responsive styling and error message styles
├── script.js       # Validation, authentication & cart logic
└── README.md       # Project documentation

```

---

## Getting Started

1. **Clone the repository**
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd ShoppingCartValidation

```


2. **Open in browser**
* Open `register.html` in Google Chrome (or use **Live Server** in Visual Studio Code).
* Test validation by submitting empty or invalid inputs.
* Register with valid details, then log in via `index.html`.
* Add products from `catalog.html` and manage/checkout your order in `cart.html`.



---

## License

This project is open for educational and personal use.

```

```
