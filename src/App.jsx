import React, { useState } from "react";
import Nav from "./Components/Nav.jsx";
import Body from "./Components/Body.jsx";

const App = () => {
  const [count, setCount] = useState(0);
  const [cartItem, setCartItem] = useState(0);
  const [cost, setCost] = useState(0);

  const handleCartItem = () => {
    if (count === 0) {
      window.alert("Please determine the product quantity.");
      return;
    }
    setCartItem((prev) => prev + count);
    setCost((prev) => prev + 125 * count);
  };
  return (
    <div className="max-w-8xl mx-auto flex flex-col  md:gap-16">
      <Nav
        count={count}
        setCount={setCount}
        setCart={handleCartItem}
        cartItem={cartItem}
        cost={cost}
        setCartItem={setCartItem}
      />
      <Body count={count} setCount={setCount} setCart={handleCartItem} />
    </div>
  );
};

export default App;
