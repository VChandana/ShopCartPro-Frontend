import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import currentEnvironment from "../../env-config";

const BASE_URL = currentEnvironment.apiBaseUrl;

const customBaseQuery = () => {
  return fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");

      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  });
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: customBaseQuery(),
  tagTypes: ["Product", "Cart", "Order", "User"],
  endpoints: () => ({}),
});
