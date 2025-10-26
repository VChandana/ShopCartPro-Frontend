import { baseApi } from "../baseApi";

import getAllProducts from "./endpoints/getAllProducts";
import getProductById from "./endpoints/getProductById";
import getProductsByCategory from "./endpoints/getProductsByCategory";
import addProduct from "./endpoints/addProduct";
import updateProduct from "./endpoints/updateProduct";
import deleteProduct from "./endpoints/deleteProduct";

const contextPath = "products";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /api/products/getAllProducts
    getAllProducts: builder.query({
      query: () => {
        const endpoint = getAllProducts.query();
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      providesTags: [{ type: "Product", id: "LIST" }],
    }),

    // GET /api/products/getProductById/{id}
    getProductById: builder.query({
      query: (id) => {
        const endpoint = getProductById.query(id);
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // GET /api/products/getProductsByCategory/{category}
    getProductsByCategory: builder.query({
      query: (category) => {
        const endpoint = getProductsByCategory.query(category);
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      providesTags: (result, error, category) => [{ type: "Product", id: category }],
    }),

    // POST /api/products/addProduct
    addProduct: builder.mutation({
      query: (product) => {
        const endpoint = addProduct.query(product);
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),

    // PUT /api/products/updateProduct/{id}
    updateProduct: builder.mutation({
      query: ({ id, product }) => {
        const endpoint = updateProduct.query({ id, product });
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),

    // DELETE /api/products/deleteProduct/{id}
    deleteProduct: builder.mutation({
      query: (id) => {
        const endpoint = deleteProduct.query(id);
        return { ...endpoint, url: `${contextPath}${endpoint.url}` };
      },
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useGetProductsByCategoryQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
