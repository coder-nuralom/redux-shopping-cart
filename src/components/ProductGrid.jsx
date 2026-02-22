import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

const ProductGrid = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="title_area text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Features Products
          </h2>
          <p className="text-lg text-gray-600">
            Discover our exclusive range of products designed to enhance your
            lifestyle.
          </p>
        </div>

        {/* products grid area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-10">
          {products.map((singleProduct) => (
            <ProductCard key={singleProduct.id} singleProduct={singleProduct} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
