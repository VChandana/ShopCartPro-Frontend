const deleteProduct = {
  query: (id) => ({
    url: `/deleteProduct/${id}`,
    method: "DELETE",
  }),
};

export default deleteProduct;