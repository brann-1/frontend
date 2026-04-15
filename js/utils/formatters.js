// Funcion para formatear el nombre completo
export function formatNombreCompleto(nombre, apellidoPaterno, apellidoMaterno) {
  // Funcion para formatear cada valor
  const clean = (str) =>
    str
      // Elimina los espacios al inicio y al final
      ?.trim()
      // Convierte a minusculas
      .toLowerCase()
      // Convierte la primera letra en mayuscula
      .replace(/\b\w/g, (c) => c.toUpperCase() || "");

  return (
    [clean(nombre), clean(apellidoPaterno), clean(apellidoMaterno)]
      // Elimina valores vacios
      .filter(Boolean)
      // Une todos con un espacio entre ellos
      .join(" ")
  );
}

export function formatUpperCase(string) {
  return string?.trim().toUpperCase() || "";
}

export function formatSentenceCase(string) {
  const clean = string?.trim().toLowerCase();

  return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "";
}
