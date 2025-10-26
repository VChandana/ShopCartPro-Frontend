const addProduct = {
  query: (product) => ({
    url: "/addProduct", // relative to /products (contextPath)
    method: 'POST',
    body: product,
  }),
};

export default addProduct;