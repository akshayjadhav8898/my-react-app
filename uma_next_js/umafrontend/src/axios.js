import axios from "axios";

export const axios_ = axios.create({
  // baseURL: "https://umaapi.theofficeapps.com/",
  baseURL: "http://localhost:3035/",
  timeout: 0,
});

axios_.interceptors.request.use(
  function (req) {
    const token = localStorage.getItem("token");
    if (token) req.headers.Authorization = `Bearer ${token}`;
    return req;
  },
  function (error) {
    console.log("ERROR");
    return Promise.reject(error);
  }
);

axios_.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    console.log("Error in response", error);
    return null;
  }
);
