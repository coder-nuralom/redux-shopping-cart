import { Star } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../app/cartSlice";

const ProductCard = ({ singleProduct }) => {
  const dispatch = useDispatch();
  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
      <div className="relative">
        <img
          src={`${singleProduct.image}`}
          alt={`${singleProduct.name}`}
          className="w-full h-64 object-cover group-hover:scale-110 transition-all duration-500"
        />
        <span className="absolute opacity-0 group-hover:opacity-100 transition-all duration-300 top-4 left-4 bg-white/90 backdrop:blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
          {singleProduct.category}
        </span>
      </div>

      <div className="p-6">
        <h1 className="font-bold text-lg text-gray-900 mb-2">
          {singleProduct.name}
        </h1>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {singleProduct.description}
        </p>

        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${index < Math.floor(singleProduct.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span>
            {singleProduct.rating} ({singleProduct.reviews} Reviews)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            {singleProduct.price.toFixed(2)}
          </span>
          <button
            onClick={() => dispatch(addToCart(singleProduct))}
            className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
