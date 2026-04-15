// Importar la funcion registrar
import { signUp } from "./api/authService.js";
// Importar el modelo de UserRequest
import { UserRequest } from "./models/UserRequest.js";
// Importar la funcion para mostrar toasts
import { showToast } from "./utils/toast.js";
// Importar las validaciones
import { isValidUsername, isValidPassword } from "./utils/regex.js";

const signUpForm = document.getElementById("signUpForm");

const msgUsername = document.getElementById("msgUsername");
const msgPassword = document.getElementById("msgPassword");
const msgTerms    = document.getElementById("msgTerms"); // ✅ FIX: declarada

const txtUsername = document.getElementById("txtUsername");
const txtPassword = document.getElementById("txtPassword");
const chkTerms    = document.getElementById("chkTerms");

signUpForm.addEventListener("submit", async (e) => {
  // Prevenir que se recargue la pagina
  e.preventDefault();

  // Resetear mensajes
  msgUsername.textContent = "";
  msgPassword.textContent = "";
  msgTerms.textContent    = ""; // ✅ FIX: también se resetea

  let isValid = true;

  const username = txtUsername.value.trim();
  const password = txtPassword.value.trim();

  // Validar username
  if (!isValidUsername(username)) {
    msgUsername.textContent =
      "Usuario inválido (4-15 caracteres, solo minúsculas y números)";
    txtUsername.classList.add("is-invalid");
    isValid = false;
  } else {
    txtUsername.classList.remove("is-invalid");
    txtUsername.classList.add("is-valid");
  }

  // Validar contraseña
  if (!isValidPassword(password)) {
    msgPassword.textContent =
      "Contraseña inválida (8-20, al menos una letra y un número)";
    txtPassword.classList.add("is-invalid");
    isValid = false;
  } else {
    txtPassword.classList.remove("is-invalid");
    txtPassword.classList.add("is-valid");
  }

  // Validar terminos y condiciones
  if (!chkTerms.checked) {
    chkTerms.classList.add("is-invalid");
    msgTerms.textContent = "Debes aceptar los términos y condiciones"; // ✅ FIX: funciona
    isValid = false;
  } else {
    chkTerms.classList.remove("is-invalid");
    chkTerms.classList.add("is-valid");
    msgTerms.textContent = "";
  }

  if (!isValid) return;

  try {
    // Creamos un objeto tipo UserRequest
    const userRequest = new UserRequest(username, password);

    const data = await signUp(userRequest);

    if (data != null) {
      showToast("¡Cuenta creada exitosamente!", "success"); // ✅ feedback antes de redirigir
      setTimeout(() => {
        window.location.href = "./login.html"; // ✅ FIX: ruta relativa segura
      }, 1500);
    } else {
      showToast("No se pudo crear la cuenta", "error");
    }
  } catch (error) {
    showToast("Ha ocurrido un error al crear la cuenta", "error");
    console.error("Ha ocurrido un error al crear la cuenta", error);
  }
});