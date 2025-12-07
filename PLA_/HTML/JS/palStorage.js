// 📁 JS/palStorage.js
function registrarCalificacion(actividad, calificacion, usuario = "Leo García") {
  const registro = {
    usuario,
    actividad,
    calificacion,
    fecha: new Date().toISOString().split("T")[0],
  };

  let datos = JSON.parse(localStorage.getItem("reportesPAL")) || [];
  datos.push(registro);
  localStorage.setItem("reportesPAL", JSON.stringify(datos));

  console.log("✅ Calificación registrada:", registro);
}

function obtenerReportes() {
  return JSON.parse(localStorage.getItem("reportesPAL")) || [];
}

function calcularPromedioUsuario(usuario) {
  const datos = obtenerReportes().filter(r => r.usuario === usuario);
  if (datos.length === 0) return 0;
  return Math.round(datos.reduce((sum, r) => sum + r.calificacion, 0) / datos.length);
}
