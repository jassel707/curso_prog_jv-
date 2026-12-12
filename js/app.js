// La lista de tareas: un arreglo de objetos.
const tareas = [
  { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" }
];

// Comprobar si el título es válido.
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea nueva.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }

  tareas.push({
    titulo: titulo,
    prioridad: prioridad,
    estado: "pendiente"
  });

  return true;
}

// Contar las tareas pendientes.
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas las tareas en la consola.
function listar() {
  for (const t of tareas) {
    
  }
}

// Comprobar que todo funciona.
listar();

console.log("Crear tarea:", crearTarea("Preparar informe", "media"));

listar();

console.log("Crear tarea inválida:", crearTarea("ab", "baja"));

console.log("Total de pendientes:", contarPendientes());