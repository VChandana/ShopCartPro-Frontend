import React, { useState } from "react";
import {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useGetProductsByCategoryQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../redux/api/product/api";

const ProductApiTester = () => {
  const [selectedId, setSelectedId] = useState(1);
  const [category, setCategory] = useState("electronics");

  // Queries
  const { data: allProducts, refetch: refetchAll } = useGetAllProductsQuery();
  const { data: productById, refetch: refetchById } = useGetProductByIdQuery(selectedId);
  const { data: categoryProducts, refetch: refetchByCategory } =
    useGetProductsByCategoryQuery(category);

  // Mutations
  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  // Handlers
  const handleAddProduct = async () => {
    try {
      const newProduct = {
        name: "Test Product " + Math.floor(Math.random() * 1000),
        category: "electronics",
        price: 299.99,
        description: "Dummy product added for testing",
      };
      const response = await addProduct(newProduct).unwrap();
      console.log("✅ Product Added:", response);
    } catch (err) {
      console.error("❌ Add Product Error:", err);
    }
  };

  const handleUpdateProduct = async () => {
    try {
      const updatedProduct = {
        name: "Updated Product Name",
        category: "electronics",
        price: 499.99,
        description: "Updated product details",
      };
      const response = await updateProduct({ id: selectedId, product: updatedProduct }).unwrap();
      console.log("✅ Product Updated:", response);
    } catch (err) {
      console.error("❌ Update Product Error:", err);
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await deleteProduct(selectedId).unwrap();
      console.log("✅ Product Deleted:", selectedId);
    } catch (err) {
      console.error("❌ Delete Product Error:", err);
    }
  };

  // UI
  return (
    <div style={{ padding: "2rem" }}>
      <h2>🧪 Product API Tester</h2>

      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => refetchAll()}>GET ALL PRODUCTS</button>
        <button onClick={() => refetchById()}>GET PRODUCT BY ID ({selectedId})</button>
        <button onClick={() => refetchByCategory()}>GET PRODUCTS BY CATEGORY ({category})</button>
        <button onClick={handleAddProduct}>ADD PRODUCT</button>
        <button onClick={handleUpdateProduct}>UPDATE PRODUCT ({selectedId})</button>
        <button onClick={handleDeleteProduct}>DELETE PRODUCT ({selectedId})</button>
      </div>

      <div>
        <h4>✅ All Products</h4>
        <pre>{JSON.stringify(allProducts, null, 2)}</pre>

        <h4>✅ Product By ID</h4>
        <pre>{JSON.stringify(productById, null, 2)}</pre>

        <h4>✅ Products By Category</h4>
        <pre>{JSON.stringify(categoryProducts, null, 2)}</pre>
      </div>
    </div>
  );
};

export default ProductApiTester;
