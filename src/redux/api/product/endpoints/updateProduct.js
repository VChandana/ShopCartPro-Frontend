const updateProduct = {
  query: ({ id, product }) => ({
    url: `/updateProduct/${id}`,
    method: 'PUT',
    body: product,
  }),
};

export default updateProduct;