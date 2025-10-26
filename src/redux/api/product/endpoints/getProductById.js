const getProductById = {
  query: (id) => ({
    url: `/getProductById/${id}`,
    method: 'GET',
  }),
};

export default getProductById;