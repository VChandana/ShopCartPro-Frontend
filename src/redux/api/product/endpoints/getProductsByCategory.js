const getProductsByCategory = {
  query: (category) => ({
    url: `/getProductsByCategory/${category}`, // relative to /products (contextPath)
    method: "GET",
  }),
};

export default getProductsByCategory;
