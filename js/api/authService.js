// Importar el request para hacer solicitudes a la api
import { request } from "./apiClient.js";

// Funcion para realizar el login
export async function login(credentials) {
  const data = await request("auth/login", {
    // Metodo POST
    method: "POST",
    // Agregar datos de las credenciales
    body: credentials,
  });

  // Retornar la informacion
  return data;
}

// Funcion para realizar el registro
export async function signUp(user) {
  const data = await request("auth/sign-up", {
    // Metodo POST
    method: "POST",
    // Agregar datos del usuario
    body: user,
  });

  // Retornar la informacion
  return data;
}
