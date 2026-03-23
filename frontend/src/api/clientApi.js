import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const createClient = (clientData) => API.post("/clients", clientData);

export const getClients = () => API.get("/clients");