import axios from "axios";
export const API_BASE = "http://172.27.105.174:5001"; // e.g. http://192.168.1.10:5000
export default axios.create({ baseURL: API_BASE });
