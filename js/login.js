// Importar la funcion login
import { login } from "./api/authService.js";
// Importar el modelo de LoginRequest
import { LoginRequest } from "./models/LoginRequest.js";
// Importar la funcion para mostrar toasts
import { showToast } from "./utils/toast.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Validar formulario
  if (!loginForm.checkValidity()) {
    loginForm.classList.add("was-validated");
    return;
  }

  const username = document
    .getElementById("txtUsername")
    .value.toLowerCase()
    .replace(/\s/g, "");

  const password = document.getElementById("txtPassword").value;

  try {
    const loginRequest = new LoginRequest(username, password);

    const data = await login(loginRequest);

    if (!data) {
      showToast("Credenciales incorrectas", "error");
      return;
    }

    // Roles
    const roles =
      data?.UsuarioRolDtos?.map((r) => r?.RolDto?.StrValor) || [];

    const isAdmin = roles.some((r) => r === "admin");

    // ✅ GUARDAR USUARIO LOGEADO
    localStorage.setItem("usuario", JSON.stringify(data));

    // Redirección
    if (isAdmin) {
      window.location.href = "/pages/admin/dashboard.html";
    } else {
      window.location.href = "/pages/user/dashboard.html";
    }

  } catch (error) {
    console.error(error);
    showToast("Ha ocurrido un error al iniciar sesión", "error");
  }
});