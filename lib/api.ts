import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// =====================
// TYPES
// =====================
interface RegisterData {
  username: string;
  email: string;
  password: string;
}

interface LoginData {
  username: string;
  password: string;
  role?: string;  // Optional role field for future use (e.g., admin vs user)
}

interface ClientData {
  name: string;
  email: string;
  phone: string;
  company: string;
}

// =====================
// REGISTER
// =====================
export const registerUser = async (userData: RegisterData) => {
  const res = await API.post("/api/register", userData);
  return res.data;
};

// =====================
// LOGIN
// =====================
export const loginUser = async (userData: LoginData) => {
  const res = await API.post("/api/login", userData);
  return res.data;
};

// =====================
// ADD CLIENT
// =====================
export const addClient = async (clientData: ClientData) => {
  const res = await API.post("/api/clients", clientData);
  return res.data;
};

// =====================
// GET CLIENTS
// =====================
export const getClients = async () => {
  const res = await API.get("/api/clients");
  return res.data;
};