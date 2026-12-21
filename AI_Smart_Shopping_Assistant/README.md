# NovaCart — Smart Shopping Assistant

A beginner-friendly mini project with a responsive shopping website, a local shopping assistant, and a separate C++ recommendation-score example.

## Run the application (no installation)
1. Extract the ZIP folder.
2. Open the `AI_Smart_Shopping_Assistant` folder in VS Code.
3. Open `index.html`.
4. Double-click `index.html` in File Explorer to open it in Microsoft Edge.

The core application works locally in a browser. It needs no server, package installation, API key, or payment setup. The optional Google font import uses internet; system fallback fonts are available.

## Features
- Search products, filter by category and budget, and sort by price or rating
- Add products to a separate cart page and adjust quantities
- Wishlist saved in browser local storage
- Compare up to three sample products side by side
- Smart budget recommendations from the sample catalogue
- Shopping insights for cart count, wishlist count and cart value
- Nova AI local shopping chatbot for budget, category, product and cart questions
- Demo checkout summary with illustrative discount and delivery calculation
- Responsive dark theme for desktop and mobile

## AI assistant note
Nova AI is a rule-based assistant that runs in the browser using the sample product catalogue. It is not a trained AI model and does not connect to ChatGPT or another online AI service. The responses are generated from simple matching rules.

## C++ component
`cpp/recommendation_engine.cpp` demonstrates a simple C++ recommendation score using product rating and price relative to a budget. It is included as a separate C++ learning component. The browser interface runs its equivalent demo logic in JavaScript; it does not directly execute the `.cpp` file.

## Project structure
- `index.html` — main application layout
- `styles.css` — dark theme and responsive styling
- `script.js` — catalogue, wishlist, comparison, budget picks, insights and Nova AI
- `cart.html` / `cart.js` — separate cart and demo checkout summary
- `cpp/recommendation_engine.cpp` — C++ recommendation-score example

## Important note
All products, prices, ratings, discounts and delivery details are sample demo data. The project does not use a trained machine-learning model, live store prices, real checkout or payment processing.
