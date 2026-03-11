import axios from "axios";


const AuthStore = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Interceptores 

export {AuthStore}