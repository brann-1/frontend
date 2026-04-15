// Importar el request para hacer solicitudes a la api
import { request } from "./apiClient.js";

// Obtener todas las direcciones
export async function getDirecciones() {
  return await request("direcciones/", {
    method: "GET",
  });
}

// Crear nueva direccion
export async function createDireccion(direccion) {
  return await request("direcciones/", {
    method: "POST",
    body: direccion,
  });
}

// Editar direccion
export async function editDireccion(id, direccion) {
  return await request(`direcciones/${id}`, {
    method: "PUT",
    body: direccion,
  });
}

// Eliminar direccion
export async function deleteDireccion(id) {
  return await request(`direcciones/${id}`, {
    method: "DELETE",
  });
}