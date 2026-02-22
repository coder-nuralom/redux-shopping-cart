import React, { useState } from "react";
import Header from "../components/Header";
import ProductGrid from "../components/ProductGrid";
import CartSidebar from "../components/CartSidebar";

const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
    console.log(isCartOpen);
  };
  return (
    <>
      <Header toggleCart={toggleCart} />
      <ProductGrid />
      <CartSidebar
        toggleCart={toggleCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
    </>
  );
};

export default Home;
