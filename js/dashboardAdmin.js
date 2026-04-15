// Importar la funcion getRoles
import {
    getRoles,
    createRol,
    editRol,
    deleteRol
} from "./api/rolService.js";
// Importar la funcion getPerfilesUsuario
import {
    getPerfilesUsuario,
    createPerfilUsuario,
    editPerfilUsuario,
    deletePerfilUsuario
} from "./api/perfilUsuarioService.js";
// Importar la funcion getDirecciones
import {
    getDirecciones,
    createDireccion,
    editDireccion,
    deleteDireccion
} from "./api/direccionService.js";
// Importar la funcion getUsuarios
import {
    getUsuarios,
    createUsuario,
    editUsuario,
    deleteUsuario
} from "./api/usuarioService.js";
// Importar funciones para formatear
import {
    formatNombreCompleto,
    formatUpperCase,
    formatSentenceCase,
} from "./utils/formatters.js";
// Importar modelo de Rol
import {
    Role
} from "./models/Role.js";

let perfilesCache = [];
let ordenFechaAsc = true;

let isEditingDireccion = false;

const modalDireccion = new bootstrap.Modal(document.getElementById("modalDireccion"));
const btnGuardarDireccion = document.getElementById("btnGuardarDireccion");
const btnNuevaDireccion = document.getElementById("btnNuevaDireccion");
const formDireccion = document.getElementById("formDireccion");

// Elementos de navegacion
const linkRoles = document.getElementById("linkRoles");
const linkUserProfiles = document.getElementById("linkUserProfiles");
const linkAddresses = document.getElementById("linkAddresses");
const linkUsers = document.getElementById("linkUsers");
const linkMyProfile = document.getElementById("linkMyProfile");
const linkSettings = document.getElementById("linkSettings");

// Paneles dinamicos
const panelAdminRoles = document.getElementById("panelAdminRoles");
const panelAdminUserProfiles = document.getElementById(
    "panelAdminUserProfiles",
);
const panelAdminAddresses = document.getElementById("panelAdminAddresses");
const panelAdminUsers = document.getElementById("panelAdminUsers");
const panelMyProfile = document.getElementById("panelMyProfile");
const panelSettings = document.getElementById("panelSettings");

// Tablas dinamicas
const tblRolesBody = document.getElementById("tblRolesBody");
const tblPerfilesUsuarioBody = document.getElementById(
    "tblPerfilesUsuarioBody",
);
const tblDireccionesBody = document.getElementById("tblDireccionesBody");
const tblUsuariosBody = document.getElementById("tblUsuariosBody");

// Botones de accion y inicializar isEditing de la tabla roles
let isEditingRol = false;

const modalRol = new bootstrap.Modal(document.getElementById("modalRol"));
const btnGuardarRol = document.getElementById("btnGuardarRol");
const formRol = document.getElementById("formRol");
const btnNuevoRol = document.getElementById("btnNuevoRol");

let isEditingPerfilUsuario = false;

const modalPerfilUsuario = new bootstrap.Modal(
    document.getElementById("modalPerfilUsuario")
);

const btnNuevoPerfilUsuario = document.getElementById("btnNuevoPerfilUsuario");
const btnGuardarPerfilUsuario = document.getElementById("btnGuardarPerfilUsuario");
const formPerfilUsuario = document.getElementById("formPerfilUsuario");

let isEditingUsuario = false;

const modalUsuario = new bootstrap.Modal(document.getElementById("modalUsuario"));
const btnNuevoUsuario = document.getElementById("btnNuevoUsuario");
const btnGuardarUsuario = document.getElementById("btnGuardarUsuario");
const formUsuario = document.getElementById("formUsuario");

// Inicializar primer panel y ocultar los demas
hideAllPanels();
panelAdminRoles.style.display = "block";

// Agregar logica de navegacion a sidebar
linkRoles.addEventListener("click", (e) => {
    e.preventDefault();
    hideAllPanels();
    panelAdminRoles.style.display = "block";
});

linkUserProfiles.addEventListener("click", (e) => {
    e.preventDefault();
    hideAllPanels();
    panelAdminUserProfiles.style.display = "block";
});

linkAddresses.addEventListener("click", (e) => {
    e.preventDefault();
    hideAllPanels();
    panelAdminAddresses.style.display = "block";
});

linkUsers.addEventListener("click", (e) => {
    e.preventDefault();
    hideAllPanels();
    panelAdminUsers.style.display = "block";
});


llenarTablaRoles();
llenarTablaPerfilesUsuario();
llenarTablaDirecciones();
llenarTablaUsuarios();

btnNuevaDireccion.addEventListener("click", () => {
    isEditingDireccion = false;

    document.getElementById("titleModalDireccion").textContent = "Nueva Dirección";
    formDireccion.reset();
    document.getElementById("idDireccion").value = "";

    modalDireccion.show();
});

btnGuardarDireccion.addEventListener("click", async () => {

    const idPerfilUsuario = document.getElementById("idPerfilUsuarioDireccion").value;

    if (!idPerfilUsuario) {
        alert("Debes seleccionar un perfil de usuario");
        return;
    }

    const direccion = {
        Id: isEditingDireccion ? document.getElementById("idDireccion").value : undefined,
        Calle: document.getElementById("calle").value.trim(),
        Colonia: document.getElementById("colonia").value.trim(),
        NumInterior: document.getElementById("numInterior").value.trim(),
        NumExterior: document.getElementById("numExterior").value.trim(),
        Municipio: document.getElementById("municipio").value.trim(),

        // 🔥 RELACIÓN CLAVE
        IdPerfilUsuario: parseInt(idPerfilUsuario)
    };

    if (!direccion.Calle || !direccion.Colonia || !direccion.NumExterior || !direccion.Municipio) {
        alert("Campos obligatorios incompletos");
        return;
    }

    try {
        if (isEditingDireccion) {
            await editDireccion(direccion.Id, direccion);
        } else {
            await createDireccion(direccion);
        }

        modalDireccion.hide();
        llenarTablaDirecciones();

    } catch (error) {
        console.error("Error al guardar dirección", error);
    }
});//     let direccion;

//     if (isEditingDireccion) {
//         direccion = {
//             Id: document.getElementById("idDireccion").value,
//             Calle: document.getElementById("calle").value.trim(),
//             Colonia: document.getElementById("colonia").value.trim(),
//             NumInterior: document.getElementById("numInterior").value.trim(),
//             NumExterior: document.getElementById("numExterior").value.trim(),
//             Municipio: document.getElementById("municipio").value.trim(),
//         };
//     } else {
//         direccion = {
//             Calle: document.getElementById("calle").value.trim(),
//             Colonia: document.getElementById("colonia").value.trim(),
//             NumInterior: document.getElementById("numInterior").value.trim(),
//             NumExterior: document.getElementById("numExterior").value.trim(),
//             Municipio: document.getElementById("municipio").value.trim(),
//         };
//     }

//     if (!direccion.Calle || !direccion.Colonia || !direccion.NumExterior || !direccion.Municipio) {
//         alert("Campos obligatorios incompletos");
//         return;
//     }

//     try {
//         if (isEditingDireccion) {
//             await editDireccion(direccion.Id, direccion);
//         } else {
//             await createDireccion(direccion);
//         }

//         modalDireccion.hide();
//         llenarTablaDirecciones();

//     } catch (error) {
//         console.error("Error al guardar dirección", error);
//     }
// });

btnNuevoRol.addEventListener("click", () => {
    isEditingRol = false;

    document.getElementById("titleModalRol").textContent = "Nuevo Rol";
    formRol.reset();
    document.getElementById("idRol").value = "";

    modalRol.show();
});

btnNuevoPerfilUsuario.addEventListener("click", async () => {
    isEditingPerfilUsuario = false;

    formPerfilUsuario.reset(); // 🔥 PRIMERO RESET

    document.getElementById("idPerfilUsuario").value = "";

    await cargarUsuariosEnCombo(); // 🔥 DESPUÉS cargar combo

    document.getElementById("contenedorDirecciones").innerHTML = "";
    document.getElementById("btnAgregarDireccion").click();

    modalPerfilUsuario.show();
});

const contenedor = document.getElementById("contenedorDirecciones");

document.getElementById("btnAgregarDireccion").addEventListener("click", () => {
    const html = `
        <div class="direccion-item border p-2 mb-2">
            <input type="text" class="form-control mb-1 calle" placeholder="Calle">
            <input type="text" class="form-control mb-1 colonia" placeholder="Colonia">
            <input type="text" class="form-control mb-1 numExterior" placeholder="No. Exterior">
            <input type="text" class="form-control mb-1 numInterior" placeholder="No. Interior">
            <input type="text" class="form-control mb-1 municipio" placeholder="Municipio">

            <button type="button" class="btn btn-danger btn-sm mt-1 btnEliminarDireccion">
                Eliminar
            </button>
        </div>
    `;

    contenedor.insertAdjacentHTML("beforeend", html);
});

// DESPUÉS
contenedor.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnEliminarDireccion")) {
        const items = contenedor.querySelectorAll(".direccion-item");
        if (items.length <= 2) {
            alert("El perfil debe tener al menos 2 direcciones");
            return;
        }
        e.target.closest(".direccion-item").remove();
    }
});

btnGuardarRol.addEventListener("click", async () => {
    let rol;

    if (isEditingRol) {
        rol = {
            Id: document.getElementById("idRol").value,
            StrValor: document.getElementById("nombreRol").value.trim(),
            StrDescripcion: document.getElementById("descripcionRol").value.trim(),
        };
    } else {
        rol = {
            StrValor: document.getElementById("nombreRol").value.trim(),
            StrDescripcion: document.getElementById("descripcionRol").value.trim(),
        };
    }

    if (!rol.StrValor || !rol.StrDescripcion) {
        alert("Todos los campos son obligatorios");
        return;
    }

    try {
        if (isEditingRol) {
            await editRol(rol.Id, rol); // 🔥 FIX AQUÍ
        } else {
            await createRol(rol);
        }

        modalRol.hide();
        llenarTablaRoles();

    } catch (error) {
        console.error("Error al guardar rol", error);
    }
});

btnNuevoUsuario.addEventListener("click", async () => {
    isEditingUsuario = false;

    document.getElementById("titleModalUsuario").textContent = "Nuevo Usuario";
    formUsuario.reset();
    document.getElementById("idUsuarioHidden").value = "";

    await cargarRolesEnSelect(); // 🔥 importante

    modalUsuario.show();
});

btnGuardarUsuario.addEventListener("click", async () => {
    try {
        const idValue = document.getElementById("idUsuarioHidden").value;
        const id = idValue ? parseInt(idValue) : null;

        const rolesSeleccionados = Array.from(
            document.getElementById("rolesUsuario").selectedOptions
        ).map(opt => ({
            IdRol: parseInt(opt.value)
        }));

        const usuario = {
            Username: document.getElementById("username").value.trim(),
            Password: document.getElementById("password").value.trim(),
            Suspendido: document.getElementById("suspendido").checked,
            UsuarioRolDtos: rolesSeleccionados
        };

        if (!usuario.Username || (!usuario.Password && !isEditingUsuario)) {
            alert("Campos obligatorios incompletos");
            return;
        }

        if (isEditingUsuario && !id) {
            alert("Error: ID inválido");
            return;
        }

        if (isEditingUsuario) {
            await editUsuario(id, usuario);
        } else {
            await createUsuario(usuario);
        }

        modalUsuario.hide();
        llenarTablaUsuarios();

    } catch (error) {
        console.error("Error al guardar usuario", error);
    }
});

btnGuardarPerfilUsuario.addEventListener("click", async () => {


    const direcciones = [];

    document.querySelectorAll(".direccion-item").forEach(d => {
        direcciones.push({
            Calle: d.querySelector(".calle").value.trim(),
            Colonia: d.querySelector(".colonia").value.trim(),
            NumExterior: d.querySelector(".numExterior").value.trim(),
            NumInterior: d.querySelector(".numInterior").value.trim(),
            Municipio: d.querySelector(".municipio").value.trim()

        });
    });

    if (direcciones.some(d => !d.Calle || !d.Colonia || !d.NumExterior || !d.Municipio)) {
        alert("Todas las direcciones deben estar completas");
        return;
    }

    if (direcciones.length === 0) {
        alert("Debes agregar al menos una dirección");
        return;
    }

    const telefono = {
        Celular: document.getElementById("celular").value.trim(),
        Casa: document.getElementById("casa").value.trim(),
        Oficina: document.getElementById("oficina").value.trim()
    };

    const telefonos = (telefono.Celular || telefono.Casa || telefono.Oficina) ? [telefono] : [];

    let perfilUsuario;

    if (isEditingPerfilUsuario) {
        perfilUsuario = {
            Id: document.getElementById("idPerfilUsuario").value,
            Nombre: document.getElementById("nombre").value.trim(),
            ApellidoPaterno: document.getElementById("apellidoPaterno").value.trim(),
            ApellidoMaterno: document.getElementById("apellidoMaterno").value.trim(),
            FechaNacimiento: document.getElementById("fechaNacimiento").value,
            Rfc: document.getElementById("rfc").value.trim().toUpperCase(),
            IdUsuario: document.getElementById("idUsuario").value,

            DireccionDtos: direcciones, // 🔥 AQUÍ
            TelefonoDtos: telefonos // 🔥 AQUÍ
        };
    } else {
        perfilUsuario = {
            Nombre: document.getElementById("nombre").value.trim(),
            ApellidoPaterno: document.getElementById("apellidoPaterno").value.trim(),
            ApellidoMaterno: document.getElementById("apellidoMaterno").value.trim(),
            FechaNacimiento: document.getElementById("fechaNacimiento").value,
            Rfc: document.getElementById("rfc").value.trim().toUpperCase(),
            IdUsuario: document.getElementById("idUsuario").value,

            DireccionDtos: direcciones, // 🔥 AQUÍ
            TelefonoDtos: telefonos // 🔥 AQUÍ
        };
    }

    

    if (
        !perfilUsuario.Nombre ||
        !perfilUsuario.ApellidoPaterno ||
        !perfilUsuario.FechaNacimiento ||
        !perfilUsuario.Rfc ||
        !perfilUsuario.IdUsuario
    ) {
        alert("Campos obligatorios incompletos");
        return;
    }

    try {
        if (isEditingPerfilUsuario) {
            await editPerfilUsuario(perfilUsuario.Id, perfilUsuario);
        } else {
            await createPerfilUsuario(perfilUsuario);
        }

        modalPerfilUsuario.hide();
        llenarTablaPerfilesUsuario();

    } catch (error) {
        console.error("Error al guardar perfil", error);
    }
});

btnNuevaDireccion.addEventListener("click", async () => {
    isEditingDireccion = false;

    document.getElementById("titleModalDireccion").textContent = "Nueva Dirección";
    formDireccion.reset();
    document.getElementById("idDireccion").value = "";

    await cargarPerfilesEnComboDireccion(); // 🔥 sin selección

    modalDireccion.show();
});

async function cargarPerfilesEnComboDireccion(selectedId = null) {
    try {
        const perfiles = await getPerfilesUsuario();

        const select = document.getElementById("idPerfilUsuarioDireccion");

        select.innerHTML = `<option value="">Selecciona un perfil</option>`;

        perfiles.forEach(p => {
            const option = document.createElement("option");
            option.value = p.Id;
            option.textContent = `${p.Nombre} ${p.ApellidoPaterno}`;

            // 🔥 si viene ID seleccionado (EDIT)
            if (selectedId && parseInt(selectedId) === p.Id) {
                option.selected = true;
            }

            select.appendChild(option);
        });

    } catch (error) {
        console.error("Error cargando perfiles en combo de dirección", error);
    }
}

async function llenarTablaUsuarios() {
    try {
        const usuarios = await getUsuarios();

        tblUsuariosBody.innerHTML = "";

        if (usuarios && usuarios.length > 0) {
            usuarios.forEach((usuario, index) => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${usuario.Username}</td>
          <td>
  ${
    usuario.UsuarioRolDtos?.map(r => 
      `<span class="badge bg-primary me-1">${r.Rol || r.IdRol}</span>`
    ).join("") || "-"
  }
</td>
          <td>
            <button class="btn btn-outline-primary btn-sm btn-edit">
              <i class="bi bi-pen"></i>
            </button>
            <button class="btn btn-outline-danger btn-sm btn-delete">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        `;

                // EDITAR (opcional por ahora)
                tr.querySelector(".btn-edit").addEventListener("click", async () => {
                    isEditingUsuario = true;

                    await cargarRolesEnSelect();

                    document.getElementById("titleModalUsuario").textContent = "Editar Usuario";

                    const id = usuario.Id;

                    if (!id) {
                        alert("Usuario sin ID");
                        return;
                    }

                    document.getElementById("idUsuarioHidden").value = id;

                    document.getElementById("username").value = usuario.Username || "";
                    document.getElementById("password").value = usuario.Password || "";
                    document.getElementById("suspendido").checked = usuario.Suspendido || false;

                    const select = document.getElementById("rolesUsuario");

                    Array.from(select.options).forEach(opt => {
                        opt.selected = usuario.UsuarioRolDtos?.some(r => r.IdRol == opt.value);
                    });

                    modalUsuario.show();
                });

                // ELIMINAR (opcional por ahora)
                tr.querySelector(".btn-delete").addEventListener("click", async () => {
                    if (!confirm("¿Eliminar este usuario?")) return;

                    try {
                        await deleteUsuario(usuario.Id);
                        llenarTablaUsuarios();
                    } catch (error) {
                        console.error(error);
                        alert("Error al eliminar usuario");
                    }
                });

                tblUsuariosBody.appendChild(tr);
            });

        } else {
            tblUsuariosBody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center text-muted">
            No hay usuarios
          </td>
        </tr>
      `;
        }

    } catch (error) {
        console.error(error);
        tblUsuariosBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-danger">
          Error al cargar usuarios
        </td>
      </tr>
    `;
    }
}

async function llenarTablaRoles() {
    try {
        const roles = await getRoles();
        tblRolesBody.innerHTML = "";

        if (roles && roles.length > 0) {
            roles.forEach((rol, index) => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${formatUpperCase(rol.StrValor)}</td>
          <td>${formatSentenceCase(rol.StrDescripcion)}</td>
          <td>
            <button class="btn btn-outline-primary btn-sm btn-edit">
              <i class="bi bi-pen"></i>
            </button>
            <button class="btn btn-outline-danger btn-sm btn-delete">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        `;

                // 🔥 EDITAR
                tr.querySelector(".btn-edit").addEventListener("click", () => {
                    isEditingRol = true;

                    document.getElementById("titleModalRol").textContent = "Editar Rol";
                    document.getElementById("idRol").value = rol.Id;
                    document.getElementById("nombreRol").value = rol.StrValor;
                    document.getElementById("descripcionRol").value = rol.StrDescripcion;

                    modalRol.show();
                });

                // 🔥 ELIMINAR
                tr.querySelector(".btn-delete").addEventListener("click", async () => {
                    if (!confirm("¿Seguro que deseas eliminar este rol?")) return;

                    try {
                        await deleteRol(rol.Id);
                        llenarTablaRoles();
                    } catch (error) {
                        console.error("Error al eliminar", error);
                        alert("Error al eliminar rol");
                    }
                });

                tblRolesBody.appendChild(tr);
            });

        } else {
            tblRolesBody.innerHTML = `
        <tr>
          <td colspan="4" class="text-center text-muted">
            No hay roles disponibles
          </td>
        </tr>
      `;
        }

    } catch (error) {
        console.error(error);
        tblRolesBody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-danger">
          Error al cargar roles
        </td>
      </tr>
    `;
    }
}

async function cargarUsuariosEnCombo() {
    try {
        const usuarios = await getUsuarios();
        const select = document.getElementById("idUsuario");

        select.innerHTML = `<option value="">Selecciona un usuario</option>`;

        usuarios.forEach(u => {
            select.innerHTML += `<option value="${u.Id}">${u.Username}</option>`;
        });

    } catch (error) {
        console.error("Error cargando usuarios", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnOrdenarFechaAsc");

    if (!btn) {
        console.error("No existe el botón btnOrdenarFechaAsc");
        return;
    }

    btn.addEventListener("click", () => {

        if (!perfilesCache.length) return;

        const ordenados = [...perfilesCache].sort((a, b) => {
            const fechaA = new Date(a.FechaNacimiento);
            const fechaB = new Date(b.FechaNacimiento);

            return ordenFechaAsc ?
                fechaA - fechaB :
                fechaB - fechaA;
        });

        ordenFechaAsc = !ordenFechaAsc;

        renderTablaPerfiles(ordenados);
    });
});

async function llenarTablaPerfilesUsuario() {
    try {
        const perfiles = await getPerfilesUsuario();

        perfilesCache = perfiles;

        renderTablaPerfiles(perfilesCache);

    } catch (error) {
        console.error("Error cargando perfiles", error);

        tblPerfilesUsuarioBody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center text-danger">
                    Error al cargar perfiles
                </td>
            </tr>
        `;
    }
}

function renderTablaPerfiles(perfiles) {
    tblPerfilesUsuarioBody.innerHTML = "";

    if (perfiles && perfiles.length > 0) {
        perfiles.forEach((perfil, index) => {

            const tr = document.createElement("tr");

            const direcciones = perfil.DireccionDtos?.length ?
                perfil.DireccionDtos.map(d =>
                    `${d.Calle}, ${d.Colonia}, ${d.Municipio}`
                ).join("<br>") :
                "-";

            const celular = perfil.TelefonoDtos?.[0]?.Celular || "-";
            const casa = perfil.TelefonoDtos?.[0]?.Casa || "-";
            const oficina = perfil.TelefonoDtos?.[0]?.Oficina || "-";

            const usuario = perfil.Usuario?.Username || perfil.IdUsuario || "-";

            const fecha = perfil.FechaNacimiento ?
                perfil.FechaNacimiento.split("T")[0] :
                "-";

            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${perfil.Nombre}</td>
                <td>${perfil.ApellidoPaterno}</td>
                <td>${perfil.ApellidoMaterno || "-"}</td>
                <td>${fecha}</td>
                <td>${perfil.Rfc}</td>
                <td>${usuario}</td>
                <td>${direcciones}</td>
                <td>${celular}</td>
                <td>${casa}</td>
                <td>${oficina}</td>
                <td>
                    <button class="btn btn-outline-primary btn-sm btn-edit">
                        <i class="bi bi-pen"></i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm btn-delete">
                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
            `;

            // 🔥 EDITAR PERFIL (CORRECTO)
            tr.querySelector(".btn-edit").addEventListener("click", async () => {
                isEditingPerfilUsuario = true;

                document.getElementById("contenedorDirecciones").innerHTML = "";

                if (perfil.DireccionDtos && perfil.DireccionDtos.length > 0) {
                    perfil.DireccionDtos.forEach(dir => {
                        const html = `
                            <div class="direccion-item border p-2 mb-2">
                                <input type="text" class="form-control mb-1 calle" value="${dir.Calle || ""}">
                                <input type="text" class="form-control mb-1 colonia" value="${dir.Colonia || ""}">
                                <input type="text" class="form-control mb-1 numExterior" value="${dir.NumExterior || ""}">
                                <input type="text" class="form-control mb-1 numInterior" value="${dir.NumInterior || ""}">
                                <input type="text" class="form-control mb-1 municipio" value="${dir.Municipio || ""}">

                                <button type="button" class="btn btn-danger btn-sm mt-1 btnEliminarDireccion">
                                    Eliminar
                                </button>
                            </div>
                        `;
                        document.getElementById("contenedorDirecciones")
                            .insertAdjacentHTML("beforeend", html);
                    });
                } else {
                    document.getElementById("btnAgregarDireccion").click();
                }

                await cargarUsuariosEnCombo();

                document.getElementById("titleModalPerfilUsuario").textContent = "Editar Perfil";

                document.getElementById("idPerfilUsuario").value = perfil.Id;
                document.getElementById("nombre").value = perfil.Nombre;
                document.getElementById("apellidoPaterno").value = perfil.ApellidoPaterno;
                document.getElementById("apellidoMaterno").value = perfil.ApellidoMaterno;
                document.getElementById("fechaNacimiento").value =
                    perfil.FechaNacimiento?.split("T")[0] || "";
                document.getElementById("rfc").value = perfil.Rfc;
                document.getElementById("idUsuario").value = perfil.IdUsuario;

                if (perfil.TelefonoDtos && perfil.TelefonoDtos.length > 0) {
                    document.getElementById("celular").value = perfil.TelefonoDtos[0].Celular || "";
                    document.getElementById("casa").value = perfil.TelefonoDtos[0].Casa || "";
                    document.getElementById("oficina").value = perfil.TelefonoDtos[0].Oficina || "";
                }

                modalPerfilUsuario.show();
            });

           tr.querySelector(".btn-delete").addEventListener("click", async () => {
    if (!confirm("¿Eliminar este perfil?")) return;

    // ✅ Validar que no tenga más de una dirección
    if (perfil.DireccionDtos && perfil.DireccionDtos.length > 1) {
        alert(`No puedes eliminar este perfil porque tiene ${perfil.DireccionDtos.length} direcciones asociadas. Elimina las direcciones primero.`);
        return;
    }

    try {
        await deletePerfilUsuario(perfil.Id);
        llenarTablaPerfilesUsuario();
    } catch (error) {
        console.error(error);
        alert("Error al eliminar perfil");
    }
});

            tblPerfilesUsuarioBody.appendChild(tr);
        });

    } else {
        tblPerfilesUsuarioBody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center text-muted">
                    No hay perfiles de usuario
                </td>
            </tr>
        `;
    }
}

async function llenarTablaDirecciones() {
    try {
        const direcciones = await getDirecciones();
        tblDireccionesBody.innerHTML = "";

        if (direcciones && direcciones.length > 0) {

            direcciones.forEach((direccion, index) => {

                const tr = document.createElement("tr");

                tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${direccion.Calle}</td>
          <td>${direccion.Colonia}</td>
          <td>${direccion.NumInterior || "-"}</td>
          <td>${direccion.NumExterior}</td>
          <td>${direccion.Municipio}</td>
          <td>
            <button class="btn btn-outline-primary btn-sm btn-edit">
              <i class="bi bi-pen"></i>
            </button>
            <button class="btn btn-outline-danger btn-sm btn-delete">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        `;

                // EDITAR
                tr.querySelector(".btn-edit").addEventListener("click", async () => {
                    isEditingDireccion = true;

                    document.getElementById("titleModalDireccion").textContent = "Editar Dirección";

                    document.getElementById("idDireccion").value = direccion.Id;
                    document.getElementById("calle").value = direccion.Calle;
                    document.getElementById("colonia").value = direccion.Colonia;
                    document.getElementById("numInterior").value = direccion.NumInterior;
                    document.getElementById("numExterior").value = direccion.NumExterior;
                    document.getElementById("municipio").value = direccion.Municipio;

                    // 🔥 CARGAR COMBO + SELECCIONAR PERFIL
                    await cargarPerfilesEnComboDireccion(direccion.IdPerfilUsuario);

                    modalDireccion.show();
                });

                // ELIMINAR
                tr.querySelector(".btn-delete").addEventListener("click", async () => {
                    if (!confirm("¿Eliminar esta dirección?")) return;

                    try {
                        await deleteDireccion(direccion.Id);
                        llenarTablaDirecciones();
                    } catch (error) {
                        console.error(error);
                        alert("Error al eliminar");
                    }
                });

                tblDireccionesBody.appendChild(tr);
            });

        } else {
            tblDireccionesBody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center text-muted">
            No hay direcciones
          </td>
        </tr>
      `;
        }

    } catch (error) {
        console.error(error);
    }
}

function hideAllPanels() {
    panelAdminRoles.style.display = "none";
    panelAdminUserProfiles.style.display = "none";
    panelAdminAddresses.style.display = "none";
    panelAdminUsers.style.display = "none";
    panelMyProfile.style.display = "none";
    panelSettings.style.display = "none";
}

async function cargarRolesEnSelect() {
    try {
        const roles = await getRoles();
        const select = document.getElementById("rolesUsuario");

        select.innerHTML = "";

        roles.forEach(r => {
            const option = document.createElement("option");
            option.value = r.Id;
            option.textContent = r.StrValor;
            select.appendChild(option);
        });

    } catch (error) {
        console.error("Error cargando roles", error);
    }
}