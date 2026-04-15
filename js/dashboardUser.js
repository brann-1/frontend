import { getPerfilUsuarioByIdUsuario } from "./api/perfilUsuarioService.js";

function getUsuarioLogeado() {
    return JSON.parse(localStorage.getItem("usuario"));
}

async function cargarPerfilLogeado() {
    try {
        const usuario = getUsuarioLogeado();

        console.log("👤 Usuario logeado:", usuario);

        if (!usuario) {
            console.error("❌ No hay usuario logeado");
            return;
        }

        const perfil = await getPerfilUsuarioByIdUsuario(usuario.Id);

        console.log("📦 Perfil recibido del backend:", perfil);

        if (!perfil) {
            console.warn("⚠️ No se encontró perfil del usuario logeado");
            return;
        }

        // =========================
        // PERFIL PRINCIPAL
        // =========================
        console.log("🧾 Datos principales del perfil:", {
            nombre: perfil.Nombre,
            apellidoPaterno: perfil.ApellidoPaterno,
            rfc: perfil.Rfc,
            fechaNacimiento: perfil.FechaNacimiento,
            idUsuario: perfil.IdUsuario
        });

        document.getElementById("userName").textContent =
            `${perfil.Nombre ?? ""} ${perfil.ApellidoPaterno ?? ""}`;

        document.getElementById("userHandle").textContent =
            `@${usuario.Username}`;

        document.getElementById("userRfc").textContent =
            perfil.Rfc || "-";

        document.getElementById("userBirth").textContent =
            perfil.FechaNacimiento
                ? perfil.FechaNacimiento.split("T")[0]
                : "-";

        // =========================
        // DIRECCIONES
        // =========================
        const contAddresses = document.getElementById("userAddresses");
        contAddresses.innerHTML = "";

        console.log("🏠 Direcciones:", perfil.DireccionDtos);

        if (perfil.DireccionDtos?.length) {
            perfil.DireccionDtos.forEach((d, i) => {
                console.log(`📍 Dirección ${i + 1}:`, d);

                contAddresses.innerHTML += `
                    <div class="card">
                        <p><strong>Calle:</strong> ${d.Calle || "-"}</p>
                        <p><strong>Colonia:</strong> ${d.Colonia || "-"}</p>
                        <p><strong>Municipio:</strong> ${d.Municipio || "-"}</p>
                        <p><strong>No. Ext:</strong> ${d.NumExterior || "-"}</p>
                        <p><strong>No. Int:</strong> ${d.NumInterior || "-"}</p>
                    </div>
                `;
            });
        } else {
            console.warn("⚠️ Sin direcciones registradas");
            contAddresses.innerHTML = `<p>No hay direcciones registradas</p>`;
        }

        // =========================
        // TELÉFONOS
        // =========================
        const contPhones = document.getElementById("userPhones");
        contPhones.innerHTML = "";

        console.log("📞 Teléfonos:", perfil.TelefonoDtos);

        const t = perfil.TelefonoDtos?.[0];

        if (t) {
            console.log("📱 Teléfono principal:", t);

            contPhones.innerHTML = `
                <div class="card">
                    <p><strong>Celular:</strong> ${t.Celular || "-"}</p>
                    <p><strong>Casa:</strong> ${t.Casa || "-"}</p>
                    <p><strong>Oficina:</strong> ${t.Oficina || "-"}</p>
                </div>
            `;
        } else {
            console.warn("⚠️ Sin teléfonos registrados");
            contPhones.innerHTML = `<p>No hay teléfonos registrados</p>`;
        }

        // =========================
        // AVATAR
        // =========================
        document.getElementById("userAvatar").src =
            "./../../assets/avatars/default-avatar.png";

        console.log("✅ Perfil cargado correctamente");

    } catch (error) {
        console.error("❌ Error cargando perfil logeado", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    cargarPerfilLogeado();
});