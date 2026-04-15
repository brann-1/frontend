// Regex: usuario: minusculas y numeros, 4 a 20 caracteres
const USERNAME_REGEX = /^[a-z0-9]{4,15}$/;

// Regex: password: 8 a 20 caracteres, al menos una letra y un numero
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/;

// Funcion para validar usuario
export function isValidUsername(value) {
  if (!value) {
    return false;
  }

  if (value.includes(" ")) {
    return false;
  }

  return USERNAME_REGEX.test(value);
}

// Funcion para validar password
export function isValidPassword(value) {
  return PASSWORD_REGEX.test(value);
}
