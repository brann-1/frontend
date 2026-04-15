// Ruta raiz de la api
const BASE_URL = "http://brandon.somee.com/api/v1";

// Funcion para hacer peticiones a la api
export async function request(endpoint, options = {}) {
  try {
    // Contruimos la base con el endpoint requerido
    const response = await fetch(`${BASE_URL}/${endpoint}`, {
      method: options.method || "GET",
      // Configuramos la cabecera
      headers: {
        // Indicar que se trabajara con JSON
        "Content-Type": "application/json",
        // Se agregan cosas extra como por ejemplo un token
        ...options.headers,
      },
      // Se agrega el tipo de peticion (GET, POST, PUT, DELETE) y los datos (body)
      body: options.body ? JSON.stringify(options.body) : null,
    });

    // Validar la respuesta de la api
    if (!response.ok) {
      throw new Error("Error en la peticion");
    }

    // Retornar un json con la respuesta de la api
    return await response.json();
  } catch (error) {
    // Imprimir en consola si algo falla
    console.error("API ERROR:", error);
    throw error;
  }
}
