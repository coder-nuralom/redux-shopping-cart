import { Minus, Plus, Trash } from "lucide-react";
import React from "react";
import { removeFromCart, updateQuantity } from "../app/cartSlice";
import { useDispatch } from "react-redux";

const CartItem = ({ singleItem }) => {
  const dispatch = useDispatch();

  const handleQtyChange = (newQty) => {
    dispatch(updateQuantity({ id: singleItem.id, quantity: newQty }));
  };
  return (
    <div className="flex items-center space-x-3 bg-gray-50 rounded-xl">
      <div className="max-[400px]:flex-1">
        <img
          src={singleItem.image}
          alt={`${singleItem.name}`}
          className="w-16 h-16 object-cover rounded-lg shrink-0"
        />
      </div>

      <div className="flex-1 min-w-0 max-[400px]:hidden">
        <h4 className="font-medium text-gray-900 truncate">
          {singleItem.name}
        </h4>
        <p>{singleItem.price}</p>
      </div>

      <div className="flex items-center space-x-1 max-[400px]:flex-1">
        <button
          disabled={singleItem.quantity === 1}
          onClick={() => handleQtyChange(singleItem.quantity - 1)}
          className={`p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200 cursor-pointer ${singleItem.quantity === 1 ? "opacity-40" : "opacity-100"}`}
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-8 text-center font-medium">
          {singleItem.quantity}
        </span>
        <button
          onClick={() => handleQtyChange(singleItem.quantity + 1)}
          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center space-x-2 min-w-[105px] justify-end">
        <span className="font-bold text-gray-900 text-right w-[80px]">
          ${(singleItem.price * singleItem.quantity).toFixed(2)}
        </span>

        <button
          onClick={() => dispatch(removeFromCart(singleItem.id))}
          className="p-1 text-red-500 rounded-full hover:bg-red-50 transition-colors duration-200 cursor-pointer"
        >
          <Trash className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
