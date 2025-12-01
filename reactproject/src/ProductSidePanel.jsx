import React from "react";

const ProductSidePanel = ({ data }) => {
  return (
    <div>
      <h2>Product Side Panel</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default ProductSidePanel;   // 🔥 IMPORTANT FIX
