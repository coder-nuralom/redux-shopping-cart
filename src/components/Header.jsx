import { ShoppingCart } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = ({ toggleCart }) => {
  const cart = useSelector((state) => state.cart.cart);
  const totalItems = useMemo(
    () => cart.reduce((total, currentItem) => total + currentItem.quantity, 0),
    [cart],
  );

  const [isScrolled, setisScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        setisScrolled(true);
      } else {
        setisScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-white/80  backdrop-blur-md sticky top-0 z-50 py-2 border-b border-gray-200/50 ${isScrolled ? "shadow-xl" : ""}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          <div className="logo_are">
            <h2 className="text-4xl max-[400px]:text-3xl font-bold text-gray-900">
              <Link to={"/"}>eCart</Link>
            </h2>
          </div>
          <div className="hidden sm:flex search_area flex-1  justify-end px-3 lg:px-6 max-[400px]:px-2">
            <input
              type="text"
              placeholder="Search Product"
              className="bg-gray-100 p-3 rounded-md focus:outline-none focus:ring-2 w-full max-w-2xl"
            />
          </div>
          <div className="cart_btn">
            <button
              onClick={toggleCart}
              className="relative p-2 bg-gray-300 text-gray-700 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length >= 1 && (
                <span className="absolute -top-2.5 -right-1.5 bg-violet-500 text-white text-xs font-semibold rounded-full w-6 h-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
