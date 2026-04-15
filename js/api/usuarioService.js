import { request } from "./apiClient.js";

// ==========================
// 🔍 OBTENER TODOS
// ==========================
export async function getUsuarios() {
  const data = await request("usuarios/", {
    method: "GET",
  });

  return data;
}

// ==========================
// 🔍 OBTENER UNO
// ==========================
export async function getUsuario(id) {
  const data = await request(`usuarios/${id}`, {
    method: "GET",
  });

  return data;
}

// ==========================
// ➕ CREAR
// ==========================
export async function createUsuario(usuario) {
  const data = await request("usuarios/", {
    method: "POST",
    body: usuario,
  });

  return data;
}

// ==========================
// ✏️ EDITAR
// ==========================
export async function editUsuario(id, usuario) {
  const data = await request(`usuarios/${id}`, {
    method: "PUT",
    body: usuario,
  });

  return data;
}

// ==========================
// ❌ ELIMINAR (soft delete?)
// ==========================
export async function deleteUsuario(id) {
  const data = await request(`usuarios/${id}`, {
    method: "DELETE",
  });

  return data;
}