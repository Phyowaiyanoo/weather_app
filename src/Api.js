import axios from "axios"
export const api = axios.create({
    baseURL : " https://api.openweathermap.org/data/2.5"
})
export const key = "d92e1142b33843ca99abe642037f27d5"