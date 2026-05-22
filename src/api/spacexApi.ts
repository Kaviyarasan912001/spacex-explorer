import axios from "axios";

const spacexApi = axios.create({
  baseURL: "https://api.spacexdata.com/v4",
});

export default spacexApi;