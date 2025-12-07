// 📁 JS/data.js

// === DATOS SIMULADOS ===

// 👦 Usuarios (pacientes)
const usuarios = [
  { id: 1, nombre: "Lucía Pérez", edad: 8, progreso: 65, estado: "Activo" },
  { id: 2, nombre: "Diego Hernández", edad: 9, progreso: 42, estado: "En progreso" },
  { id: 3, nombre: "Mateo Rodríguez", edad: 10, progreso: 78, estado: "Activo" },
  { id: 4, nombre: "Sofía López", edad: 7, progreso: 23, estado: "Inactivo" },
  { id: 5, nombre: "Camila Torres", edad: 8, progreso: 55, estado: "En progreso" }
];

// 🎯 Actividades
const actividades = [
  { id: 1, titulo: "Asociación Palabra - Imagen", tipo: "Vinculación visual", ruta: "../HTML/Actividades/asociacion-palabra-imagen.html" },
  { id: 2, titulo: "Completa la Palabra", tipo: "Ortografía y conciencia fonológica", ruta: "../HTML/Actividades/completa-palabra.html" },
  { id: 3, titulo: "Comprensión Lectora Avanzada", tipo: "Lectura avanzada", ruta: "../HTML/Actividades/comprension-lectora-avanzada.html" },
  { id: 4, titulo: "Comprensión Lectora Breve", tipo: "Lectura básica", ruta: "../HTML/Actividades/comprension-lectora-breve.html" },
  { id: 5, titulo: "Comprensión Lectora Extendida", tipo: "Lectura prolongada", ruta: "../HTML/Actividades/comprension-lectora-extendida.html" },
  { id: 6, titulo: "Comprensión Narrativa", tipo: "Narración", ruta: "../HTML/Actividades/comprension-narrativa.html" },
  { id: 7, titulo: "Construye tu Historia", tipo: "Composición narrativa", ruta: "../HTML/Actividades/construye-tu-historia.html" },
  { id: 8, titulo: "Elige la Frase con Sentido", tipo: "Comprensión gramatical", ruta: "../HTML/Actividades/elige-frase-sentido.html" },
  { id: 9, titulo: "Encuentra la Palabra", tipo: "Atención visual", ruta: "../HTML/Actividades/encuentra-palabra.html" },
  { id: 10, titulo: "Escritura Guiada", tipo: "Producción escrita", ruta: "../HTML/Actividades/escritura-guiada.html" },
  { id: 11, titulo: "Escucha y Elije", tipo: "Discriminación auditiva", ruta: "../HTML/Actividades/escucha-y-elije.html" },
  { id: 12, titulo: "Identificación de Sílabas", tipo: "Conciencia fonológica", ruta: "../HTML/Actividades/identificacion-silabas.html" },
  { id: 13, titulo: "Lectura con Sílabas en Palabras", tipo: "Lectura guiada", ruta: "../HTML/Actividades/lectura-silabas-palabras.html" },
  { id: 14, titulo: "Memorama de Palabras e Imágenes", tipo: "Memoria visual", ruta: "../HTML/Actividades/memorama-palabras-imagenes.html" },
  { id: 15, titulo: "Ordenamiento Narrativo", tipo: "Secuenciación narrativa", ruta: "../HTML/Actividades/ordenamiento-narrativo.html" },
  { id: 16, titulo: "Palabras Mágicas", tipo: "Lenguaje positivo", ruta: "../HTML/Actividades/palabras-magicas.html" }
];

// 📈 Reportes simulados
const reportes = [
  { usuarioId: 1, actividadId: 3, fecha: "2025-11-20", progreso: 85 },
  { usuarioId: 2, actividadId: 7, fecha: "2025-11-25", progreso: 60 },
  { usuarioId: 3, actividadId: 9, fecha: "2025-11-24", progreso: 75 },
  { usuarioId: 1, actividadId: 16, fecha: "2025-11-27", progreso: 90 }
];

// === FUNCIONES DE CONSULTA ===

function buscarUsuario(nombre) {
  return usuarios.filter(u => u.nombre.toLowerCase().includes(nombre.toLowerCase()));
}

function progresoUsuario(idUsuario) {
  const registros = reportes.filter(r => r.usuarioId === idUsuario);
  if (registros.length === 0) return 0;
  const promedio = registros.reduce((a, b) => a + b.progreso, 0) / registros.length;
  return Math.round(promedio);
}

function buscarActividad(filtro) {
  return actividades.filter(a =>
    a.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
    a.tipo.toLowerCase().includes(filtro.toLowerCase())
  );
}

function progresoPorMes(mes) {
  return reportes.filter(r => new Date(r.fecha).getMonth() + 1 === mes);
}

window.PAL_DATA = { usuarios, actividades, reportes, buscarUsuario, progresoUsuario, buscarActividad, progresoPorMes };
