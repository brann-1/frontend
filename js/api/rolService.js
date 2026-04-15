// Importar el request para hacer solicitudes a la api
import { request } from "./apiClient.js";

// Funcion para obtener todos los roles
export async function getRoles() {
  const data = await request("roles/", {
    // Metodo GET
    method: "GET",
  });

  // Retornar la informacion
  return data;
}

// Funcion para insertar un nuevo rol
export async function createRol(rol) {
  const data = await request("roles/", {
    // Metodo POST
    method: "POST",
    // Agregar datos del nuevo rol
    body: rol,
  });

  // Retornar la informacion
  return data;
}

// Funcion para editar un rol
export async function editRol(id, rol) {
  const data = await request(`roles/${id}`, {
    // Metodo PUT
    method: "PUT",
    // Agregar lso nuevos datos del rol
    body: rol,
  });

  // Retornar la informacion
  return data;
}

// Funcion para eliminar un rol
export async function deleteRol(id) {
  const data = await request(`roles/${id}`, {
    // Metodo DELETE
    method: "DELETE",
  });

  // Retornar la informacion
  return data;
}
