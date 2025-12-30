import React from "react";

function ProductList({ products, onSelectProduct }) {
  console.log("ProductList rendered");

  return (
    <div>
      <h3>Product List</h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ₹{product.price}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => onSelectProduct(product)}
            >
              Select
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ✅ Prevent re-render if props don't change
export default React.memo(ProductList);
