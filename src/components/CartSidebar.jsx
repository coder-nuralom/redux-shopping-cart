import { CreditCard, ShoppingBag, X } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "./CartItem";
import { clearCart } from "../app/cartSlice";

const CartSidebar = ({ toggleCart, isCartOpen, setIsCartOpen }) => {
  const cart = useSelector((state) => state.cart.cart);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const dispatch = useDispatch();
  return (
    <>
      {/* Backdorp Blur */}
      <div
        onClick={toggleCart}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm  transition-all duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto z-40" : "opacity-0 pointer-events-none -z-10"}`}
      />

      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-60 transform transition-transform duration-300 ease-in-out flex flex-col ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* cart Header */}
        <div className="flex items-center justify-between p-6 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <ShoppingBag />
            <span>Shopping Cart</span>
          </h2>
          <button
            onClick={toggleCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg-mb-2">Your Cart Empty</p>
              <p className="text-gray-400 text-sm">
                Add some products to get started
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <CartItem key={item.id} singleItem={item} />
              ))}
            </div>
          )}
        </div>

        {/* Cart Footer */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          {cart.length === 0 ? (
            <div>
              <button
                onClick={toggleCart}
                className="w-full bg-gray-700 text-white py-2.5 rounded-lg font-medium flex items-center justify-center transition-all duration-200 hover:scale-103 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">
                  Total
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  {totalPrice.toFixed(2)}
                </span>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-gray-700 text-white py-2.5 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-700 transition-all duration-200 hover:scale-103 cursor-pointer">
                  <CreditCard className="w-5" />
                  <span>Proceed to Checkout</span>
                </button>
                <button
                  onClick={() => dispatch(clearCart())}
                  className="w-full bg-gray-700 text-white py-2.5 rounded-lg font-medium flex items-center justify-center transition-all duration-200 hover:scale-103 cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
