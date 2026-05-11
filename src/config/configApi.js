import axios from "axios";
import { API_URL } from "./runtimeConfig";


export default axios.create({
    baseURL: API_URL
});
