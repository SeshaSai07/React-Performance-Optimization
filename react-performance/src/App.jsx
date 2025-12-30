import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";

const productsData = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
];

function App() {
  const [count, setCount] = useState(0);

  // ✅ Memoize total price (recalculates only if products change)
  const totalPrice = useMemo(() => {
    console.log("Calculating total price...");
    return productsData.reduce((sum, p) => sum + p.price, 0);
  }, []);

  // ✅ Memoize function so ProductList doesn't re-render
  const handleSelectProduct = useCallback((product) => {
    console.log("Selected:", product.name);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Performance Optimization</h2>

      <h3>Total Price: ₹{totalPrice}</h3>

      <button onClick={() => setCount(count + 1)}>
        Counter: {count}
      </button>

      <hr />

      <ProductList
        products={productsData}
        onSelectProduct={handleSelectProduct}
      />
    </div>
  );
}

export default App;
