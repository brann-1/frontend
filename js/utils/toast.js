const colors = {
  success: "green",
  error: "red",
  info: "gray",
};

export function showToast(message, type = "info") {
  Toastify({
    text: message,
    className: type,
    style: {
      background: colors[type] || colors.info,
    },
  }).showToast();
}

// // 🔔 Toast helper (para no repetir código)
// function showToast(message, type = "info") {
//   const colors = {
//     success: "linear-gradient(to right, #00b09b, #96c93d)",
//     error: "linear-gradient(to right, #ff416c, #ff4b2b)",
//     info: "linear-gradient(to right, #2193b0, #6dd5ed)",
//     warning: "linear-gradient(to right, #f7971e, #ffd200)",
//   };
