import React, { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartSidebar from "./components/CartSidebar";
import { BrowserRouter as Router } from "react-router-dom";

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
    console.log(isCartOpen);
  };

  const student = {
    name: "nuralom",
    age: 23,
    department: "bangla",
  };

  student.name = "Rakib";

  return (
    <>
      <Router>
        <Header toggleCart={toggleCart} />
        <ProductGrid />
        <CartSidebar
          toggleCart={toggleCart}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
        />
      </Router>
    </>
  );
};

export default App;
