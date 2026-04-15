import { request } from "./apiClient.js";

// GET todos
export async function getPerfilesUsuario() {
  return await request("perfiles-usuarios/", {
    method: "GET",
  });
}

// GET por idUsuario
export async function getPerfilUsuarioByIdUsuario(idUsuario) {
  return await request(`perfiles-usuarios/${idUsuario}`, {
    method: "GET",
  });
}

// POST
export async function createPerfilUsuario(perfilUsuario) {
  return await request("perfiles-usuarios/", {
    method: "POST",
    body: perfilUsuario,
  });
}

// PUT
export async function editPerfilUsuario(id, perfilUsuario) {
  return await request(`perfiles-usuarios/${id}`, {
    method: "PUT",
    body: perfilUsuario,
  });
}

// DELETE
export async function deletePerfilUsuario(id) {
  return await request(`perfiles-usuarios/${id}`, {
    method: "DELETE",
  });
}