import React, { useState } from "react";
import "./App.css";
import Product from "./components/Product";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Shopping Cart</h1>
      <div className="Box">
        <Product name="Apple" price={10} addToCart={addToCart} />
        <Product name="Banana" price={5} addToCart={addToCart} />
        <Product name="Orange" price={7} addToCart={addToCart} />
      </div>
      <Cart cart={cart} />
    </div>
  );
}

export default App;
