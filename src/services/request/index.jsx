import axios from "axios";
import { BASE_URL, TIMEOUT } from "./config";

class RayRequest {
  constructor(baseURL, timeout) {
    this.instance = axios.create({
      baseURL,
      timeout,
    });

    this.instance.interceptors.response.use(
      (res) => res.data,
      (err) => Promise.reject(err),
    );
  }

  request(config) {
    return this.instance.request(config);
  }

  get(config) {
    return this.request({ ...config, method: "get" });
  }
  post(config) {
    return this.request({ ...config, method: "post" });
  }
}

export default new RayRequest(BASE_URL, TIMEOUT);
